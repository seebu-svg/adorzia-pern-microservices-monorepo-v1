import type { PrismaClient } from '#prisma-client';
import {
  DOMAIN_EVENT_TYPES,
  attributionReportedPayloadSchema,
  creditSubmittedPayloadSchema,
  publicationSubmittedPayloadSchema,
  queueNameFor,
  verificationRequestedPayloadSchema,
  type EventEnvelope,
} from '@adorzia/event-contracts';

import { logger } from '../infrastructure/logger.js';
import { ingestPublicationSubmission } from '../modules/reviews/application/reviewService.js';
import { ingestVerificationCase } from '../modules/verification/application/verificationService.js';
import { startEventConsumer, type EventConsumerHandle } from './consumer.js';
import { createInboxIdempotencyStore } from './inbox.js';

const CONSUMER_NAME = 'domain-sync';

const VERIFICATION_TITLES = {
  designer_identity: 'Designer identity verification',
  design_passport: 'Design passport verification',
  designer_passport: 'Designer passport verification',
  credit: 'Creative credit verification',
} as const;

export async function handleAdminDomainEvent(prisma: PrismaClient, envelope: EventEnvelope): Promise<void> {
  switch (envelope.type) {
    case DOMAIN_EVENT_TYPES.publicationSubmitted: {
      const payload = publicationSubmittedPayloadSchema.parse(envelope.payload);
      const result = await ingestPublicationSubmission(prisma, payload, envelope.id);
      logger.info(
        { publicationId: payload.publicationId, revision: payload.revision, ...result },
        'admin review tasks synced from studio submission',
      );
      return;
    }
    case DOMAIN_EVENT_TYPES.verificationRequested: {
      const payload = verificationRequestedPayloadSchema.parse(envelope.payload);
      const result = await ingestVerificationCase(prisma, {
        verificationType: payload.verificationType,
        subjectRef: payload.subjectRef,
        ...(payload.profileId !== undefined ? { profileId: payload.profileId } : {}),
        ...(payload.passportCode !== undefined ? { passportCode: payload.passportCode } : {}),
        title: VERIFICATION_TITLES[payload.verificationType],
        sourceEventId: envelope.id,
      });
      logger.info(
        { verificationType: payload.verificationType, subjectRef: payload.subjectRef, ...result },
        'admin verification case synced from studio request',
      );
      return;
    }
    case DOMAIN_EVENT_TYPES.creditSubmitted: {
      const payload = creditSubmittedPayloadSchema.parse(envelope.payload);
      // Credits with a brand association wait for Brands confirmation before Admin review.
      if (payload.status && payload.status !== 'submitted') return;
      const result = await ingestVerificationCase(prisma, {
        verificationType: 'credit',
        subjectRef: payload.creditId,
        ...(payload.profileId ? { profileId: payload.profileId } : {}),
        title: payload.title ? `Credit: ${payload.title}` : VERIFICATION_TITLES.credit,
        ...(payload.brandName ? { summary: `Brand: ${payload.brandName}` } : {}),
        evidence: {
          creditCode: payload.creditCode ?? null,
          brandOrgId: payload.brandOrgId ?? null,
          brandName: payload.brandName ?? null,
        },
        sourceEventId: `${envelope.id}:credit`,
      });
      logger.info({ creditId: payload.creditId, ...result }, 'admin credit verification case synced');
      return;
    }
    case DOMAIN_EVENT_TYPES.creditUnderReview: {
      const payload = creditSubmittedPayloadSchema.parse(envelope.payload);
      const result = await ingestVerificationCase(prisma, {
        verificationType: 'credit',
        subjectRef: payload.creditId,
        ...(payload.profileId ? { profileId: payload.profileId } : {}),
        title: payload.title ? `Credit: ${payload.title}` : VERIFICATION_TITLES.credit,
        ...(payload.brandName ? { summary: `Brand: ${payload.brandName}` } : {}),
        evidence: {
          creditCode: payload.creditCode ?? null,
          brandOrgId: payload.brandOrgId ?? null,
          brandName: payload.brandName ?? null,
        },
        sourceEventId: `${envelope.id}:credit`,
      });
      logger.info({ creditId: payload.creditId, ...result }, 'admin credit verification case synced');
      return;
    }
    case DOMAIN_EVENT_TYPES.attributionReported: {
      const payload = attributionReportedPayloadSchema.parse(envelope.payload);
      await prisma.auditLog.create({
        data: {
          actorSubject: payload.reporterSubject,
          action: 'attribution.report.received',
          entityType: payload.targetType,
          entityId: payload.targetId,
          metadata: {
            reportId: payload.reportId,
            reason: payload.reason,
          },
        },
      });
      logger.info(
        { reportId: payload.reportId, targetType: payload.targetType, targetId: payload.targetId },
        'attribution report received from discovery',
      );
      return;
    }
    default:
      return;
  }
}

export async function startAdminConsumer(prisma: PrismaClient): Promise<EventConsumerHandle> {
  const queueName = queueNameFor('admin', CONSUMER_NAME);
  return startEventConsumer({
    queueName,
    bindingPatterns: [
      'studio.publication.submitted',
      'studio.verification.requested',
      'studio.credit.submitted',
      'studio.credit.under-review',
      'discovery.attribution.reported',
    ],
    idempotencyStore: createInboxIdempotencyStore(prisma, queueName),
    onEvent: async (envelope) => {
      await handleAdminDomainEvent(prisma, envelope);
    },
  });
}
