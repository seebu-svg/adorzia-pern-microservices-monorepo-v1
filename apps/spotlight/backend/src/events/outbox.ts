import type { Prisma } from '#prisma-client';
import { parseEventPayload } from '@adorzia/event-contracts';

export type OutboxTransaction = Prisma.TransactionClient;

export interface EnqueueOutboxInput {
  aggregateType: string;
  aggregateId: string;
  aggregateVersion?: number;
  eventType: string;
  payload: Record<string, unknown>;
  correlationId?: string;
}

/**
 * Persists an event in the transactional outbox. Must be called inside the same
 * database transaction as the aggregate write so domain state and events commit atomically.
 */
export async function enqueueOutbox(
  tx: OutboxTransaction,
  input: EnqueueOutboxInput,
): Promise<{ id: string; eventType: string }> {
  const validatedPayload = parseEventPayload(input.eventType, input.payload);
  return tx.outboxEvent.create({
    data: {
      aggregateType: input.aggregateType,
      aggregateId: input.aggregateId,
      aggregateVersion: input.aggregateVersion ?? 1,
      eventType: input.eventType,
      payload: validatedPayload as Prisma.InputJsonValue,
      correlationId: input.correlationId ?? crypto.randomUUID(),
    },
    select: { id: true, eventType: true },
  });
}
