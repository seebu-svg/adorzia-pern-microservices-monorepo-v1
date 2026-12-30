import {
  DOMAIN_EVENT_TYPES,
  adminPublicationGateDecisionPayloadSchema,
  adminTakedownPayloadSchema,
  adminVerificationDecisionPayloadSchema,
  brandDecisionPayloadSchema,
  queueNameFor,
  spotlightAwardPayloadSchema,
  spotlightDesignerOfMonthPayloadSchema,
  type EventEnvelope,
} from '@adorzia/event-contracts';
import type { PrismaClient } from '#prisma-client';

import { logger } from '../infrastructure/logger.js';
import {
  applyAdminCreditDecision,
  applyBrandConfirmation,
  applyBrandDecline,
  revokeCreditForTakedown,
} from '../modules/credits/application/creditService.js';
import {
  revokePassportForTakedown,
  applyAdminPassportDecision,
} from '../modules/passports/application/passportService.js';
import { applyPublicationGateDecision, takedownPublication } from '../modules/publications/application/publicationWorkflow.js';
import {
  revokeSpotlightAchievement,
  upsertSpotlightAchievement,
} from '../modules/achievements/application/achievementService.js';
import { startEventConsumer, type EventConsumerHandle } from './consumer.js';
import { createInboxIdempotencyStore } from './inbox.js';
import { enqueueOutbox } from './outbox.js';

const CONSUMER_NAME = 'domain-sync';

async function handleDesignerIdentityDecision(
  prisma: PrismaClient,
  input: {
    profileId: string;
    approved: boolean;
    decisionRef: string;
    decidedBySubject?: string;
  },
): Promise<void> {
  const profile = await prisma.designerProfile.findUnique({ where: { id: input.profileId } });
  if (!profile || profile.deletedAt) return;
  const now = new Date();
  const nextReviewAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.designerProfile.update({
      where: { id: profile.id },
      data: input.approved
        ? { verificationStatus: 'verified', verifiedAt: now, nextReviewAt }
        : { verificationStatus: 'unverified', verifiedAt: null, nextReviewAt: null },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'designer_profile',
      aggregateId: next.id,
      eventType: DOMAIN_EVENT_TYPES.profileUpdated,
      payload: {
        profileId: next.id,
        slug: next.publicSlug,
        state: next.profileVisibility,
      },
      catalogEntity: { entityType: 'designer', state: next.profileVisibility },
    });
    return next;
  });
  logger.info(
    {
      profileId: updated.id,
      verificationStatus: updated.verificationStatus,
      decisionRef: input.decisionRef,
      decidedBySubject: input.decidedBySubject ?? null,
    },
    'designer identity verification decision applied',
  );
}

