import { z } from 'zod';

/**
 * Canonical event type names shared by producers and consumers.
 * Format: `<domain>.<entity>.<action>` — also used as the RabbitMQ routing key.
 */
export const DOMAIN_EVENT_TYPES = {
  // Studio (system of record for public creative content)
  profileUpdated: 'studio.profile.updated',
  profilePublished: 'studio.profile.published',
  profileUnpublished: 'studio.profile.unpublished',
  designChanged: 'studio.design.changed',
  collectionChanged: 'studio.collection.changed',
  publicationSubmitted: 'studio.publication.submitted',
  publicationPublished: 'studio.publication.published',
  publicationUnpublished: 'studio.publication.unpublished',
  publicationTakenDown: 'studio.publication.taken-down',
  creditSubmitted: 'studio.credit.submitted',
  creditUnderReview: 'studio.credit.under-review',
  creditVerified: 'studio.credit.verified',
  creditDisputed: 'studio.credit.disputed',
  creditRevoked: 'studio.credit.revoked',
  passportRequested: 'studio.passport.requested',
  passportIssued: 'studio.passport.issued',
  passportSuspended: 'studio.passport.suspended',
  passportRevoked: 'studio.passport.revoked',
  verificationRequested: 'studio.verification.requested',
  rankChanged: 'studio.rank.changed',
  achievementAwarded: 'studio.achievement.awarded',
  achievementRevoked: 'studio.achievement.revoked',

  // Brands
  creditConfirmed: 'brands.credit.confirmed',
  creditDeclined: 'brands.credit.declined',
  publicationSignoffGranted: 'brands.publication.signoff-granted',
  publicationSignoffDeclined: 'brands.publication.signoff-declined',

  // Admin
  publicationGateDecided: 'admin.publication.gate-decided',
  moderationTakedownOrdered: 'admin.moderation.takedown-ordered',
  verificationApproved: 'admin.verification.approved',
  verificationRejected: 'admin.verification.rejected',

  // Spotlight
  featurePublished: 'spotlight.feature.published',
  awardGranted: 'spotlight.award.granted',
  awardRevoked: 'spotlight.award.revoked',
  designerOfMonthSelected: 'spotlight.designer-of-month.selected',

  // Discovery
  attributionReported: 'discovery.attribution.reported',
} as const;

export type DomainEventType = (typeof DOMAIN_EVENT_TYPES)[keyof typeof DOMAIN_EVENT_TYPES];

export type CatalogEntityType =
  | 'designer'
  | 'design'
  | 'collection'
  | 'publication'
  | 'passport'
  | 'credit'
  | 'rank'
  | 'achievement';

export const catalogEntityTypeSchema = z.enum([
  'designer',
  'design',
  'collection',
  'publication',
  'passport',
  'credit',
  'rank',
  'achievement',
]);

const stateChangeSchema = z.object({
  entityType: catalogEntityTypeSchema.optional(),
  entityId: z.string().min(1).optional(),
  aggregateVersion: z.number().int().min(1).optional(),
  state: z.string().min(1).optional(),
});

export const profileChangedPayloadSchema = z.object({
  profileId: z.string().min(1),
  slug: z.string().min(1).optional(),
  state: z.enum(['public', 'private', 'unlisted', 'suspended', 'deleted']).optional(),
  version: z.number().int().min(1).optional(),
});

export const designChangedPayloadSchema = z.object({
  designId: z.string().min(1),
  profileId: z.string().min(1).optional(),
  visibility: z.enum(['public', 'draft', 'private', 'archived']),
  version: z.number().int().min(1).optional(),
});

export const collectionChangedPayloadSchema = z.object({
  collectionId: z.string().min(1),
  profileId: z.string().min(1).optional(),
  visibility: z.enum(['public', 'private', 'deleted']),
  version: z.number().int().min(1).optional(),
});

const publicationEventFields = {
  publicationId: z.string().min(1),
  slug: z.string().min(1).optional(),
  profileId: z.string().min(1).optional(),
  revision: z.number().int().min(1).optional(),
  version: z.number().int().min(1).optional(),
  state: z.string().min(1).optional(),
};

export const publicationSubmittedPayloadSchema = z.object({
  publicationId: z.string().min(1),
  slug: z.string().min(1).optional(),
  profileId: z.string().min(1),
  revision: z.number().int().min(1),
  brandOrgId: z.string().min(1).nullable().optional(),
  gates: z.array(
    z.object({
      gate: z.enum(['editorial', 'administrative', 'brand']),
      required: z.boolean(),
    }),
  ),
  title: z.string().min(1).optional(),
  designerName: z.string().min(1).optional(),
});

