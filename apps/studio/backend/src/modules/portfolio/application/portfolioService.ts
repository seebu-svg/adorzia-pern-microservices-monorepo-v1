import type {
  Collection,
  Design,
  DesignMedia,
  DesignProcessStage,
  Prisma,
  PrismaClient,
} from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import { assertVersion, parseExpectedVersion, type PageRequest } from '../../shared/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import { normalizeSlug, slugifyTitle } from '../domain/slugs.js';
import type {
  CreateCollectionInput,
  CreateDesignInput,
  UpdateCollectionInput,
  UpdateDesignInput,
} from '../presentation/portfolio.validators.js';
import type { Request } from 'express';

type DesignWithRelations = Design & {
  media: DesignMedia[];
  processStages: DesignProcessStage[];
  collectionDesigns?: { collectionId: string }[];
};

type CollectionWithDesigns = Collection & {
  collectionDesigns: { designId: string; position: number; design: Design }[];
};

async function allocateDesignSlug(
  prisma: PrismaClient,
  profileId: string,
  base: string,
): Promise<string> {
  const candidate = normalizeSlug(slugifyTitle(base));
  for (let suffix = 0; suffix < 50; suffix += 1) {
    const slug = suffix === 0 ? candidate : `${candidate}-${suffix + 1}`;
    const existing = await prisma.design.findUnique({
      where: { profileId_slug: { profileId, slug } },
      select: { id: true },
    });
    if (!existing) return slug;
  }
  return `${candidate}-${crypto.randomUUID().slice(0, 8)}`;
}

async function allocateCollectionSlug(
  prisma: PrismaClient,
  profileId: string,
  base: string,
): Promise<string> {
  const candidate = normalizeSlug(slugifyTitle(base));
  for (let suffix = 0; suffix < 50; suffix += 1) {
    const slug = suffix === 0 ? candidate : `${candidate}-${suffix + 1}`;
    const existing = await prisma.collection.findUnique({
      where: { profileId_slug: { profileId, slug } },
      select: { id: true },
    });
    if (!existing) return slug;
  }
  return `${candidate}-${crypto.randomUUID().slice(0, 8)}`;
}

async function assertOwnedReadyAssets(
  prisma: PrismaClient,
  profileId: string,
  assetIds: string[],
): Promise<void> {
  if (assetIds.length === 0) return;
  const unique = [...new Set(assetIds)];
  const assets = await prisma.mediaAsset.findMany({ where: { id: { in: unique } } });
  if (assets.length !== unique.length) {
    throw new HttpError(404, 'MEDIA_NOT_FOUND', 'One or more media assets were not found');
  }
  for (const asset of assets) {
    if (asset.ownerProfileId !== profileId) {
      throw new HttpError(404, 'MEDIA_NOT_FOUND', 'One or more media assets were not found');
    }
    if (asset.status !== 'ready') {
      throw new HttpError(422, 'MEDIA_NOT_READY', 'Media assets must complete upload before use', {
        mediaAssetId: asset.id,
      });
    }
  }
}

function mapMediaInput(
  media: NonNullable<CreateDesignInput['media']>,
): Prisma.DesignMediaCreateWithoutDesignInput[] {
  return media.map((item, index) => ({
    mediaAssetId: item.mediaAssetId,
    kind: item.kind,
    caption: item.caption ?? null,
    altText: item.altText ?? null,
    position: item.position ?? index,
    isCover: item.isCover ?? index === 0,
  }));
}

function mapProcessInput(
  stages: NonNullable<CreateDesignInput['processStages']>,
): Prisma.DesignProcessStageCreateWithoutDesignInput[] {
  return stages.map((stage, index) => ({
    phase: stage.phase,
    title: stage.title,
    description: stage.description ?? null,
    period: stage.period ?? null,
    position: stage.position ?? index,
  }));
}

function serializeMedia(media: DesignMedia) {
  return {
    id: media.id,
    mediaAssetId: media.mediaAssetId,
    kind: media.kind,
    caption: media.caption,
    altText: media.altText,
    position: media.position,
    isCover: media.isCover,
  };
}

