import type { PrismaClient } from '#prisma-client';

import { logger } from '../infrastructure/logger.js';
import { startBrandsConsumer } from './brandsConsumer.js';
import type { EventConsumerHandle } from './consumer.js';
import { startOutboxRelay } from './outboxRelay.js';
import { createEventPublisher } from './publisher.js';

export interface BrandsRuntimeHandle {
  stop(): Promise<void>;
}

/**
 * Starts background workers for the Brands backend:
 * - transactional outbox relay (publishes confirmation/sign-off decisions),
 * - RabbitMQ domain event consumer syncing brand tasks from Studio submissions.
 */
export function startBrandsRuntime(prisma: PrismaClient): BrandsRuntimeHandle {
  const publisher = createEventPublisher();
  const stopRelay = startOutboxRelay(prisma, publisher, 2000);

  let consumer: EventConsumerHandle | null = null;
  let stopped = false;
  let retryTimer: NodeJS.Timeout | null = null;

  const connectConsumer = async (): Promise<void> => {
    if (stopped) return;
    try {
      consumer = await startBrandsConsumer(prisma);
      logger.info('brands domain event consumer started');
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : String(error) },
        'brands event consumer failed to start; retrying',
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
