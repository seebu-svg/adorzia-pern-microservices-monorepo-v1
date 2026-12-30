import type { PrismaClient } from '#prisma-client';

import { env } from '../config/env.js';
import { logger } from '../infrastructure/logger.js';
import { observeCatalogSync } from '../middleware/metrics.js';
import { reconcileCatalog } from '../modules/catalog/application/reconciliationService.js';
import type { EventConsumerHandle } from './consumer.js';
import { startDiscoveryConsumer } from './discoveryConsumer.js';
import { startOutboxRelay } from './outboxRelay.js';
import { createEventPublisher } from './publisher.js';

export interface DiscoveryRuntimeHandle {
  stop(): Promise<void>;
}

/**
 * Starts background workers for the Discovery backend:
 * - transactional outbox relay (publishes attribution reports to Admin),
 * - RabbitMQ catalog-sync consumer projecting Studio/Spotlight events,
 * - periodic incremental reconciliation against Studio's catalog change feed.
 */
export function startDiscoveryRuntime(prisma: PrismaClient): DiscoveryRuntimeHandle {
  const publisher = createEventPublisher();
  const stopRelay = startOutboxRelay(prisma, publisher, 2000);

  let reconciling = false;
  const runReconcile = (): void => {
    if (reconciling) return;
    reconciling = true;
    void reconcileCatalog(prisma)
      .then((result) => {
        if (result.processed > 0 || result.changed > 0) {
          logger.info({ ...result }, 'catalog reconciliation completed');
        }
      })
      .catch((error: unknown) => {
        logger.warn(
          { err: error instanceof Error ? error.message : String(error) },
          'catalog reconciliation tick failed',
        );
      })
      .finally(() => {
        reconciling = false;
      });
  };

  const reconcileTimer = setInterval(runReconcile, env.CATALOG_RECONCILE_INTERVAL_MS);
  reconcileTimer.unref();

  // Keep sync lag gauges fresh even between reconciliation ticks.
  const sampleSyncLag = (): void => {
    void prisma.catalogSyncState
      .findUnique({
        where: { name: 'studio-catalog' },
        select: { lastEventAt: true, lastFullSyncAt: true },
      })
      .then((state) =>
        observeCatalogSync({
          lastEventAt: state?.lastEventAt ?? null,
          lastFullSyncAt: state?.lastFullSyncAt ?? null,
        }),
      )
      .catch(() => undefined);
  };
  sampleSyncLag();
  const syncLagTimer = setInterval(sampleSyncLag, 15_000);
  syncLagTimer.unref();
  // Bootstrap projections shortly after boot to pick up any catalog state missed while down.
  const bootstrapTimer = setTimeout(runReconcile, 3000);
  bootstrapTimer.unref();

  let consumer: EventConsumerHandle | null = null;
  let stopped = false;
  let retryTimer: NodeJS.Timeout | null = null;

  const connectConsumer = async (): Promise<void> => {
    if (stopped) return;
    try {
      consumer = await startDiscoveryConsumer(prisma);
      logger.info('discovery catalog-sync consumer started');
    } catch (error) {
      logger.warn(
        { err: error instanceof Error ? error.message : String(error) },
        'discovery event consumer failed to start; retrying',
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
      clearInterval(reconcileTimer);
      clearInterval(syncLagTimer);
      clearTimeout(bootstrapTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (consumer) await consumer.close().catch(() => undefined);
    },
  };
}