export function serializeOwnerDesign(design: DesignWithRelations) {
  return {
    id: design.id,
    profileId: design.profileId,
    slug: design.slug,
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
    visibility: design.visibility,
    featured: design.featured,
    archivedAt: design.archivedAt,
    archiveReason: design.archiveReason,
    contentVersion: design.contentVersion,
    createdAt: design.createdAt,
    updatedAt: design.updatedAt,
    media: design.media.map(serializeMedia),
    processStages: design.processStages.map((stage) => ({
      id: stage.id,
      phase: stage.phase,
      title: stage.title,
      description: stage.description,
      period: stage.period,
      position: stage.position,
    })),
    collectionIds: design.collectionDesigns?.map((entry) => entry.collectionId) ?? [],
  };
}

export function serializeOwnerCollection(collection: CollectionWithDesigns) {
  return {
    id: collection.id,
    profileId: collection.profileId,
    slug: collection.slug,
    name: collection.name,
    description: collection.description,
    season: collection.season,
    year: collection.year,
    visibility: collection.visibility,
    coverDesignId: collection.coverDesignId,
    publishedAt: collection.publishedAt,
    contentVersion: collection.contentVersion,
    createdAt: collection.createdAt,
    updatedAt: collection.updatedAt,
    designs: collection.collectionDesigns
      .sort((a, b) => a.position - b.position)
      .map((entry) => ({
        id: entry.design.id,
        slug: entry.design.slug,
        title: entry.design.title,
        visibility: entry.design.visibility,
        archivedAt: entry.design.archivedAt,
        position: entry.position,
      })),
  };
}

