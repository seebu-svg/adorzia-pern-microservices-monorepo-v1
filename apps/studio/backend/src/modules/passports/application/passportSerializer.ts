import type { Prisma } from '#prisma-client';

export const designPassportInclude = {
  design: {
    include: {
      media: { orderBy: { position: 'asc' as const }, include: { asset: true } },
    },
  },
  profile: true,
  contributors: { orderBy: { position: 'asc' as const } },
  materials: { orderBy: { position: 'asc' as const } },
  techniques: { orderBy: { position: 'asc' as const } },
  checks: true,
  events: { orderBy: { createdAt: 'asc' as const } },
  attestations: { orderBy: { payloadVersion: 'desc' as const } },
} satisfies Prisma.DesignPassportInclude;

export type DesignPassportWithRelations = Prisma.DesignPassportGetPayload<{
  include: typeof designPassportInclude;
}>;

export const designerPassportInclude = {
  checks: true,
  profile: true,
} satisfies Prisma.DesignerPassportInclude;

export type DesignerPassportWithRelations = Prisma.DesignerPassportGetPayload<{
  include: typeof designerPassportInclude;
}>;

/** Public allowlisted DTO for a design passport (used for catalog snapshots and attestations). */
export function buildDesignPassportPublicSnapshot(passport: DesignPassportWithRelations) {
  const cover = passport.design.media.find((item) => item.isCover) ?? passport.design.media[0];
  return {
    scope: 'design' as const,
    passportCode: passport.passportCode,
    verifySlug: passport.verifySlug,
    status: passport.status,
    edition: passport.edition,
    issuedAt: passport.issuedAt,
    verifiedAt: passport.verifiedAt,
    nextReviewAt: passport.nextReviewAt,
    revokedAt: passport.revokedAt,
    revokeReason: passport.revokeReason,
    contentVersion: passport.contentVersion,
    design: {
      id: passport.design.id,
      slug: passport.design.slug,
      title: passport.design.title,
      tagline: passport.design.tagline,
      category: passport.design.category,
      discipline: passport.design.discipline,
      season: passport.design.season,
      year: passport.design.year,
      coverImageUrl: cover?.asset?.publicUrl ?? null,
      media: passport.design.media
        .filter((item) => item.asset?.publicUrl)
        .map((item) => ({
          kind: item.kind,
          caption: item.caption,
          altText: item.altText ?? item.asset?.altText ?? null,
          url: item.asset?.publicUrl ?? null,
        })),
    },
    designer: {
      id: passport.profile.id,
      publicSlug: passport.profile.publicSlug,
      displayName: passport.profile.displayName,
      studioName: passport.profile.studioName,
      country: passport.profile.country,
    },
    contributors: passport.contributors
      .filter((row) => row.publicCredit)
      .map((row) => ({
        name: row.name,
        role: row.role,
        craft: row.craft,
        verified: row.verified,
      })),
    materials: passport.materials.map((row) => ({
      name: row.name,
      role: row.role,
      note: row.note,
    })),
    techniques: passport.techniques.map((row) => ({
      name: row.name,
      hours: row.hours,
      description: row.description,
    })),
    checks: passport.checks.map((check) => ({
      checkKey: check.checkKey,
      label: check.label,
      verified: check.verified,
      verifiedAt: check.verifiedAt,
    })),
    events: passport.events
      .filter((event) => event.public)
      .map((event) => ({
        eventType: event.eventType,
        stage: event.stage,
        title: event.title,
        description: event.description,
        effectiveAt: event.effectiveAt ?? event.createdAt,
      })),
  };
}

export type DesignPassportPublicSnapshot = ReturnType<typeof buildDesignPassportPublicSnapshot>;

/** Public allowlisted DTO for a designer holder passport. */
export function buildDesignerPassportPublicSnapshot(passport: DesignerPassportWithRelations) {
  return {
    scope: 'designer' as const,
    passportCode: passport.passportCode,
    status: passport.status,
    summary: passport.summary,
    issuedAt: passport.issuedAt,
    verifiedAt: passport.verifiedAt,
    nextReviewAt: passport.nextReviewAt,
    revokedAt: passport.revokedAt,
    revokeReason: passport.revokeReason,
    contentVersion: passport.contentVersion,
    designer: {
      id: passport.profile.id,
      publicSlug: passport.profile.publicSlug,
      displayName: passport.profile.displayName,
      studioName: passport.profile.studioName,
      country: passport.profile.country,
    },
    checks: passport.checks.map((check) => ({
      checkKey: check.checkKey,
      label: check.label,
      verified: check.verified,
      verifiedAt: check.verifiedAt,
      expiresAt: check.expiresAt,
    })),
  };
}

/** Owner view of a design passport: includes non-public events but never identity evidence. */
export function serializeOwnerDesignPassport(passport: DesignPassportWithRelations) {
  return {
    ...buildDesignPassportPublicSnapshot(passport),
    id: passport.id,
    publicationId: passport.publicationId,
    collectionId: passport.collectionId,
    designId: passport.designId,
    profileId: passport.profileId,
    qrPayload: passport.qrPayload,
    createdAt: passport.createdAt,
    updatedAt: passport.updatedAt,
    events: passport.events.map((event) => ({
      id: event.id,
      eventType: event.eventType,
      stage: event.stage,
      title: event.title,
      description: event.description,
      effectiveAt: event.effectiveAt,
      public: event.public,
      createdAt: event.createdAt,
    })),
    attestations: passport.attestations.map((attestation) => ({
      payloadVersion: attestation.payloadVersion,
      payloadHash: attestation.payloadHash,
      signature: attestation.signature,
      keyId: attestation.keyId,
      algorithm: attestation.algorithm,
      issuedAt: attestation.issuedAt,
    })),
  };
}

export function serializeOwnerDesignerPassport(passport: DesignerPassportWithRelations) {
  return {
    ...buildDesignerPassportPublicSnapshot(passport),
    id: passport.id,
    profileId: passport.profileId,
    createdAt: passport.createdAt,
    updatedAt: passport.updatedAt,
    checks: passport.checks.map((check) => ({
      id: check.id,
      checkKey: check.checkKey,
      label: check.label,
      verified: check.verified,
      verifiedAt: check.verifiedAt,
      expiresAt: check.expiresAt,
    })),
  };
}
