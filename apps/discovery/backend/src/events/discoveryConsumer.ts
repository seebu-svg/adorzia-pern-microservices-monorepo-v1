import type { PrismaClient } from '#prisma-client';
import {
  DOMAIN_EVENT_TYPES,
  achievementChangedPayloadSchema,
  collectionChangedPayloadSchema,
  creditStatePayloadSchema,
  designChangedPayloadSchema,
  passportStatePayloadSchema,
  profileChangedPayloadSchema,
  publicationStatePayloadSchema,
  queueNameFor,
  rankChangedPayloadSchema,
  spotlightDesignerOfMonthPayloadSchema,
  spotlightFeaturePayloadSchema,
  type EventEnvelope,
} from '@adorzia/event-contracts';

import { bumpPublicCacheVersion } from '../infrastructure/cache/publicCache.js';
import { logger } from '../infrastructure/logger.js';
import {
  removeProjectionRow,
  upsertProjectionSnapshot,
} from '../modules/catalog/application/projectionService.js';
import {
  fetchCatalogSnapshot,
  type CatalogEntityType,
} from '../modules/catalog/application/studioClient.js';
import { startEventConsumer, type EventConsumerHandle } from './consumer.js';
import { createInboxIdempotencyStore, processInboxEvent } from './inbox.js';

const CONSUMER_NAME = 'catalog-sync';

interface ProjectionChange {
  entityType: CatalogEntityType;
  entityId: string;
  action: 'sync' | 'remove';
}

/** Translates a Studio domain event into the projection change it implies. */
export function resolveProjectionChange(envelope: EventEnvelope): ProjectionChange | null {
  switch (envelope.type) {
    case DOMAIN_EVENT_TYPES.profileUpdated: {
      const payload = profileChangedPayloadSchema.parse(envelope.payload);
      return {
        entityType: 'designer',
        entityId: payload.profileId,
        action: payload.state && payload.state !== 'public' ? 'remove' : 'sync',
      };
    }
    case DOMAIN_EVENT_TYPES.profilePublished: {
      const payload = profileChangedPayloadSchema.parse(envelope.payload);
      return { entityType: 'designer', entityId: payload.profileId, action: 'sync' };
    }
    case DOMAIN_EVENT_TYPES.profileUnpublished: {
      const payload = profileChangedPayloadSchema.parse(envelope.payload);
      return { entityType: 'designer', entityId: payload.profileId, action: 'remove' };
    }
    case DOMAIN_EVENT_TYPES.designChanged: {
      const payload = designChangedPayloadSchema.parse(envelope.payload);
      return {
        entityType: 'design',
        entityId: payload.designId,
        action: payload.visibility === 'public' ? 'sync' : 'remove',
      };
    }
    case DOMAIN_EVENT_TYPES.collectionChanged: {
      const payload = collectionChangedPayloadSchema.parse(envelope.payload);
      return {
        entityType: 'collection',
        entityId: payload.collectionId,
        action: payload.visibility === 'public' ? 'sync' : 'remove',
      };
    }
    case DOMAIN_EVENT_TYPES.publicationPublished: {
      const payload = publicationStatePayloadSchema.parse(envelope.payload);
      return { entityType: 'publication', entityId: payload.publicationId, action: 'sync' };
    }
    case DOMAIN_EVENT_TYPES.publicationUnpublished:
    case DOMAIN_EVENT_TYPES.publicationTakenDown: {
      const payload = publicationStatePayloadSchema.parse(envelope.payload);
      return { entityType: 'publication', entityId: payload.publicationId, action: 'remove' };
    }
    case DOMAIN_EVENT_TYPES.creditVerified: {
      const payload = creditStatePayloadSchema.parse(envelope.payload);
      return { entityType: 'credit', entityId: payload.creditId, action: 'sync' };
    }
    case DOMAIN_EVENT_TYPES.creditDisputed:
    case DOMAIN_EVENT_TYPES.creditRevoked: {
      const payload = creditStatePayloadSchema.parse(envelope.payload);
      return { entityType: 'credit', entityId: payload.creditId, action: 'remove' };
    }
    case DOMAIN_EVENT_TYPES.passportIssued: {
      const payload = passportStatePayloadSchema.parse(envelope.payload);
      const isPublicState = payload.state === 'verified' || payload.state === 'active';
      return {
        entityType: 'passport',
        entityId: payload.passportCode,
        action: isPublicState ? 'sync' : 'remove',
      };
    }
    case DOMAIN_EVENT_TYPES.passportSuspended:
    case DOMAIN_EVENT_TYPES.passportRevoked: {
      const payload = passportStatePayloadSchema.parse(envelope.payload);
      return { entityType: 'passport', entityId: payload.passportCode, action: 'remove' };
    }
    case DOMAIN_EVENT_TYPES.rankChanged: {
      const payload = rankChangedPayloadSchema.parse(envelope.payload);
      return { entityType: 'rank', entityId: payload.profileId, action: 'sync' };
    }
    case DOMAIN_EVENT_TYPES.achievementAwarded: {
      const payload = achievementChangedPayloadSchema.parse(envelope.payload);
      const isPublic = payload.status === 'active' && payload.visibility === 'public';
      return {
        entityType: 'achievement',
        entityId: payload.achievementId,
        action: isPublic ? 'sync' : 'remove',
      };
    }
    case DOMAIN_EVENT_TYPES.achievementRevoked: {
      const payload = achievementChangedPayloadSchema.parse(envelope.payload);
      return { entityType: 'achievement', entityId: payload.achievementId, action: 'remove' };
    }
    default:
      return null;
  }
}