export async function listDesigns(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: PageRequest,
  filters: { visibility?: 'private' | 'draft' | 'public'; archived?: boolean },
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const where: Prisma.DesignWhereInput = {
    profileId: profile.id,
    deletedAt: null,
    ...(filters.visibility ? { visibility: filters.visibility } : {}),
    ...(filters.archived === true ? { archivedAt: { not: null } } : {}),
    ...(filters.archived === false ? { archivedAt: null } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.design.count({ where }),
    prisma.design.findMany({
      where,
      include: {
        media: { orderBy: { position: 'asc' } },
        processStages: { orderBy: { position: 'asc' } },
        collectionDesigns: { select: { collectionId: true } },
      },
      orderBy: { updatedAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeOwnerDesign), total };
}

export async function getDesign(prisma: PrismaClient, user: AuthenticatedUser, designId: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  const design = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
    include: {
      media: { orderBy: { position: 'asc' } },
      processStages: { orderBy: { position: 'asc' } },
      collectionDesigns: { select: { collectionId: true } },
    },
  });
  if (!design) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  return serializeOwnerDesign(design);
}

function catalogStateForDesign(design: Pick<Design, 'visibility' | 'archivedAt' | 'deletedAt'>) {
  if (design.deletedAt) return 'deleted';
  if (design.archivedAt) return 'archived';
  return design.visibility;
}

export async function createDesign(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateDesignInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const slug = input.slug ? normalizeSlug(input.slug) : await allocateDesignSlug(prisma, profile.id, input.title);
  const existing = await prisma.design.findUnique({
    where: { profileId_slug: { profileId: profile.id, slug } },
    select: { id: true, deletedAt: true },
  });
  if (existing) throw new HttpError(409, 'SLUG_TAKEN', 'A design with this slug already exists');
  await assertOwnedReadyAssets(prisma, profile.id, (input.media ?? []).map((item) => item.mediaAssetId));

  const created = await prisma.$transaction(async (tx) => {
    const design = await tx.design.create({
      data: {
        profileId: profile.id,
        slug,
        title: input.title,
        tagline: input.tagline ?? null,
        description: input.description ?? null,
        processStatement: input.processStatement ?? null,
        category: input.category ?? null,
        discipline: input.discipline ?? 'fashion',
        client: input.client ?? null,
        role: input.role ?? null,
        season: input.season ?? null,
        year: input.year ?? null,
        tags: input.tags ?? [],
        materials: input.materials ?? [],
        visibility: input.visibility ?? 'private',
        featured: input.featured ?? false,
        media: { create: mapMediaInput(input.media ?? []) },
        processStages: { create: mapProcessInput(input.processStages ?? []) },
      },
      include: {
        media: { orderBy: { position: 'asc' } },
        processStages: { orderBy: { position: 'asc' } },
        collectionDesigns: true,
      },
    });
    if (design.visibility === 'public') {
      await enqueueOutbox(tx, {
        aggregateType: 'design',
        aggregateId: design.id,
        aggregateVersion: design.contentVersion,
        eventType: 'studio.design.changed',
        payload: {
          designId: design.id,
          profileId: profile.id,
          visibility: 'public',
          version: design.contentVersion,
        },
        catalogEntity: { entityType: 'design', state: 'public', version: design.contentVersion },
      });
    }
    return design;
  });
  return serializeOwnerDesign(created);
}

export async function updateDesign(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  designId: string,
  input: UpdateDesignInput,
  req: Request,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  const expected = parseExpectedVersion(req, input.contentVersion);
  assertVersion(expected, existing.contentVersion);
  if (input.media !== undefined) {
    await assertOwnedReadyAssets(prisma, profile.id, input.media.map((item) => item.mediaAssetId));
  }

  const updated = await prisma.$transaction(async (tx) => {
    const data: Prisma.DesignUpdateInput = {
      contentVersion: { increment: 1 },
    };
    for (const field of [
      'title',
      'tagline',
      'description',
      'processStatement',
      'category',
      'client',
      'role',
      'season',
      'year',
      'featured',
    ] as const) {
      if (input[field] !== undefined) {
        (data as Record<string, unknown>)[field] = input[field];
      }
    }
    if (input.discipline !== undefined) data.discipline = input.discipline;
    if (input.tags !== undefined) data.tags = input.tags;
    if (input.materials !== undefined) data.materials = input.materials;
    if (input.visibility !== undefined) data.visibility = input.visibility;

    if (input.media !== undefined) {
      await tx.designMedia.deleteMany({ where: { designId: existing.id } });
      data.media = { create: mapMediaInput(input.media) };
    }
    if (input.processStages !== undefined) {
      await tx.designProcessStage.deleteMany({ where: { designId: existing.id } });
      data.processStages = { create: mapProcessInput(input.processStages) };
    }

    const next = await tx.design.update({
      where: { id: existing.id },
      data,
      include: {
        media: { orderBy: { position: 'asc' } },
        processStages: { orderBy: { position: 'asc' } },
        collectionDesigns: { select: { collectionId: true } },
      },
    });

    await enqueueOutbox(tx, {
      aggregateType: 'design',
      aggregateId: next.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.design.changed',
      payload: {
        designId: next.id,
        profileId: profile.id,
        visibility: catalogStateForDesign(next),
        version: next.contentVersion,
      },
      catalogEntity: {
        entityType: 'design',
        state: catalogStateForDesign(next),
        version: next.contentVersion,
      },
    });
    return next;
  });
  return serializeOwnerDesign(updated);
}

export async function setDesignVisibility(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  designId: string,
  visibility: 'private' | 'draft' | 'public',
  req: Request,
  bodyVersion?: number,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  const expected = parseExpectedVersion(req, bodyVersion);
  assertVersion(expected, existing.contentVersion);
  if (visibility === 'public' && existing.archivedAt) {
    throw new HttpError(422, 'DESIGN_ARCHIVED', 'Archived designs cannot be made public');
  }

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.design.update({
      where: { id: existing.id },
      data: { visibility, contentVersion: { increment: 1 } },
      include: {
        media: { orderBy: { position: 'asc' } },
        processStages: { orderBy: { position: 'asc' } },
        collectionDesigns: { select: { collectionId: true } },
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'design',
      aggregateId: next.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.design.changed',
      payload: {
        designId: next.id,
        profileId: profile.id,
        visibility,
        version: next.contentVersion,
      },
      catalogEntity: { entityType: 'design', state: visibility, version: next.contentVersion },
    });
    return next;
  });
  return serializeOwnerDesign(updated);
}

