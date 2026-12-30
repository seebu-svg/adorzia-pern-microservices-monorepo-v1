import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import { requirePublicDesigner } from '../../shared/studioCatalog.js';
import type { CreateAwardInput, GrantAwardInput } from '../presentation/award.validators.js';

export async function createAward(prisma: PrismaClient, user: AuthenticatedUser, input: CreateAwardInput) {
  return prisma.award.create({
    data: {
      title: input.title,
      issuer: input.issuer ?? 'Adorzia Spotlight',
      category: input.category ?? null,
      description: input.description ?? null,
      createdBySubject: user.subject,
    },
  });
}

export async function listAwards(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { active?: string },
) {
  const where: Prisma.AwardWhereInput = {
    ...(filters.active === 'true' ? { active: true } : {}),
    ...(filters.active === 'false' ? { active: false } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.award.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
      include: { _count: { select: { grants: true } } },
    }),
    prisma.award.count({ where }),
  ]);
  return { items, total };
}

export async function getAward(prisma: PrismaClient, awardId: string) {
  const award = await prisma.award.findUnique({
    where: { id: awardId },
    include: { grants: { orderBy: { grantedAt: 'desc' } } },
  });
  if (!award) throw new HttpError(404, 'AWARD_NOT_FOUND', 'Award was not found');
  return award;
}

function awardEventPayload(grant: {
  id: string;
  awardId: string;
  profileId: string;
  title: string;
  year: number;
  issuer: string | null;
  note: string | null;
}) {
  return {
    grantId: grant.id,
    awardId: grant.awardId,
    profileId: grant.profileId,
    title: grant.title,
    year: grant.year,
    ...(grant.issuer ? { issuer: grant.issuer } : {}),
    ...(grant.note ? { note: grant.note } : {}),
  };
}

/** Grants an award to a published Studio designer and emits `spotlight.award.granted`. */
export async function grantAward(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  awardId: string,
  input: GrantAwardInput,
) {
  const award = await prisma.award.findUnique({ where: { id: awardId } });
  if (!award || !award.active) {
    throw new HttpError(404, 'AWARD_NOT_FOUND', 'Award was not found or is inactive');
  }
  await requirePublicDesigner(input.profileId);

  const year = input.year ?? new Date().getFullYear();
  const existing = await prisma.awardGrant.findFirst({
    where: { awardId, profileId: input.profileId, year, status: 'granted' },
  });
  if (existing) {
    throw new HttpError(409, 'AWARD_ALREADY_GRANTED', 'This award has already been granted to the designer for that year', {
      grantId: existing.id,
    });
  }

  return prisma.$transaction(async (tx) => {
    const grant = await tx.awardGrant.create({
      data: {
        awardId: award.id,
        profileId: input.profileId,
        title: input.title ?? award.title,
        year,
        issuer: award.issuer,
        note: input.note ?? null,
        status: 'granted',
        grantedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'award_grant',
      aggregateId: grant.id,
      eventType: DOMAIN_EVENT_TYPES.awardGranted,
      payload: awardEventPayload(grant),
    });
    return grant;
  });
}

/** Revokes a granted award and emits `spotlight.award.revoked` so Studio removes the honor. */
export async function revokeAwardGrant(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  awardId: string,
  grantId: string,
) {
  return prisma.$transaction(async (tx) => {
    const grant = await tx.awardGrant.findFirst({ where: { id: grantId, awardId } });
    if (!grant) throw new HttpError(404, 'AWARD_GRANT_NOT_FOUND', 'Award grant was not found');
    if (grant.status === 'revoked') return grant;
    const updated = await tx.awardGrant.update({
      where: { id: grant.id },
      data: {
        status: 'revoked',
        revokedAt: new Date(),
        revokedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'award_grant',
      aggregateId: updated.id,
      eventType: DOMAIN_EVENT_TYPES.awardRevoked,
      payload: awardEventPayload(updated),
    });
    return updated;
  });
}
