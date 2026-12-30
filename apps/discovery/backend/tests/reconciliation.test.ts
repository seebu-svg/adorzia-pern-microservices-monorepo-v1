import type { PrismaClient } from '#prisma-client';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/infrastructure/cache/publicCache.js', () => ({
  bumpPublicCacheVersion: vi.fn(async () => 2),
  getPublicCacheVersion: vi.fn(async () => '1'),
  cachedPublic: vi.fn(),
}));
vi.mock('../src/modules/catalog/application/projectionService.js', () => ({
  upsertProjectionSnapshot: vi.fn(async () => undefined),
  removeProjectionRow: vi.fn(async () => 'removed'),
}));
vi.mock('../src/modules/catalog/application/studioClient.js', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    fetchCatalogChanges: vi.fn(),
    fetchCatalogSnapshot: vi.fn(),
  };
});

import { bumpPublicCacheVersion } from '../src/infrastructure/cache/publicCache.js';
import {
  removeProjectionRow,
  upsertProjectionSnapshot,
} from '../src/modules/catalog/application/projectionService.js';
import { reconcileCatalog } from '../src/modules/catalog/application/reconciliationService.js';
import {
  StudioUnavailableError,
  fetchCatalogChanges,
  fetchCatalogSnapshot,
  type StudioCatalogChange,
} from '../src/modules/catalog/application/studioClient.js';

function change(overrides: Partial<StudioCatalogChange>): StudioCatalogChange {
  return {
    seq: 1,
    entityType: 'designer',
    entityId: 'p1',
    state: 'public',
    sourceVersion: 1,
    occurredAt: new Date().toISOString(),
    ...overrides,
  };
}

function cursorFor(seq: number): string {
  return Buffer.from(`seq:${seq}`, 'utf8').toString('base64url');
}

function fakePrisma(): {
  prisma: PrismaClient;
  updateState: ReturnType<typeof vi.fn>;
  transaction: ReturnType<typeof vi.fn>;
} {
  const updateState = vi.fn(async () => ({}));
  const transaction = vi.fn(async (handler: (tx: unknown) => Promise<unknown>) => handler({}));
  const prisma = {
    catalogSyncState: {
      upsert: vi.fn(async () => ({ cursor: null })),
      update: updateState,
    },
    $transaction: transaction,
  } as unknown as PrismaClient;
  return { prisma, updateState, transaction };
}

beforeEach(() => {
  vi.mocked(fetchCatalogChanges).mockReset();
  vi.mocked(fetchCatalogSnapshot).mockReset();
  vi.mocked(upsertProjectionSnapshot).mockClear();
  vi.mocked(removeProjectionRow).mockClear();
  vi.mocked(bumpPublicCacheVersion).mockClear();
});

describe('discovery catalog reconciliation', () => {
  it('replays the change feed: removes unpublished rows, syncs public ones and skips unknown entities', async () => {
    vi.mocked(fetchCatalogChanges).mockResolvedValueOnce({
      changes: [
        change({ seq: 1, entityType: 'designer', entityId: 'p1', state: 'unpublished' }),
        change({ seq: 2, entityType: 'design', entityId: 'd1', state: 'public', sourceVersion: 5 }),
        change({ seq: 3, entityType: 'widget', entityId: 'w1', state: 'public' }),
      ],
      nextCursor: null,
    });
    vi.mocked(fetchCatalogSnapshot).mockResolvedValue({ id: 'd1', title: 'Gown' });
    const { prisma, updateState, transaction } = fakePrisma();

    const result = await reconcileCatalog(prisma);

    expect(fetchCatalogChanges).toHaveBeenCalledWith(undefined, 100);
    expect(removeProjectionRow).toHaveBeenCalledWith(expect.anything(), 'designer', 'p1', 1);
    expect(fetchCatalogSnapshot).toHaveBeenCalledWith('design', 'd1');
    expect(upsertProjectionSnapshot).toHaveBeenCalledWith(
      expect.anything(),
      'design',
      'd1',
      { id: 'd1', title: 'Gown' },
      5,
    );
    expect(transaction).toHaveBeenCalledTimes(2);
    expect(result).toMatchObject({ processed: 2, changed: 2, exhausted: true, cursor: cursorFor(3) });
    expect(updateState).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { name: 'studio-catalog' },
        data: expect.objectContaining({ cursor: cursorFor(3), lastFullSyncAt: expect.any(Date) }),
      }),
    );
    expect(bumpPublicCacheVersion).toHaveBeenCalledOnce();
  });

  it('removes a projection when Studio no longer exposes a public snapshot', async () => {
    vi.mocked(fetchCatalogChanges).mockResolvedValueOnce({
      changes: [change({ seq: 7, entityType: 'publication', entityId: 'pub1', state: 'published' })],
      nextCursor: null,
    });
    vi.mocked(fetchCatalogSnapshot).mockResolvedValue(null);
    const { prisma } = fakePrisma();

    const result = await reconcileCatalog(prisma);

    expect(upsertProjectionSnapshot).not.toHaveBeenCalled();
    expect(removeProjectionRow).toHaveBeenCalledWith(expect.anything(), 'publication', 'pub1', 1);
    expect(result.changed).toBe(1);
  });

  it('does not bump the cache when the feed is empty', async () => {
    vi.mocked(fetchCatalogChanges).mockResolvedValueOnce({ changes: [], nextCursor: null });
    const { prisma } = fakePrisma();

    const result = await reconcileCatalog(prisma);

    expect(result).toMatchObject({ processed: 0, changed: 0, exhausted: true });
    expect(bumpPublicCacheVersion).not.toHaveBeenCalled();
    expect(fetchCatalogSnapshot).not.toHaveBeenCalled();
  });

  it('propagates StudioUnavailableError so the runtime can retry later', async () => {
    vi.mocked(fetchCatalogChanges).mockRejectedValueOnce(new StudioUnavailableError('connection refused'));
    const { prisma } = fakePrisma();

    await expect(reconcileCatalog(prisma)).rejects.toBeInstanceOf(StudioUnavailableError);
  });

  it('follows nextCursor across pages until the feed is exhausted', async () => {
    vi.mocked(fetchCatalogChanges)
      .mockResolvedValueOnce({
        changes: [change({ seq: 10, entityType: 'designer', entityId: 'p1', state: 'unpublished' })],
        nextCursor: cursorFor(10),
      })
      .mockResolvedValueOnce({
        changes: [change({ seq: 11, entityType: 'designer', entityId: 'p2', state: 'unpublished' })],
        nextCursor: null,
      });
    const { prisma } = fakePrisma();

    const result = await reconcileCatalog(prisma);

    expect(fetchCatalogChanges).toHaveBeenNthCalledWith(1, undefined, 100);
    expect(fetchCatalogChanges).toHaveBeenNthCalledWith(2, cursorFor(10), 100);
    expect(result).toMatchObject({ processed: 2, changed: 2, exhausted: true, cursor: cursorFor(11) });
  });
});