async function applyProjectionChange(
  prisma: PrismaClient,
  queueName: string,
  envelope: EventEnvelope,
  change: ProjectionChange,
): Promise<void> {
  if (change.action === 'remove') {
    const applied = await processInboxEvent(prisma, queueName, envelope.id, async (tx) => {
      await removeProjectionRow(tx, change.entityType, change.entityId, envelope.aggregateVersion);
    });
    if (applied) {
      await bumpPublicCacheVersion();
      logger.info(
        { entityType: change.entityType, entityId: change.entityId, eventType: envelope.type },
        'catalog projection row removed',
      );
    }
    return;
  }

  // Pull the sanitized public snapshot from Studio's internal API before opening the
  // transaction so the inbox claim and projection upsert still commit atomically.
  const snapshot = await fetchCatalogSnapshot(change.entityType, change.entityId);
  const applied = await processInboxEvent(prisma, queueName, envelope.id, async (tx) => {
    if (snapshot) {
      await upsertProjectionSnapshot(
        tx,
        change.entityType,
        change.entityId,
        snapshot,
        envelope.aggregateVersion ?? 1,
      );
    } else {
      await removeProjectionRow(tx, change.entityType, change.entityId, envelope.aggregateVersion);
    }
  });
  if (applied) {
    await bumpPublicCacheVersion();
    logger.info(
      {
        entityType: change.entityType,
        entityId: change.entityId,
        eventType: envelope.type,
        action: snapshot ? 'upserted' : 'removed',
      },
      'catalog projection synced',
    );
  }
}

export async function handleDiscoveryDomainEvent(
  prisma: PrismaClient,
  envelope: EventEnvelope,
): Promise<void> {
  const queueName = queueNameFor('discovery', CONSUMER_NAME);

  if (envelope.type === DOMAIN_EVENT_TYPES.featurePublished) {
    const payload = spotlightFeaturePayloadSchema.parse(envelope.payload);
    const applied = await processInboxEvent(prisma, queueName, envelope.id, async (tx) => {
      const data = {
        publicationId: payload.publicationId,
        title: payload.title ?? 'Spotlight Feature',
        state: payload.state,
      };
      await tx.editorialFeatureProjection.upsert({
        where: { sourceId: payload.featureId },
        create: { sourceId: payload.featureId, ...data },
        update: data,
      });
    });
    if (applied) await bumpPublicCacheVersion();
    return;
  }

  if (envelope.type === DOMAIN_EVENT_TYPES.designerOfMonthSelected) {
    const payload = spotlightDesignerOfMonthPayloadSchema.parse(envelope.payload);
    const applied = await processInboxEvent(prisma, queueName, envelope.id, async (tx) => {
      const data = {
        profileId: payload.profileId,
        month: payload.month,
        year: payload.year,
        citation: payload.citation,
        status: 'selected',
      };
      await tx.designerOfMonthProjection.upsert({
        where: { sourceId: payload.entryId },
        create: { sourceId: payload.entryId, ...data },
        update: data,
      });
    });
    if (applied) await bumpPublicCacheVersion();
    return;
  }

  const change = resolveProjectionChange(envelope);
  if (!change) return;
  await applyProjectionChange(prisma, queueName, envelope, change);
}

export async function startDiscoveryConsumer(prisma: PrismaClient): Promise<EventConsumerHandle> {
  const queueName = queueNameFor('discovery', CONSUMER_NAME);
  return startEventConsumer({
    queueName,
    bindingPatterns: [
      'studio.profile.*',
      'studio.design.*',
      'studio.collection.*',
      'studio.publication.*',
      'studio.credit.*',
      'studio.passport.*',
      'studio.rank.*',
      'studio.achievement.*',
      'spotlight.feature.*',
      'spotlight.designer-of-month.*',
    ],
    idempotencyStore: createInboxIdempotencyStore(prisma, queueName),
    onEvent: async (envelope) => {
      await handleDiscoveryDomainEvent(prisma, envelope);
    },
  });
}
