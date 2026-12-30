import type {
  Collection,
  Design,
  DesignMedia,
  DesignProcessStage,
  MediaAsset,
  PrismaClient,
} from '#prisma-client';

import { isPublicationPublic } from '../../publications/domain/publicationLifecycle.js';
import {
  buildDesignPassportPublicSnapshot,
  buildDesignerPassportPublicSnapshot,
  designPassportInclude,
  designerPassportInclude,
} from '../../passports/application/passportSerializer.js';

type MediaWithAsset = DesignMedia & { asset: MediaAsset | null };

export function serializePublicMedia(media: MediaWithAsset[]) {
  return media
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((item) => ({
      kind: item.kind,
      caption: item.caption,
      altText: item.altText ?? item.asset?.altText ?? null,
      url: item.asset?.publicUrl ?? null,
      isCover: item.isCover,
      position: item.position,
    }));
}

export function serializePublicDesign(
  design: Design & { media: MediaWithAsset[]; processStages?: DesignProcessStage[] },
  designer: { publicSlug: string; displayName: string },
) {
  return {
    id: design.id,
    slug: design.slug,
    profileId: design.profileId,
    designerSlug: designer.publicSlug,
    designerName: designer.displayName,
    title: design.title,
    tagline: design.tagline,
    description: design.description,
    processStatement: design.processStatement,
    category: design.category,
    discipline: design.discipline,
    client: design.client,
    role: design.role,
    season: design.season,
    year: design.year,
    tags: design.tags,
    materials: design.materials,
    featured: design.featured,
    contentVersion: design.contentVersion,
    publishedAt: design.updatedAt,
    updatedAt: design.updatedAt,
    media: serializePublicMedia(design.media),
    processStages: (design.processStages ?? [])
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((stage) => ({
        phase: stage.phase,
        title: stage.title,
        description: stage.description,
        period: stage.period,
        position: stage.position,
      })),
  };
}

function profileIsPublic(profile: {
  profileVisibility: string;
  deletedAt: Date | null;
  verificationStatus: string;
}): boolean {
  return (
    profile.profileVisibility === 'public' &&
    profile.deletedAt === null &&
    profile.verificationStatus !== 'suspended'
  );
}

// ---------------------------------------------------------------------------
// Per-entity allowlisted snapshots (return null when not publicly visible)
// ---------------------------------------------------------------------------

export async function buildDesignSnapshot(prisma: PrismaClient, designId: string) {
  const design = await prisma.design.findFirst({
    where: { id: designId, deletedAt: null, archivedAt: null, visibility: 'public' },
    include: {
      profile: true,
      media: { orderBy: { position: 'asc' }, include: { asset: true } },
      processStages: { orderBy: { position: 'asc' } },
    },
  });
  if (!design || !profileIsPublic(design.profile)) return null;
  return serializePublicDesign(design, design.profile);
}

export async function buildCollectionSnapshot(prisma: PrismaClient, collectionId: string) {
  const collection = await prisma.collection.findFirst({
    where: { id: collectionId, deletedAt: null, visibility: 'public' },
    include: {
      profile: true,
      collectionDesigns: {
        orderBy: { position: 'asc' },
        include: {
          design: {
            include: {
              media: { orderBy: { position: 'asc' }, include: { asset: true } },
              processStages: { orderBy: { position: 'asc' } },
            },
          },
        },
      },
    },
  });
  if (!collection || !profileIsPublic(collection.profile)) return null;
  const designs = collection.collectionDesigns
    .map((link) => link.design)
    .filter((design) => design.deletedAt === null && design.archivedAt === null && design.visibility === 'public');
  return {
    id: collection.id,
    slug: collection.slug,
    profileId: collection.profileId,
    designerSlug: collection.profile.publicSlug,
    designerName: collection.profile.displayName,
    name: collection.name,
    description: collection.description,
    season: collection.season,
    year: collection.year,
    coverDesignId: collection.coverDesignId,
    publishedAt: collection.publishedAt,
    contentVersion: collection.contentVersion,
    updatedAt: collection.updatedAt,
    designs: designs.map((design) => serializePublicDesign(design, collection.profile)),
  };
}

