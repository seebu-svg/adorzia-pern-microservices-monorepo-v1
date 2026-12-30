import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';

import type { DesignerProfile, MediaAsset, Prisma, PrismaClient } from '#prisma-client';
import type { AuthenticatedUser } from '@adorzia/types';

import { env } from '../../../config/env.js';
import { enqueueOutbox } from '../../../events/outbox.js';
import { presignS3PutUrl } from '../../../infrastructure/storage/presign.js';
import { HttpError } from '../../../utils/http.js';
import { assertCanManageProfile, ensureOwnedProfile } from '../../shared/profileOwner.js';
import type { CreateMediaUploadInput, UpdateProfileInput } from '../presentation/profile.validators.js';

const PUBLIC_MEDIA_BASE_URL = 'http://cdn.adorzia.localhost/media';

function assertOwnedMedia(asset: MediaAsset | null, profileId: string): MediaAsset {
  if (!asset || asset.ownerProfileId !== profileId) {
    throw new HttpError(404, 'MEDIA_NOT_FOUND', 'Media asset was not found');
  }
  return asset;
}

function jsonOrNull(value: unknown): Prisma.InputJsonValue | Prisma.NullableJsonNullValueInput {
  if (value === null || value === undefined) return { set: null } as unknown as Prisma.NullableJsonNullValueInput;
  return value as Prisma.InputJsonValue;
}

/**
 * Next INT4-safe outbox version for a designer aggregate. Epoch milliseconds overflow
 * `outbox_events.aggregate_version`, so versions increment per profile instead.
 */
async function nextDesignerAggregateVersion(
  tx: Prisma.TransactionClient,
  profileId: string,
): Promise<number> {
  const latest = await tx.outboxEvent.findFirst({
    where: { aggregateType: 'designer', aggregateId: profileId },
    orderBy: { aggregateVersion: 'desc' },
    select: { aggregateVersion: true },
  });
  return (latest?.aggregateVersion ?? 0) + 1;
}

export function serializeOwnerProfile(profile: DesignerProfile) {
  return {
    id: profile.id,
    publicSlug: profile.publicSlug,
    displayName: profile.displayName,
    headline: profile.headline,
    bio: profile.bio,
    quote: profile.quote,
    studioName: profile.studioName,
    city: profile.city,
    country: profile.country,
    specialisations: profile.specialisations,
    skills: profile.skills,
    education: profile.education,
    experience: profile.experience,
    socialLinks: profile.socialLinks,
    avatarAssetId: profile.avatarAssetId,
    coverAssetId: profile.coverAssetId,
    availability: profile.availability,
    profileVisibility: profile.profileVisibility,
    verificationStatus: profile.verificationStatus,
    verifiedAt: profile.verifiedAt,
    publicRankOptIn: profile.publicRankOptIn,
    publishedAt: profile.publishedAt,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt,
  };
}

export async function getOwnerProfile(prisma: PrismaClient, user: AuthenticatedUser) {
  return ensureOwnedProfile(prisma, user);
}

export async function updateOwnerProfile(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: UpdateProfileInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);

  const data: Prisma.DesignerProfileUpdateInput = {};
  if (input.displayName !== undefined) data.displayName = input.displayName;
  if (input.headline !== undefined) data.headline = input.headline;
  if (input.quote !== undefined) data.quote = input.quote;
  if (input.studioName !== undefined) data.studioName = input.studioName;
  if (input.city !== undefined) data.city = input.city;
  if (input.country !== undefined) data.country = input.country;
  if (input.availability !== undefined) data.availability = input.availability;
  if (input.publicRankOptIn !== undefined) data.publicRankOptIn = input.publicRankOptIn;
  for (const field of ['bio', 'skills', 'education', 'experience'] as const) {
    if (input[field] !== undefined) {
      data[field] = jsonOrNull(input[field]);
    }
  }
  if (input.specialisations !== undefined) {
    data.specialisations = input.specialisations as Prisma.InputJsonValue;
  }
  if (input.socialLinks !== undefined) data.socialLinks = input.socialLinks as Prisma.InputJsonValue;
  if (input.avatarAssetId !== undefined) {
    if (input.avatarAssetId) assertOwnedMedia(await prisma.mediaAsset.findUnique({ where: { id: input.avatarAssetId } }), profile.id);
    data.avatarAssetId = input.avatarAssetId;
  }
  if (input.coverAssetId !== undefined) {
    if (input.coverAssetId) assertOwnedMedia(await prisma.mediaAsset.findUnique({ where: { id: input.coverAssetId } }), profile.id);
    data.coverAssetId = input.coverAssetId;
  }

  const updated = await prisma.$transaction(async (tx) => {
    const next = await tx.designerProfile.update({ where: { id: profile.id }, data });
    if (next.profileVisibility === 'public' && !next.deletedAt) {
      await enqueueOutbox(tx, {
        aggregateType: 'designer',
        aggregateId: next.id,
        aggregateVersion: await nextDesignerAggregateVersion(tx, next.id),
        eventType: 'studio.profile.updated',
        payload: {
          profileId: next.id,
          slug: next.publicSlug,
          state: 'public',
        },
        catalogEntity: { entityType: 'designer', state: 'public' },
      });
    }
    return next;
  });
  return updated;
}