async function handleModerationTakedown(
  prisma: PrismaClient,
  payload: ReturnType<typeof adminTakedownPayloadSchema.parse>,
): Promise<void> {
  const { entityType, entityId, reason } = payload;
  if (entityType === 'publication') {
    await takedownPublication(prisma, entityId, reason, 'admin');
    return;
  }
  if (entityType === 'passport') {
    await revokePassportForTakedown(prisma, entityId, reason, 'admin');
    return;
  }
  if (entityType === 'credit') {
    await revokeCreditForTakedown(prisma, entityId, reason, 'admin');
    return;
  }
  if (entityType === 'design') {
    await prisma.$transaction(async (tx) => {
      const design = await tx.design.findUnique({ where: { id: entityId } });
      if (!design || design.deletedAt) return;
      const next = await tx.design.update({
        where: { id: design.id },
        data: {
          visibility: 'private',
          archivedAt: design.archivedAt ?? new Date(),
          archiveReason: `moderation takedown: ${reason}`,
          contentVersion: { increment: 1 },
        },
      });
      await enqueueOutbox(tx, {
        aggregateType: 'design',
        aggregateId: next.id,
        aggregateVersion: next.contentVersion,
        eventType: DOMAIN_EVENT_TYPES.designChanged,
        payload: {
          designId: next.id,
          profileId: next.profileId,
          visibility: 'private',
          version: next.contentVersion,
        },
        catalogEntity: { entityType: 'design', state: 'removed', version: next.contentVersion },
      });
    });
    return;
  }
  if (entityType === 'collection') {
    await prisma.$transaction(async (tx) => {
      const collection = await tx.collection.findUnique({ where: { id: entityId } });
      if (!collection || collection.deletedAt) return;
      const next = await tx.collection.update({
        where: { id: collection.id },
        data: { visibility: 'private', contentVersion: { increment: 1 } },
      });
      await enqueueOutbox(tx, {
        aggregateType: 'collection',
        aggregateId: next.id,
        aggregateVersion: next.contentVersion,
        eventType: DOMAIN_EVENT_TYPES.collectionChanged,
        payload: {
          collectionId: next.id,
          profileId: next.profileId,
          visibility: 'private',
          version: next.contentVersion,
        },
        catalogEntity: { entityType: 'collection', state: 'removed', version: next.contentVersion },
      });
    });
    return;
  }
  if (entityType === 'designer') {
    await prisma.$transaction(async (tx) => {
      const profile = await tx.designerProfile.findUnique({ where: { id: entityId } });
      if (!profile || profile.deletedAt) return;
      const next = await tx.designerProfile.update({
        where: { id: profile.id },
        data: { profileVisibility: 'private' },
      });
      await enqueueOutbox(tx, {
        aggregateType: 'designer_profile',
        aggregateId: next.id,
        eventType: DOMAIN_EVENT_TYPES.profileUnpublished,
        payload: { profileId: next.id, slug: next.publicSlug, state: 'private' },
        catalogEntity: { entityType: 'designer', state: 'removed' },
      });
    });
  }
}

