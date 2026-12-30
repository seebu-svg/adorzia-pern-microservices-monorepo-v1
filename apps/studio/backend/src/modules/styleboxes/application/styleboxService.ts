import type {
  Prisma,
  PrismaClient,
  StyleBox,
  StyleBoxResult,
  StyleBoxSubmission,
} from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';

import { enqueueOutbox, type OutboxTransaction } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import type { CreateStyleboxSubmissionInput } from '../presentation/stylebox.validators.js';

function serializeStyleBox(stylebox: StyleBox) {
  return {
    id: stylebox.id,
    slug: stylebox.slug,
    title: stylebox.title,
    category: stylebox.category,
    difficulty: stylebox.difficulty,
    brief: stylebox.brief,
    referenceMaterial: stylebox.referenceMaterial,
    evaluationCriteria: stylebox.evaluationCriteria,
    passingScore: stylebox.passingScore,
    creditsAwarded: stylebox.creditsAwarded,
    status: stylebox.status,
    opensAt: stylebox.opensAt,
    closesAt: stylebox.closesAt,
  };
}

function serializeSubmission(
  submission: StyleBoxSubmission & { result?: StyleBoxResult | null },
) {
  return {
    id: submission.id,
    styleboxId: submission.styleboxId,
    profileId: submission.profileId,
    title: submission.title,
    status: submission.status,
    attemptNo: submission.attemptNo,
    submittedAt: submission.submittedAt,
    evaluatedAt: submission.evaluatedAt,
    createdAt: submission.createdAt,
    updatedAt: submission.updatedAt,
    result: submission.result
      ? {
          score: submission.result.score,
          passed: submission.result.passed,
          placement: submission.result.placement,
          creditsAwarded: submission.result.creditsAwarded,
          feedback: submission.result.feedback,
          evaluatedAt: submission.result.evaluatedAt,
        }
      : null,
  };
}

async function findVisibleStyleBox(prisma: PrismaClient, idOrSlug: string): Promise<StyleBox> {
  const stylebox = await prisma.styleBox.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      status: { in: ['open', 'closing', 'closed'] },
    },
  });
  if (!stylebox) throw new HttpError(404, 'STYLEBOX_NOT_FOUND', 'StyleBox was not found');
  return stylebox;
}

