import { createHash } from 'node:crypto';

import { hasAnyRole } from '@adorzia/auth';
import { DOMAIN_EVENT_TYPES, publicationSubmittedPayloadSchema } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { fetchStudioInternal } from '../../../infrastructure/serviceClient.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import type { ReviewDecisionInput } from '../presentation/review.validators.js';

type PublicationSubmittedPayload = ReturnType<typeof publicationSubmittedPayloadSchema.parse>;

const EDITORIAL_ROLES = ['moderator', 'admin', 'super_admin'];
const ADMINISTRATIVE_ROLES = ['admin', 'super_admin'];

const ADMIN_GATES = ['editorial', 'administrative'] as const;

interface StudioReviewPackage {
  id: string;
  slug: string;
  title: string;
  kind: string;
  description: string | null;
  tags: string[];
  brandOrgId: string | null;
  coverImageUrl: string | null;
  status: string;
  currentRevision: number;
  submittedAt: string | null;
  profile: { id: string; publicSlug: string; displayName: string; verificationStatus: string };
  collection: {
    id: string;
    slug: string;
    name: string;
    season: string | null;
    year: number | null;
  } | null;
  designs: Record<string, unknown>[];
  attributions: { name: string; role: string; creditLabel: string; publicCredit: boolean }[];
  gates: { gate: string; required: boolean; state: string }[];
}

function stableRef(prefix: string, seed: string): string {
  return `${prefix}_${createHash('sha256').update(seed).digest('hex').slice(0, 24)}`;
}

async function fetchReviewPackage(publicationId: string): Promise<StudioReviewPackage> {
  return fetchStudioInternal<StudioReviewPackage>(
    `/internal/v1/publications/${encodeURIComponent(publicationId)}/review-package`,
  );
}

/**
 * Creates (or refreshes) Admin review tasks for a submitted publication revision.
 * Editorial and administrative gates are owned by Admin; brand gates live in Brands.
 */
export async function ingestPublicationSubmission(
  prisma: PrismaClient,
  payload: PublicationSubmittedPayload,
  sourceEventId?: string,
): Promise<{ created: number; refreshed: number }> {
  const parsed = publicationSubmittedPayloadSchema.parse(payload);
  const reviewPackage = await fetchReviewPackage(parsed.publicationId);
  const requiredGates = new Set(
    parsed.gates.filter((gate) => gate.required).map((gate) => gate.gate),
  );
  // Always ensure editorial and administrative gates exist for a submitted revision.
  requiredGates.add('editorial');
  requiredGates.add('administrative');

  let created = 0;
  let refreshed = 0;
  await prisma.$transaction(async (tx) => {
    for (const gate of ADMIN_GATES) {
      if (!requiredGates.has(gate)) continue;
      const existing = await tx.publicationReviewTask.findUnique({
        where: {
          publicationId_revision_gate: {
            publicationId: parsed.publicationId,
            revision: parsed.revision,
            gate,
          },
        },
      });
      if (existing) {
        await tx.publicationReviewTask.update({
          where: { id: existing.id },
          data: {
            title: reviewPackage.title,
            slug: reviewPackage.slug,
            designerName: reviewPackage.profile.displayName,
            brandOrgId: reviewPackage.brandOrgId,
            reviewPackage: reviewPackage as unknown as Prisma.InputJsonValue,
          },
        });
        refreshed += 1;
        continue;
      }
      await tx.publicationReviewTask.create({
        data: {
          publicationId: parsed.publicationId,
          revision: parsed.revision,
          gate,
          status: 'pending',
          title: reviewPackage.title,
          slug: reviewPackage.slug,
          designerName: reviewPackage.profile.displayName,
          brandOrgId: reviewPackage.brandOrgId,
          reviewPackage: reviewPackage as unknown as Prisma.InputJsonValue,
          sourceEventId: sourceEventId ? `${sourceEventId}:${gate}` : null,
        },
      });
      created += 1;
    }
  });
  return { created, refreshed };
}