export async function buildPublicationSnapshot(prisma: PrismaClient, publicationId: string) {
  const publication = await prisma.publication.findFirst({
    where: { id: publicationId, deletedAt: null },
    include: {
      profile: true,
      collection: true,
      designs: {
        orderBy: { position: 'asc' },
        include: {
          design: {
            include: {
              media: { orderBy: { position: 'asc' }, include: { asset: true } },
              processStages: { orderBy: { position: 'asc' } },
            },
          },
        },
      },
      attributions: { orderBy: { position: 'asc' } },
    },
  });
  if (!publication) return null;
  if (
    !isPublicationPublic(
      {
        status: publication.status,
        scheduledFor: publication.scheduledFor,
        deletedAt: publication.deletedAt,
        profile: publication.profile,
      },
      new Date(),
    )
  ) {
    return null;
  }
  const coverAsset = publication.coverMediaId
    ? await prisma.mediaAsset.findUnique({ where: { id: publication.coverMediaId } })
    : null;
  const designs = publication.designs
    .map((link) => link.design)
    .filter((design) => design.deletedAt === null && design.archivedAt === null && design.visibility === 'public');
  const coverDesign = designs[0];
  const coverImageUrl =
    coverAsset?.publicUrl ??
    coverDesign?.media.find((item) => item.isCover)?.asset?.publicUrl ??
    coverDesign?.media[0]?.asset?.publicUrl ??
    null;

  return {
    id: publication.id,
    slug: publication.slug,
    profileId: publication.profileId,
    designerSlug: publication.profile.publicSlug,
    designerName: publication.profile.displayName,
    title: publication.title,
    kind: publication.kind,
    description: publication.description,
    tags: publication.tags,
    coverImageUrl,
    collection: publication.collection
      ? {
          id: publication.collection.id,
          slug: publication.collection.slug,
          name: publication.collection.name,
        }
      : null,
    revision: publication.currentRevision,
    contentVersion: publication.contentVersion,
    publishedAt: publication.publishedAt,
    updatedAt: publication.updatedAt,
    designs: designs.map((design) => serializePublicDesign(design, publication.profile)),
    attributions: publication.attributions
      .filter((row) => row.publicCredit)
      .map((row) => ({
        name: row.name,
        role: row.role,
        creditLabel: row.creditLabel,
      })),
  };
}

export async function buildCreditSnapshot(prisma: PrismaClient, creditId: string) {
  const credit = await prisma.creativeCredit.findUnique({
    where: { id: creditId },
    include: { profile: true },
  });
  if (!credit || credit.status !== 'verified') return null;
  if (!profileIsPublic(credit.profile)) return null;
  return {
    id: credit.id,
    creditCode: credit.creditCode,
    profileId: credit.profileId,
    designerSlug: credit.profile.publicSlug,
    designerName: credit.profile.displayName,
    brandId: credit.brandId,
    brandName: credit.brandName,
    title: credit.title,
    category: credit.category,
    roles: credit.roles,
    summary: credit.summary,
    contribution: credit.contribution,
    responsibilities: credit.responsibilities,
    collaborators: credit.collaborators,
    season: credit.season,
    year: credit.year,
    releaseDate: credit.releaseDate,
    issuingOrganization: credit.issuingOrganization,
    designId: credit.designId,
    publicationId: credit.publicationId,
    collectionId: credit.collectionId,
    passportId: credit.passportId,
    verifiedAt: credit.verifiedAt,
    updatedAt: credit.updatedAt,
  };
}

export async function buildRankSnapshot(prisma: PrismaClient, profileId: string) {
  const profile = await prisma.designerProfile.findUnique({
    where: { id: profileId },
    include: { rankState: { include: { rank: true } } },
  });
  if (!profile || !profileIsPublic(profile)) return null;
  const state = profile.rankState;
  if (!state) return null;
  return {
    profileId: profile.id,
    designerSlug: profile.publicSlug,
    designerName: profile.displayName,
    publicRankOptIn: profile.publicRankOptIn,
    rankId: state.rankId,
    rankTitle: state.rank?.title ?? null,
    rankOrdinal: state.rank?.ordinal ?? null,
    minStyleCredits: state.rank?.minStyleCredits ?? null,
    totalStyleCredits: state.totalStyleCredits,
    approvedStyleboxes: state.approvedStyleboxes,
    hardOrInsaneCompletions: state.hardOrInsaneCompletions,
    insaneCompletions: state.insaneCompletions,
    achievedAt: state.achievedAt,
    computedAt: state.computedAt,
    version: state.version,
  };
}