export async function listStyleBoxes(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: { skip: number; take: number },
) {
  await ensureOwnedProfile(prisma, user);
  const where: Prisma.StyleBoxWhereInput = { status: { in: ['open', 'closing', 'closed'] } };
  const [total, rows] = await Promise.all([
    prisma.styleBox.count({ where }),
    prisma.styleBox.findMany({
      where,
      orderBy: [{ status: 'asc' }, { closesAt: 'asc' }, { createdAt: 'desc' }],
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeStyleBox), total };
}

export async function getStyleBox(prisma: PrismaClient, user: AuthenticatedUser, idOrSlug: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  const stylebox = await findVisibleStyleBox(prisma, idOrSlug);
  const submissions = await prisma.styleBoxSubmission.findMany({
    where: { styleboxId: stylebox.id, profileId: profile.id },
    include: { result: true },
    orderBy: { attemptNo: 'desc' },
  });
  return {
    ...serializeStyleBox(stylebox),
    mySubmissions: submissions.map(serializeSubmission),
  };
}

export async function listMySubmissions(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  styleboxId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const stylebox = await prisma.styleBox.findFirst({
    where: { OR: [{ id: styleboxId }, { slug: styleboxId }], status: { in: ['open', 'closing', 'closed'] } },
    select: { id: true },
  });
  if (!stylebox) throw new HttpError(404, 'STYLEBOX_NOT_FOUND', 'StyleBox was not found');
  const submissions = await prisma.styleBoxSubmission.findMany({
    where: { styleboxId: stylebox.id, profileId: profile.id },
    include: { result: true },
    orderBy: { attemptNo: 'desc' },
  });
  return submissions.map(serializeSubmission);
}

export async function createStyleboxSubmission(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  styleboxId: string,
  input: CreateStyleboxSubmissionInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const stylebox = await prisma.styleBox.findUnique({ where: { id: styleboxId } });
  if (!stylebox) throw new HttpError(404, 'STYLEBOX_NOT_FOUND', 'StyleBox was not found');
  if (stylebox.status !== 'open' && stylebox.status !== 'closing') {
    throw new HttpError(409, 'STYLEBOX_NOT_OPEN', 'StyleBox is not accepting submissions');
  }
  if (stylebox.closesAt && stylebox.closesAt.getTime() <= Date.now()) {
    throw new HttpError(409, 'STYLEBOX_CLOSED', 'StyleBox submission window has closed');
  }
  const latest = await prisma.styleBoxSubmission.findFirst({
    where: { styleboxId: stylebox.id, profileId: profile.id },
    orderBy: { attemptNo: 'desc' },
    select: { attemptNo: true, status: true },
  });
  if (latest && !['withdrawn', 'evaluated'].includes(latest.status)) {
    throw new HttpError(409, 'STYLEBOX_ACTIVE_SUBMISSION', 'An existing submission is still active for this StyleBox', {
      attemptNo: latest.attemptNo,
      status: latest.status,
    });
  }
  const attemptNo = (latest?.attemptNo ?? 0) + 1;
  const created = await prisma.styleBoxSubmission.create({
    data: {
      styleboxId: stylebox.id,
      profileId: profile.id,
      title: input.title ?? null,
      attemptNo,
      status: 'draft',
      content: (input.content ?? undefined) as Prisma.InputJsonValue | undefined,
    },
    include: { result: true },
  });
  return serializeSubmission(created);
}

export async function submitStyleboxSubmission(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  submissionId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const submission = await prisma.styleBoxSubmission.findFirst({
    where: { id: submissionId, profileId: profile.id },
    include: { stylebox: true },
  });
  if (!submission) throw new HttpError(404, 'SUBMISSION_NOT_FOUND', 'Submission was not found');
  if (submission.status !== 'draft' && submission.status !== 'in_progress') {
    throw new HttpError(409, 'SUBMISSION_NOT_SUBMITTABLE', 'Submission cannot be submitted from its current state', {
      status: submission.status,
    });
  }
  if (submission.stylebox.status !== 'open' && submission.stylebox.status !== 'closing') {
    throw new HttpError(409, 'STYLEBOX_NOT_OPEN', 'StyleBox is not accepting submissions');
  }
  if (submission.stylebox.closesAt && submission.stylebox.closesAt.getTime() <= Date.now()) {
    throw new HttpError(409, 'STYLEBOX_CLOSED', 'StyleBox submission window has closed');
  }
  const updated = await prisma.styleBoxSubmission.update({
    where: { id: submission.id },
    data: { status: 'submitted', submittedAt: new Date() },
    include: { result: true },
  });
  return serializeSubmission(updated);
}

// ---------------------------------------------------------------------------
// Evaluation + rank recomputation (used by admin/seed evaluation flows)
// ---------------------------------------------------------------------------

export interface RecordStyleBoxResultInput {
  submissionId: string;
  score: number;
  passed: boolean;
  placement: 'winner' | 'finalist' | 'shortlisted' | 'not_placed';
  creditsAwarded: number;
  reviewerSubject?: string;
  feedback?: string;
}

/** Records an evaluation result, appends Style Credits once and recomputes the designer rank. */
export async function recordStyleBoxResult(
  prisma: PrismaClient,
  input: RecordStyleBoxResultInput,
): Promise<{ resultId: string; profileId: string } | null> {
  const submission = await prisma.styleBoxSubmission.findUnique({
    where: { id: input.submissionId },
    include: { result: true, stylebox: true },
  });
  if (!submission || submission.result) return null;
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    const result = await tx.styleBoxResult.create({
      data: {
        submissionId: submission.id,
        styleboxId: submission.styleboxId,
        profileId: submission.profileId,
        score: input.score,
        passed: input.passed,
        placement: input.placement,
        creditsAwarded: input.creditsAwarded,
        reviewerSubject: input.reviewerSubject ?? null,
        feedback: input.feedback ?? null,
        evaluatedAt: now,
      },
    });
    await tx.styleBoxSubmission.update({
      where: { id: submission.id },
      data: { status: 'evaluated', evaluatedAt: now },
    });
    if (input.creditsAwarded > 0) {
      await tx.styleCreditLedger.create({
        data: {
          profileId: submission.profileId,
          delta: input.creditsAwarded,
          sourceType: 'stylebox',
          sourceId: result.id,
          reason: `StyleBox ${submission.stylebox.slug} result`,
        },
      });
    }
  });

  return { resultId: submission.id, profileId: submission.profileId };
}

/** Writes an outbox event for rank changes without requiring rank service imports. */
export async function emitRankChanged(
  tx: OutboxTransaction,
  input: {
    profileId: string;
    rankId: string | null;
    rankTitle: string | null;
    totalStyleCredits: number;
    publicOptIn: boolean;
    version: number;
    catalogPublic: boolean;
  },
): Promise<void> {
  await enqueueOutbox(tx, {
    aggregateType: 'rank',
    aggregateId: input.profileId,
    aggregateVersion: input.version,
    eventType: 'studio.rank.changed',
    payload: {
      profileId: input.profileId,
      rankId: input.rankId ?? undefined,
      rankTitle: input.rankTitle ?? undefined,
      totalStyleCredits: input.totalStyleCredits,
      publicOptIn: input.publicOptIn,
    },
    ...(input.catalogPublic
      ? { catalogEntity: { entityType: 'rank', state: 'changed', version: input.version } }
      : {}),
  });
}