export async function publishOwnerProfile(prisma: PrismaClient, user: AuthenticatedUser) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  if (profile.verificationStatus === 'suspended') {
    throw new HttpError(403, 'PROFILE_SUSPENDED', 'Suspended profiles cannot be published');
  }
  if (!profile.displayName.trim()) {
    throw new HttpError(422, 'PROFILE_INCOMPLETE', 'A display name is required to publish');
  }
  return prisma.$transaction(async (tx) => {
    const now = new Date();
    const updated = await tx.designerProfile.update({
      where: { id: profile.id },
      data: {
        profileVisibility: 'public',
        publishedAt: profile.publishedAt ?? now,
      },
    });
    const outbox = await enqueueOutbox(tx, {
      aggregateType: 'designer',
      aggregateId: updated.id,
      aggregateVersion: await nextDesignerAggregateVersion(tx, updated.id),
      eventType: 'studio.profile.published',
      payload: {
        profileId: updated.id,
        slug: updated.publicSlug,
        state: 'public',
      },
      catalogEntity: { entityType: 'designer', state: 'public' },
    });
    return { profile: serializeOwnerProfile(updated), eventId: outbox.id };
  });
}

export async function unpublishOwnerProfile(prisma: PrismaClient, user: AuthenticatedUser) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  return prisma.$transaction(async (tx) => {
    const updated = await tx.designerProfile.update({
      where: { id: profile.id },
      data: { profileVisibility: 'private' },
    });
    await enqueueOutbox(tx, {
      aggregateType: 'designer',
      aggregateId: updated.id,
      aggregateVersion: await nextDesignerAggregateVersion(tx, updated.id),
      eventType: 'studio.profile.unpublished',
      payload: {
        profileId: updated.id,
        slug: updated.publicSlug,
        state: 'private',
      },
      catalogEntity: { entityType: 'designer', state: 'private' },
    });
    return serializeOwnerProfile(updated);
  });
}

export async function requestProfileVerification(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  note?: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);
  if (profile.verificationStatus === 'verified') {
    throw new HttpError(409, 'ALREADY_VERIFIED', 'Profile is already verified');
  }
  return prisma.$transaction(async (tx) => {
    const updated = await tx.designerProfile.update({
      where: { id: profile.id },
      data: { verificationStatus: 'pending' },
    });
    const outbox = await enqueueOutbox(tx, {
      aggregateType: 'designer',
      aggregateId: updated.id,
      eventType: 'studio.verification.requested',
      payload: {
        verificationType: 'designer_identity',
        subjectRef: updated.id,
        profileId: updated.id,
        ...(note ? { note } : {}),
      },
    });
    return { verificationStatus: updated.verificationStatus, requestEventId: outbox.id };
  });
}

export async function createMediaUpload(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  input: CreateMediaUploadInput,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  await assertCanManageProfile(prisma, user, profile);

  const extension = extname(input.fileName).toLowerCase().replace(/[^.a-z0-9]/g, '') || '.bin';
  const key = `studio/${profile.id}/uploads/${randomUUID()}${extension}`;
  const asset = await prisma.mediaAsset.create({
    data: {
      ownerProfileId: profile.id,
      s3Key: key,
      mime: input.mime,
      bytes: input.bytes,
      checksum: input.checksum ?? null,
      altText: input.altText ?? null,
      status: 'uploading',
    },
  });
  const presigned = presignS3PutUrl({
    endpoint: env.S3_ENDPOINT,
    bucket: env.S3_BUCKET,
    key,
    region: env.S3_REGION,
    accessKeyId: env.S3_ACCESS_KEY,
    secretAccessKey: env.S3_SECRET_KEY,
  });
  return {
    asset: {
      id: asset.id,
      mime: asset.mime,
      bytes: asset.bytes,
      status: asset.status,
    },
    upload: {
      method: 'PUT' as const,
      url: presigned.url,
      expiresAt: presigned.expiresAt,
      headers: { 'Content-Type': input.mime },
    },
  };
}

export async function completeMediaUpload(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  mediaId: string,
  releasePublic: boolean,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const asset = assertOwnedMedia(await prisma.mediaAsset.findUnique({ where: { id: mediaId } }), profile.id);
  if (asset.status !== 'uploading' && asset.status !== 'scanning') {
    throw new HttpError(409, 'MEDIA_NOT_UPLOADING', 'Media asset is not awaiting completion');
  }
  const extension = extname(asset.s3Key).toLowerCase() || '.bin';
  const publicVariantKey = releasePublic ? `public/${profile.id}/${asset.id}${extension}` : null;
  const publicUrl = publicVariantKey
    ? `${PUBLIC_MEDIA_BASE_URL}/${publicVariantKey.split('/').map(encodeURIComponent).join('/')}`
    : null;
  const updated = await prisma.mediaAsset.update({
    where: { id: asset.id },
    data: {
      status: 'ready',
      ...(publicVariantKey ? { publicVariantKey, publicUrl } : {}),
    },
  });
  return {
    id: updated.id,
    status: updated.status,
    publicUrl: updated.publicUrl,
    updatedAt: updated.updatedAt,
  };
}

export async function deleteMediaAsset(
  prisma: PrismaClient,
  user: AuthenticatedUser,
  mediaId: string,
) {
  const profile = await ensureOwnedProfile(prisma, user);
  const asset = assertOwnedMedia(await prisma.mediaAsset.findUnique({ where: { id: mediaId } }), profile.id);
  const used = await prisma.designMedia.count({ where: { mediaAssetId: asset.id } });
  if (used > 0) {
    throw new HttpError(409, 'MEDIA_IN_USE', 'Media asset is referenced by a design');
  }
  await prisma.$transaction(async (tx) => {
    await tx.designerProfile.updateMany({
      where: { id: profile.id, avatarAssetId: asset.id },
      data: { avatarAssetId: null },
    });
    await tx.designerProfile.updateMany({
      where: { id: profile.id, coverAssetId: asset.id },
      data: { coverAssetId: null },
    });
    await tx.mediaAsset.delete({ where: { id: asset.id } });
  });
}
