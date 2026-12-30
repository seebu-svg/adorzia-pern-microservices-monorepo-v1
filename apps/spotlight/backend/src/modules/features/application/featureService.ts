import { DOMAIN_EVENT_TYPES } from '@adorzia/event-contracts';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Prisma, PrismaClient } from '#prisma-client';

import { enqueueOutbox } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import type { PageRequest } from '../../shared/http.js';
import { requirePublicPublication } from '../../shared/studioCatalog.js';
import type { CreateFeatureInput } from '../presentation/feature.validators.js';

/** Creates an editorial feature referencing a published Studio publication. */
export async function createFeature(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateFeatureInput,
) {
  const publication = await requirePublicPublication(input.publicationId);
  const existing = await prisma.editorialFeature.findUnique({
    where: { publicationId: input.publicationId },
  });
  if (existing) {
    throw new HttpError(
      409,
      'FEATURE_ALREADY_EXISTS',
      'An editorial feature already exists for this publication',
      { featureId: existing.id },
    );
  }

  const now = new Date();
  let scheduledFor: Date | null = null;
  if (input.scheduledFor) {
    const date = new Date(input.scheduledFor);
    if (Number.isNaN(date.getTime())) {
      throw new HttpError(400, 'INVALID_SCHEDULE', 'scheduledFor must be an ISO date-time');
    }
    scheduledFor = date;
  }
  const publishNow = !scheduledFor || scheduledFor.getTime() <= now.getTime();
  const title =
    input.title ??
    (typeof publication.title === 'string' && publication.title.length > 0
      ? publication.title
      : 'Spotlight Feature');

  return prisma.$transaction(async (tx) => {
    const feature = await tx.editorialFeature.create({
      data: {
        publicationId: input.publicationId,
        profileId:
          typeof publication.profileId === 'string' && publication.profileId
            ? publication.profileId
            : null,
        title,
        description: input.description ?? null,
        state: publishNow ? 'published' : 'draft',
        scheduledFor,
        publishedAt: publishNow ? now : null,
        createdBySubject: user.subject,
      },
    });
    if (publishNow) {
      await enqueueOutbox(tx, {
        aggregateType: 'editorial_feature',
        aggregateId: feature.id,
        eventType: DOMAIN_EVENT_TYPES.featurePublished,
        payload: {
          featureId: feature.id,
          publicationId: feature.publicationId,
          title: feature.title,
          state: 'published',
        },
      });
    }
    return feature;
  });
}

export async function listFeatures(
  prisma: PrismaClient,
  page: PageRequest,
  filters: { state?: string },
) {
  const where: Prisma.EditorialFeatureWhereInput = {
    ...(filters.state ? { state: filters.state as never } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.editorialFeature.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: page.skip,
      take: page.take,
    }),
    prisma.editorialFeature.count({ where }),
  ]);
  return { items, total };
}

export async function getFeature(prisma: PrismaClient, featureId: string) {
  const feature = await prisma.editorialFeature.findUnique({ where: { id: featureId } });
  if (!feature) throw new HttpError(404, 'FEATURE_NOT_FOUND', 'Editorial feature was not found');
  return feature;
}

/** Publishes a draft feature immediately and emits `spotlight.feature.published`. */
export async function publishFeature(prisma: PrismaClient, featureId: string) {
  return prisma.$transaction(async (tx) => {
    const feature = await tx.editorialFeature.findUnique({ where: { id: featureId } });
    if (!feature) throw new HttpError(404, 'FEATURE_NOT_FOUND', 'Editorial feature was not found');
    if (feature.state === 'published') return feature;
    const now = new Date();
    const updated = await tx.editorialFeature.update({
      where: { id: feature.id },
      data: { state: 'published', publishedAt: now, unpublishedAt: null },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'editorial_feature',
      aggregateId: updated.id,
      eventType: DOMAIN_EVENT_TYPES.featurePublished,
      payload: {
        featureId: updated.id,
        publicationId: updated.publicationId,
        title: updated.title,
        state: 'published',
      },
    });
    return updated;
  });
}

/** Unpublishes a live feature and emits `spotlight.feature.published` with state unpublished. */
export async function unpublishFeature(prisma: PrismaClient, featureId: string) {
  return prisma.$transaction(async (tx) => {
    const feature = await tx.editorialFeature.findUnique({ where: { id: featureId } });
    if (!feature) throw new HttpError(404, 'FEATURE_NOT_FOUND', 'Editorial feature was not found');
    if (feature.state === 'unpublished') return feature;
    if (feature.state !== 'published') {
      throw new HttpError(409, 'FEATURE_NOT_PUBLISHED', 'Only published features can be unpublished');
    }
    const now = new Date();
    const updated = await tx.editorialFeature.update({
      where: { id: feature.id },
      data: { state: 'unpublished', unpublishedAt: now },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'editorial_feature',
      aggregateId: updated.id,
      eventType: DOMAIN_EVENT_TYPES.featurePublished,
      payload: {
        featureId: updated.id,
        publicationId: updated.publicationId,
        title: updated.title,
        state: 'unpublished',
      },
    });
    return updated;
  });
}

/** Publishes features whose scheduled time has arrived. Returns how many were published. */
export async function publishDueFeatures(prisma: PrismaClient): Promise<{ published: number }> {
  const now = new Date();
  const due = await prisma.editorialFeature.findMany({
    where: { state: 'draft', scheduledFor: { lte: now } },
    orderBy: { scheduledFor: 'asc' },
    take: 50,
    select: { id: true },
  });
  let published = 0;
  for (const row of due) {
    await prisma.$transaction(async (tx) => {
      const feature = await tx.editorialFeature.findUnique({ where: { id: row.id } });
      if (!feature || feature.state !== 'draft') return;
      const updated = await tx.editorialFeature.update({
        where: { id: feature.id },
        data: { state: 'published', publishedAt: now },
      });
      await enqueueOutbox(tx, {
        aggregateType: 'editorial_feature',
        aggregateId: updated.id,
        eventType: DOMAIN_EVENT_TYPES.featurePublished,
        payload: {
          featureId: updated.id,
          publicationId: updated.publicationId,
          title: updated.title,
          state: 'published',
        },
      });
      published += 1;
    });
  }
  return { published };
}

/** Auto-unpublishes features when the referenced Studio publication leaves the public catalog. */
export async function unpublishFeaturesForPublication(
  prisma: PrismaClient,
  publicationId: string,
): Promise<boolean> {
  return prisma.$transaction(async (tx) => {
    const feature = await tx.editorialFeature.findUnique({ where: { publicationId } });
    if (!feature || feature.state !== 'published') return false;
    const now = new Date();
    const updated = await tx.editorialFeature.update({
      where: { id: feature.id },
      data: { state: 'unpublished', unpublishedAt: now },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'editorial_feature',
      aggregateId: updated.id,
      eventType: DOMAIN_EVENT_TYPES.featurePublished,
      payload: {
        featureId: updated.id,
        publicationId: updated.publicationId,
        title: updated.title,
        state: 'unpublished',
      },
    });
    return true;
  });
}