export async function handleStudioDomainEvent(prisma: PrismaClient, envelope: EventEnvelope): Promise<void> {
  const type = envelope.type;
  switch (type) {
    case DOMAIN_EVENT_TYPES.publicationGateDecided: {
      const payload = adminPublicationGateDecisionPayloadSchema.parse(envelope.payload);
      await applyPublicationGateDecision(prisma, {
        publicationId: payload.publicationId,
        revision: payload.revision,
        gate: payload.gate,
        decision: payload.decision,
        decisionRef: payload.decisionRef,
        ...(payload.note !== undefined ? { note: payload.note } : {}),
        ...(payload.decidedBySubject !== undefined ? { decidedBySubject: payload.decidedBySubject } : {}),
        reviewerRole: 'admin',
      });
      return;
    }
    case DOMAIN_EVENT_TYPES.publicationSignoffGranted:
    case DOMAIN_EVENT_TYPES.publicationSignoffDeclined: {
      const payload = brandDecisionPayloadSchema.parse(envelope.payload);
      if (!payload.publicationId) return;
      const publication = await prisma.publication.findUnique({
        where: { id: payload.publicationId },
        select: { currentRevision: true },
      });
      if (!publication) return;
      await applyPublicationGateDecision(prisma, {
        publicationId: payload.publicationId,
        revision: payload.revision ?? publication.currentRevision,
        gate: 'brand',
        decision: type === DOMAIN_EVENT_TYPES.publicationSignoffGranted ? 'approve' : 'request_changes',
        decisionRef: payload.decisionRef,
        ...(payload.note !== undefined ? { note: payload.note } : {}),
        reviewerRole: 'brand',
      });
      return;
    }
    case DOMAIN_EVENT_TYPES.creditConfirmed: {
      const payload = brandDecisionPayloadSchema.parse(envelope.payload);
      if (!payload.creditId) return;
      await applyBrandConfirmation(prisma, {
        creditId: payload.creditId,
        decisionRef: payload.decisionRef,
        ...(payload.note !== undefined ? { note: payload.note } : {}),
      });
      return;
    }
    case DOMAIN_EVENT_TYPES.creditDeclined: {
      const payload = brandDecisionPayloadSchema.parse(envelope.payload);
      if (!payload.creditId) return;
      await applyBrandDecline(prisma, {
        creditId: payload.creditId,
        decisionRef: payload.decisionRef,
        ...(payload.note !== undefined ? { note: payload.note } : {}),
      });
      return;
    }
    case DOMAIN_EVENT_TYPES.verificationApproved:
    case DOMAIN_EVENT_TYPES.verificationRejected: {
      const payload = adminVerificationDecisionPayloadSchema.parse(envelope.payload);
      const approved = type === DOMAIN_EVENT_TYPES.verificationApproved;
      const decidedBySubject = payload.decidedBySubject;
      if (payload.verificationType === 'designer_identity') {
        await handleDesignerIdentityDecision(prisma, {
          profileId: payload.profileId ?? payload.subjectRef,
          approved,
          decisionRef: payload.decisionRef,
          ...(decidedBySubject !== undefined ? { decidedBySubject } : {}),
        });
        return;
      }
      if (payload.verificationType === 'design_passport' || payload.verificationType === 'designer_passport') {
        await applyAdminPassportDecision(prisma, {
          verificationType: payload.verificationType,
          subjectRef: payload.subjectRef,
          ...(payload.passportCode !== undefined ? { passportCode: payload.passportCode } : {}),
          approved,
          decisionRef: payload.decisionRef,
          ...(payload.note !== undefined ? { note: payload.note } : {}),
          ...(decidedBySubject !== undefined ? { decidedBySubject } : {}),
        });
        return;
      }
      if (payload.verificationType === 'credit') {
        await applyAdminCreditDecision(prisma, {
          creditId: payload.subjectRef,
          approved,
          decisionRef: payload.decisionRef,
          ...(payload.note !== undefined ? { note: payload.note } : {}),
          ...(decidedBySubject !== undefined ? { decidedBySubject } : {}),
        });
      }
      return;
    }
    case DOMAIN_EVENT_TYPES.moderationTakedownOrdered: {
      const payload = adminTakedownPayloadSchema.parse(envelope.payload);
      await handleModerationTakedown(prisma, payload);
      return;
    }
    case DOMAIN_EVENT_TYPES.awardGranted: {
      const payload = spotlightAwardPayloadSchema.parse(envelope.payload);
      await upsertSpotlightAchievement(prisma, {
        sourceEventId: payload.grantId,
        profileId: payload.profileId,
        title: `${payload.title} ${payload.year}`,
        issuer: payload.issuer ?? 'Adorzia Spotlight',
        kind: 'spotlight',
        ...(payload.note !== undefined ? { detail: payload.note } : {}),
        visibility: 'public',
      });
      return;
    }
    case DOMAIN_EVENT_TYPES.awardRevoked: {
      const payload = spotlightAwardPayloadSchema.parse(envelope.payload);
      await revokeSpotlightAchievement(prisma, payload.grantId);
      return;
    }
    case DOMAIN_EVENT_TYPES.designerOfMonthSelected: {
      const payload = spotlightDesignerOfMonthPayloadSchema.parse(envelope.payload);
      await upsertSpotlightAchievement(prisma, {
        sourceEventId: payload.entryId,
        profileId: payload.profileId,
        title: `Designer of the Month ${payload.month}/${payload.year}`,
        issuer: 'Adorzia Spotlight',
        kind: 'spotlight',
        detail: payload.citation,
        visibility: 'public',
      });
      return;
    }
    default:
      // Events outside Studio's domain interests are acknowledged and ignored.
      return;
  }
}

export async function startStudioConsumer(prisma: PrismaClient): Promise<EventConsumerHandle> {
  const queueName = queueNameFor('studio', CONSUMER_NAME);
  return startEventConsumer({
    queueName,
    bindingPatterns: [
      'admin.publication.*',
      'admin.moderation.*',
      'admin.verification.*',
      'brands.credit.*',
      'brands.publication.*',
      'spotlight.award.*',
      'spotlight.designer-of-month.*',
    ],
    idempotencyStore: createInboxIdempotencyStore(prisma, queueName),
    onEvent: async (envelope) => {
      await handleStudioDomainEvent(prisma, envelope);
    },
  });
}
