import type {
  DesignerProfile,
  Prisma,
  PrismaClient,
  Publication,
  PublicationRevision,
} from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';
import type { Request } from 'express';

import { enqueueOutbox, type OutboxTransaction } from '../../../events/outbox.js';
import { HttpError } from '../../../utils/http.js';
import { assertVersion, parseExpectedVersion, type PageRequest } from '../../shared/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import { normalizeSlug, slugifyTitle } from '../../portfolio/domain/slugs.js';
import {
  EDITABLE_PUBLICATION_STATUSES,
  SUBMITTABLE_PUBLICATION_STATUSES,
  buildInitialGates,
  nextStatusOnApproval,
  type PublicationStatusValue,
} from '../domain/publicationLifecycle.js';
import {
  publicationInclude,
  serializeOwnerPublication,
  type PublicationWithRelations,
} from './publicationWorkflow.js';
import type {
  CreatePublicationInput,
  UpdatePublicationInput,
} from '../presentation/publication.validators.js';

async function allocatePublicationSlug(
  prisma: PrismaClient,
  profileId: string,
  base: string,
): Promise<string> {
  const candidate = normalizeSlug(slugifyTitle(base));
  for (let suffix = 0; suffix < 50; suffix += 1) {
    const slug = suffix === 0 ? candidate : `${candidate}-${suffix + 1}`;
    const existing = await prisma.publication.findUnique({
      where: { profileId_slug: { profileId, slug } },
      select: { id: true },
    });
    if (!existing) return slug;
  }
  return `${candidate}-${crypto.randomUUID().slice(0, 8)}`;
}

async function assertOwnedDesigns(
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

async function assertOwnedCollection(
  prisma: PrismaClient,
  profileId: string,
  collectionId: string | null | undefined,
): Promise<void> {
  if (!collectionId) return;
  const collection = await prisma.collection.findFirst({
    where: { id: collectionId, profileId, deletedAt: null },
    select: { id: true },
  });
  if (!collection) {
    throw new HttpError(422, 'INVALID_COLLECTION_ID', 'Collection was not found in your portfolio');
  }
}

async function assertOwnedReadyMedia(
  prisma: PrismaClient,
  profileId: string,
  mediaId: string | null | undefined,
): Promise<void> {
  if (!mediaId) return;
  const asset = await prisma.mediaAsset.findFirst({ where: { id: mediaId, ownerProfileId: profileId } });
  if (!asset) throw new HttpError(422, 'INVALID_MEDIA_ID', 'Media asset was not found');
  if (asset.status !== 'ready') {
    throw new HttpError(422, 'MEDIA_NOT_READY', 'Media assets must complete upload before use');
  }
}

function mapAttributions(
  attributions: NonNullable<CreatePublicationInput['attributions']>,
): Prisma.PublicationAttributionCreateWithoutPublicationInput[] {
  return attributions.map((row, index) => ({
    name: row.name,
    role: row.role,
    creditLabel: row.creditLabel ?? null,
    publicCredit: row.publicCredit ?? false,
    contributorProfileId: row.contributorProfileId ?? null,
    position: row.position ?? index,
  }));
}

async function findOwnedPublicationRow(
  prisma: PrismaClient,
  profileId: string,
  publicationId: string,
): Promise<Publication> {
  const pub = await prisma.publication.findFirst({
    where: { id: publicationId, profileId, deletedAt: null },
  });
  if (!pub) throw new HttpError(404, 'PUBLICATION_NOT_FOUND', 'Publication was not found');
  return pub;
}

async function loadOwnerPublication(
  prisma: PrismaClient,
  publicationId: string,
): Promise<PublicationWithRelations> {
  const pub = await prisma.publication.findUnique({
    where: { id: publicationId },
    include: publicationInclude,
  });
  if (!pub) throw new HttpError(404, 'PUBLICATION_NOT_FOUND', 'Publication was not found');
  return pub;
}

async function recordTransition(
  tx: OutboxTransaction,
  publicationId: string,
  fromStatus: PublicationStatusValue | null,
  toStatus: PublicationStatusValue,
  actorType: string,
  actorSubject: string | null,
  reason: string | null,
): Promise<void> {
  await tx.publicationTransition.create({
    data: {
      publicationId,
      fromStatus: fromStatus as never,
      toStatus: toStatus as never,
      actorType,
      actorSubject,
      reason,
    },
  });
}

export async function listPublications(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  page: PageRequest,
  filters: { status?: PublicationStatusValue },
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const where: Prisma.PublicationWhereInput = {
    profileId: profile.id,
    deletedAt: null,
    ...(filters.status ? { status: filters.status } : {}),
  };
  const [total, rows] = await Promise.all([
    prisma.publication.count({ where }),
    prisma.publication.findMany({
      where,
      include: publicationInclude,
      orderBy: { updatedAt: 'desc' },
      skip: page.skip,
      take: page.take,
    }),
  ]);
  return { items: rows.map(serializeOwnerPublication), total };
}

export async function getPublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await findOwnedPublicationRow(prisma, profile.id, publicationId);
  const pub = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(pub);
}