export async function archiveDesign(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  designId: string,
  reason?: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.design.update({
      where: { id: existing.id },
      data: {
        archivedAt: new Date(),
        archiveReason: reason ?? null,
        visibility: 'private',
        contentVersion: { increment: 1 },
      },
      include: {
        media: { orderBy: { position: 'asc' } },
        processStages: { orderBy: { position: 'asc' } },
        collectionDesigns: { select: { collectionId: true } },
      },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'design',
      aggregateId: next.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.design.changed',
      payload: {
        designId: next.id,
        profileId: profile.id,
        visibility: 'private',
        version: next.contentVersion,
      },
      catalogEntity: { entityType: 'design', state: 'archived', version: next.contentVersion },
    });
    return next;
  });
  return serializeOwnerDesign(updated);
}

export async function deleteDesign(prisma: PrismaClient, user: AuthenticatedUser, designId: string) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.design.findFirst({
    where: { id: designId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'DESIGN_NOT_FOUND', 'Design was not found');
  await prisma.$transaction(async (tx) => {
    const next = await tx.design.update({
      where: { id: existing.id },
      data: { deletedAt: new Date(), visibility: 'private', contentVersion: { increment: 1 } },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'design',
      aggregateId: next.id,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.design.changed',
      payload: {
        designId: next.id,
        profileId: profile.id,
        visibility: 'private',
        version: next.contentVersion,
      },
      catalogEntity: { entityType: 'design', state: 'deleted', version: next.contentVersion },
    });
  });
}

// ---------------------------------------------------------------------------
// Collections
// ---------------------------------------------------------------------------

const collectionInclude = {
  collectionDesigns: {
    orderBy: { position: 'asc' as const },
    include: { design: true },
  },
};

export async function listCollections(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: PageRequest,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const where: Prisma.CollectionWhereInput = { profileId: profile.id, deletedAt: null };
  const [total, rows] = await Promise.all([
    prisma.collection.count({ where }),
    prisma.collection.findMany({
      where,
      include: collectionInclude,
      orderBy: { updatedAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeOwnerCollection), total };
}

export async function getCollection(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  collectionId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const collection = await prisma.collection.findFirst({
    where: { id: collectionId, profileId: profile.id, deletedAt: null },
    include: collectionInclude,
  });
  if (!collection) throw new HttpError(404, 'COLLECTION_NOT_FOUND', 'Collection was not found');
  return serializeOwnerCollection(collection);
}

async function assertOwnedDesignIds(
  prisma: PrismaClient,
  profileId: string,
  designIds: string[],
): Promise<void> {
  const unique = [...new Set(designIds)];
  if (unique.length === 0) return;
  const count = await prisma.design.count({
    where: { id: { in: unique }, profileId, deletedAt: null },
  });
  if (count !== unique.length) {
    throw new HttpError(422, 'INVALID_DESIGN_IDS', 'One or more designs were not found in your portfolio');
  }
}

async function emitCollectionChanged(
  tx: Prisma.TransactionClient,
  collection: Collection,
  state: string,
) {
  await enqueueOutbox(tx, {
    aggregateType: 'collection',
    aggregateId: collection.id,
    aggregateVersion: collection.contentVersion,
    eventType: 'studio.collection.changed',
    payload: {
      collectionId: collection.id,
      profileId: collection.profileId,
      visibility: state,
      version: collection.contentVersion,
    },
    catalogEntity: { entityType: 'collection', state, version: collection.contentVersion },
  });
}

export async function createCollection(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateCollectionInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const slug = input.slug ? normalizeSlug(input.slug) : await allocateCollectionSlug(prisma, profile.id, input.name);
  const existing = await prisma.collection.findUnique({
    where: { profileId_slug: { profileId: profile.id, slug } },
    select: { id: true },
  });
  if (existing) throw new HttpError(409, 'SLUG_TAKEN', 'A collection with this slug already exists');
  const designIds = input.designIds ?? [];
  await assertOwnedDesignIds(prisma, profile.id, designIds);
  if (input.coverDesignId && !designIds.includes(input.coverDesignId)) {
    await assertOwnedDesignIds(prisma, profile.id, [input.coverDesignId]);
  }

  const created = await prisma.$transaction(async (tx) => {
    const collection = await tx.collection.create({
      data: {
        profileId: profile.id,
        slug,
        name: input.name,
        description: input.description ?? null,
        season: input.season ?? null,
        year: input.year ?? null,
        visibility: input.visibility ?? 'private',
        coverDesignId: input.coverDesignId ?? null,
        publishedAt: input.visibility === 'public' ? new Date() : null,
        collectionDesigns: {
          create: designIds.map((designId, position) => ({ designId, position })),
        },
      },
      include: collectionInclude,
    });
    await emitCollectionChanged(tx, collection, collection.visibility);
    return collection;
  });
  return serializeOwnerCollection(created);
}

export async function updateCollection(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  collectionId: string,
  input: UpdateCollectionInput,
  req: Request,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.collection.findFirst({
    where: { id: collectionId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'COLLECTION_NOT_FOUND', 'Collection was not found');
  assertVersion(parseExpectedVersion(req, input.contentVersion), existing.contentVersion);
  if (input.coverDesignId) await assertOwnedDesignIds(prisma, profile.id, [input.coverDesignId]);

  const updated = await prisma.$transaction(async (tx) => {
    const data: Prisma.CollectionUpdateInput = { contentVersion: { increment: 1 } };
    for (const field of ['name', 'description', 'season', 'year', 'coverDesignId'] as const) {
      if (input[field] !== undefined) {
        (data as Record<string, unknown>)[field] = input[field];
      }
    }
    if (input.visibility !== undefined) {
      data.visibility = input.visibility;
      if (input.visibility === 'public' && !existing.publishedAt) data.publishedAt = new Date();
    }
    const next = await tx.collection.update({
      where: { id: existing.id },
      data,
      include: collectionInclude,
    });
    await emitCollectionChanged(tx, next, next.visibility);
    return next;
  });
  return serializeOwnerCollection(updated);
}

export async function setCollectionDesigns(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  collectionId: string,
  designIds: string[],
  req: Request,
  bodyVersion?: number,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.collection.findFirst({
    where: { id: collectionId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'COLLECTION_NOT_FOUND', 'Collection was not found');
  assertVersion(parseExpectedVersion(req, bodyVersion), existing.contentVersion);
  await assertOwnedDesignIds(prisma, profile.id, designIds);

  const updated = await prisma.$transaction(async (tx) => {
    await tx.collectionDesign.deleteMany({ where: { collectionId: existing.id } });
    if (designIds.length > 0) {
      await tx.collectionDesign.createMany({
        data: designIds.map((designId, position) => ({
          collectionId: existing.id,
          designId,
          position,
        })),
      });
    }
    const next = await tx.collection.update({
      where: { id: existing.id },
      data: { contentVersion: { increment: 1 } },
      include: collectionInclude,
    });
    await emitCollectionChanged(tx, next, next.visibility);
    return next;
  });
  return serializeOwnerCollection(updated);
}

export async function deleteCollection(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  collectionId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await prisma.collection.findFirst({
    where: { id: collectionId, profileId: profile.id, deletedAt: null },
  });
  if (!existing) throw new HttpError(404, 'COLLECTION_NOT_FOUND', 'Collection was not found');
  await prisma.$transaction(async (tx) => {
    const next = await tx.collection.update({
      where: { id: existing.id },
      data: { deletedAt: new Date(), visibility: 'private', contentVersion: { increment: 1 } },
    });
    await emitCollectionChanged(tx, next, 'deleted');
  });
}
