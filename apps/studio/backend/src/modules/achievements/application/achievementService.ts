import type { AchievementDefinition, DesignerAchievement, PrismaClient } from '#prisma-client';
import { enqueueOutbox } from '../../../events/outbox.js';
import type { AuthenticatedUser } from '@adorzia/types';

import { HttpError } from '../../../utils/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';

type AchievementWithDefinition = DesignerAchievement & { definition: AchievementDefinition | null };

export function serializeOwnerAchievement(row: AchievementWithDefinition) {
  return {
    id: row.id,
    profileId: row.profileId,
    definitionId: row.definitionId,
    code: row.definition?.code ?? null,
    title: row.title,
    issuer: row.issuer,
    kind: row.kind,
    detail: row.detail,
    awardedAt: row.awardedAt,
    visibility: row.visibility,
    status: row.status,
    sourceService: row.sourceService,
  };
}

export async function listAchievements(prisma: PrismaClient, user: AuthenticatedUser) {
  const profile = await ensureOwnedProfile(prisma, user);
  const rows = await prisma.designerAchievement.findMany({
    where: { profileId: profile.id },
    include: { definition: true },
    orderBy: [{ awardedAt: 'desc' }, { createdAt: 'desc' }],
  });
  return rows.map(serializeOwnerAchievement);
}

export async function setAchievementVisibility(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  achievementId: string,
  visibility: 'private' | 'public',
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.designerAchievement.findFirst({
    where: { id: achievementId, profileId: profile.id },
  });
  if (!existing) throw new HttpError(404, 'ACHIEVEMENT_NOT_FOUND', 'Achievement was not found');
  if (existing.status === 'revoked') {
    throw new HttpError(409, 'ACHIEVEMENT_REVOKED', 'Revoked achievements cannot change visibility');
  }

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.designerAchievement.update({
      where: { id: existing.id },
      data: { visibility },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'achievement',
      aggregateId: next.id,
      eventType: 'studio.achievement.awarded',
      payload: {
        achievementId: next.id,
        profileId: profile.id,
        visibility,
        status: 'active',
        title: next.title,
      },
      catalogEntity: { entityType: 'achievement', state: visibility },
    });
    return next;
  });
  const loaded = await prisma.designerAchievement.findUniqueOrThrow({
    where: { id: updated.id },
    include: { definition: true },
  });
  return serializeOwnerAchievement(loaded);
}

// ---------------------------------------------------------------------------
// Spotlight-sourced honors (called from Studio's event consumer)
// ---------------------------------------------------------------------------

export interface SpotlightAchievementInput {
  sourceEventId: string;
  profileId: string;
  title: string;
  issuer: string;
  kind: 'rank' | 'curator' | 'finalist' | 'spotlight' | 'certification' | 'credit' | 'milestone';
  detail?: string;
  visibility: 'private' | 'public';
  awardedAt?: Date;
}

/** Stores a read-only Spotlight-issued honor on the designer's profile (idempotent by event id). */
export async function upsertSpotlightAchievement(
  prisma: PrismaClient,
  input: SpotlightAchievementInput,
): Promise<boolean> {
  const profile = await prisma.designerProfile.findUnique({
    where: { id: input.profileId },
    select: { id: true },
  });
  if (!profile) return false;

  const existing = await prisma.designerAchievement.findUnique({
    where: {
      sourceService_sourceEventId: { sourceService: 'spotlight', sourceEventId: input.sourceEventId },
    },
  });
  if (existing) return true;

  await prisma.$transaction(async (tx) => {
    const created = await tx.designerAchievement.create({
      data: {
        profileId: input.profileId,
        title: input.title,
        issuer: input.issuer,
        kind: input.kind,
        detail: input.detail ?? null,
        awardedAt: input.awardedAt ?? new Date(),
        visibility: input.visibility,
        status: 'active',
        sourceService: 'spotlight',
        sourceEventId: input.sourceEventId,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'achievement',
      aggregateId: created.id,
      eventType: 'studio.achievement.awarded',
      payload: {
        achievementId: created.id,
        profileId: input.profileId,
        visibility: input.visibility,
        status: 'active',
        title: created.title,
      },
      catalogEntity: { entityType: 'achievement', state: input.visibility },
    });
  });
  return true;
}

export async function revokeSpotlightAchievement(
  prisma: PrismaClient,
  sourceEventId: string,
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.designerAchievement.findUnique({
      where: { sourceService_sourceEventId: { sourceService: 'spotlight', sourceEventId } },
    });
    if (!existing) return false;
    if (existing.status === 'revoked') return true;
    const next = await tx.designerAchievement.update({
      where: { id: existing.id },
      data: { status: 'revoked' },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'achievement',
      aggregateId: next.id,
      eventType: 'studio.achievement.revoked',
      payload: {
        achievementId: next.id,
        profileId: next.profileId,
        visibility: next.visibility,
        status: 'revoked',
        title: next.title,
      },
      catalogEntity: { entityType: 'achievement', state: 'revoked' },
    });
    return true;
  });
}
