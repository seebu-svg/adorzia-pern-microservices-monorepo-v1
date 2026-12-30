import { DOMAIN_EVENT_TYPES, type creditSubmittedPayloadSchema } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import type { CreditConfirmationDecisionInput } from '../presentation/creditConfirmation.validators.js';

type CreditSubmittedPayload = ReturnType<typeof creditSubmittedPayloadSchema.parse>;

/**
 * Creates a brand-side confirmation request for a Studio credit that names this brand.
 * Credits without a brand association are verified by Admin directly.
 */
export async function ingestCreditSubmission(
  prisma: PrismaClient,
  payload: CreditSubmittedPayload,
  sourceEventId?: string,
): Promise<{ id: string; created: boolean } | null> {
  const brandOrgId = payload.brandOrgId;
  if (!brandOrgId) return null;

  const existing = await prisma.creditConfirmationRequest.findUnique({
    where: { creditId: payload.creditId },
  });
  if (existing) {
    // A resubmission after a decline reopens confirmation; confirmed decisions stand.
    const reopened = existing.status === 'declined';
    await prisma.creditConfirmationRequest.update({
      where: { id: existing.id },
      data: {
        creditCode: payload.creditCode ?? existing.creditCode,
        profileId: payload.profileId ?? existing.profileId,
        title: payload.title ?? existing.title,
        brandOrgId,
        brandName: payload.brandName ?? existing.brandName,
        ...(sourceEventId ? { sourceEventId } : {}),
        ...(reopened ? { status: 'pending', decidedAt: null, decidedBySubject: null } : {}),
      },
    });
    return { id: existing.id, created: false };
  }

  const created = await prisma.creditConfirmationRequest.create({
    data: {
      creditId: payload.creditId,
      creditCode: payload.creditCode ?? null,
      profileId: payload.profileId ?? null,
      title: payload.title ?? null,
      brandOrgId,
      brandName: payload.brandName ?? null,
      summary: payload.title
        ? `${payload.brandName ?? 'Brand'} credit confirmation for "${payload.title}"`
        : 'Brand credit confirmation request',
      status: 'pending',
      sourceEventId: sourceEventId ?? null,
    },
    select: { id: true },
  });
  return { id: created.id, created: true };
}

export async function listCreditConfirmations(
  prisma: PrismaClient,
  brandOrgId: string,
  page: PageRequest,
  filters: { status?: string },
) {
  const where: Prisma.CreditConfirmationRequestWhereInput = {
    brandOrgId,
    ...(filters.status ? { status: filters.status as never } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.creditConfirmationRequest.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
      include: { confirmations: { orderBy: { createdAt: 'desc' }, take: 1 } },
    }),
    prisma.creditConfirmationRequest.count({ where }),
  ]);
  return { items, total };
}

export async function getCreditConfirmation(prisma: PrismaClient, brandOrgId: string, requestId: string) {
  const request = await prisma.creditConfirmationRequest.findFirst({
    where: { id: requestId, brandOrgId },
    include: { confirmations: { orderBy: { createdAt: 'desc' } } },
  });
  if (!request) {
    throw new HttpError(404, 'CREDIT_CONFIRMATION_NOT_FOUND', 'Credit confirmation request was not found');
  }
  return request;
}

/** Records the brand decision and emits `brands.credit.confirmed|declined` for Studio. */
export async function decideCreditConfirmation(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  brandOrgId: string,
  requestId: string,
  input: CreditConfirmationDecisionInput,
) {
  return prisma.$transaction(async (tx) => {
    const request = await tx.creditConfirmationRequest.findFirst({
      where: { id: requestId, brandOrgId },
    });
    if (!request) {
      throw new HttpError(404, 'CREDIT_CONFIRMATION_NOT_FOUND', 'Credit confirmation request was not found');
    }
    if (input.decisionRef) {
      const existing = await tx.creditConfirmation.findUnique({
        where: { decisionRef: input.decisionRef },
      });
      if (existing) {
        if (existing.requestId !== request.id) {
          throw new HttpError(409, 'DECISION_REF_CONFLICT', 'decisionRef is already used by another request');
        }
        return { request, confirmation: existing, replay: true };
      }
    }
    if (request.status !== 'pending') {
      throw new HttpError(409, 'CREDIT_CONFIRMATION_ALREADY_DECIDED', 'Credit confirmation has already been decided', {
        status: request.status,
      });
    }

    const decisionRef = input.decisionRef ?? `adc_${crypto.randomUUID()}`;
    const now = new Date();
    const confirmation = await tx.creditConfirmation.create({
      data: {
        requestId: request.id,
        creditId: request.creditId,
        brandOrgId: request.brandOrgId,
        decision: input.decision,
        note: input.note ?? null,
        decisionRef,
        decidedBySubject: user.subject,
      },
    });
    const updated = await tx.creditConfirmationRequest.update({
      where: { id: request.id },
      data: {
        status: input.decision,
        decidedAt: now,
        decidedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'credit_confirmation_request',
      aggregateId: updated.id,
      eventType:
        input.decision === 'confirmed'
          ? DOMAIN_EVENT_TYPES.creditConfirmed
          : DOMAIN_EVENT_TYPES.creditDeclined,
      payload: {
        creditId: updated.creditId,
        brandOrgId: updated.brandOrgId,
        decision: input.decision,
        decisionRef,
        ...(input.note !== undefined ? { note: input.note } : {}),
      },
    });
    return { request: updated, confirmation, replay: false };
  });
}
