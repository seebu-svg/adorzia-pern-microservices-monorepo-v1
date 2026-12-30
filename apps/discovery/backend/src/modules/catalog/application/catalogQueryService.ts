import type { Prisma, PrismaClient } from '#prisma-client';

import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';

const asRecord = (value: unknown): Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};

const asString = (value: unknown): string | null =>
  typeof value === 'string' && value.length > 0 ? value : null;

const asNumber = (value: unknown): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;

const asTextList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

interface CurationFlags {
  featured: boolean;
  trending: boolean;
  editorialNote: string | null;
}

function serializeCuration(row: {
  featured: boolean;
  trending: boolean;
  editorialNote: string | null;
} | null): CurationFlags {
  return {
    featured: row?.featured ?? false,
    trending: row?.trending ?? false,
    editorialNote: row?.editorialNote ?? null,
  };
}

async function loadCurationMap(
  prisma: PrismaClient,
  entityType: string,
  entityIds: string[],
): Promise<Map<string, CurationFlags>> {
  if (entityIds.length === 0) return new Map();
  const rows = await prisma.discoveryCuration.findMany({
    where: { entityType, entityId: { in: entityIds } },
  });
  return new Map(rows.map((row) => [row.entityId, serializeCuration(row)]));
}

function coverImageUrlFromSnapshot(snapshot: Record<string, unknown>): string | null {
  const direct = asString(snapshot.coverImageUrl);
  if (direct) return direct;
  const designs = asArray(snapshot.designs).map(asRecord);
  const coverDesignId = asString(snapshot.coverDesignId);
  const cover =
    designs.find((design) => asString(design.id) === coverDesignId) ?? designs[0] ?? null;
  const media = asArray(cover?.media).map(asRecord);
  const coverMedia = media.find((item) => item.isCover === true) ?? media[0] ?? null;
  return asString(coverMedia?.url);
}

function serializeDesignerSummary(
  row: {
    sourceId: string;
    slug: string;
    displayName: string;
    verificationStatus: string;
    city: string | null;
    country: string | null;
    avatarUrl: string | null;
    snapshot: unknown;
  },
  curation: CurationFlags | undefined,
) {
  const snapshot = asRecord(row.snapshot);
  return {
    id: row.sourceId,
    slug: row.slug,
    displayName: row.displayName,
    headline: asString(snapshot.headline),
    studioName: asString(snapshot.studioName),
    city: row.city,
    country: row.country,
    avatarUrl: row.avatarUrl,
    verificationStatus: row.verificationStatus,
    verified: row.verificationStatus === 'verified',
    specialisations: asTextList(snapshot.specialisations),
    skills: asTextList(snapshot.skills),
    curation: curation ?? serializeCuration(null),
  };
}

function serializeCollectionSummary(row: {
  sourceId: string;
  slug: string;
  designerSlug: string;
  name: string;
  snapshot: unknown;
}) {
  const snapshot = asRecord(row.snapshot);
  const designs = asArray(snapshot.designs);
  return {
    id: row.sourceId,
    slug: row.slug,
    name: row.name,
    description: asString(snapshot.description),
    season: asString(snapshot.season),
    year: asNumber(snapshot.year),
    designerSlug: row.designerSlug,
    designerName: asString(snapshot.designerName),
    designCount: designs.length,
    coverImageUrl: coverImageUrlFromSnapshot(snapshot),
    publishedAt: asString(snapshot.publishedAt),
  };
}

export async function listDesigners(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { country?: string; q?: string } = {},
) {
  const where: Prisma.CatalogDesignerWhereInput = {};
  if (filters.country) where.country = { equals: filters.country, mode: 'insensitive' };
  if (filters.q) {
    where.OR = [
      { displayName: { contains: filters.q, mode: 'insensitive' } },
      { slug: { contains: filters.q, mode: 'insensitive' } },
    ];
  }
  const [rows, total] = await Promise.all([
    prisma.catalogDesigner.findMany({
      where,
      orderBy: { displayName: 'asc' },
      skip: page.skip,
      take: page.take,
    }),
    prisma.catalogDesigner.count({ where }),
  ]);
  const curation = await loadCurationMap(
    prisma,
    'designer',
    rows.map((row) => row.sourceId),
  );
  return {
    items: rows.map((row) => serializeDesignerSummary(row, curation.get(row.sourceId))),
    total,
  };
}

