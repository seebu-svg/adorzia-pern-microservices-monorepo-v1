import type { PrismaClient } from '#prisma-client';

import { logger } from '../infrastructure/logger.js';
import { startAdminConsumer } from './adminConsumer.js';
import type { EventConsumerHandle } from './consumer.js';
import { startOutboxRelay } from './outboxRelay.js';
import { createEventPublisher } from './publisher.js';

export interface AdminRuntimeHandle {
  stop(): Promise<void>;
}

/**
 * Starts background workers for the Admin backend:
 * - transactional outbox relay (publishes gate/verification/takedown events),
 * - RabbitMQ domain event consumer syncing review and verification cases from Studio.
 */
export function startAdminRuntime(prisma: PrismaClient): AdminRuntimeHandle {
  const publisher = createEventPublisher();
  const stopRelay = startOutboxRelay(prisma, publisher, 2000);

  let consumer: EventConsumerHandle | null = null;
  let stopped = false;
  let retryTimer: NodeJS.Timeout | null = null;

  const connectConsumer = async (): Promise<void> => {
    if (stopped) return;
    try {
      consumer = await startAdminConsumer(prisma);
      logger.info('admin domain event consumer started');
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : String(error) },
        'admin event consumer failed to start; retrying',
      );
      retryTimer = setTimeout(() => {
        void connectConsumer();
      }, 10_000);
      retryTimer.unref();
    }
  };
  void connectConsumer();

  return {
    async stop() {
      stopped = true;
      stopRelay();
      if (retryTimer) clearTimeout(retryTimer);
      if (consumer) await consumer.close().catch(() => undefined);
    },
  };
}
