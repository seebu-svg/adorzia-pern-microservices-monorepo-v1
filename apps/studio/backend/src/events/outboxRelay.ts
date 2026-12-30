import type { PrismaClient } from '#prisma-client';

import { SERVICE } from '../config/service.js';
import { logger } from '../infrastructure/logger.js';
import { observeOutboxBacklog, recordOutboxRelay } from '../middleware/metrics.js';
import type { EventPublisher } from './publisher.js';

const MAX_ATTEMPTS = 10;

export interface RelayResult {
  processed: number;
  published: number;
  failed: number;
}

/** Samples backlog gauges from the outbox table; never breaks event delivery. */
async function sampleOutboxBacklog(
  prisma: PrismaClient,
  now: Date,
): Promise<void> {
  try {
    const [pending, failed, oldest] = await Promise.all([
      prisma.outboxEvent.count({ where: { status: 'pending' } }),
      prisma.outboxEvent.count({ where: { status: 'failed' } }),
      prisma.outboxEvent.findFirst({
        where: { status: { in: ['pending', 'failed'] } },
        orderBy: { occurredAt: 'asc' },
        select: { occurredAt: true },
      }),
    ]);
    observeOutboxBacklog({
      pending,
      failed,
      oldestPendingAt: oldest?.occurredAt ?? null,
      now,
    });
  } catch {
    // Observability sampling is best-effort.
  }
}

/**
 * Publishes pending outbox rows in occurrence order. Failed deliveries are retried
 * with bounded exponential backoff; exhausted rows are marked `failed` for alerting.
 */
export async function relayOutboxBatch(
  prisma: PrismaClient,
  publisher: EventPublisher,
  limit = 50,
): Promise<RelayResult> {
  const now = new Date();
  const rows = await prisma.outboxEvent.findMany({
    where: { status: { in: ['pending', 'failed'] }, nextAttemptAt: { lte: now } },
    orderBy: { occurredAt: 'asc' },
    take: limit,
  });

  let published = 0;
  let failed = 0;
  for (const row of rows) {
    try {
      await publisher.publish({
        id: row.id,
        type: row.eventType,
        version: row.eventVersion,
        source: SERVICE.name,
        payload: row.payload as Record<string, unknown>,
        correlationId: row.correlationId,
        timestamp: row.occurredAt.toISOString(),
        aggregateVersion: row.aggregateVersion,
      });
      await prisma.outboxEvent.update({
        where: { id: row.id },
        data: {
          status: 'published',
          publishedAt: new Date(),
          attempts: row.attempts + 1,
        },
      });
      published += 1;
    } catch (error) {
      const attempts = row.attempts + 1;
      const backoffMs = Math.min(60_000, 1000 * 2 ** Math.min(attempts, 6));
      await prisma.outboxEvent
        .update({
          where: { id: row.id },
          data: {
            attempts,
            status: attempts >= MAX_ATTEMPTS ? 'failed' : 'pending',
            nextAttemptAt: new Date(Date.now() + backoffMs),
          },
        })
        .catch(() => undefined);
      failed += 1;
      logger.warn(
        {
          outboxId: row.id,
          eventType: row.eventType,
          attempts,
          err: error instanceof Error ? error.message : String(error),
        },
        'outbox publish failed',
      );
    }
  }
  recordOutboxRelay({ published, failed });
  await sampleOutboxBacklog(prisma, new Date());
  return { processed: rows.length, published, failed };
}

/** Starts the periodic outbox relay loop. Returns a stop function. */
export function startOutboxRelay(
  prisma: PrismaClient,
  publisher: EventPublisher,
  intervalMs = 2000,
): () => void {
  let running = false;
  const timer = setInterval(() => {
    if (running) return;
    running = true;
    relayOutboxBatch(prisma, publisher)
      .catch((error: unknown) => {
        logger.warn(
          { err: error instanceof Error ? error.message : String(error) },
          'outbox relay tick failed',
        );
      })
      .finally(() => {
        running = false;
      });
  }, intervalMs);
  timer.unref();
  return () => clearInterval(timer);
}