export async function getDesignerBySlug(prisma: PrismaClient, slug: string) {
  const designer = await prisma.catalogDesigner.findUnique({ where: { slug } });
  if (!designer) throw new HttpError(404, 'DESIGNER_NOT_FOUND', 'Designer profile was not found');
  const profileId = designer.sourceId;

  const [designs, collections, publications, credits, passports, rank, achievements, curation, designerOfMonth] =
    await Promise.all([
      prisma.catalogDesign.findMany({ where: { profileId }, orderBy: { updatedAt: 'desc' } }),
      prisma.catalogCollection.findMany({ where: { profileId }, orderBy: { updatedAt: 'desc' } }),
      prisma.catalogPublication.findMany({ where: { profileId }, orderBy: { updatedAt: 'desc' } }),
      prisma.catalogCredit.findMany({ where: { profileId }, orderBy: { updatedAt: 'desc' } }),
      prisma.catalogPassport.findMany({
        where: { profileId, status: { in: ['verified', 'active'] } },
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.catalogRank.findUnique({ where: { profileId } }),
      prisma.catalogAchievement.findMany({ where: { profileId }, orderBy: { updatedAt: 'desc' } }),
      prisma.discoveryCuration.findUnique({
        where: { entityType_entityId: { entityType: 'designer', entityId: profileId } },
      }),
      prisma.designerOfMonthProjection.findMany({
        where: { profileId },
        orderBy: [{ year: 'desc' }, { month: 'desc' }],
      }),
    ]);

  const publicationIds = publications.map((row) => row.sourceId);
  const editorialFeatures =
    publicationIds.length > 0
      ? await prisma.editorialFeatureProjection.findMany({
          where: { state: 'published', publicationId: { in: publicationIds } },
          orderBy: { updatedAt: 'desc' },
        })
      : [];

  return {
    designer: designer.snapshot,
    curation: serializeCuration(curation),
    designs: designs.map((row) => row.snapshot),
    collections: collections.map((row) => row.snapshot),
    publications: publications.map((row) => row.snapshot),
    credits: credits.map((row) => row.snapshot),
    passports: passports.map((row) => row.snapshot),
    rank: rank ? rank.snapshot : null,
    achievements: achievements.map((row) => row.snapshot),
    designerOfMonth: designerOfMonth.map((row) => ({
      month: row.month,
      year: row.year,
      citation: row.citation,
    })),
    editorialFeatures: editorialFeatures.map((row) => ({
      featureId: row.sourceId,
      publicationId: row.publicationId,
      title: row.title,
    })),
  };
}

export async function listCollections(prisma: PrismaClient, page: PageRequest) {
  const [rows, total] = await Promise.all([
    prisma.catalogCollection.findMany({
      orderBy: { updatedAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
    prisma.catalogCollection.count(),
  ]);
  return { items: rows.map(serializeCollectionSummary), total };
}

async function findCollectionBySlugOrId(prisma: PrismaClient, slug: string) {
  const row =
    (await prisma.catalogCollection.findFirst({
      where: { slug },
      orderBy: { updatedAt: 'desc' },
    })) ?? (await prisma.catalogCollection.findUnique({ where: { sourceId: slug } }));
  if (!row) throw new HttpError(404, 'COLLECTION_NOT_FOUND', 'Collection was not found');
  return row;
}

export async function getCollectionBySlug(prisma: PrismaClient, slug: string) {
  const row = await findCollectionBySlugOrId(prisma, slug);
  const snapshot = asRecord(row.snapshot);
  return {
    collection: snapshot,
    designer: {
      slug: row.designerSlug,
      displayName: asString(snapshot.designerName),
    },
  };
}

export async function getCollectionCreation(
  prisma: PrismaClient,
  collectionSlug: string,
  creationSlug: string,
) {
  const row = await findCollectionBySlugOrId(prisma, collectionSlug);
  const snapshot = asRecord(row.snapshot);
  const designs = asArray(snapshot.designs).map(asRecord);
  const creation = designs.find((design) => asString(design.slug) === creationSlug);
  if (!creation) throw new HttpError(404, 'CREATION_NOT_FOUND', 'Creation was not found');
  return {
    collection: {
      id: row.sourceId,
      slug: row.slug,
      name: row.name,
      designerSlug: row.designerSlug,
      designerName: asString(snapshot.designerName),
    },
    creation,
  };
}

export async function getDesignById(prisma: PrismaClient, idOrSlug: string) {
  const row =
    (await prisma.catalogDesign.findUnique({ where: { sourceId: idOrSlug } })) ??
    (await prisma.catalogDesign.findFirst({
      where: { slug: idOrSlug },
      orderBy: { updatedAt: 'desc' },
    }));
  if (!row) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  return row.snapshot;
}

export async function getPublicationBySlug(prisma: PrismaClient, slug: string) {
  const row =
    (await prisma.catalogPublication.findFirst({
      where: { slug },
      orderBy: { updatedAt: 'desc' },
    })) ?? (await prisma.catalogPublication.findUnique({ where: { sourceId: slug } }));
  if (!row) throw new HttpError(404, 'PUBLICATION_NOT_FOUND', 'Publication was not found');
  const editorialFeature = await prisma.editorialFeatureProjection.findFirst({
    where: { publicationId: row.sourceId, state: 'published' },
  });
  return {
    publication: row.snapshot,
    editorialFeature: editorialFeature
      ? { featureId: editorialFeature.sourceId, title: editorialFeature.title }
      : null,
  };
}

export async function getCatalogPassport(prisma: PrismaClient, code: string) {
  const row = await prisma.catalogPassport.findFirst({
    where: { OR: [{ passportCode: code }, { verifySlug: code }] },
  });
  if (!row || !['verified', 'active'].includes(row.status)) {
    throw new HttpError(404, 'PASSPORT_NOT_FOUND', 'Passport was not found');
  }
  return row.snapshot;
}

export async function listLeaderboard(prisma: PrismaClient, page: PageRequest) {
  const designers = await prisma.catalogDesigner.findMany({
    select: { sourceId: true },
  });
  const publicIds = designers.map((row) => row.sourceId);
  if (publicIds.length === 0) return { items: [], total: 0 };

  const where: Prisma.CatalogRankWhereInput = {
    publicRankOptIn: true,
    profileId: { in: publicIds },
  };
  const [ranks, total] = await Promise.all([
    prisma.catalogRank.findMany({
      where,
      orderBy: [{ totalStyleCredits: 'desc' }, { updatedAt: 'asc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.catalogRank.count({ where }),
  ]);
  const designerRows = await prisma.catalogDesigner.findMany({
    where: { sourceId: { in: ranks.map((row) => row.profileId) } },
  });
  const designerById = new Map(designerRows.map((row) => [row.sourceId, row]));

  const items = ranks
    .map((rank) => {
      const designer = designerById.get(rank.profileId);
      if (!designer) return null;
      const snapshot = asRecord(rank.snapshot);
      return {
        profileId: rank.profileId,
        designerSlug: designer.slug,
        displayName: designer.displayName,
        avatarUrl: designer.avatarUrl,
        city: designer.city,
        country: designer.country,
        verified: designer.verificationStatus === 'verified',
        rankTitle: rank.rankTitle,
        totalStyleCredits: rank.totalStyleCredits,
        approvedStyleboxes: asNumber(snapshot.approvedStyleboxes) ?? 0,
        achievedAt: asString(snapshot.achievedAt),
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return { items, total };
}

export async function searchCatalog(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { q?: string; type?: string } = {},
) {
  const where: Prisma.CatalogSearchDocumentWhereInput = {};
  if (filters.type) where.entityType = filters.type;
  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q, mode: 'insensitive' } },
      { body: { contains: filters.q, mode: 'insensitive' } },
    ];
  }
  const [rows, total] = await Promise.all([
    prisma.catalogSearchDocument.findMany({
      where,
      orderBy: [{ verified: 'desc' }, { updatedAt: 'desc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.catalogSearchDocument.count({ where }),
  ]);
  return {
    items: rows.map((row) => ({
      entityType: row.entityType,
      entityId: row.entityId,
      slug: row.slug,
      title: row.title,
      snippet: row.body.length > 200 ? `${row.body.slice(0, 197)}...` : row.body,
      verified: row.verified,
      updatedAt: row.updatedAt,
    })),
    total,
  };
}
