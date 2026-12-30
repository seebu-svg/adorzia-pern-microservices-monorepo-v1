import type { PrismaClient } from '#prisma-client';
import {
  DOMAIN_EVENT_TYPES,
  publicationStatePayloadSchema,
  queueNameFor,
  type EventEnvelope,
} from '@adorzia/event-contracts';

import { logger } from '../infrastructure/logger.js';
import { unpublishFeaturesForPublication } from '../modules/features/application/featureService.js';
import { startEventConsumer, type EventConsumerHandle } from './consumer.js';
import { createInboxIdempotencyStore } from './inbox.js';

const CONSUMER_NAME = 'domain-sync';

export async function handleSpotlightDomainEvent(
  prisma: PrismaClient,
  envelope: EventEnvelope,
): Promise<void> {
  switch (envelope.type) {
    case DOMAIN_EVENT_TYPES.publicationUnpublished:
    case DOMAIN_EVENT_TYPES.publicationTakenDown: {
      const payload = publicationStatePayloadSchema.parse(envelope.payload);
      const unpublished = await unpublishFeaturesForPublication(prisma, payload.publicationId);
      if (unpublished) {
        logger.info(
          { publicationId: payload.publicationId, eventType: envelope.type },
          'editorial feature unpublished after studio publication withdrawal',
        );
      }
      return;
    }
    default:
      return;
  }
}

export async function startSpotlightConsumer(prisma: PrismaClient): Promise<EventConsumerHandle> {
  const queueName = queueNameFor('spotlight', CONSUMER_NAME);
  return startEventConsumer({
    queueName,
    bindingPatterns: [
      'studio.publication.unpublished',
      'studio.publication.taken-down',
    ],
    idempotencyStore: createInboxIdempotencyStore(prisma, queueName),
    onEvent: async (envelope) => {
      await handleSpotlightDomainEvent(prisma, envelope);
    },
  });
}
