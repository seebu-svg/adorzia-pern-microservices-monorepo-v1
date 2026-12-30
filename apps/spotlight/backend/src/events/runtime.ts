import type { PrismaClient } from '#prisma-client';

import { logger } from '../infrastructure/logger.js';
import { publishDueFeatures } from '../modules/features/application/featureService.js';
import type { EventConsumerHandle } from './consumer.js';
import { startOutboxRelay } from './outboxRelay.js';
import { createEventPublisher } from './publisher.js';
import { startSpotlightConsumer } from './spotlightConsumer.js';

export interface SpotlightRuntimeHandle {
  stop(): Promise<void>;
}

/**
 * Starts background workers for the Spotlight backend:
 * - transactional outbox relay (publishes features, awards and placements),
 * - RabbitMQ domain event consumer keeping features in sync with Studio withdrawals,
 * - scheduled editorial feature releaser.
 */
export function startSpotlightRuntime(prisma: PrismaClient): SpotlightRuntimeHandle {
  const publisher = createEventPublisher();
  const stopRelay = startOutboxRelay(prisma, publisher, 2000);

  const schedulerTimer = setInterval(() => {
    void publishDueFeatures(prisma)
      .then(({ published }) => {
        if (published > 0) logger.info({ published }, 'scheduled editorial features published');
      })
      .catch((error: unknown) => {
        logger.warn(
          { err: error instanceof Error ? error.message : String(error) },
          'scheduled feature release tick failed',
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
      consumer = await startSpotlightConsumer(prisma);
      logger.info('spotlight domain event consumer started');
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : String(error) },
        'spotlight event consumer failed to start; retrying',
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
