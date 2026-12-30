import type { PrismaClient } from '#prisma-client';
import { DOMAIN_EVENT_TYPES, type EventEnvelope } from '@adorzia/event-contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/events/consumer.js', () => ({ startEventConsumer: vi.fn() }));
vi.mock('../src/modules/brandConfirmations/application/creditConfirmationService.js', () => ({
  ingestCreditSubmission: vi.fn(async () => ({ created: true })),
}));
vi.mock('../src/modules/brandSignoffs/application/publicationSignoffService.js', () => ({
  ingestPublicationSubmission: vi.fn(async () => ({ created: true })),
}));

import { handleBrandsDomainEvent } from '../src/events/brandsConsumer.js';
import { ingestCreditSubmission } from '../src/modules/brandConfirmations/application/creditConfirmationService.js';
import { ingestPublicationSubmission } from '../src/modules/brandSignoffs/application/publicationSignoffService.js';

function envelope(type: string, payload: Record<string, unknown>): EventEnvelope {
  return {
    id: `evt-brands-${type}`,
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
  vi.mocked(ingestCreditSubmission).mockClear();
  vi.mocked(ingestPublicationSubmission).mockClear();
});

describe('brands consumer: studio submissions', () => {
  it('creates a credit confirmation request when the credit references a brand', async () => {
    await handleBrandsDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.creditSubmitted, {
        creditId: 'credit-1',
        profileId: 'profile-1',
        brandOrgId: 'brand-1',
        title: 'Botanical Narratives',
      }),
    );
    expect(ingestCreditSubmission).toHaveBeenCalledOnce();
    expect(vi.mocked(ingestCreditSubmission).mock.calls[0]?.[1]).toMatchObject({
      creditId: 'credit-1',
      brandOrgId: 'brand-1',
    });
  });

  it('ignores credits without a brand association (admin handles them directly)', async () => {
    await handleBrandsDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.creditSubmitted, {
        creditId: 'credit-2',
        profileId: 'profile-1',
        brandOrgId: null,
      }),
    );
    expect(ingestCreditSubmission).not.toHaveBeenCalled();
  });

  it('creates publication sign-off requests only for brand-gated publications', async () => {
    await handleBrandsDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationSubmitted, {
        publicationId: 'pub-1',
        profileId: 'profile-1',
        revision: 2,
        brandOrgId: 'brand-1',
        gates: [{ gate: 'brand', required: true }],
      }),
    );
    expect(ingestPublicationSubmission).toHaveBeenCalledOnce();

    await handleBrandsDomainEvent(
      prisma,
      envelope(DOMAIN_EVENT_TYPES.publicationSubmitted, {
        publicationId: 'pub-2',
        profileId: 'profile-1',
        revision: 1,
        brandOrgId: null,
        gates: [{ gate: 'editorial', required: true }],
      }),
    );
    expect(ingestPublicationSubmission).toHaveBeenCalledOnce();
  });
});
