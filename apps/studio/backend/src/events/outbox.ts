import type { Prisma } from '#prisma-client';
import { parseEventPayload, type CatalogEntityType } from '@adorzia/event-contracts';

export type OutboxTransaction = Prisma.TransactionClient;

export interface EnqueueOutboxInput {
  aggregateType: string;
  aggregateId: string;
  aggregateVersion?: number;
  eventType: string;
  payload: Record<string, unknown>;
  correlationId?: string;
  /** When set, records a public catalog change marker for reconciliation. */
  catalogEntity?: {
    entityType: CatalogEntityType;
    state?: string;
    version?: number;
  };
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
  const row = await tx.outboxEvent.create({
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

  if (input.catalogEntity) {
    const version = input.catalogEntity.version ?? input.aggregateVersion ?? 1;
    await tx.catalogChange.create({
      data: {
        entityType: input.catalogEntity.entityType,
        entityId: input.aggregateId,
        state: input.catalogEntity.state ?? 'changed',
        sourceVersion: version,
      },
    });
  }

  return row;
}
