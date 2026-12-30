import type { PrismaClient } from '#prisma-client';
import {
  DOMAIN_EVENT_TYPES,
  creditSubmittedPayloadSchema,
  publicationSubmittedPayloadSchema,
  queueNameFor,
  type EventEnvelope,
} from '@adorzia/event-contracts';

import { logger } from '../infrastructure/logger.js';
import { ingestCreditSubmission } from '../modules/brandConfirmations/application/creditConfirmationService.js';
import { ingestPublicationSubmission } from '../modules/brandSignoffs/application/publicationSignoffService.js';
import { startEventConsumer, type EventConsumerHandle } from './consumer.js';
import { createInboxIdempotencyStore } from './inbox.js';

const CONSUMER_NAME = 'domain-sync';

export async function handleBrandsDomainEvent(prisma: PrismaClient, envelope: EventEnvelope): Promise<void> {
  switch (envelope.type) {
    case DOMAIN_EVENT_TYPES.creditSubmitted: {
      const payload = creditSubmittedPayloadSchema.parse(envelope.payload);
      if (!payload.brandOrgId) return;
      const result = await ingestCreditSubmission(prisma, payload, envelope.id);
      logger.info(
        { creditId: payload.creditId, brandOrgId: payload.brandOrgId, ...result },
        'brands credit confirmation synced from studio submission',
      );
      return;
    }
    case DOMAIN_EVENT_TYPES.publicationSubmitted: {
      const payload = publicationSubmittedPayloadSchema.parse(envelope.payload);
      if (!payload.brandOrgId) return;
      const result = await ingestPublicationSubmission(prisma, payload, envelope.id);
      if (result) {
        logger.info(
          {
            publicationId: payload.publicationId,
            revision: payload.revision,
            brandOrgId: payload.brandOrgId,
            ...result,
          },
          'brands publication sign-off synced from studio submission',
        );
      }
      return;
    }
    default:
      return;
  }
}

export async function startBrandsConsumer(prisma: PrismaClient): Promise<EventConsumerHandle> {
  const queueName = queueNameFor('brands', CONSUMER_NAME);
  return startEventConsumer({
    queueName,
    bindingPatterns: ['studio.credit.submitted', 'studio.publication.submitted'],
    idempotencyStore: createInboxIdempotencyStore(prisma, queueName),
    onEvent: async (envelope) => {
      await handleBrandsDomainEvent(prisma, envelope);
    },
  });
}
