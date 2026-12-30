import { describe, expect, it } from 'vitest';

import { isPublicationPublic } from '../src/modules/publications/domain/publicationLifecycle.js';
import {
  buildDesignPassportPublicSnapshot,
  type DesignPassportWithRelations,
} from '../src/modules/passports/application/passportSerializer.js';
import { serializePublicDesign } from '../src/modules/catalog/application/snapshotService.js';

const FORBIDDEN_KEYS = [
  'userSubject',
  'email',
  's3Key',
  'publicVariantKey',
  'checksum',
  'feedback',
  'members',
  'earnings',
  'reviewerSubject',
  'visibility',
  'deletedAt',
  'archivedAt',
];

function collectKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (value === null || typeof value !== 'object') return keys;
  if (Array.isArray(value)) {
    for (const item of value) collectKeys(item, keys);
    return keys;
  }
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    keys.add(key);
    collectKeys(entry, keys);
  }
  return keys;
}

describe('public DTO leak contract', () => {
  it('serializePublicDesign exposes only allowlisted fields and public media URLs', () => {
    const now = new Date('2026-01-15T10:00:00.000Z');
    const dto = serializePublicDesign(
      {
        id: 'design-1',
        profileId: 'profile-1',
        slug: 'gilded-memory-gown',
        title: 'Gilded Memory Gown',
        tagline: 'Tagline',
        description: 'Description',
        processStatement: 'Process',
        category: 'Couture',
        discipline: 'fashion',
        client: null,
        role: 'Designer',
        season: 'SS26',
        year: 2026,
        tags: ['couture'],
        materials: ['Silk'],
        visibility: 'public',
        featured: true,
        archivedAt: null,
        archiveReason: null,
        contentVersion: 1,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        media: [
          {
            id: 'media-1',
            designId: 'design-1',
            mediaAssetId: 'asset-1',
            kind: 'image',
            caption: 'Front',
            altText: null,
            position: 0,
            isCover: true,
            asset: {
              id: 'asset-1',
              ownerProfileId: 'profile-1',
              s3Key: 'private/raw/gown-original.tiff',
              mime: 'image/jpeg',
              bytes: 123_456,
              checksum: 'sha256-internal',
              status: 'ready',
              publicVariantKey: 'public/variants/gown.jpg',
              publicUrl: 'https://cdn.adorzia.com/public/gown.jpg',
              altText: 'Gilded Memory Gown',
              createdAt: now,
              updatedAt: now,
            },
          },
        ],
        processStages: [
          {
            id: 'stage-1',
            designId: 'design-1',
            phase: 'Craft',
            title: 'Embroidery',
            description: 'Hand embroidered',
            period: 'Week 5',
            position: 0,
          },
        ],
      } as unknown as Parameters<typeof serializePublicDesign>[0],
      { publicSlug: 'amara-okafor', displayName: 'Amara Okafor' },
    );

    const keys = collectKeys(dto);
    for (const forbidden of FORBIDDEN_KEYS) {
      expect(keys.has(forbidden), `unexpected forbidden key ${forbidden}`).toBe(false);
    }
    expect(dto.media[0]?.url).toBe('https://cdn.adorzia.com/public/gown.jpg');
    expect(dto.designerSlug).toBe('amara-okafor');
    expect(JSON.stringify(dto)).not.toContain('private/raw/gown-original.tiff');
  });

  it('buildDesignPassportPublicSnapshot excludes non-public contributors, private events and raw storage keys', () => {
    const now = new Date('2026-01-15T10:00:00.000Z');
    const passport = {
      id: 'passport-1',
      passportCode: 'DDP-2026-A1B2C3',
      verifySlug: 'ddp-2026-a1b2c3',
      status: 'verified',
      edition: 'Edition of 25',
      issuedAt: now,
      verifiedAt: now,
      nextReviewAt: null,
      revokedAt: null,
      revokeReason: null,
      contentVersion: 1,
      createdAt: now,
      updatedAt: now,
      designId: 'design-1',
      publicationId: null,
      collectionId: null,
      profileId: 'profile-1',
      qrPayload: null,
      checks: [
        {
          id: 'check-1',
          passportId: 'passport-1',
          checkKey: 'design_originality',
          label: 'Design originality',
          verified: true,
          verifiedAt: now,
          verifiedBy: 'admin-subject',
        },
      ],
      design: {
        id: 'design-1',
        profileId: 'profile-1',
        slug: 'gilded-memory-gown',
        title: 'Gilded Memory Gown',
        tagline: null,
        description: null,
        processStatement: null,
        category: 'Couture',
        discipline: 'fashion',
        client: null,
        role: null,
        season: 'SS26',
        year: 2026,
        tags: [],
        materials: [],
        visibility: 'public',
        featured: true,
        archivedAt: null,
        archiveReason: null,
        contentVersion: 1,
        createdAt: now,
        updatedAt: now,
        deletedAt: null,
        media: [
          {
            id: 'media-1',
            designId: 'design-1',
            mediaAssetId: 'asset-1',
            kind: 'image',
            caption: 'Front',
            altText: null,
            position: 0,
            isCover: true,
            asset: {
              id: 'asset-1',
              ownerProfileId: 'profile-1',
              s3Key: 'private/raw/gown-original.tiff',
              mime: 'image/jpeg',
              bytes: 100,
              checksum: null,
              status: 'ready',
              publicVariantKey: 'public/variants/gown.jpg',
              publicUrl: 'https://cdn.adorzia.com/public/gown.jpg',
              altText: null,
              createdAt: now,
              updatedAt: now,
            },
          },
        ],
      },
      profile: {
        id: 'profile-1',
        userSubject: 'keycloak-subject-private',
        publicSlug: 'amara-okafor',
        displayName: 'Amara Okafor',
        studioName: 'Maison Okafor',
        country: 'Nigeria',
      },
      contributors: [
        {
          id: 'contrib-1',
          passportId: 'passport-1',
          profileId: 'profile-1',
          name: 'Amara Okafor',
          role: 'Designer',
          craft: 'Couture',
          publicCredit: true,
          verified: true,
          position: 0,
        },
        {
          id: 'contrib-2',
          passportId: 'passport-1',
          profileId: null,
          name: 'Internal Contractor',
          role: 'Freelance',
          craft: null,
          publicCredit: false,
          verified: true,
          position: 1,
        },
      ],
      materials: [
        { id: 'mat-1', passportId: 'passport-1', name: 'Silk duchesse', role: 'Main cloth', note: null, position: 0 },
      ],
      techniques: [
        { id: 'tech-1', passportId: 'passport-1', name: 'Stand draping', hours: 40, description: null, position: 0 },
      ],
      events: [
        {
          id: 'evt-1',
          passportId: 'passport-1',
          eventType: 'verified',
          stage: 'verification',
          title: 'Passport verified',
          description: null,
          effectiveAt: now,
          public: true,
          recordedBy: 'admin-subject',
          createdAt: now,
        },
        {
          id: 'evt-2',
          passportId: 'passport-1',
          eventType: 'internal_note',
          stage: null,
          title: 'Internal reviewer note',
          description: 'Do not publish',
          effectiveAt: now,
          public: false,
          recordedBy: 'admin-subject',
          createdAt: now,
        },
      ],
      attestations: [],
    } as unknown as DesignPassportWithRelations;

    const snapshot = buildDesignPassportPublicSnapshot(passport);
    const serialized = JSON.stringify(snapshot);

    expect(snapshot.contributors).toHaveLength(1);
    expect(snapshot.events).toHaveLength(1);
    expect(snapshot.design.coverImageUrl).toBe('https://cdn.adorzia.com/public/gown.jpg');
    expect(serialized).not.toContain('Internal Contractor');
    expect(serialized).not.toContain('Internal reviewer note');
    expect(serialized).not.toContain('keycloak-subject-private');
    expect(serialized).not.toContain('private/raw/gown-original.tiff');
  });

  it('gates publication visibility on status, schedule, profile visibility and suspension', () => {
    const base = {
      status: 'published' as const,
      scheduledFor: null,
      deletedAt: null,
      profile: {
        profileVisibility: 'public' as const,
        verificationStatus: 'verified' as const,
        deletedAt: null,
      },
    };
    expect(isPublicationPublic(base)).toBe(true);
    expect(isPublicationPublic({ ...base, status: 'draft' })).toBe(false);
    expect(
      isPublicationPublic({
        ...base,
        status: 'scheduled',
        scheduledFor: new Date(Date.now() + 60_000),
      }),
    ).toBe(false);
    expect(
      isPublicationPublic({
        ...base,
        status: 'scheduled',
        scheduledFor: new Date(Date.now() - 60_000),
      }),
    ).toBe(true);
    expect(
      isPublicationPublic({
        ...base,
        profile: { ...base.profile, verificationStatus: 'suspended' },
      }),
    ).toBe(false);
    expect(
      isPublicationPublic({
        ...base,
        profile: { ...base.profile, profileVisibility: 'private' },
      }),
    ).toBe(false);
    expect(isPublicationPublic({ ...base, deletedAt: new Date() })).toBe(false);
  });
});
