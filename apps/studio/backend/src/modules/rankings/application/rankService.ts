import type { Prisma, DesignerRankState, PrismaClient, RankDefinition } from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';

import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import { emitRankChanged } from '../../styleboxes/application/styleboxService.js';

type RankStateWithRank = DesignerRankState & { rank: RankDefinition | null };

function serializeRankState(state: RankStateWithRank, publicRankOptIn: boolean) {
  return {
    profileId: state.profileId,
    publicRankOptIn,
    totalStyleCredits: state.totalStyleCredits,
    approvedStyleboxes: state.approvedStyleboxes,
    hardOrInsaneCompletions: state.hardOrInsaneCompletions,
    insaneCompletions: state.insaneCompletions,
    failedAttempts: state.failedAttempts,
    rank: state.rank
      ? {
          id: state.rank.id,
          title: state.rank.title,
          ordinal: state.rank.ordinal,
          minStyleCredits: state.rank.minStyleCredits,
        }
      : null,
    achievedAt: state.achievedAt,
    computedAt: state.computedAt,
    version: state.version,
  };
}

/**
 * Recomputes a designer's Style Credits totals and rank from the ledger/results.
 * Emits `studio.rank.changed` when values change (or forced).
 */
export async function recomputeRankForProfile(
  prisma: PrismaClient,
  profileId: string,
  triggerResultId?: string,
): Promise<RankStateWithRank> {
  const profile = await prisma.designerProfile.findUnique({ where: { id: profileId } });
  if (!profile) throw new HttpError(404, 'PROFILE_NOT_FOUND', 'Designer profile was not found');

  const [ledger, results] = await Promise.all([
    prisma.styleCreditLedger.aggregate({ where: { profileId }, _sum: { delta: true } }),
    prisma.styleBoxResult.findMany({
      where: { profileId },
      include: { stylebox: { select: { difficulty: true } } },
    }),
  ]);
  const totalStyleCredits = ledger._sum.delta ?? 0;
  const passed = results.filter((row) => row.passed);
  const approvedCounts: Record<string, number> = { easy: 0, medium: 0, hard: 0, insane: 0 };
  for (const row of passed) {
    const difficulty = row.stylebox.difficulty;
    approvedCounts[difficulty] = (approvedCounts[difficulty] ?? 0) + 1;
  }
  const approvedStyleboxes = passed.length;
  const hardOrInsaneCompletions = passed.filter(
    (row) => row.stylebox.difficulty === 'hard' || row.stylebox.difficulty === 'insane',
  ).length;
  const insaneCompletions = passed.filter((row) => row.stylebox.difficulty === 'insane').length;
  const failedAttempts = results.filter((row) => !row.passed).length;

  const nextRank = await prisma.rankDefinition.findFirst({
    where: { active: true, minStyleCredits: { lte: totalStyleCredits } },
    orderBy: { minStyleCredits: 'desc' },
  });
  const existing = await prisma.designerRankState.findUnique({ where: { profileId } });
  const now = new Date();
  const rankChanged = !existing || existing.rankId !== (nextRank?.id ?? null);

  const updated = await prisma.$transaction(async (tx) => {
    const state = await tx.designerRankState.upsert({
      where: { profileId },
      create: {
        profileId,
        rankId: nextRank?.id ?? null,
        totalStyleCredits,
        approvedStyleboxes,
        hardOrInsaneCompletions,
        insaneCompletions,
        approvedCounts: approvedCounts as Prisma.InputJsonValue,
        failedAttempts,
        achievedAt: now,
        computedAt: now,
        version: 1,
      },
      update: {
        rankId: nextRank?.id ?? null,
        totalStyleCredits,
        approvedStyleboxes,
        hardOrInsaneCompletions,
        insaneCompletions,
        approvedCounts: approvedCounts as Prisma.InputJsonValue,
        failedAttempts,
        computedAt: now,
        version: { increment: 1 },
        ...(rankChanged ? { achievedAt: now } : {}),
      },
      include: { rank: true },
    });
    if (nextRank && rankChanged) {
      await tx.rankHistory.create({
        data: {
          profileId,
          rankId: nextRank.id,
          triggerResultId: triggerResultId ?? null,
        },
      });
    }
    await emitRankChanged(tx, {
      profileId,
      rankId: nextRank?.id ?? null,
      rankTitle: nextRank?.title ?? null,
      totalStyleCredits,
      publicOptIn: profile.publicRankOptIn,
      version: state.version,
      catalogPublic:
        profile.profileVisibility === 'public' &&
        !profile.deletedAt &&
        profile.verificationStatus !== 'suspended',
    });
    return state;
  });

  return updated;
}

export async function getMyRank(prisma: PrismaClient, user: AuthenticatedUser) {
  const profile = await ensureOwnedProfile(prisma, user);
  let state = await prisma.designerRankState.findUnique({
    where: { profileId: profile.id },
    include: { rank: true },
  });
  if (!state) {
    state = await recomputeRankForProfile(prisma, profile.id);
  }
  const history = await prisma.rankHistory.findMany({
    where: { profileId: profile.id },
    include: { rank: true },
    orderBy: { achievedAt: 'desc' },
    take: 20,
  });
  return {
    ...serializeRankState(state, profile.publicRankOptIn),
    history: history.map((row) => ({
      id: row.id,
      rankId: row.rankId,
      rankTitle: row.rank.title,
      achievedAt: row.achievedAt,
    })),
  };
}

export async function setRankOptIn(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicRankOptIn: boolean,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const updatedProfile = await prisma.designerProfile.update({
    where: { id: profile.id },
    data: { publicRankOptIn },
  });
  const state = await recomputeRankForProfile(prisma, updatedProfile.id);
  return serializeRankState(state, updatedProfile.publicRankOptIn);
}

export async function getLeaderboard(prisma: PrismaClient, page: PageRequest) {
  const where: Prisma.DesignerRankStateWhereInput = {
    profile: {
      profileVisibility: 'public',
      publicRankOptIn: true,
      deletedAt: null,
      verificationStatus: { not: 'suspended' },
    },
  };
  const [total, rows] = await Promise.all([
    prisma.designerRankState.count({ where }),
    prisma.designerRankState.findMany({
      where,
      include: {
        rank: true,
        profile: {
          select: {
            id: true,
            publicSlug: true,
            displayName: true,
            studioName: true,
            country: true,
          },
        },
      },
      orderBy: [{ totalStyleCredits: 'desc' }, { computedAt: 'asc' }],
      skip: page.skip,
      take: page.take,
    }),
  ]);
  const items = rows.map((row, index) => ({
    position: page.skip + index + 1,
    profileId: row.profile.id,
    slug: row.profile.publicSlug,
    displayName: row.profile.displayName,
    studioName: row.profile.studioName,
    country: row.profile.country,
    totalStyleCredits: row.totalStyleCredits,
    approvedStyleboxes: row.approvedStyleboxes,
    rankTitle: row.rank?.title ?? null,
    achievedAt: row.achievedAt,
  }));
  return { items, total };
}
