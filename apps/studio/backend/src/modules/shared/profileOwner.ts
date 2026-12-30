import type { DesignerProfile, PrismaClient } from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';
import { parseWithSchema, slugSchema } from '@adorzia/validation';

import { HttpError } from '../../utils/http.js';

/** Allowed realm role for creating and managing a designer studio workspace. */
export function isDesigner(user: AuthenticatedUser): boolean {
  return user.roles.includes('designer');
}

function slugifyBase(input: string): string {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return normalized || 'designer';
}

async function allocatePublicSlug(prisma: PrismaClient, base: string): Promise<string> {
  const candidate = parseWithSchema(slugSchema, slugifyBase(base));
  for (let suffix = 0; suffix < 50; suffix += 1) {
    const slug = suffix === 0 ? candidate : `${candidate}-${suffix + 1}`;
    const existing = await prisma.designerProfile.findUnique({
      where: { publicSlug: slug },
      select: { id: true },
    });
    if (!existing) return slug;
  }
  return `${candidate}-${crypto.randomUUID().slice(0, 8)}`;
}

/**
 * Resolves the authenticated caller's designer profile. The first authenticated
 * call for a designer creates a private draft profile bound to the token subject.
 */
export async function ensureOwnedProfile(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  options: { create?: boolean } = {},
): Promise<DesignerProfile> {
  if (!user.subject) throw new HttpError(401, 'UNAUTHENTICATED', 'Token subject is missing');
  const existing = await prisma.designerProfile.findUnique({
    where: { userSubject: user.subject },
  });
  if (existing) {
    if (existing.deletedAt) throw new HttpError(403, 'PROFILE_DELETED', 'Profile has been deleted');
    return existing;
  }
  if (!isDesigner(user)) {
    throw new HttpError(403, 'FORBIDDEN', 'Designer role is required to access Studio content');
  }
  if (options.create === false) {
    throw new HttpError(404, 'PROFILE_NOT_FOUND', 'Designer profile has not been created');
  }
  const publicSlug = await allocatePublicSlug(
    prisma,
    user.username ?? user.name ?? `designer-${user.subject.slice(0, 8)}`,
  );
  return prisma.designerProfile.create({
    data: {
      userSubject: user.subject,
      publicSlug,
      displayName: user.name?.trim() || user.username || 'New designer',
    },
  });
}

/** Ensures the profile may be managed by the caller (owner or active studio member). */
export async function assertCanManageProfile(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  profile: DesignerProfile,
): Promise<void> {
  if (profile.userSubject === user.subject) return;
  const membership = await prisma.studioMembership.findUnique({
    where: { profileId_userSubject: { profileId: profile.id, userSubject: user.subject } },
  });
  if (membership?.status === 'active' && (membership.role === 'owner' || membership.role === 'manager')) {
    return;
  }
  throw new HttpError(403, 'FORBIDDEN', 'Caller cannot manage this designer profile');
}

/** Finds an owned profile row by id, hiding resources that belong to someone else. */
export async function findOwnedProfile(
  prisma: PrismaClient,
  user: AuthenticatedUser,
): Promise<DesignerProfile> {
  return ensureOwnedProfile(prisma, user);
}
