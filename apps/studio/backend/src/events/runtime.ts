import type { PrismaClient } from '#prisma-client';

import { logger } from '../infrastructure/logger.js';
import { publishDuePublications } from '../modules/publications/application/publicationWorkflow.js';
import { createEventPublisher } from './publisher.js';
import { startOutboxRelay } from './outboxRelay.js';
import { startStudioConsumer } from './studioConsumer.js';
import type { EventConsumerHandle } from './consumer.js';

export interface StudioRuntimeHandle {
  stop(): Promise<void>;
}

/**
 * Starts background workers for the Studio backend:
 * - transactional outbox relay (publishes domain events),
 * - RabbitMQ domain event consumer with retry/DLQ and durable inbox dedupe,
 * - scheduled publication releaser.
 */
export function startStudioRuntime(prisma: PrismaClient): StudioRuntimeHandle {
  const publisher = createEventPublisher();
  const stopRelay = startOutboxRelay(prisma, publisher, 2000);

  const schedulerTimer = setInterval(() => {
    void publishDuePublications(prisma)
      .then(({ published }) => {
        if (published > 0) logger.info({ published }, 'scheduled publications released');
      })
      .catch((error: unknown) => {
        logger.warn(
          { err: error instanceof Error ? error.message : String(error) },
          'scheduled publication release tick failed',
        );
      });
  }, 30_000);
  schedulerTimer.unref();

  let consumer: EventConsumerHandle | null = null;
  let stopped = false;
  let retryTimer: NodeJS.Timeout | null = null;

  const connectConsumer = async (): Promise<void> => {
    if (stopped) return;
    try {
      consumer = await startStudioConsumer(prisma);
      logger.info('studio domain event consumer started');
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : String(error) },
        'studio event consumer failed to start; retrying',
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
      clearInterval(schedulerTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (consumer) await consumer.close().catch(() => undefined);
    },
  };
}
