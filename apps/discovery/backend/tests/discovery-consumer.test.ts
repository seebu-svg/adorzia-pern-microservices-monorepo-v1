import type { PrismaClient } from '#prisma-client';
import { DOMAIN_EVENT_TYPES, type EventEnvelope } from '@adorzia/event-contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/events/consumer.js', () => ({ startEventConsumer: vi.fn() }));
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
  return { ...actual, fetchCatalogSnapshot: vi.fn(async () => ({ id: 'snapshot' })) };
});

import { bumpPublicCacheVersion } from '../src/infrastructure/cache/publicCache.js';
import {
  handleDiscoveryDomainEvent,
  resolveProjectionChange,
} from '../src/events/discoveryConsumer.js';
import {
  removeProjectionRow,
  upsertProjectionSnapshot,
} from '../src/modules/catalog/application/projectionService.js';
import { fetchCatalogSnapshot } from '../src/modules/catalog/application/studioClient.js';

function envelope(type: string, payload: Record<string, unknown>, aggregateVersion = 2): EventEnvelope {
  return {
    id: `evt-${type}`,
    type,
    version: 1,
    source: 'studio',
    timestamp: new Date().toISOString(),
    correlationId: 'corr-1',
    aggregateVersion,
    payload,
  };
}

function fakePrisma(tx: Record<string, unknown> = {}): {
  prisma: PrismaClient;
  tx: Record<string, unknown>;
} {
  const fullTx = {
    inboxEvent: { createMany: vi.fn(async () => ({ count: 1 })) },
    ...tx,
  };
  const prisma = {
    $transaction: vi.fn(async (handler: (client: unknown) => Promise<unknown>) => handler(fullTx)),
  } as unknown as PrismaClient;
  return { prisma, tx: fullTx };
}

beforeEach(() => {
  vi.mocked(removeProjectionRow).mockClear();
  vi.mocked(upsertProjectionSnapshot).mockClear();
  vi.mocked(fetchCatalogSnapshot).mockClear();
  vi.mocked(bumpPublicCacheVersion).mockClear();
});

describe('Studio event to projection change mapping', () => {
  it('maps a non-public profile update to removal', () => {
    const change = resolveProjectionChange(
      envelope(DOMAIN_EVENT_TYPES.profileUpdated, { profileId: 'p1', state: 'private' }),
    );
    expect(change).toEqual({ entityType: 'designer', entityId: 'p1', action: 'remove' });
  });

  it('maps public design visibility to sync and private to removal', () => {
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.designChanged, { designId: 'd1', visibility: 'public' }),
      ),
    ).toEqual({ entityType: 'design', entityId: 'd1', action: 'sync' });
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.designChanged, { designId: 'd1', visibility: 'private' }),
      ),
    ).toEqual({ entityType: 'design', entityId: 'd1', action: 'remove' });
  });

  it('removes publications on takedown and credits on dispute/revocation', () => {
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.publicationTakenDown, { publicationId: 'pub1', state: 'taken_down' }),
      ),
    ).toEqual({ entityType: 'publication', entityId: 'pub1', action: 'remove' });
    expect(
      resolveProjectionChange(envelope(DOMAIN_EVENT_TYPES.creditDisputed, { creditId: 'c1', state: 'disputed' })),
    ).toEqual({ entityType: 'credit', entityId: 'c1', action: 'remove' });
    expect(
      resolveProjectionChange(envelope(DOMAIN_EVENT_TYPES.creditRevoked, { creditId: 'c1', state: 'revoked' })),
    ).toEqual({ entityType: 'credit', entityId: 'c1', action: 'remove' });
  });

  it('syncs passports only for verified/active states', () => {
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.passportIssued, {
          passportCode: 'DDP-1',
          passportScope: 'design',
          state: 'verified',
        }),
      ),
    ).toEqual({ entityType: 'passport', entityId: 'DDP-1', action: 'sync' });
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.passportIssued, {
          passportCode: 'DDP-2',
          passportScope: 'design',
          state: 'pending_verification',
        }),
      ),
    ).toEqual({ entityType: 'passport', entityId: 'DDP-2', action: 'remove' });
  });

  it('projects achievements only when active and public', () => {
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.achievementAwarded, {
          achievementId: 'a1',
          profileId: 'p1',
          visibility: 'public',
          status: 'active',
        }),
      ),
    ).toEqual({ entityType: 'achievement', entityId: 'a1', action: 'sync' });
    expect(
      resolveProjectionChange(
        envelope(DOMAIN_EVENT_TYPES.achievementAwarded, {
          achievementId: 'a2',
          profileId: 'p1',
          visibility: 'private',
          status: 'active',
        }),
      ),
    ).toEqual({ entityType: 'achievement', entityId: 'a2', action: 'remove' });
  });

  it('ignores unrelated event types', () => {
    expect(resolveProjectionChange(envelope('studio.publication.submitted', { publicationId: 'x' }))).toBeNull();
  });
});

describe('discovery catalog-sync handler', () => {
  it('fetches the Studio snapshot then upserts inside the inbox transaction', async () => {
    const { prisma } = fakePrisma();
    await handleDiscoveryDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.designChanged, { designId: 'd1', visibility: 'public' }, 3),
    );

    expect(fetchCatalogSnapshot).toHaveBeenCalledWith('design', 'd1');
    expect(upsertProjectionSnapshot).toHaveBeenCalledWith(
      expect.anything(),
      'design',
      'd1',
      { id: 'snapshot' },
      3,
    );
    expect(bumpPublicCacheVersion).toHaveBeenCalledOnce();
  });

  it('hard-removes projections and purges cache on takedown', async () => {
    const { prisma } = fakePrisma();
    await handleDiscoveryDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationTakenDown, { publicationId: 'pub1', state: 'taken_down' }, 4),
    );

    expect(fetchCatalogSnapshot).not.toHaveBeenCalled();
    expect(removeProjectionRow).toHaveBeenCalledWith(expect.anything(), 'publication', 'pub1', 4);
    expect(bumpPublicCacheVersion).toHaveBeenCalledOnce();
  });

  it('upserts editorial feature projections from spotlight events', async () => {
    const upsert = vi.fn(async () => ({}));
    const { prisma, tx } = fakePrisma({ editorialFeatureProjection: { upsert } });

    await handleDiscoveryDomainEvent(
      prisma,
      envelope('spotlight.feature.published', {
        featureId: 'f1',
        publicationId: 'pub1',
        title: 'Bridal Lookbook Feature',
        state: 'published',
      }),
    );

    expect(tx.inboxEvent.createMany).toBeDefined();
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { sourceId: 'f1' },
        create: expect.objectContaining({ publicationId: 'pub1', state: 'published' }),
      }),
    );
  });
});