export async function buildAchievementSnapshot(prisma: PrismaClient, achievementId: string) {
  const achievement = await prisma.designerAchievement.findUnique({
    where: { id: achievementId },
    include: { profile: true, definition: true },
  });
  if (!achievement) return null;
  if (achievement.status !== 'active' || achievement.visibility !== 'public') return null;
  if (!profileIsPublic(achievement.profile)) return null;
  return {
    id: achievement.id,
    profileId: achievement.profileId,
    designerSlug: achievement.profile.publicSlug,
    designerName: achievement.profile.displayName,
    code: achievement.definition?.code ?? null,
    title: achievement.title,
    issuer: achievement.issuer,
    kind: achievement.kind,
    detail: achievement.detail,
    awardedAt: achievement.awardedAt,
    sourceService: achievement.sourceService,
  };
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Guards UUID-keyed lookups: passport catalog ids may be human-readable codes. */
function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

export async function buildPassportSnapshot(prisma: PrismaClient, idOrCode: string) {
  const designPassport =
    (isUuid(idOrCode)
      ? await prisma.designPassport.findUnique({
          where: { id: idOrCode },
          include: designPassportInclude,
        })
      : null) ??
    (await prisma.designPassport.findUnique({
      where: { passportCode: idOrCode },
      include: designPassportInclude,
    })) ??
    (await prisma.designPassport.findUnique({
      where: { verifySlug: idOrCode },
      include: designPassportInclude,
    }));
  if (designPassport) {
    if (designPassport.status !== 'verified') return null;
    if (!profileIsPublic(designPassport.profile)) return null;
    if (
      designPassport.design.deletedAt ||
      designPassport.design.archivedAt ||
      designPassport.design.visibility !== 'public'
    ) {
      return null;
    }
    return buildDesignPassportPublicSnapshot(designPassport);
  }
  const designerPassport =
    (isUuid(idOrCode)
      ? await prisma.designerPassport.findUnique({
          where: { id: idOrCode },
          include: designerPassportInclude,
        })
      : null) ??
    (await prisma.designerPassport.findUnique({
      where: { passportCode: idOrCode },
      include: designerPassportInclude,
    }));
  if (designerPassport) {
    if (designerPassport.status !== 'active') return null;
    if (!profileIsPublic(designerPassport.profile)) return null;
    return buildDesignerPassportPublicSnapshot(designerPassport);
  }
  return null;
}

export async function buildDesignerSnapshot(prisma: PrismaClient, profileId: string) {
  const profile = await prisma.designerProfile.findUnique({
    where: { id: profileId },
    include: {
      designs: {
        where: { deletedAt: null, archivedAt: null, visibility: 'public' },
        orderBy: { updatedAt: 'desc' },
        include: {
          media: { orderBy: { position: 'asc' }, include: { asset: true } },
          processStages: { orderBy: { position: 'asc' } },
        },
      },
      collections: {
        where: { deletedAt: null, visibility: 'public' },
        orderBy: { updatedAt: 'desc' },
        include: {
          collectionDesigns: {
            orderBy: { position: 'asc' },
            include: { design: true },
          },
        },
      },
      publications: {
        where: { deletedAt: null, status: 'published' },
        orderBy: { publishedAt: 'desc' },
        include: {
          designs: {
            orderBy: { position: 'asc' },
            include: {
              design: {
                include: {
                  media: { orderBy: { position: 'asc' }, include: { asset: true } },
                },
              },
            },
          },
          attributions: { orderBy: { position: 'asc' } },
          collection: true,
        },
      },
      credits: { where: { status: 'verified' }, orderBy: { verifiedAt: 'desc' } },
      achievements: {
        where: { status: 'active', visibility: 'public' },
        orderBy: { awardedAt: 'desc' },
        include: { definition: true },
      },
      designPassports: {
        where: { status: 'verified' },
        orderBy: { verifiedAt: 'desc' },
        include: { checks: true, contributors: true, materials: true, techniques: true, events: true, attestations: true, design: true, profile: true },
      },
      designerPassport: { include: { checks: true, profile: true } },
      rankState: { include: { rank: true } },
    },
  });
  if (!profile || !profileIsPublic(profile)) return null;

  const assetIds = [profile.avatarAssetId, profile.coverAssetId].filter((value): value is string => Boolean(value));
  const assets = assetIds.length
    ? await prisma.mediaAsset.findMany({ where: { id: { in: assetIds } } })
    : [];
  const assetUrl = (id: string | null): string | null =>
    assets.find((asset) => asset.id === id)?.publicUrl ?? null;

  const designerRef = { publicSlug: profile.publicSlug, displayName: profile.displayName };
  const designDtos = profile.designs.map((design) => serializePublicDesign(design, designerRef));

  const publications = profile.publications
    .filter(() => profileIsPublic(profile))
    .map((publication) => {
      const designs = publication.designs
        .map((link) => link.design)
        .filter((design) => design.deletedAt === null && design.archivedAt === null && design.visibility === 'public');
      return {
        id: publication.id,
        slug: publication.slug,
        title: publication.title,
        kind: publication.kind,
        description: publication.description,
        tags: publication.tags,
        publishedAt: publication.publishedAt,
        collection: publication.collection
          ? { id: publication.collection.id, slug: publication.collection.slug, name: publication.collection.name }
          : null,
        designs: designs.map((design) => serializePublicDesign(design, designerRef)),
        attributions: publication.attributions
          .filter((row) => row.publicCredit)
          .map((row) => ({ name: row.name, role: row.role, creditLabel: row.creditLabel })),
      };
    });

  return {
    id: profile.id,
    slug: profile.publicSlug,
    displayName: profile.displayName,
    headline: profile.headline,
    bio: profile.bio,
    quote: profile.quote,
    studioName: profile.studioName,
    city: profile.city,
    country: profile.country,
    specialisations: profile.specialisations,
    skills: profile.skills,
    availability: profile.availability,
    avatarUrl: assetUrl(profile.avatarAssetId),
    coverUrl: assetUrl(profile.coverAssetId),
    verificationStatus: profile.verificationStatus,
    verifiedAt: profile.verifiedAt,
    publishedAt: profile.publishedAt,
    updatedAt: profile.updatedAt,
    designerPassport: profile.designerPassport
      ? buildDesignerPassportPublicSnapshot(profile.designerPassport)
      : null,
    designs: designDtos,
    collections: profile.collections.map((collection: Collection & { collectionDesigns: { position: number; design: Design }[] }) => ({
      id: collection.id,
      slug: collection.slug,
      name: collection.name,
      description: collection.description,
      season: collection.season,
      year: collection.year,
      coverDesignId: collection.coverDesignId,
      publishedAt: collection.publishedAt,
      contentVersion: collection.contentVersion,
      designs: collection.collectionDesigns
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((link) => link.design)
        .filter((design) => design.deletedAt === null && design.archivedAt === null && design.visibility === 'public')
        .map((design) => ({ id: design.id, slug: design.slug, title: design.title })),
    })),
    publications,
    credits: profile.credits.map((credit) => ({
      id: credit.id,
      creditCode: credit.creditCode,
      brandId: credit.brandId,
      brandName: credit.brandName,
      title: credit.title,
      category: credit.category,
      roles: credit.roles,
      summary: credit.summary,
      contribution: credit.contribution,
      season: credit.season,
      year: credit.year,
      verifiedAt: credit.verifiedAt,
    })),
    designPassports: profile.designPassports
      .filter(
        (passport) =>
          passport.design.deletedAt === null &&
          passport.design.archivedAt === null &&
          passport.design.visibility === 'public',
      )
      .map((passport) => ({
        passportCode: passport.passportCode,
        verifySlug: passport.verifySlug,
        status: passport.status,
        issuedAt: passport.issuedAt,
        verifiedAt: passport.verifiedAt,
        edition: passport.edition,
        design: {
          id: passport.design.id,
          slug: passport.design.slug,
          title: passport.design.title,
        },
      })),
    rank: profile.rankState
      ? {
          publicRankOptIn: profile.publicRankOptIn,
          rankId: profile.rankState.rankId,
          rankTitle: profile.rankState.rank?.title ?? null,
          totalStyleCredits: profile.rankState.totalStyleCredits,
          approvedStyleboxes: profile.rankState.approvedStyleboxes,
          achievedAt: profile.rankState.achievedAt,
        }
      : null,
    achievements: profile.achievements.map((achievement) => ({
      id: achievement.id,
      code: achievement.definition?.code ?? null,
      title: achievement.title,
      issuer: achievement.issuer,
      kind: achievement.kind,
      detail: achievement.detail,
      awardedAt: achievement.awardedAt,
    })),
  };
}

export async function getCatalogSnapshot(
  prisma: PrismaClient,
  entityType: string,
  entityId: string,
): Promise<Record<string, unknown> | null> {
  switch (entityType) {
    case 'designer':
      return (await buildDesignerSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'design':
      return (await buildDesignSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'collection':
      return (await buildCollectionSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'publication':
      return (await buildPublicationSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'passport':
      return (await buildPassportSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'credit':
      return (await buildCreditSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'rank':
      return (await buildRankSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    case 'achievement':
      return (await buildAchievementSnapshot(prisma, entityId)) as unknown as Record<string, unknown> | null;
    default:
      return null;
  }
}

export async function getPassportVerificationRecord(prisma: PrismaClient, code: string) {
  const designPassport =
    (await prisma.designPassport.findUnique({
      where: { passportCode: code },
      include: designPassportInclude,
    })) ??
    (await prisma.designPassport.findUnique({
      where: { verifySlug: code },
      include: designPassportInclude,
    }));
  if (designPassport) {
    const latest = designPassport.attestations[0] ?? null;
    return {
      found: true as const,
      scope: 'design' as const,
      passportCode: designPassport.passportCode,
      status: designPassport.status,
      snapshot: buildDesignPassportPublicSnapshot(designPassport),
      attestation: latest
        ? {
            payloadVersion: latest.payloadVersion,
            payloadHash: latest.payloadHash,
            signature: latest.signature,
            keyId: latest.keyId,
            algorithm: latest.algorithm,
            issuedAt: latest.issuedAt,
          }
        : null,
    };
  }
  const designerPassport =
    (await prisma.designerPassport.findUnique({
      where: { passportCode: code },
      include: designerPassportInclude,
    })) ?? null;
  if (designerPassport) {
    return {
      found: true as const,
      scope: 'designer' as const,
      passportCode: designerPassport.passportCode,
      status: designerPassport.status,
      snapshot: buildDesignerPassportPublicSnapshot(designerPassport),
      attestation: null,
    };
  }
  return { found: false as const };
}

/** Sanitized review package for Admin/Brands gates. Never includes internal notes or feedback. */
export async function getPublicationReviewPackage(prisma: PrismaClient, publicationId: string) {
  const publication = await prisma.publication.findFirst({
    where: { id: publicationId, deletedAt: null },
    include: {
      profile: true,
      collection: true,
      designs: {
        orderBy: { position: 'asc' },
        include: {
          design: {
            include: {
              media: { orderBy: { position: 'asc' }, include: { asset: true } },
              processStages: { orderBy: { position: 'asc' } },
            },
          },
        },
      },
      attributions: { orderBy: { position: 'asc' } },
      gates: true,
    },
  });
  if (!publication) return null;
  const coverAsset = publication.coverMediaId
    ? await prisma.mediaAsset.findUnique({ where: { id: publication.coverMediaId } })
    : null;
  const designerRef = {
    publicSlug: publication.profile.publicSlug,
    displayName: publication.profile.displayName,
  };
  return {
    id: publication.id,
    slug: publication.slug,
    title: publication.title,
    kind: publication.kind,
    description: publication.description,
    tags: publication.tags,
    brandOrgId: publication.brandOrgId,
    coverImageUrl: coverAsset?.publicUrl ?? null,
    status: publication.status,
    currentRevision: publication.currentRevision,
    submittedAt: publication.submittedAt,
    profile: {
      id: publication.profile.id,
      publicSlug: publication.profile.publicSlug,
      displayName: publication.profile.displayName,
      verificationStatus: publication.profile.verificationStatus,
    },
    collection: publication.collection
      ? {
          id: publication.collection.id,
          slug: publication.collection.slug,
          name: publication.collection.name,
          season: publication.collection.season,
          year: publication.collection.year,
        }
      : null,
    designs: publication.designs.map((link) => serializePublicDesign(link.design, designerRef)),
    attributions: publication.attributions.map((row) => ({
      name: row.name,
      role: row.role,
      creditLabel: row.creditLabel,
      publicCredit: row.publicCredit,
    })),
    gates: publication.gates.map((gate) => ({
      gate: gate.gate,
      required: gate.required,
      state: gate.state,
    })),
  };
}