export async function createPublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreatePublicationInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const slug = input.slug
    ? normalizeSlug(input.slug)
    : await allocatePublicationSlug(prisma, profile.id, input.title);
  const existing = await prisma.publication.findUnique({
    where: { profileId_slug: { profileId: profile.id, slug } },
    select: { id: true },
  });
  if (existing) throw new HttpError(409, 'SLUG_TAKEN', 'A publication with this slug already exists');
  const designIds = input.designIds ?? [];
  await assertOwnedDesigns(prisma, profile.id, designIds);
  await assertOwnedCollection(prisma, profile.id, input.collectionId);
  await assertOwnedReadyMedia(prisma, profile.id, input.coverMediaId);

  const created = await prisma.$transaction(async (tx) => {
    const pub = await tx.publication.create({
      data: {
        profileId: profile.id,
        slug,
        title: input.title,
        kind: input.kind ?? 'lookbook',
        collectionId: input.collectionId ?? null,
        brandOrgId: input.brandOrgId ?? null,
        description: input.description ?? null,
        tags: input.tags ?? [],
        coverMediaId: input.coverMediaId ?? null,
        status: 'draft',
        designs: {
          create: designIds.map((designId, position) => ({ designId, position })),
        },
        attributions: { create: mapAttributions(input.attributions ?? []) },
      },
    });
    await recordTransition(tx, pub.id, null, 'draft', 'owner', user.subject ?? null, 'publication created');
    return pub;
  });
  const loaded = await loadOwnerPublication(prisma, created.id);
  return serializeOwnerPublication(loaded);
}

export async function updatePublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
  input: UpdatePublicationInput,
  req: Request,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await findOwnedPublicationRow(prisma, profile.id, publicationId);
  if (!EDITABLE_PUBLICATION_STATUSES.includes(existing.status)) {
    throw new HttpError(409, 'PUBLICATION_NOT_EDITABLE', 'Publication can only be edited in draft, changes requested or rejected state', {
      status: existing.status,
    });
  }
  assertVersion(parseExpectedVersion(req, input.contentVersion), existing.contentVersion);
  if (input.designIds !== undefined) await assertOwnedDesigns(prisma, profile.id, input.designIds);
  if (input.collectionId !== undefined) await assertOwnedCollection(prisma, profile.id, input.collectionId);
  if (input.coverMediaId !== undefined) await assertOwnedReadyMedia(prisma, profile.id, input.coverMediaId);

  await prisma.$transaction(async (tx) => {
    const data: Prisma.PublicationUpdateInput = { contentVersion: { increment: 1 } };
    for (const field of [
      'title',
      'kind',
      'collectionId',
      'brandOrgId',
      'description',
      'tags',
      'coverMediaId',
    ] as const) {
      if (input[field] !== undefined) {
        (data as Record<string, unknown>)[field] = input[field];
      }
    }
    if (input.designIds !== undefined) {
      await tx.publicationDesign.deleteMany({ where: { publicationId: existing.id } });
      if (input.designIds.length > 0) {
        await tx.publicationDesign.createMany({
          data: input.designIds.map((designId, position) => ({
            publicationId: existing.id,
            designId,
            position,
          })),
        });
      }
    }
    if (input.attributions !== undefined) {
      await tx.publicationAttribution.deleteMany({ where: { publicationId: existing.id } });
      if (input.attributions.length > 0) {
        await tx.publicationAttribution.createMany({
          data: input.attributions.map((row, index) => ({
            publicationId: existing.id,
            name: row.name,
            role: row.role,
            creditLabel: row.creditLabel ?? null,
            publicCredit: row.publicCredit ?? false,
            contributorProfileId: row.contributorProfileId ?? null,
            position: row.position ?? index,
          })),
        });
      }
    }
    await tx.publication.update({ where: { id: existing.id }, data });
  });

  const loaded = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(loaded);
}

