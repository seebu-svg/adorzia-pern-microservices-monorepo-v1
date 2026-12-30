/**
 * Wire shapes returned by the Studio backend owner APIs. Fields mirror the
 * serializers in `apps/studio/backend/src/modules/*`; dates arrive as ISO
 * strings over HTTP.
 */

export interface PageDto<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface OwnerProfileDto {
  id: string;
  publicSlug: string;
  displayName: string;
  headline: string | null;
  bio: { paragraphs?: string[] } | string | null;
  quote: string | null;
  studioName: string | null;
  city: string | null;
  country: string | null;
  specialisations: string[];
  skills: string[];
  education: unknown;
  experience: unknown;
  socialLinks: Record<string, string> | null;
  avatarAssetId: string | null;
  coverAssetId: string | null;
  availability: string | null;
  profileVisibility: 'private' | 'unlisted' | 'public';
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'suspended' | 'expired';
  verifiedAt: string | null;
  publicRankOptIn: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfilePayload {
  displayName?: string;
  headline?: string | null;
  bio?: { paragraphs: string[] } | null;
  quote?: string | null;
  studioName?: string | null;
  city?: string | null;
  country?: string | null;
  specialisations?: string[];
  socialLinks?: Record<string, string>;
  availability?: string | null;
  publicRankOptIn?: boolean;
}

export interface OwnerDesignMediaDto {
  id: string;
  mediaAssetId: string | null;
  kind: string;
  caption: string | null;
  altText: string | null;
  position: number;
  isCover: boolean;
}

export interface OwnerDesignProcessStageDto {
  id: string;
  phase: string;
  title: string;
  description: string | null;
  period: string | null;
  position: number;
}

export type ContentVisibilityDto = 'private' | 'draft' | 'public';

export interface OwnerDesignDto {
  id: string;
  profileId: string;
  slug: string;
  title: string;
  tagline: string | null;
  description: string | null;
  processStatement: string | null;
  category: string | null;
  discipline: 'fashion' | 'textile' | 'jewelry';
  client: string | null;
  role: string | null;
  season: string | null;
  year: number | null;
  tags: string[];
  materials: string[];
  visibility: ContentVisibilityDto;
  featured: boolean;
  archivedAt: string | null;
  archiveReason: string | null;
  contentVersion: number;
  createdAt: string;
  updatedAt: string;
  media: OwnerDesignMediaDto[];
  processStages: OwnerDesignProcessStageDto[];
  collectionIds: string[];
}

export interface DesignMediaPayload {
  mediaAssetId: string;
  kind: string;
  caption?: string;
  altText?: string;
  position?: number;
  isCover?: boolean;
}

export interface DesignProcessStagePayload {
  phase: string;
  title: string;
  description?: string;
  period?: string;
  position?: number;
}

export interface DesignPayload {
  slug?: string;
  title: string;
  tagline?: string | null;
  description?: string | null;
  processStatement?: string | null;
  category?: string | null;
  discipline?: 'fashion' | 'textile' | 'jewelry';
  client?: string | null;
  role?: string | null;
  season?: string | null;
  year?: number | null;
  tags?: string[];
  materials?: string[];
  visibility?: ContentVisibilityDto;
  featured?: boolean;
  media?: DesignMediaPayload[];
  processStages?: DesignProcessStagePayload[];
}

export interface OwnerCollectionDesignDto {
  id: string;
  slug: string;
  title: string;
  visibility: ContentVisibilityDto;
  archivedAt: string | null;
  position: number;
}

export interface OwnerCollectionDto {
  id: string;
  profileId: string;
  slug: string;
  name: string;
  description: string | null;
  season: string | null;
  year: number | null;
  visibility: 'private' | 'public';
  coverDesignId: string | null;
  publishedAt: string | null;
  contentVersion: number;
  createdAt: string;
  updatedAt: string;
  designs: OwnerCollectionDesignDto[];
}

export type PublicationKindDto = 'lookbook' | 'editorial' | 'campaign' | 'collection';

export interface OwnerPublicationGateDto {
  gate: 'editorial' | 'administrative' | 'brand';
  required: boolean;
  state: 'not_requested' | 'pending' | 'approved' | 'changes_requested' | 'rejected';
  decidedAt: string | null;
  note: string | null;
}

export interface OwnerPublicationFeedbackDto {
  id: string;
  gate: string;
  reviewerDisplay: string | null;
  reviewerRole: string | null;
  decision: string;
  note: string | null;
  createdAt: string;
}

export interface OwnerPublicationTransitionDto {
  id: string;
  fromStatus: string | null;
  toStatus: string;
  actorType: string;
  reason: string | null;
  occurredAt: string;
}

export interface OwnerPublicationAttributionDto {
  id: string;
  name: string;
  role: string;
  creditLabel: string | null;
  publicCredit: boolean;
  contributorProfileId: string | null;
  position: number;
}

export interface OwnerPublicationDto {
  id: string;
  profileId: string;
  slug: string;
  title: string;
  kind: PublicationKindDto;
  collectionId: string | null;
  brandOrgId: string | null;
  description: string | null;
  tags: string[];
  coverMediaId: string | null;
  status: string;
  currentRevision: number | null;
  submittedAt: string | null;
  approvedAt: string | null;
  scheduledFor: string | null;
  publishedAt: string | null;
  unpublishedAt: string | null;
  contentVersion: number;
  createdAt: string;
  updatedAt: string;
  designIds: string[];
  designs: { id: string; slug: string; title: string; visibility: ContentVisibilityDto; position: number }[];
  attributions: OwnerPublicationAttributionDto[];
  gates: OwnerPublicationGateDto[];
  feedback: OwnerPublicationFeedbackDto[];
  transitions: OwnerPublicationTransitionDto[];
  revisions: unknown[];
}

export interface CreatePublicationPayload {
  title: string;
  kind: PublicationKindDto;
  description?: string | null;
  tags?: string[];
  designIds?: string[];
  collectionId?: string | null;
  attributions?: {
    name: string;
    role: string;
    creditLabel?: string | null;
    publicCredit?: boolean;
    contributorProfileId?: string | null;
    position?: number;
  }[];
}

export interface OwnerCreditDto {
  id: string;
  creditCode: string;
  profileId: string;
  brandId: string | null;
  brandName: string;
  title: string;
  category: string;
  roles: string[];
  summary: string | null;
  contribution: string | null;
  responsibilities: string[] | string | null;
  collaborators:
    | { name?: string; role?: string }[]
    | string
    | null;
  season: string | null;
  year: number | null;
  releaseDate: string | null;
  issuingOrganization: string | null;
  designId: string | null;
  publicationId: string | null;
  collectionId: string | null;
  passportId: string | null;
  status: string;
  submittedAt: string | null;
  brandConfirmedAt: string | null;
  verifiedAt: string | null;
  disputeReason: string | null;
  createdAt: string;
  updatedAt: string;
  events: {
    id: string;
    fromStatus: string | null;
    toStatus: string;
    actorType: string;
    note: string | null;
    occurredAt: string;
  }[];
}

export interface CreateCreditPayload {
  brandId?: string | null;
  brandName: string;
  title: string;
  category: string;
  roles: string[];
  summary?: string | null;
  contribution?: string | null;
  responsibilities?: string[] | null;
  collaborators?: { name: string; role?: string }[] | null;
  season?: string | null;
  year?: number | null;
  releaseDate?: string | null;
  issuingOrganization?: string | null;
  designId?: string | null;
  publicationId?: string | null;
  collectionId?: string | null;
}

export interface OwnerDesignerPassportDto {
  id: string;
  profileId: string;
  passportCode: string;
  status: string;
  summary: string | null;
  issuedAt: string | null;
  verifiedAt: string | null;
  nextReviewAt: string | null;
  revokedAt: string | null;
  revokeReason: string | null;
  contentVersion: number;
  createdAt: string;
  updatedAt: string;
  designer: {
    id: string;
    publicSlug: string;
    displayName: string;
    studioName: string | null;
    country: string | null;
  };
  checks: {
    id: string;
    checkKey: string;
    label: string;
    verified: boolean;
    verifiedAt: string | null;
    expiresAt: string | null;
  }[];
}

export interface OwnerDesignPassportDto {
  id: string;
  profileId: string;
  passportCode: string;
  verifySlug: string;
  status: string;
  edition: string | null;
  issuedAt: string | null;
  verifiedAt: string | null;
  nextReviewAt: string | null;
  revokedAt: string | null;
  revokeReason: string | null;
  contentVersion: number;
  publicationId: string | null;
  collectionId: string | null;
  designId: string;
  qrPayload: string | null;
  createdAt: string;
  updatedAt: string;
  design: {
    id: string;
    slug: string;
    title: string;
    tagline: string | null;
    category: string | null;
    discipline: string;
    season: string | null;
    year: number | null;
    coverImageUrl: string | null;
    media: { kind: string; caption: string | null; altText: string | null; url: string | null }[];
  };
  designer: {
    id: string;
    publicSlug: string;
    displayName: string;
    studioName: string | null;
    country: string | null;
  };
  checks: { checkKey: string; label: string; verified: boolean; verifiedAt: string | null }[];
  events: {
    id: string;
    eventType: string;
    stage: string | null;
    title: string;
    description: string | null;
    effectiveAt: string;
    public: boolean;
    createdAt: string;
  }[];
  attestations: {
    payloadVersion: number;
    payloadHash: string;
    signature: string;
    keyId: string;
    algorithm: string;
    issuedAt: string;
  }[];
}
