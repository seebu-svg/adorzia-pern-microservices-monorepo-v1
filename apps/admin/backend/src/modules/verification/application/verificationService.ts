import { hasAnyRole } from '@adorzia/auth';
import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import type { VerificationDecisionInput } from '../presentation/verification.validators.js';

const VERIFICATION_ROLES = ['moderator', 'admin', 'super_admin'];

export interface IngestVerificationCaseInput {
  verificationType: 'designer_identity' | 'design_passport' | 'designer_passport' | 'credit';
  subjectRef: string;
  profileId?: string;
  passportCode?: string;
  title?: string;
  summary?: string;
  evidence?: Record<string, unknown>;
  sourceEventId?: string;
}

const DEFAULT_TITLES: Record<IngestVerificationCaseInput['verificationType'], string> = {
  designer_identity: 'Designer identity verification',
  design_passport: 'Design passport verification',
  designer_passport: 'Designer passport verification',
  credit: 'Creative credit verification',
};

/** Creates a pending verification case from a Studio request event; reuses an open pending case. */
export async function ingestVerificationCase(
  prisma: PrismaClient,
  input: IngestVerificationCaseInput,
): Promise<{ id: string; created: boolean }> {
  const existing = await prisma.verificationCase.findFirst({
    where: {
      verificationType: input.verificationType,
      subjectRef: input.subjectRef,
      status: 'pending',
    },
    select: { id: true },
  });
  if (existing) return { id: existing.id, created: false };

  const created = await prisma.verificationCase.create({
    data: {
      verificationType: input.verificationType,
      subjectRef: input.subjectRef,
      profileId: input.profileId ?? null,
      passportCode: input.passportCode ?? null,
      title: input.title ?? DEFAULT_TITLES[input.verificationType],
      summary: input.summary ?? null,
      status: 'pending',
      sourceEventId: input.sourceEventId ?? null,
      ...(input.evidence
        ? { evidence: input.evidence as unknown as Prisma.InputJsonValue }
        : {}),
    },
    select: { id: true },
  });
  return { id: created.id, created: true };
}

export async function listVerificationCases(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { status?: string; type?: string },
) {
  const where: Prisma.VerificationCaseWhereInput = {
    ...(filters.status ? { status: filters.status as never } : {}),
    ...(filters.type ? { verificationType: filters.type as never } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.verificationCase.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
      include: { decisions: { orderBy: { createdAt: 'desc' }, take: 1 } },
    }),
    prisma.verificationCase.count({ where }),
  ]);
  return { items, total };
}

export async function getVerificationCase(prisma: PrismaClient, caseId: string) {
  const verificationCase = await prisma.verificationCase.findUnique({
    where: { id: caseId },
    include: { decisions: { orderBy: { createdAt: 'desc' } } },
  });
  if (!verificationCase) {
    throw new HttpError(404, 'VERIFICATION_CASE_NOT_FOUND', 'Verification case was not found');
  }
  return verificationCase;
}

/** Records a verification decision and emits `admin.verification.approved|rejected`. */
export async function decideVerificationCase(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  caseId: string,
  input: VerificationDecisionInput,
) {
  if (!hasAnyRole(user, VERIFICATION_ROLES)) {
    throw new HttpError(403, 'FORBIDDEN', 'Caller cannot decide verification cases');
  }
  const result = await prisma.$transaction(async (tx) => {
    const verificationCase = await tx.verificationCase.findUnique({ where: { id: caseId } });
    if (!verificationCase) {
      throw new HttpError(404, 'VERIFICATION_CASE_NOT_FOUND', 'Verification case was not found');
    }
    if (input.decisionRef) {
      const existing = await tx.verificationDecision.findUnique({
        where: { decisionRef: input.decisionRef },
      });
      if (existing) {
        if (existing.caseId !== verificationCase.id) {
          throw new HttpError(409, 'DECISION_REF_CONFLICT', 'decisionRef is already used by another case');
        }
        return { case: verificationCase, decision: existing, replay: true };
      }
    }
    if (verificationCase.status !== 'pending') {
      throw new HttpError(409, 'VERIFICATION_CASE_ALREADY_DECIDED', 'Verification case has already been decided', {
        status: verificationCase.status,
      });
    }

    const decisionRef = input.decisionRef ?? `adv_${crypto.randomUUID()}`;
    const now = new Date();
    const decision = await tx.verificationDecision.create({
      data: {
        caseId: verificationCase.id,
        verificationType: verificationCase.verificationType,
        subjectRef: verificationCase.subjectRef,
        profileId: verificationCase.profileId,
        passportCode: verificationCase.passportCode,
        decision: input.decision,
        note: input.note ?? null,
        decisionRef,
        decidedBySubject: user.subject,
      },
    });
    const updatedCase = await tx.verificationCase.update({
      where: { id: verificationCase.id },
      data: {
        status: input.decision,
        decidedAt: now,
        decidedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'verification_case',
      aggregateId: updatedCase.id,
      eventType:
        input.decision === 'approved'
          ? DOMAIN_EVENT_TYPES.verificationApproved
          : DOMAIN_EVENT_TYPES.verificationRejected,
      payload: {
        verificationType: updatedCase.verificationType,
        subjectRef: updatedCase.subjectRef,
        decisionRef,
        ...(updatedCase.profileId ? { profileId: updatedCase.profileId } : {}),
        ...(updatedCase.passportCode ? { passportCode: updatedCase.passportCode } : {}),
        ...(input.note !== undefined ? { note: input.note } : {}),
        decidedBySubject: user.subject,
      },
    });
    await tx.auditLog.create({
      data: {
        actorSubject: user.subject,
        action: `verification.${input.decision}`,
        entityType: 'verification_case',
        entityId: updatedCase.id,
        metadata: {
          verificationType: updatedCase.verificationType,
          subjectRef: updatedCase.subjectRef,
          decisionRef,
        },
      },
    });
    return { case: updatedCase, decision, replay: false };
  });
  return result;
}