/** Creates an immutable snapshot for the current submission revision. */
async function createRevisionSnapshot(
  tx: OutboxTransaction,
  pub: PublicationWithRelations,
  revisionNo: number,
  userSubject: string,
): Promise<void> {
  const snapshot = {
    publication: {
      id: pub.id,
      slug: pub.slug,
      title: pub.title,
      kind: pub.kind,
      description: pub.description,
      tags: pub.tags,
      collectionId: pub.collectionId,
      brandOrgId: pub.brandOrgId,
      coverMediaId: pub.coverMediaId,
    },
    profile: {
      id: pub.profileId,
      displayName: pub.profile?.displayName ?? null,
      publicSlug: pub.profile?.publicSlug ?? null,
      avatarAssetId: pub.profile?.avatarAssetId ?? null,
    },
    designs: pub.designs.map((link) => ({
      designId: link.design.id,
      slug: link.design.slug,
      title: link.design.title,
      visibility: link.design.visibility,
      position: link.position,
    })),
    attributions: pub.attributions.map((row) => ({
      name: row.name,
      role: row.role,
      creditLabel: row.creditLabel,
      publicCredit: row.publicCredit,
      contributorProfileId: row.contributorProfileId,
      position: row.position,
    })),
  };
  await tx.publicationRevision.create({
    data: {
      publicationId: pub.id,
      revisionNo,
      snapshot: snapshot as Prisma.InputJsonValue,
      createdBySubject: userSubject,
    },
  });
}

export async function submitPublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await findOwnedPublicationRow(prisma, profile.id, publicationId);
  if (!SUBMITTABLE_PUBLICATION_STATUSES.includes(existing.status)) {
    throw new HttpError(409, 'PUBLICATION_NOT_SUBMITTABLE', 'Publication cannot be submitted from its current state', {
      status: existing.status,
    });
  }

  const loaded = await loadOwnerPublication(prisma, publicationId);
  const reasons: string[] = [];
  if (!loaded.title.trim()) reasons.push('title is required');
  if (!loaded.profile.displayName.trim()) reasons.push('designer display name is required');
  if (loaded.designs.length === 0) reasons.push('at least one design is required');
  for (const link of loaded.designs) {
    if (link.design.deletedAt || link.design.archivedAt) {
      reasons.push(`design ${link.design.id} is archived or deleted`);
    } else if (link.design.visibility !== 'public') {
      reasons.push(`design ${link.design.id} must be public before submission`);
    }
  }
  if (loaded.coverMediaId) {
    const cover = await prisma.mediaAsset.findFirst({
      where: { id: loaded.coverMediaId, ownerProfileId: profile.id },
    });
    if (!cover || cover.status !== 'ready') reasons.push('cover media must be uploaded and ready');
  }
  if (reasons.length > 0) {
    throw new HttpError(422, 'PUBLICATION_NOT_READY', 'Publication is not ready for review', { reasons });
  }

  const maxRevision = await prisma.publicationRevision.aggregate({
    where: { publicationId },
    _max: { revisionNo: true },
  });
  const nextRevision = (maxRevision._max.revisionNo ?? 0) + 1;
  const gates = buildInitialGates(Boolean(loaded.brandOrgId));
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.publicationGate.deleteMany({ where: { publicationId } });
    await tx.publicationGate.createMany({
      data: gates.map((gate) => ({
        publicationId,
        gate: gate.gate,
        required: gate.required,
        state: gate.state,
        sourceService:
          gate.gate === 'brand' ? 'brands-service' : gate.gate === 'editorial' || gate.gate === 'administrative' ? 'admin-service' : null,
      })),
    });
    const next = await tx.publication.update({
      where: { id: publicationId },
      data: {
        status: 'submitted',
        submittedAt: now,
        currentRevision: nextRevision,
        contentVersion: { increment: 1 },
      },
    });
    await createRevisionSnapshot(tx, loaded, nextRevision, user.subject ?? 'unknown');
    await recordTransition(tx, publicationId, existing.status, 'submitted', 'owner', user.subject ?? null, null);
    await enqueueOutbox(tx, {
      aggregateType: 'publication',
      aggregateId: publicationId,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.publication.submitted',
      payload: {
        publicationId,
        slug: next.slug,
        profileId: profile.id,
        revision: nextRevision,
        brandOrgId: next.brandOrgId,
        gates: gates.map((gate) => ({ gate: gate.gate, required: gate.required })),
        title: next.title,
        designerName: profile.displayName,
      },
    });
  });

  const updated = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(updated);
}

