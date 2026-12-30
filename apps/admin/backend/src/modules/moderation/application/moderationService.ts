import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import type { TakedownInput } from '../presentation/moderation.validators.js';

/** Orders a moderation takedown and emits `admin.moderation.takedown-ordered` for Studio/Discovery. */
export async function orderTakedown(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: TakedownInput,
) {
  return prisma.$transaction(async (tx) => {
    if (input.decisionRef) {
      const existing = await tx.moderationAction.findUnique({
        where: { decisionRef: input.decisionRef },
      });
      if (existing) {
        const sameTarget =
          existing.entityType === input.entityType && existing.entityId === input.entityId;
        if (!sameTarget) {
          throw new HttpError(409, 'DECISION_REF_CONFLICT', 'decisionRef is already used for another action');
        }
        return { action: existing, replay: true };
      }
    }

    const decisionRef = input.decisionRef ?? `adk_${crypto.randomUUID()}`;
    const action = await tx.moderationAction.create({
      data: {
        entityType: input.entityType,
        entityId: input.entityId,
        reason: input.reason,
        decisionRef,
        issuedBySubject: user.subject,
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'moderation_action',
      aggregateId: action.id,
      eventType: DOMAIN_EVENT_TYPES.moderationTakedownOrdered,
      payload: {
        entityType: input.entityType,
        entityId: input.entityId,
        reason: input.reason,
        decisionRef,
      },
    });
    await tx.auditLog.create({
      data: {
        actorSubject: user.subject,
        action: 'moderation.takedown_ordered',
        entityType: input.entityType,
        entityId: input.entityId,
        metadata: { decisionRef, reason: input.reason },
      },
    });
    return { action, replay: false };
  });
}

export async function listTakedowns(prisma: PrismaClient, page: PageRequest) {
  const [items, total] = await Promise.all([
    prisma.moderationAction.findMany({
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.moderationAction.count(),
  ]);
  return { items, total };
}
