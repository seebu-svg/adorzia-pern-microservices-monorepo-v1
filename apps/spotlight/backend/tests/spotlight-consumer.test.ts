import type { PrismaClient } from '#prisma-client';
import { DOMAIN_EVENT_TYPES, type EventEnvelope } from '@adorzia/event-contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/events/consumer.js', () => ({ startEventConsumer: vi.fn() }));
vi.mock('../src/modules/features/application/featureService.js', () => ({
  unpublishFeaturesForPublication: vi.fn(async () => 2),
}));

import { handleSpotlightDomainEvent } from '../src/events/spotlightConsumer.js';
import { unpublishFeaturesForPublication } from '../src/modules/features/application/featureService.js';

function envelope(type: string, payload: Record<string, unknown>): EventEnvelope {
  return {
    id: `evt-spotlight-${type}`,
    type,
    version: 1,
    source: 'studio',
    timestamp: new Date().toISOString(),
    correlationId: 'corr-1',
    payload,
  };
}

const prisma = {} as PrismaClient;

beforeEach(() => {
  vi.mocked(unpublishFeaturesForPublication).mockClear();
});

describe('spotlight consumer: publication withdrawal', () => {
  it('unpublishes editorial features when a publication is unpublished', async () => {
    await handleSpotlightDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationUnpublished, { publicationId: 'pub-1', state: 'unpublished' }),
    );
    expect(unpublishFeaturesForPublication).toHaveBeenCalledWith(prisma, 'pub-1');
  });

  it('unpublishes editorial features when a publication is taken down', async () => {
    await handleSpotlightDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationTakenDown, { publicationId: 'pub-2', state: 'taken_down' }),
    );
    expect(unpublishFeaturesForPublication).toHaveBeenCalledWith(prisma, 'pub-2');
  });

  it('ignores unrelated studio events', async () => {
    await handleSpotlightDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationPublished, { publicationId: 'pub-3', state: 'published' }),
    );
    expect(unpublishFeaturesForPublication).not.toHaveBeenCalled();
  });
});