export async function withdrawPublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await findOwnedPublicationRow(prisma, profile.id, publicationId);
  const withdrawable: PublicationStatusValue[] = ['submitted', 'in_review', 'approved', 'scheduled'];
  if (!withdrawable.includes(existing.status)) {
    throw new HttpError(409, 'PUBLICATION_NOT_WITHDRAWABLE', 'Publication cannot be withdrawn from its current state', {
      status: existing.status,
    });
  }
  const wasScheduled = existing.status === 'approved' || existing.status === 'scheduled';

  await prisma.$transaction(async (tx) => {
    const next = await tx.publication.update({
      where: { id: publicationId },
      data: { status: 'withdrawn', scheduledFor: null, contentVersion: { increment: 1 } },
    });
    await recordTransition(tx, publicationId, existing.status, 'withdrawn', 'owner', user.subject ?? null, null);
    if (wasScheduled) {
      await enqueueOutbox(tx, {
        aggregateType: 'publication',
        aggregateId: publicationId,
        aggregateVersion: next.contentVersion,
        eventType: 'studio.publication.unpublished',
        payload: {
          publicationId,
          slug: next.slug,
          profileId: profile.id,
          revision: next.currentRevision,
          version: next.contentVersion,
          state: 'withdrawn',
        },
        catalogEntity: { entityType: 'publication', state: 'withdrawn', version: next.contentVersion },
      });
    }
  });

  const updated = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(updated);
}

export async function unpublishPublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await findOwnedPublicationRow(prisma, profile.id, publicationId);
  if (existing.status !== 'published' && existing.status !== 'scheduled') {
    throw new HttpError(409, 'PUBLICATION_NOT_PUBLISHED', 'Publication is not published or scheduled', {
      status: existing.status,
    });
  }
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    const next = await tx.publication.update({
      where: { id: publicationId },
      data: {
        status: 'unpublished',
        unpublishedAt: now,
        scheduledFor: null,
        contentVersion: { increment: 1 },
      },
    });
    await recordTransition(tx, publicationId, existing.status, 'unpublished', 'owner', user.subject ?? null, null);
    await enqueueOutbox(tx, {
      aggregateType: 'publication',
      aggregateId: publicationId,
      aggregateVersion: next.contentVersion,
      eventType: 'studio.publication.unpublished',
      payload: {
        publicationId,
        slug: next.slug,
        profileId: profile.id,
        revision: next.currentRevision,
        version: next.contentVersion,
        state: 'unpublished',
      },
      catalogEntity: { entityType: 'publication', state: 'unpublished', version: next.contentVersion },
    });
  });

  const updated = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(updated);
}

export async function schedulePublication(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
  scheduledForIso: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  const existing = await findOwnedPublicationRow(prisma, profile.id, publicationId);
  const scheduledFor = new Date(scheduledForIso);
  if (Number.isNaN(scheduledFor.getTime())) {
    throw new HttpError(400, 'INVALID_SCHEDULE_TIME', 'scheduledFor must be an ISO timestamp');
  }
  if (scheduledFor.getTime() <= Date.now()) {
    throw new HttpError(422, 'SCHEDULE_IN_PAST', 'scheduledFor must be in the future');
  }
  const schedulable: PublicationStatusValue[] = [
    'draft',
    'changes_requested',
    'submitted',
    'in_review',
    'approved',
    'scheduled',
  ];
  if (!schedulable.includes(existing.status)) {
    throw new HttpError(409, 'PUBLICATION_NOT_SCHEDULABLE', 'Publication cannot be scheduled from its current state', {
      status: existing.status,
    });
  }

  await prisma.$transaction(async (tx) => {
    await tx.publication.update({
      where: { id: publicationId },
      data: { scheduledFor, contentVersion: { increment: 1 } },
    });
    if (existing.status === 'approved' || existing.status === 'scheduled') {
      const targetStatus = nextStatusOnApproval(scheduledFor);
      await tx.publication.update({
        where: { id: publicationId },
        data: { status: targetStatus, ...(targetStatus === 'published' ? { publishedAt: new Date() } : {}) },
      });
      if (existing.status !== targetStatus) {
        await recordTransition(
          tx,
          publicationId,
          existing.status,
          targetStatus,
          'owner',
          user.subject ?? null,
          'publication rescheduled',
        );
      }
    }
  });

  const updated = await loadOwnerPublication(prisma, publicationId);
  return serializeOwnerPublication(updated);
}

export async function getPublicationHistory(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  publicationId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await findOwnedPublicationRow(prisma, profile.id, publicationId);
  const pub = await loadOwnerPublication(prisma, publicationId);
  return {
    publicationId,
    status: pub.status,
    currentRevision: pub.currentRevision,
    gates: serializeOwnerPublication(pub).gates,
    feedback: serializeOwnerPublication(pub).feedback,
    transitions: serializeOwnerPublication(pub).transitions,
    revisions: (pub.revisions ?? []).map((revision: Pick<PublicationRevision, 'revisionNo' | 'createdAt' | 'createdBySubject'>) => ({
      revisionNo: revision.revisionNo,
      createdAt: revision.createdAt,
      createdBySubject: revision.createdBySubject,
    })),
  };
}

export type { DesignerProfile };