export const publicationStatePayloadSchema = z.object({
  publicationId: z.string().min(1),
  slug: z.string().min(1).optional(),
  profileId: z.string().min(1).optional(),
  revision: z.number().int().min(1).optional(),
  version: z.number().int().min(1).optional(),
  state: publicationEventFields.state,
});

export const creditSubmittedPayloadSchema = z.object({
  creditId: z.string().min(1),
  creditCode: z.string().min(1).optional(),
  profileId: z.string().min(1),
  brandOrgId: z.string().min(1).nullable().optional(),
  brandName: z.string().min(1).optional(),
  title: z.string().min(1).optional(),
  status: z.string().min(1).optional(),
});

export const creditStatePayloadSchema = z.object({
  creditId: z.string().min(1),
  profileId: z.string().min(1).optional(),
  passportId: z.string().min(1).nullable().optional(),
  state: z.string().min(1),
  note: z.string().max(2000).optional(),
});

export const passportRequestedPayloadSchema = z.object({
  passportId: z.string().min(1),
  passportScope: z.enum(['design', 'designer']),
  profileId: z.string().min(1),
  designId: z.string().min(1).nullable().optional(),
  code: z.string().min(1).optional(),
});

export const passportStatePayloadSchema = z.object({
  passportId: z.string().min(1).optional(),
  passportCode: z.string().min(1),
  passportScope: z.enum(['design', 'designer']),
  state: z.enum(['pending_verification', 'verified', 'active', 'suspended', 'revoked', 'expired']),
  attestationVersion: z.number().int().min(0).optional(),
  reason: z.string().max(2000).optional(),
});

export const verificationRequestedPayloadSchema = z.object({
  verificationType: z.enum(['designer_identity', 'design_passport', 'designer_passport', 'credit']),
  subjectRef: z.string().min(1),
  profileId: z.string().min(1).optional(),
  passportCode: z.string().min(1).optional(),
});

export const rankChangedPayloadSchema = z.object({
  profileId: z.string().min(1),
  rankId: z.string().min(1).optional(),
  rankTitle: z.string().min(1).optional(),
  totalStyleCredits: z.number().int().min(0),
  publicOptIn: z.boolean(),
});

export const achievementChangedPayloadSchema = z.object({
  achievementId: z.string().min(1),
  profileId: z.string().min(1),
  visibility: z.enum(['private', 'public']),
  status: z.enum(['active', 'revoked']),
  title: z.string().min(1).optional(),
});

export const brandDecisionPayloadSchema = z.object({
  creditId: z.string().min(1).optional(),
  publicationId: z.string().min(1).optional(),
  revision: z.number().int().min(1).optional(),
  brandOrgId: z.string().min(1),
  decision: z.enum(['confirmed', 'declined', 'granted']),
  decisionRef: z.string().min(1),
  note: z.string().max(2000).optional(),
});

export const adminPublicationGateDecisionPayloadSchema = z.object({
  publicationId: z.string().min(1),
  revision: z.number().int().min(1),
  gate: z.enum(['editorial', 'administrative']),
  decision: z.enum(['approve', 'request_changes', 'reject']),
  decisionRef: z.string().min(1),
  note: z.string().max(2000).optional(),
  decidedBySubject: z.string().min(1).optional(),
});

export const adminTakedownPayloadSchema = z.object({
  entityType: z.enum(['publication', 'design', 'collection', 'designer', 'passport', 'credit']),
  entityId: z.string().min(1),
  reason: z.string().min(1).max(2000),
  decisionRef: z.string().min(1).optional(),
});

export const adminVerificationDecisionPayloadSchema = z.object({
  verificationType: z.enum([
    'designer_identity',
    'design_passport',
    'designer_passport',
    'credit',
  ]),
  subjectRef: z.string().min(1),
  decisionRef: z.string().min(1),
  profileId: z.string().min(1).optional(),
  passportCode: z.string().min(1).optional(),
  note: z.string().max(2000).optional(),
  decidedBySubject: z.string().min(1).optional(),
});

export const spotlightFeaturePayloadSchema = z.object({
  featureId: z.string().min(1),
  publicationId: z.string().min(1),
  title: z.string().min(1).optional(),
  state: z.enum(['published', 'unpublished']),
});

export const spotlightAwardPayloadSchema = z.object({
  grantId: z.string().min(1),
  awardId: z.string().min(1),
  profileId: z.string().min(1),
  title: z.string().min(1),
  year: z.number().int().min(1900).max(3000),
  issuer: z.string().min(1).optional(),
  note: z.string().max(2000).optional(),
});

export const spotlightDesignerOfMonthPayloadSchema = z.object({
  entryId: z.string().min(1),
  profileId: z.string().min(1),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(1900).max(3000),
  citation: z.string().min(1),
});

