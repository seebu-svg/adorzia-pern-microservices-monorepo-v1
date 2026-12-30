import type { Prisma, PrismaClient } from '#prisma-client';

export type InboxTransaction = Prisma.TransactionClient;

/**
 * Runs an event handler at most once per (consumer, eventId).
 *
 * The inbox row is inserted in the same transaction as the handler's state change:
 * a duplicate delivery hits the primary-key conflict and is skipped together with
 * the business effect, so retries and redeliveries are safe.
 */
export async function processInboxEvent(
  prisma: PrismaClient,
  consumer: string,
  eventId: string,
  handler: (tx: InboxTransaction) => Promise<void>,
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.inboxEvent.createMany({
      data: [{ consumer, eventId }],
      skipDuplicates: true,
    });
    if (claimed.count === 0) return false;
    await handler(tx);
    return true;
  });
}

/** Durable idempotency store backed by the service's inbox table. */
export function createInboxIdempotencyStore(
  prisma: PrismaClient,
  consumer: string,
): { has(key: string): Promise<boolean>; remember(key: string): Promise<void> } {
  return {
    async has(key) {
      const row = await prisma.inboxEvent.findUnique({
        where: { consumer_eventId: { consumer, eventId: key } },
        select: { eventId: true },
      });
      return row !== null;
    },
    async remember(key) {
      await prisma.inboxEvent
        .createMany({ data: [{ consumer, eventId: key }], skipDuplicates: true })
        .catch(() => undefined);
    },
  };
}
