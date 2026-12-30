/**
 * Wire shapes returned by the Discovery public catalog API
 * (`apps/discovery/backend/src/modules/catalog`). Snapshots are the
 * allowlisted public projections published by Studio.
 */

export interface CatalogPageDto<T> {
  items: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface CatalogCurationDto {
  featured: boolean;
  trending: boolean;
  editorialNote: string | null;
}

export interface CatalogDesignerSummaryDto {
  id: string;
  slug: string;
  displayName: string;
  headline: string | null;
  studioName: string | null;
  city: string | null;
  country: string | null;
  avatarUrl: string | null;
  verificationStatus: string;
  verified: boolean;
  specialisations: string[];
  skills: string[];
  curation: CatalogCurationDto;
}

export interface CatalogDesignMediaDto {
  kind: string;
  caption: string | null;
  altText: string | null;
  url: string | null;
  isCover?: boolean;
  position?: number;
}

export interface CatalogDesignSnapshotDto {
  id: string;
  slug: string;
  profileId?: string;
  designerSlug?: string;
  designerName?: string;
  title: string;
  tagline: string | null;
  description: string | null;
  processStatement?: string | null;
  category: string | null;
  discipline: string | null;
  client?: string | null;
  role?: string | null;
  season: string | null;
  year: number | null;
  tags?: string[];
  materials?: string[];
  featured?: boolean;
  contentVersion?: number;
  publishedAt?: string | null;
  updatedAt?: string | null;
  media?: CatalogDesignMediaDto[];
  processStages?: {
    phase: string;
    title: string;
    description: string | null;
    period: string | null;
    position: number;
  }[];
}

export interface CatalogDesignerSnapshotDto {
  id: string;
  slug: string;
  displayName: string;
  headline: string | null;
  bio: { paragraphs?: string[] } | string | null;
  quote: string | null;
  studioName: string | null;
  city: string | null;
  country: string | null;
  specialisations: string[];
  skills?: string[];
  availability?: string | null;
  avatarUrl?: string | null;
  coverUrl?: string | null;
  verificationStatus: string;
  verifiedAt?: string | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  designerPassport?: CatalogDesignerPassportSnapshotDto | null;
  designPassports?: {
    passportCode: string;
    verifySlug: string;
    status: string;
    issuedAt: string | null;
    verifiedAt?: string | null;
    edition?: string | null;
    design?: { id: string; slug: string; title: string };
  }[];
}

export interface CatalogCollectionSummaryDto {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  season: string | null;
  year: number | null;
  designerSlug: string;
  designerName: string | null;
  designCount: number;
  coverImageUrl: string | null;
  publishedAt: string | null;
}

export interface CatalogCollectionSnapshotDto {
  id: string;
  slug: string;
  profileId?: string;
  designerSlug: string | null;
  designerName: string | null;
  name: string;
  description: string | null;
  season: string | null;
  year: number | null;
  coverDesignId?: string | null;
  publishedAt: string | null;
  contentVersion?: number;
  updatedAt?: string | null;
  designs: CatalogDesignSnapshotDto[];
}

export interface CatalogPublicationSnapshotDto {
  id: string;
  slug: string;
  designerSlug?: string | null;
  designerName?: string | null;
  title: string;
  kind: string;
  description: string | null;
  tags?: string[];
  coverImageUrl?: string | null;
  publishedAt?: string | null;
  attributions?: { name: string; role: string; creditLabel: string | null }[];
  designs?: CatalogDesignSnapshotDto[];
}

export interface CatalogCreditSnapshotDto {
  id: string;
  creditCode: string;
  brandName: string | null;
  title: string;
  category: string | null;
  roles: string[];
  summary: string | null;
  contribution?: string | null;
  season: string | null;
  year: number | null;
  verifiedAt: string | null;
  passportId?: string | null;
}

export interface CatalogDesignPassportSnapshotDto {
  scope: 'design';
  passportCode: string;
  verifySlug: string;
  status: string;
  edition: string | null;
  issuedAt: string | null;
  verifiedAt: string | null;
  nextReviewAt: string | null;
  revokedAt: string | null;
  revokeReason: string | null;
  contentVersion?: number;
  design: {
    id: string;
    slug: string;
    title: string;
    tagline: string | null;
    category: string | null;
    discipline: string | null;
    season: string | null;
    year: number | null;
    coverImageUrl: string | null;
    media: CatalogDesignMediaDto[];
  };
  designer: {
    id: string;
    publicSlug: string;
    displayName: string;
    studioName: string | null;
    country: string | null;
  };
  contributors: {
    name: string;
    role: string;
    craft: string;
    verified: boolean;
  }[];
  materials: { name: string; role: string; note: string }[];
  techniques: { name: string; hours: string; description: string }[];
  checks: {
    checkKey: string;
    label: string;
    verified: boolean;
    verifiedAt: string | null;
  }[];
  events: {
    eventType: string;
    stage: string | null;
    title: string;
    description: string | null;
    effectiveAt: string;
  }[];
}

export interface CatalogDesignerPassportSnapshotDto {
  scope: 'designer';
  passportCode: string;
  status: string;
  summary: string | null;
  issuedAt: string | null;
  verifiedAt: string | null;
  nextReviewAt: string | null;
  revokedAt: string | null;
  revokeReason: string | null;
  designer: {
    id: string;
    publicSlug: string;
    displayName: string;
    studioName: string | null;
    country: string | null;
  };
  checks: {
    checkKey: string;
    label: string;
    verified: boolean;
    verifiedAt: string | null;
    expiresAt?: string | null;
  }[];
}

export type CatalogPassportSnapshotDto =
  | CatalogDesignPassportSnapshotDto
  | CatalogDesignerPassportSnapshotDto;

export interface CatalogDesignerDetailDto {
  designer: CatalogDesignerSnapshotDto;
  curation: CatalogCurationDto;
  designs: CatalogDesignSnapshotDto[];
  collections: {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    season: string | null;
    year: number | null;
    designs: { id: string; slug: string; title: string }[];
  }[];
  publications: CatalogPublicationSnapshotDto[];
  credits: CatalogCreditSnapshotDto[];
  passports: CatalogDesignPassportSnapshotDto[];
  rank: {
    publicRankOptIn: boolean;
    rankTitle: string | null;
    totalStyleCredits: number;
    approvedStyleboxes: number;
    achievedAt: string | null;
  } | null;
  achievements: {
    id: string;
    title: string;
    issuer: string;
    kind: string;
    detail: string | null;
    awardedAt: string | null;
  }[];
  designerOfMonth?: { month: number; year: number; citation: string | null }[];
  editorialFeatures?: {
    featureId: string;
    publicationId: string;
    title: string;
  }[];
}

export interface CatalogCollectionDetailDto {
  collection: CatalogCollectionSnapshotDto;
  designer: {
    slug: string | null;
    displayName: string | null;
  };
}

export interface CatalogCollectionCreationDto {
  collection: {
    id: string;
    slug: string;
    name: string;
    designerSlug: string | null;
    designerName: string | null;
  };
  creation: CatalogDesignSnapshotDto;
}

export interface CatalogPublicationDetailDto {
  publication: CatalogPublicationSnapshotDto;
  editorialFeature: { featureId: string; title: string } | null;
}

export interface CatalogVerifyDto {
  code: string;
  found: boolean;
  scope: 'design' | 'designer' | string;
  passportCode: string;
  status: string;
  verified: boolean;
  revoked: boolean;
  suspended: boolean;
  expired: boolean;
  attestation: {
    payloadVersion: number;
    payloadHash: string;
    signature: string;
    keyId: string;
    algorithm: string;
    issuedAt: string;
  } | null;
  attestationVerification: {
    checked: boolean;
    valid: boolean | null;
    reason: string | null;
    keyId?: string;
    algorithm?: string;
    hashMatches?: boolean;
    signatureValid?: boolean;
  };
  snapshot: CatalogPassportSnapshotDto | null;
}

export interface CatalogLeaderboardItemDto {
  profileId: string;
  designerSlug: string;
  displayName: string;
  avatarUrl: string | null;
  city: string | null;
  country: string | null;
  verified: boolean;
  rankTitle: string | null;
  totalStyleCredits: number;
  approvedStyleboxes: number;
  achievedAt: string | null;
}

export interface CatalogSearchItemDto {
  entityType: string;
  entityId: string;
  slug: string | null;
  title: string;
  snippet: string;
  verified: boolean;
  updatedAt: string;
}