export async function listReviewTasks(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { status?: string; gate?: string },
) {
  const where: Prisma.PublicationReviewTaskWhereInput = {
    ...(filters.status ? { status: filters.status as never } : {}),
    ...(filters.gate ? { gate: filters.gate as never } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.publicationReviewTask.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
      include: { decisions: { orderBy: { createdAt: 'desc' }, take: 1 } },
    }),
    prisma.publicationReviewTask.count({ where }),
  ]);
  return { items, total };
}

export async function getReviewTask(prisma: PrismaClient, taskId: string) {
  const task = await prisma.publicationReviewTask.findUnique({
    where: { id: taskId },
    include: { decisions: { orderBy: { createdAt: 'desc' } } },
  });
  if (!task) throw new HttpError(404, 'REVIEW_TASK_NOT_FOUND', 'Publication review task was not found');
  return task;
}

function assertGateDecisionAllowed(user: AuthenticatedUser, gate: 'editorial' | 'administrative'): void {
  const allowed =
    gate === 'administrative'
      ? hasAnyRole(user, ADMINISTRATIVE_ROLES)
      : hasAnyRole(user, EDITORIAL_ROLES);
  if (!allowed) {
    throw new HttpError(403, 'FORBIDDEN', `Caller cannot decide the ${gate} gate`, { gate });
  }
}

const DECISION_TO_STATUS = {
  approve: 'approved',
  request_changes: 'changes_requested',
  reject: 'rejected',
} as const;

/** Records an Admin gate decision and emits `admin.publication.gate-decided` for Studio. */
export async function decideReviewTask(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  taskId: string,
  input: ReviewDecisionInput,
) {
  const result = await prisma.$transaction(async (tx) => {
    const task = await tx.publicationReviewTask.findUnique({ where: { id: taskId } });
    if (!task) {
      throw new HttpError(404, 'REVIEW_TASK_NOT_FOUND', 'Publication review task was not found');
    }
    assertGateDecisionAllowed(user, task.gate);

    if (input.decisionRef) {
      const existing = await tx.publicationDecision.findUnique({
        where: { decisionRef: input.decisionRef },
      });
      if (existing) {
        if (existing.taskId !== task.id) {
          throw new HttpError(409, 'DECISION_REF_CONFLICT', 'decisionRef is already used by another task');
        }
        return { task, decision: existing, replay: true };
      }
    }

    if (task.status !== 'pending' && task.status !== 'in_progress') {
      throw new HttpError(409, 'REVIEW_TASK_ALREADY_DECIDED', 'Review task has already been decided', {
        status: task.status,
      });
    }

    const decisionRef = input.decisionRef ?? `adr_${crypto.randomUUID()}`;
    const now = new Date();
    const decision = await tx.publicationDecision.create({
      data: {
        taskId: task.id,
        publicationId: task.publicationId,
        revision: task.revision,
        gate: task.gate,
        decision: input.decision,
        note: input.note ?? null,
        decisionRef,
        decidedBySubject: user.subject,
      },
    });
    const updatedTask = await tx.publicationReviewTask.update({
      where: { id: task.id },
      data: {
        status: DECISION_TO_STATUS[input.decision],
        decidedAt: now,
        decidedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'publication_review_task',
      aggregateId: updatedTask.id,
      aggregateVersion: updatedTask.revision,
      eventType: DOMAIN_EVENT_TYPES.publicationGateDecided,
      payload: {
        publicationId: task.publicationId,
        revision: task.revision,
        gate: task.gate,
        decision: input.decision,
        decisionRef,
        ...(input.note !== undefined ? { note: input.note } : {}),
        decidedBySubject: user.subject,
      },
    });
    await tx.auditLog.create({
      data: {
        actorSubject: user.subject,
        action: 'publication_gate.decided',
        entityType: 'publication',
        entityId: task.publicationId,
        metadata: {
          taskId: task.id,
          revision: task.revision,
          gate: task.gate,
          decision: input.decision,
          decisionRef,
        },
      },
    });
    return { task: updatedTask, decision, replay: false };
  });
  return result;
}

export { stableRef };
export type { StudioReviewPackage };
