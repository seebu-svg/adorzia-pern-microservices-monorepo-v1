import type { PrismaClient } from '#prisma-client';

import { bumpPublicCacheVersion } from '../../../infrastructure/cache/publicCache.js';
import { logger } from '../../../infrastructure/logger.js';
import {
  observeCatalogSync,
  recordCatalogReconcile,
} from '../../../middleware/metrics.js';
import { removeProjectionRow, upsertProjectionSnapshot } from './projectionService.js';
import {
  StudioUnavailableError,
  fetchCatalogChanges,
  fetchCatalogSnapshot,
  isCatalogEntityType,
  type CatalogEntityType,
} from './studioClient.js';

const SYNC_STATE_NAME = 'studio-catalog';
const DEFAULT_MAX_PAGES = 20;
const PAGE_SIZE = 100;

const REMOVED_STATES = new Set([
  'removed',
  'revoked',
  'disputed',
  'unpublished',
  'taken_down',
  'withdrawn',
  'deleted',
  'archived',
  'private',
  'draft',
  'suspended',
  'rejected',
  'unlisted',
]);

export interface ReconcileResult {
  processed: number;
  changed: number;
  exhausted: boolean;
  cursor: string | null;
}

function encodeCursor(seq: number): string {
  return Buffer.from(`seq:${seq}`, 'utf8').toString('base64url');
}

/**
 * Incremental reconciliation against Studio's catalog change feed.
 * Re-pulls each changed entity's snapshot (or removes it when no longer public),
 * repairs drift, advances the opaque cursor and bumps the public cache version.
 */
export async function reconcileCatalog(
  prisma: PrismaClient,
  options: { maxPages?: number } = {},
): Promise<ReconcileResult> {
  const maxPages = options.maxPages ?? DEFAULT_MAX_PAGES;
  const state = await prisma.catalogSyncState.upsert({
    where: { name: SYNC_STATE_NAME },
    create: { name: SYNC_STATE_NAME },
    update: {},
  });
  let cursor: string | undefined = state.cursor ?? undefined;
  let processed = 0;
  let changed = 0;
  let failures = 0;
  let exhausted = false;

  for (let pageIndex = 0; pageIndex < maxPages; pageIndex += 1) {
    const page = await fetchCatalogChanges(cursor, PAGE_SIZE);
    for (const change of page.changes) {
      if (!isCatalogEntityType(change.entityType)) continue;
      processed += 1;
      const entityType: CatalogEntityType = change.entityType;
      try {
        if (REMOVED_STATES.has(change.state)) {
          const applied = await prisma.$transaction(async (tx) => {
            const outcome = await removeProjectionRow(tx, entityType, change.entityId, change.sourceVersion);
            return outcome === 'removed';
          });
          if (applied) changed += 1;
        } else {
          const snapshot = await fetchCatalogSnapshot(entityType, change.entityId);
          const applied = await prisma.$transaction(async (tx) => {
            if (snapshot) {
              await upsertProjectionSnapshot(tx, entityType, change.entityId, snapshot, change.sourceVersion);
              return true;
            }
            const outcome = await removeProjectionRow(tx, entityType, change.entityId, change.sourceVersion);
            return outcome === 'removed';
          });
          if (applied) changed += 1;
        }
      } catch (error) {
        if (error instanceof StudioUnavailableError) throw error;
        failures += 1;
        logger.warn(
          {
            entityType,
            entityId: change.entityId,
            err: error instanceof Error ? error.message : String(error),
          },
          'catalog reconciliation failed for change',
        );
      }
    }

    const last = page.changes[page.changes.length - 1];
    const nextCursor = page.nextCursor ?? (last ? encodeCursor(last.seq) : (cursor ?? null));
    cursor = nextCursor ?? undefined;
    exhausted = page.nextCursor === null;
    const syncedAt = new Date();
    await prisma.catalogSyncState.update({
      where: { name: SYNC_STATE_NAME },
      data: {
        cursor: cursor ?? null,
        lastEventAt: syncedAt,
        ...(exhausted ? { lastFullSyncAt: syncedAt } : {}),
      },
    });
    observeCatalogSync({
      lastEventAt: syncedAt,
      lastFullSyncAt: exhausted ? syncedAt : (state.lastFullSyncAt ?? null),
    });
    if (exhausted) break;
  }

  recordCatalogReconcile({ processed, changed, failures });
  if (changed > 0) await bumpPublicCacheVersion();
  return { processed, changed, exhausted, cursor: cursor ?? null };
}