export const attributionReportedPayloadSchema = z.object({
  reportId: z.string().min(1),
  targetType: z.string().min(1),
  targetId: z.string().min(1),
  reason: z.string().min(1),
  reporterSubject: z.string().min(1),
});

/** Boundary payload schemas for every event type. No business logic lives here. */
export const eventPayloadSchemas: Record<DomainEventType, z.ZodType> = {
  [DOMAIN_EVENT_TYPES.profileUpdated]: profileChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.profilePublished]: profileChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.profileUnpublished]: profileChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.designChanged]: designChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.collectionChanged]: collectionChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationSubmitted]: publicationSubmittedPayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationPublished]: publicationStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationUnpublished]: publicationStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationTakenDown]: publicationStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.creditSubmitted]: creditSubmittedPayloadSchema,
  [DOMAIN_EVENT_TYPES.creditUnderReview]: creditSubmittedPayloadSchema,
  [DOMAIN_EVENT_TYPES.creditVerified]: creditStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.creditDisputed]: creditStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.creditRevoked]: creditStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.passportRequested]: passportRequestedPayloadSchema,
  [DOMAIN_EVENT_TYPES.passportIssued]: passportStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.passportSuspended]: passportStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.passportRevoked]: passportStatePayloadSchema,
  [DOMAIN_EVENT_TYPES.verificationRequested]: verificationRequestedPayloadSchema,
  [DOMAIN_EVENT_TYPES.rankChanged]: rankChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.achievementAwarded]: achievementChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.achievementRevoked]: achievementChangedPayloadSchema,
  [DOMAIN_EVENT_TYPES.creditConfirmed]: brandDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.creditDeclined]: brandDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationSignoffGranted]: brandDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationSignoffDeclined]: brandDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.publicationGateDecided]: adminPublicationGateDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.moderationTakedownOrdered]: adminTakedownPayloadSchema,
  [DOMAIN_EVENT_TYPES.verificationApproved]: adminVerificationDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.verificationRejected]: adminVerificationDecisionPayloadSchema,
  [DOMAIN_EVENT_TYPES.featurePublished]: spotlightFeaturePayloadSchema,
  [DOMAIN_EVENT_TYPES.awardGranted]: spotlightAwardPayloadSchema,
  [DOMAIN_EVENT_TYPES.awardRevoked]: spotlightAwardPayloadSchema,
  [DOMAIN_EVENT_TYPES.designerOfMonthSelected]: spotlightDesignerOfMonthPayloadSchema,
  [DOMAIN_EVENT_TYPES.attributionReported]: attributionReportedPayloadSchema,
};

/** Validates an event payload against the schema declared for its type (when one exists). */
export function parseEventPayload(type: string, payload: unknown): Record<string, unknown> {
  const schema = (eventPayloadSchemas as Record<string, z.ZodType | undefined>)[type];
  if (!schema) return payload as Record<string, unknown>;
  return schema.parse(payload) as Record<string, unknown>;
}

/** Maps Studio catalog-affecting event types to the entity type they carry. */
export function catalogEntityForEventType(type: string): CatalogEntityType | null {
  switch (type) {
    case DOMAIN_EVENT_TYPES.profileUpdated:
    case DOMAIN_EVENT_TYPES.profilePublished:
    case DOMAIN_EVENT_TYPES.profileUnpublished:
      return 'designer';
    case 'admin.verification.approved':
    case 'admin.verification.rejected':
      return null;
    case DOMAIN_EVENT_TYPES.designChanged:
      return 'design';
    case DOMAIN_EVENT_TYPES.collectionChanged:
      return 'collection';
    case DOMAIN_EVENT_TYPES.publicationSubmitted:
    case DOMAIN_EVENT_TYPES.publicationPublished:
    case DOMAIN_EVENT_TYPES.publicationUnpublished:
    case DOMAIN_EVENT_TYPES.publicationTakenDown:
      return 'publication';
    case DOMAIN_EVENT_TYPES.creditVerified:
    case DOMAIN_EVENT_TYPES.creditDisputed:
    case DOMAIN_EVENT_TYPES.creditRevoked:
      return 'credit';
    case DOMAIN_EVENT_TYPES.passportIssued:
    case DOMAIN_EVENT_TYPES.passportSuspended:
    case DOMAIN_EVENT_TYPES.passportRevoked:
      return 'passport';
    case DOMAIN_EVENT_TYPES.rankChanged:
      return 'rank';
    case DOMAIN_EVENT_TYPES.achievementAwarded:
    case DOMAIN_EVENT_TYPES.achievementRevoked:
      return 'achievement';
    default:
      return null;
  }
}

export { stateChangeSchema };
