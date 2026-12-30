import { resolve } from 'node:path';

import { loadEnvFile } from '@adorzia/config';
import {
  ATTESTATION_ALGORITHM,
  computeAttestationPayloadHash,
  loadEd25519PrivateKey,
  signAttestationHash,
} from '@adorzia/event-contracts';

import type { Prisma } from '../generated/prisma-client/index.js';
import { PrismaClient } from '../generated/prisma-client/index.js';
import {
  buildDesignPassportPublicSnapshot,
  designPassportInclude,
} from '../src/modules/passports/application/passportSerializer.js';

loadEnvFile(resolve(process.cwd(), '.env'));

/** Development-only Ed25519 PKCS#8 key matching passportService.ts. */
const DEV_PASSPORT_SIGNING_KEY = 'MC4CAQAwBQYDK2VwBCIEIENrYwW2RPsMDD+cpv3uV0M/+uT04XLPmSETRekXY6X1';
const PASSPORT_SIGNING_KEY_ID = process.env.PASSPORT_SIGNING_KEY_ID ?? 'adorzia-passport-dev-1';

const SEED_TIMESTAMP = new Date('2026-01-15T10:00:00.000Z');
const REVIEW_TIMESTAMP = new Date('2027-01-15T10:00:00.000Z');

// ---------------------------------------------------------------------------
// Canonical seed identifiers (aligned with the Discovery mock fixtures)
// ---------------------------------------------------------------------------

const AMARA_PROFILE_ID = 'a0000000-0000-4000-8000-000000000001';
const KOFI_PROFILE_ID = 'a0000000-0000-4000-8000-000000000002';

const AMARA_AVATAR_ASSET_ID = 'b0000000-0000-4000-8000-000000000001';
const AMARA_COVER_ASSET_ID = 'b0000000-0000-4000-8000-000000000002';
const KOFI_AVATAR_ASSET_ID = 'b0000000-0000-4000-8000-000000000003';

const AMARA_GOWN_MEDIA_ASSET_ID = 'b0000000-0000-4000-8000-000000000011';
const AMARA_VEIL_MEDIA_ASSET_ID = 'b0000000-0000-4000-8000-000000000012';
const KOFI_SUIT_MEDIA_ASSET_ID = 'b0000000-0000-4000-8000-000000000013';

const AMARA_GOWN_DESIGN_ID = 'd0000000-0000-4000-8000-000000000001';
const AMARA_VEIL_DESIGN_ID = 'd0000000-0000-4000-8000-000000000002';
const AMARA_DRAFT_DESIGN_ID = 'd0000000-0000-4000-8000-000000000003';
const KOFI_SUIT_DESIGN_ID = 'd0000000-0000-4000-8000-000000000004';

const AMARA_COLLECTION_ID = 'c1000000-0000-4000-8000-000000000001';
const AMARA_PUBLICATION_ID = 'c2000000-0000-4000-8000-000000000001';
const AMARA_CREDIT_ID = 'c6000000-0000-4000-8000-000000000001';
const AMARA_DESIGN_PASSPORT_ID = 'c8000000-0000-4000-8000-000000000001';
const AMARA_DESIGN_PASSPORT_CODE = 'DDP-2026-A1B2C3';
const AMARA_DESIGNER_PASSPORT_ID = 'cf000000-0000-4000-8000-000000000001';
const AMARA_DESIGNER_PASSPORT_CODE = 'DDPD-2026-A1B2C3';

const RANK_APPRENTICE_ID = 'd2000000-0000-4000-8000-000000000001';
const RANK_ARTISAN_ID = 'd2000000-0000-4000-8000-000000000002';
const RANK_MASTER_ID = 'd2000000-0000-4000-8000-000000000003';
const RANK_LUMINARY_ID = 'd2000000-0000-4000-8000-000000000004';

const STYLEBOX_ID = 'd3000000-0000-4000-8000-000000000001';
const STYLEBOX_SUBMISSION_ID = 'd4000000-0000-4000-8000-000000000001';
const STYLEBOX_RESULT_ID = 'd5000000-0000-4000-8000-000000000001';

const ACHIEVEMENT_DEF_RANK_ID = 'd8000000-0000-4000-8000-000000000001';
const ACHIEVEMENT_DEF_SPOTLIGHT_ID = 'd8000000-0000-4000-8000-000000000002';
const AMARA_RANK_ACHIEVEMENT_ID = 'd9000000-0000-4000-8000-000000000001';
const AMARA_PRIVATE_ACHIEVEMENT_ID = 'd9000000-0000-4000-8000-000000000002';
const KOFI_SPOTLIGHT_ACHIEVEMENT_ID = 'd9000000-0000-4000-8000-000000000003';

type Tx = Prisma.TransactionClient;

async function seedProfiles(tx: Tx): Promise<void> {
  const profiles = [
    {
      id: AMARA_PROFILE_ID,
      userSubject: 'seed:amara-okafor',
      publicSlug: 'amara-okafor',
      displayName: 'Amara Okafor',
      headline: 'Material-led eveningwear, considered tailoring and slow-made textiles.',
      bio: {
        paragraphs: [
          'Amara Okafor is a senior fashion designer and the founder of Maison Okafor, a Lagos studio focused on sculptural eveningwear and modular resort tailoring.',
          'Her practice pairs hand-drawn textile research with digital prototyping and long-standing collaboration with local artisans and mills.',
        ],
      } satisfies Prisma.InputJsonValue,
      quote:
        'A garment should feel inevitable on the body: quiet in construction, confident in silhouette, and honest about how it was made.',
      studioName: 'Maison Okafor',
      city: 'Lagos',
      country: 'Nigeria',
      specialisations: ['Couture', 'Bridal', 'Textile & Craft'] satisfies Prisma.InputJsonValue,
      skills: ['Draping', 'Hand embroidery', 'Pattern cutting', 'CLO 3D'] satisfies Prisma.InputJsonValue,
      availability: 'Open to collaborations',
      avatarAssetId: AMARA_AVATAR_ASSET_ID,
      coverAssetId: AMARA_COVER_ASSET_ID,
      profileVisibility: 'public' as const,
      verificationStatus: 'verified' as const,
      verifiedAt: SEED_TIMESTAMP,
      nextReviewAt: REVIEW_TIMESTAMP,
      publicRankOptIn: true,
      publishedAt: SEED_TIMESTAMP,
    },
    {
      id: KOFI_PROFILE_ID,
      userSubject: 'seed:kofi-mensah',
      publicSlug: 'kofi-mensah',
      displayName: 'Kofi Mensah',
      headline: 'Modern tailoring with an ease that moves between heritage and the everyday.',
      bio: {
        paragraphs: [
          'Kofi Mensah leads Mensah Tailoring in Accra, building contemporary menswear with West African textile traditions.',
        ],
      } satisfies Prisma.InputJsonValue,
      quote: 'Tailoring is a conversation between structure and cloth.',
      studioName: 'Mensah Tailoring',
      city: 'Accra',
      country: 'Ghana',
      specialisations: ['Menswear', 'Ready-to-Wear'] satisfies Prisma.InputJsonValue,
      skills: ['Bespoke tailoring', 'Textile sourcing'] satisfies Prisma.InputJsonValue,
      availability: 'Selective commissions',
      avatarAssetId: KOFI_AVATAR_ASSET_ID,
      coverAssetId: null,
      profileVisibility: 'public' as const,
      verificationStatus: 'unverified' as const,
      verifiedAt: null,
      nextReviewAt: null,
      publicRankOptIn: false,
      publishedAt: SEED_TIMESTAMP,
    },
  ];

  for (const profile of profiles) {
    await tx.designerProfile.upsert({
      where: { id: profile.id },
      create: profile,
      update: profile,
    });
    await tx.studioMembership.upsert({
      where: { profileId_userSubject: { profileId: profile.id, userSubject: profile.userSubject } },
      create: { profileId: profile.id, userSubject: profile.userSubject, role: 'owner', status: 'active' },
      update: { role: 'owner', status: 'active' },
    });
  }
}

async function seedMedia(tx: Tx): Promise<void> {
  const assets = [
    {
      id: AMARA_AVATAR_ASSET_ID,
      ownerProfileId: AMARA_PROFILE_ID,
      s3Key: 'seed/amara/avatar.jpg',
      mime: 'image/jpeg',
      bytes: 148_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/amara/avatar.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=480&h=480&q=85',
      altText: 'Portrait of Amara Okafor',
    },
    {
      id: AMARA_COVER_ASSET_ID,
      ownerProfileId: AMARA_PROFILE_ID,
      s3Key: 'seed/amara/cover.jpg',
      mime: 'image/jpeg',
      bytes: 320_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/amara/cover.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85',
      altText: 'Maison Okafor studio in Lagos',
    },
    {
      id: KOFI_AVATAR_ASSET_ID,
      ownerProfileId: KOFI_PROFILE_ID,
      s3Key: 'seed/kofi/avatar.jpg',
      mime: 'image/jpeg',
      bytes: 141_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/kofi/avatar.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&h=480&q=85',
      altText: 'Portrait of Kofi Mensah',
    },
    {
      id: AMARA_GOWN_MEDIA_ASSET_ID,
      ownerProfileId: AMARA_PROFILE_ID,
      s3Key: 'seed/amara/gilded-memory-gown.jpg',
      mime: 'image/jpeg',
      bytes: 410_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/amara/gilded-memory-gown.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85',
      altText: 'Gilded Memory Gown, embroidered silk evening dress',
    },
    {
      id: AMARA_VEIL_MEDIA_ASSET_ID,
      ownerProfileId: AMARA_PROFILE_ID,
      s3Key: 'seed/amara/lagoon-silk-veil.jpg',
      mime: 'image/jpeg',
      bytes: 355_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/amara/lagoon-silk-veil.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85',
      altText: 'Lagoon Silk Veil, bridal veil detail',
    },
    {
      id: KOFI_SUIT_MEDIA_ASSET_ID,
      ownerProfileId: KOFI_PROFILE_ID,
      s3Key: 'seed/kofi/accra-tailored-suit.jpg',
      mime: 'image/jpeg',
      bytes: 372_000,
      status: 'ready' as const,
      publicVariantKey: 'public/seed/kofi/accra-tailored-suit.jpg',
      publicUrl:
        'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
      altText: 'Accra Tailored Suit in woven kente',
    },
  ];

  for (const asset of assets) {
    await tx.mediaAsset.upsert({ where: { id: asset.id }, create: asset, update: asset });
  }
}

async function seedPortfolio(tx: Tx): Promise<void> {
  const designs = [
    {
      id: AMARA_GOWN_DESIGN_ID,
      profileId: AMARA_PROFILE_ID,
      slug: 'gilded-memory-gown',
      title: 'Gilded Memory Gown',
      tagline: 'Hand-embroidered eveningwear shaped by archive memory.',
      description:
        'A sculptural silk gown built from archive patterns and finished with gold-thread botanical embroidery.',
      processStatement: 'Draped on the stand, redrawn digitally, then hand-embroidered over six weeks.',
      category: 'Couture',
      discipline: 'fashion' as const,
      client: 'Maison Lumiere',
      role: 'Lead designer',
      season: 'SS26',
      year: 2026,
      tags: ['couture', 'heritage', 'embroidery'],
      materials: ['Silk duchesse', 'Gold thread', 'Silk organza'],
      visibility: 'public' as const,
      featured: true,
      contentVersion: 1,
    },
    {
      id: AMARA_VEIL_DESIGN_ID,
      profileId: AMARA_PROFILE_ID,
      slug: 'lagoon-silk-veil',
      title: 'Lagoon Silk Veil',
      tagline: 'Weightless bridal tulle with a hand-rolled edge.',
      description: 'A two-tier bridal veil finished with lagoon-toned silk thread and cap embroidery.',
      processStatement: 'Each edge is rolled by hand to keep the tulle floating on movement.',
      category: 'Bridal',
      discipline: 'fashion' as const,
      client: null,
      role: 'Designer and maker',
      season: 'SS26',
      year: 2026,
      tags: ['bridal', 'hand-finished'],
      materials: ['Silk tulle', 'Silk thread'],
      visibility: 'public' as const,
      featured: false,
      contentVersion: 1,
    },
    {
      id: AMARA_DRAFT_DESIGN_ID,
      profileId: AMARA_PROFILE_ID,
      slug: 'studio-only-draft',
      title: 'Studio Only Draft',
      tagline: 'Private work in progress that must never reach public catalogs.',
      description: 'Internal draft design used to verify visibility enforcement.',
      processStatement: null,
      category: 'Couture',
      discipline: 'fashion' as const,
      client: null,
      role: 'Lead designer',
      season: 'AW26',
      year: 2026,
      tags: ['draft'],
      materials: ['Silk faille'],
      visibility: 'private' as const,
      featured: false,
      contentVersion: 1,
    },
    {
      id: KOFI_SUIT_DESIGN_ID,
      profileId: KOFI_PROFILE_ID,
      slug: 'accra-tailored-suit',
      title: 'Accra Tailored Suit',
      tagline: 'Soft-shouldered tailoring in hand-woven kente.',
      description: 'A two-piece suit that pairs a fluid shoulder with hand-woven kente panels.',
      processStatement: 'Patterned by hand, cut on the flat and basted over three fittings.',
      category: 'Menswear',
      discipline: 'fashion' as const,
      client: null,
      role: 'Tailor',
      season: 'SS26',
      year: 2026,
      tags: ['tailoring', 'kente'],
      materials: ['Wool', 'Hand-woven kente'],
      visibility: 'public' as const,
      featured: true,
      contentVersion: 1,
    },
  ];

  for (const design of designs) {
    await tx.design.upsert({ where: { id: design.id }, create: design, update: design });
  }

  const mediaRows = [
    {
      id: 'e0000000-0000-4000-8000-000000000001',
      designId: AMARA_GOWN_DESIGN_ID,
      mediaAssetId: AMARA_GOWN_MEDIA_ASSET_ID,
      kind: 'image',
      caption: 'Front silhouette',
      altText: 'Gilded Memory Gown',
      position: 0,
      isCover: true,
    },
    {
      id: 'e0000000-0000-4000-8000-000000000002',
      designId: AMARA_VEIL_DESIGN_ID,
      mediaAssetId: AMARA_VEIL_MEDIA_ASSET_ID,
      kind: 'image',
      caption: 'Veil detail',
      altText: 'Lagoon Silk Veil',
      position: 0,
      isCover: true,
    },
    {
      id: 'e0000000-0000-4000-8000-000000000003',
      designId: KOFI_SUIT_DESIGN_ID,
      mediaAssetId: KOFI_SUIT_MEDIA_ASSET_ID,
      kind: 'image',
      caption: 'Lookbook frame',
      altText: 'Accra Tailored Suit',
      position: 0,
      isCover: true,
    },
  ];
  for (const row of mediaRows) {
    await tx.designMedia.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const stages = [
    {
      id: 'f0000000-0000-4000-8000-000000000001',
      designId: AMARA_GOWN_DESIGN_ID,
      phase: 'Research',
      title: 'Archive study',
      description: 'Pulling embroidered motifs from the Maison archive and family textiles.',
      period: 'Week 1-2',
      position: 0,
    },
    {
      id: 'f0000000-0000-4000-8000-000000000002',
      designId: AMARA_GOWN_DESIGN_ID,
      phase: 'Toile',
      title: 'Draped silhouette',
      description: 'Draping the bodice on the stand and translating it into a digital block.',
      period: 'Week 3-4',
      position: 1,
    },
    {
      id: 'f0000000-0000-4000-8000-000000000003',
      designId: AMARA_GOWN_DESIGN_ID,
      phase: 'Craft',
      title: 'Gold-thread embroidery',
      description: 'Botanical hand embroidery across the train and bodice.',
      period: 'Week 5-10',
      position: 2,
    },
  ];
  for (const stage of stages) {
    await tx.designProcessStage.upsert({ where: { id: stage.id }, create: stage, update: stage });
  }

  const collection = {
    id: AMARA_COLLECTION_ID,
    profileId: AMARA_PROFILE_ID,
    slug: 'memory-and-material',
    name: 'Memory & Material',
    description: 'A seven-look collection exploring archive motifs through slow craft.',
    season: 'SS26',
    year: 2026,
    visibility: 'public' as const,
    coverDesignId: AMARA_GOWN_DESIGN_ID,
    publishedAt: SEED_TIMESTAMP,
    contentVersion: 1,
  };
  await tx.collection.upsert({
    where: { id: collection.id },
    create: collection,
    update: collection,
  });
  await tx.collectionDesign.upsert({
    where: { collectionId_designId: { collectionId: AMARA_COLLECTION_ID, designId: AMARA_GOWN_DESIGN_ID } },
    create: { collectionId: AMARA_COLLECTION_ID, designId: AMARA_GOWN_DESIGN_ID, position: 0 },
    update: { position: 0 },
  });
  await tx.collectionDesign.upsert({
    where: { collectionId_designId: { collectionId: AMARA_COLLECTION_ID, designId: AMARA_VEIL_DESIGN_ID } },
    create: { collectionId: AMARA_COLLECTION_ID, designId: AMARA_VEIL_DESIGN_ID, position: 1 },
    update: { position: 1 },
  });
}

async function seedPublication(tx: Tx): Promise<void> {
  const publication = {
    id: AMARA_PUBLICATION_ID,
    profileId: AMARA_PROFILE_ID,
    slug: 'memory-and-material-lookbook',
    title: 'Memory & Material Lookbook',
    kind: 'lookbook' as const,
    collectionId: AMARA_COLLECTION_ID,
    brandOrgId: null,
    description: 'The SS26 lookbook presenting the Memory & Material collection.',
    tags: ['lookbook', 'ss26', 'couture'],
    coverMediaId: AMARA_GOWN_MEDIA_ASSET_ID,
    status: 'published' as const,
    currentRevision: 1,
    submittedAt: SEED_TIMESTAMP,
    approvedAt: SEED_TIMESTAMP,
    scheduledFor: SEED_TIMESTAMP,
    publishedAt: SEED_TIMESTAMP,
    contentVersion: 1,
  };
  await tx.publication.upsert({
    where: { id: publication.id },
    create: publication,
    update: publication,
  });

  await tx.publicationDesign.upsert({
    where: { publicationId_designId: { publicationId: AMARA_PUBLICATION_ID, designId: AMARA_GOWN_DESIGN_ID } },
    create: { publicationId: AMARA_PUBLICATION_ID, designId: AMARA_GOWN_DESIGN_ID, position: 0 },
    update: { position: 0 },
  });
  await tx.publicationDesign.upsert({
    where: { publicationId_designId: { publicationId: AMARA_PUBLICATION_ID, designId: AMARA_VEIL_DESIGN_ID } },
    create: { publicationId: AMARA_PUBLICATION_ID, designId: AMARA_VEIL_DESIGN_ID, position: 1 },
    update: { position: 1 },
  });

  await tx.publicationRevision.upsert({
    where: { publicationId_revisionNo: { publicationId: AMARA_PUBLICATION_ID, revisionNo: 1 } },
    create: {
      publicationId: AMARA_PUBLICATION_ID,
      revisionNo: 1,
      snapshot: {
        title: publication.title,
        description: publication.description,
        designIds: [AMARA_GOWN_DESIGN_ID, AMARA_VEIL_DESIGN_ID],
      } satisfies Prisma.InputJsonValue,
      createdBySubject: 'seed:amara-okafor',
    },
    update: {},
  });

  const attributions = [
    {
      id: 'c3000000-0000-4000-8000-000000000001',
      publicationId: AMARA_PUBLICATION_ID,
      name: 'Amara Okafor',
      role: 'Designer',
      creditLabel: 'Concept and construction',
      publicCredit: true,
      contributorProfileId: AMARA_PROFILE_ID,
      position: 0,
    },
    {
      id: 'c3000000-0000-4000-8000-000000000002',
      publicationId: AMARA_PUBLICATION_ID,
      name: 'Tunde Bello',
      role: 'Embroiderer',
      creditLabel: 'Botanical embroidery',
      publicCredit: true,
      contributorProfileId: null,
      position: 1,
    },
    {
      id: 'c3000000-0000-4000-8000-000000000003',
      publicationId: AMARA_PUBLICATION_ID,
      name: 'Internal pattern cutter',
      role: 'Pattern room',
      creditLabel: null,
      publicCredit: false,
      contributorProfileId: null,
      position: 2,
    },
  ];
  for (const row of attributions) {
    await tx.publicationAttribution.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const gates = [
    {
      id: 'c4000000-0000-4000-8000-000000000001',
      publicationId: AMARA_PUBLICATION_ID,
      gate: 'editorial' as const,
      required: true,
      state: 'approved' as const,
      sourceService: 'admin',
      externalRef: 'seed:editorial-approval',
      decidedAt: SEED_TIMESTAMP,
      decidedBySubject: 'seed:admin-reviewer',
      note: null,
    },
    {
      id: 'c4000000-0000-4000-8000-000000000002',
      publicationId: AMARA_PUBLICATION_ID,
      gate: 'administrative' as const,
      required: true,
      state: 'approved' as const,
      sourceService: 'admin',
      externalRef: 'seed:administrative-approval',
      decidedAt: SEED_TIMESTAMP,
      decidedBySubject: 'seed:admin-reviewer',
      note: null,
    },
  ];
  for (const gate of gates) {
    await tx.publicationGate.upsert({ where: { id: gate.id }, create: gate, update: gate });
  }

  await tx.publicationTransition.upsert({
    where: { id: 'c5000000-0000-4000-8000-000000000001' },
    create: {
      id: 'c5000000-0000-4000-8000-000000000001',
      publicationId: AMARA_PUBLICATION_ID,
      fromStatus: 'approved',
      toStatus: 'published',
      actorType: 'system',
      actorSubject: null,
      reason: 'Seed backfill',
      occurredAt: SEED_TIMESTAMP,
    },
    update: {},
  });
}

async function seedCredits(tx: Tx): Promise<void> {
  const credit = {
    id: AMARA_CREDIT_ID,
    creditCode: 'CRD-2026-0001',
    profileId: AMARA_PROFILE_ID,
    brandId: 'brand-maison-lumiere',
    brandName: 'Maison Lumiere',
    title: 'Botanical Narratives',
    category: 'Campaign',
    roles: ['Lead draper', 'Embroidery direction'] satisfies Prisma.InputJsonValue,
    summary: 'Contributed hand-embroidered botanical motifs for the SS26 campaign.',
    contribution: 'Led consultation on the embroidery language, drawing twelve original motifs.',
    responsibilities: ['Embroidery design', 'Artisan co-ordination'] satisfies Prisma.InputJsonValue,
    collaborators: ['Tunde Bello'] satisfies Prisma.InputJsonValue,
    season: 'SS26',
    year: 2026,
    releaseDate: SEED_TIMESTAMP,
    issuingOrganization: 'Maison Lumiere',
    designId: AMARA_GOWN_DESIGN_ID,
    publicationId: AMARA_PUBLICATION_ID,
    collectionId: AMARA_COLLECTION_ID,
    passportId: AMARA_DESIGN_PASSPORT_ID,
    status: 'verified' as const,
    submittedAt: SEED_TIMESTAMP,
    brandConfirmedAt: SEED_TIMESTAMP,
    verifiedAt: SEED_TIMESTAMP,
    disputeReason: null,
  };
  await tx.creativeCredit.upsert({ where: { id: credit.id }, create: credit, update: credit });

  const events = [
    { id: 'c7000000-0000-4000-8000-000000000001', fromStatus: 'draft' as const, toStatus: 'submitted' as const, actorType: 'designer', actorSubject: 'seed:amara-okafor', note: null },
    { id: 'c7000000-0000-4000-8000-000000000002', fromStatus: 'submitted' as const, toStatus: 'brand_confirmed' as const, actorType: 'brand', actorSubject: 'seed:maison-lumiere', note: 'Confirmed' },
    { id: 'c7000000-0000-4000-8000-000000000003', fromStatus: 'brand_confirmed' as const, toStatus: 'verified' as const, actorType: 'admin', actorSubject: 'seed:admin-reviewer', note: 'Evidence checked' },
  ];
  for (const event of events) {
    await tx.creditEvent.upsert({
      where: { id: event.id },
      create: { ...event, creditId: AMARA_CREDIT_ID, occurredAt: SEED_TIMESTAMP },
      update: { ...event, creditId: AMARA_CREDIT_ID, occurredAt: SEED_TIMESTAMP },
    });
  }
}

async function seedPassports(tx: Tx): Promise<void> {
  // Design passport for the Gilded Memory Gown with signed attestation.
  const designPassport = {
    id: AMARA_DESIGN_PASSPORT_ID,
    passportCode: AMARA_DESIGN_PASSPORT_CODE,
    designId: AMARA_GOWN_DESIGN_ID,
    publicationId: AMARA_PUBLICATION_ID,
    collectionId: AMARA_COLLECTION_ID,
    profileId: AMARA_PROFILE_ID,
    edition: 'Edition of 25',
    status: 'verified' as const,
    issuedAt: SEED_TIMESTAMP,
    verifiedAt: SEED_TIMESTAMP,
    nextReviewAt: REVIEW_TIMESTAMP,
    verifySlug: 'ddp-2026-a1b2c3',
    qrPayload: `https://adorzia.com/verify?code=${encodeURIComponent(AMARA_DESIGN_PASSPORT_CODE)}`,
    contentVersion: 1,
  };
  await tx.designPassport.upsert({
    where: { id: designPassport.id },
    create: designPassport,
    update: designPassport,
  });

  const contributors = [
    {
      id: 'ca000000-0000-4000-8000-000000000001',
      passportId: AMARA_DESIGN_PASSPORT_ID,
      profileId: AMARA_PROFILE_ID,
      name: 'Amara Okafor',
      role: 'Designer',
      craft: 'Couture',
      publicCredit: true,
      verified: true,
      position: 0,
    },
    {
      id: 'ca000000-0000-4000-8000-000000000002',
      passportId: AMARA_DESIGN_PASSPORT_ID,
      profileId: null,
      name: 'Tunde Bello',
      role: 'Embroiderer',
      craft: 'Gold-thread embroidery',
      publicCredit: true,
      verified: true,
      position: 1,
    },
    {
      id: 'ca000000-0000-4000-8000-000000000003',
      passportId: AMARA_DESIGN_PASSPORT_ID,
      profileId: null,
      name: 'Internal pattern cutter',
      role: 'Pattern room',
      craft: null,
      publicCredit: false,
      verified: true,
      position: 2,
    },
  ];
  for (const row of contributors) {
    await tx.passportContributor.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const materials = [
    { id: 'cb000000-0000-4000-8000-000000000001', passportId: AMARA_DESIGN_PASSPORT_ID, name: 'Silk duchesse', role: 'Main cloth', note: 'Milled in Como', position: 0 },
    { id: 'cb000000-0000-4000-8000-000000000002', passportId: AMARA_DESIGN_PASSPORT_ID, name: 'Gold thread', role: 'Embroidery', note: 'Hand-drawn metallic thread', position: 1 },
  ];
  for (const row of materials) {
    await tx.passportMaterial.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const techniques = [
    { id: 'cc000000-0000-4000-8000-000000000001', passportId: AMARA_DESIGN_PASSPORT_ID, name: 'Stand draping', hours: 40, description: 'Bodice and train shaped on the stand.', position: 0 },
    { id: 'cc000000-0000-4000-8000-000000000002', passportId: AMARA_DESIGN_PASSPORT_ID, name: 'Gold-thread embroidery', hours: 120, description: 'Botanical motifs worked by hand.', position: 1 },
  ];
  for (const row of techniques) {
    await tx.passportTechnique.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const checks = [
    { id: 'cd000000-0000-4000-8000-000000000001', passportId: AMARA_DESIGN_PASSPORT_ID, checkKey: 'design_originality', label: 'Design originality', verified: true, verifiedAt: SEED_TIMESTAMP, verifiedBy: 'seed:admin-reviewer' },
    { id: 'cd000000-0000-4000-8000-000000000002', passportId: AMARA_DESIGN_PASSPORT_ID, checkKey: 'process_documentation', label: 'Process documentation', verified: true, verifiedAt: SEED_TIMESTAMP, verifiedBy: 'seed:admin-reviewer' },
    { id: 'cd000000-0000-4000-8000-000000000003', passportId: AMARA_DESIGN_PASSPORT_ID, checkKey: 'attribution_verified', label: 'Contributor attribution', verified: true, verifiedAt: SEED_TIMESTAMP, verifiedBy: 'seed:admin-reviewer' },
  ];
  for (const row of checks) {
    await tx.passportVerificationCheck.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const events = [
    { id: 'ce000000-0000-4000-8000-000000000001', passportId: AMARA_DESIGN_PASSPORT_ID, eventType: 'submitted', stage: 'verification', title: 'Passport submitted for verification', description: null, effectiveAt: SEED_TIMESTAMP, public: true, recordedBy: 'seed:amara-okafor' },
    { id: 'ce000000-0000-4000-8000-000000000002', passportId: AMARA_DESIGN_PASSPORT_ID, eventType: 'verified', stage: 'verification', title: 'Passport verified and issued', description: 'All checks passed.', effectiveAt: SEED_TIMESTAMP, public: true, recordedBy: 'seed:admin-reviewer' },
  ];
  for (const row of events) {
    await tx.passportEvent.upsert({ where: { id: row.id }, create: row, update: row });
  }

  const passportWithRelations = await tx.designPassport.findUniqueOrThrow({
    where: { id: AMARA_DESIGN_PASSPORT_ID },
    include: designPassportInclude,
  });
  const snapshot = buildDesignPassportPublicSnapshot(passportWithRelations);
  const latest = passportWithRelations.attestations[0] ?? null;
  const nextVersion = (latest?.payloadVersion ?? 0) + 1;
  const candidateHash = computeAttestationPayloadHash({
    passportCode: passportWithRelations.passportCode,
    passportScope: 'design',
    payloadVersion: nextVersion,
    snapshot: snapshot as unknown as Record<string, unknown>,
  });
  if (!latest || latest.payloadHash !== candidateHash) {
    const signingKey = loadEd25519PrivateKey(
      process.env.PASSPORT_SIGNING_KEY ?? DEV_PASSPORT_SIGNING_KEY,
    );
    const signature = signAttestationHash(candidateHash, signingKey);
    await tx.passportAttestation.upsert({
      where: {
        passportId_payloadVersion: { passportId: AMARA_DESIGN_PASSPORT_ID, payloadVersion: nextVersion },
      },
      create: {
        passportId: AMARA_DESIGN_PASSPORT_ID,
        payloadVersion: nextVersion,
        payloadHash: candidateHash,
        signature,
        keyId: PASSPORT_SIGNING_KEY_ID,
        algorithm: ATTESTATION_ALGORITHM,
      },
      update: { payloadHash: candidateHash, signature, keyId: PASSPORT_SIGNING_KEY_ID },
    });
  }

  // Designer (holder) passport.
  const designerPassport = {
    id: AMARA_DESIGNER_PASSPORT_ID,
    profileId: AMARA_PROFILE_ID,
    passportCode: AMARA_DESIGNER_PASSPORT_CODE,
    status: 'active' as const,
    summary: 'Verified designer credential for Amara Okafor, Maison Okafor.',
    issuedAt: SEED_TIMESTAMP,
    verifiedAt: SEED_TIMESTAMP,
    nextReviewAt: REVIEW_TIMESTAMP,
    contentVersion: 1,
  };
  await tx.designerPassport.upsert({
    where: { id: designerPassport.id },
    create: designerPassport,
    update: designerPassport,
  });

  const designerChecks = [
    { id: 'd1000000-0000-4000-8000-000000000001', designerPassportId: AMARA_DESIGNER_PASSPORT_ID, checkKey: 'identity_verified', label: 'Identity verified', verified: true, verifiedAt: SEED_TIMESTAMP, expiresAt: REVIEW_TIMESTAMP },
    { id: 'd1000000-0000-4000-8000-000000000002', designerPassportId: AMARA_DESIGNER_PASSPORT_ID, checkKey: 'portfolio_reviewed', label: 'Portfolio reviewed', verified: true, verifiedAt: SEED_TIMESTAMP, expiresAt: REVIEW_TIMESTAMP },
    { id: 'd1000000-0000-4000-8000-000000000003', designerPassportId: AMARA_DESIGNER_PASSPORT_ID, checkKey: 'credit_history_verified', label: 'Creative credit history verified', verified: true, verifiedAt: SEED_TIMESTAMP, expiresAt: REVIEW_TIMESTAMP },
  ];
  for (const row of designerChecks) {
    await tx.designerVerificationCheck.upsert({ where: { id: row.id }, create: row, update: row });
  }
}

async function seedRankings(tx: Tx): Promise<void> {
  const rankDefinitions = [
    { id: RANK_APPRENTICE_ID, title: 'Atelier Apprentice', ordinal: 1, minStyleCredits: 0 },
    { id: RANK_ARTISAN_ID, title: 'Craft Artisan', ordinal: 2, minStyleCredits: 300 },
    { id: RANK_MASTER_ID, title: 'Master Artisan', ordinal: 3, minStyleCredits: 800 },
    { id: RANK_LUMINARY_ID, title: 'Maison Luminary', ordinal: 4, minStyleCredits: 1500 },
  ];
  for (const rank of rankDefinitions) {
    await tx.rankDefinition.upsert({
      where: { id: rank.id },
      create: rank,
      update: { title: rank.title, ordinal: rank.ordinal, minStyleCredits: rank.minStyleCredits, active: true },
    });
  }

  await tx.styleBox.upsert({
    where: { id: STYLEBOX_ID },
    create: {
      id: STYLEBOX_ID,
      slug: 'botanical-narratives-challenge',
      title: 'Botanical Narratives Challenge',
      category: 'Couture',
      difficulty: 'medium',
      brief: 'Design a two-look response to botanical archive motifs using at least one hand-finished technique.',
      passingScore: 70,
      creditsAwarded: 250,
      status: 'closed',
      opensAt: SEED_TIMESTAMP,
      closesAt: SEED_TIMESTAMP,
      evaluationCriteria: { craftsmanship: 40, concept: 30, originality: 30 } satisfies Prisma.InputJsonValue,
    },
    update: { title: 'Botanical Narratives Challenge', status: 'closed' },
  });

  await tx.styleBoxSubmission.upsert({
    where: { id: STYLEBOX_SUBMISSION_ID },
    create: {
      id: STYLEBOX_SUBMISSION_ID,
      styleboxId: STYLEBOX_ID,
      profileId: AMARA_PROFILE_ID,
      title: 'Bloom study',
      status: 'evaluated',
      attemptNo: 1,
      submittedAt: SEED_TIMESTAMP,
      evaluatedAt: SEED_TIMESTAMP,
      content: { notes: 'Two looks based on archive botanical embroidery.' } satisfies Prisma.InputJsonValue,
    },
    update: { status: 'evaluated', title: 'Bloom study' },
  });

  await tx.styleBoxResult.upsert({
    where: { id: STYLEBOX_RESULT_ID },
    create: {
      id: STYLEBOX_RESULT_ID,
      submissionId: STYLEBOX_SUBMISSION_ID,
      styleboxId: STYLEBOX_ID,
      profileId: AMARA_PROFILE_ID,
      score: 88,
      passed: true,
      placement: 'finalist',
      creditsAwarded: 250,
      reviewerSubject: 'seed:admin-reviewer',
      feedback: 'Strong material study and considered finishing.',
      evaluatedAt: SEED_TIMESTAMP,
    },
    update: {
      score: 88,
      passed: true,
      placement: 'finalist',
      creditsAwarded: 250,
      evaluatedAt: SEED_TIMESTAMP,
    },
  });

  const ledgerRows = [
    {
      id: 'd6000000-0000-4000-8000-000000000001',
      profileId: AMARA_PROFILE_ID,
      delta: 250,
      sourceType: 'stylebox' as const,
      sourceId: STYLEBOX_RESULT_ID,
      reason: 'Botanical Narratives Challenge finalist',
    },
    {
      id: 'd6000000-0000-4000-8000-000000000002',
      profileId: AMARA_PROFILE_ID,
      delta: 990,
      sourceType: 'adjustment' as const,
      sourceId: 'seed:amara-prior-styleboxes',
      reason: 'Seed backfill: prior assessed StyleBox credits',
    },
    {
      id: 'd6000000-0000-4000-8000-000000000003',
      profileId: KOFI_PROFILE_ID,
      delta: 900,
      sourceType: 'adjustment' as const,
      sourceId: 'seed:kofi-prior-styleboxes',
      reason: 'Seed backfill: prior assessed StyleBox credits',
    },
  ];
  for (const row of ledgerRows) {
    await tx.styleCreditLedger.upsert({ where: { id: row.id }, create: row, update: row });
  }

  await tx.designerRankState.upsert({
    where: { profileId: AMARA_PROFILE_ID },
    create: {
      profileId: AMARA_PROFILE_ID,
      rankId: RANK_MASTER_ID,
      totalStyleCredits: 1240,
      approvedStyleboxes: 6,
      hardOrInsaneCompletions: 2,
      insaneCompletions: 1,
      failedAttempts: 0,
      achievedAt: SEED_TIMESTAMP,
      computedAt: SEED_TIMESTAMP,
      version: 1,
    },
    update: {
      rankId: RANK_MASTER_ID,
      totalStyleCredits: 1240,
      approvedStyleboxes: 6,
      hardOrInsaneCompletions: 2,
      insaneCompletions: 1,
      computedAt: SEED_TIMESTAMP,
    },
  });

  await tx.designerRankState.upsert({
    where: { profileId: KOFI_PROFILE_ID },
    create: {
      profileId: KOFI_PROFILE_ID,
      rankId: RANK_ARTISAN_ID,
      totalStyleCredits: 900,
      approvedStyleboxes: 4,
      hardOrInsaneCompletions: 1,
      insaneCompletions: 0,
      failedAttempts: 0,
      achievedAt: SEED_TIMESTAMP,
      computedAt: SEED_TIMESTAMP,
      version: 1,
    },
    update: {
      rankId: RANK_ARTISAN_ID,
      totalStyleCredits: 900,
      approvedStyleboxes: 4,
      hardOrInsaneCompletions: 1,
      insaneCompletions: 0,
      computedAt: SEED_TIMESTAMP,
    },
  });

  await tx.rankHistory.upsert({
    where: { id: 'd7000000-0000-4000-8000-000000000001' },
    create: {
      id: 'd7000000-0000-4000-8000-000000000001',
      profileId: AMARA_PROFILE_ID,
      rankId: RANK_MASTER_ID,
      achievedAt: SEED_TIMESTAMP,
      triggerResultId: STYLEBOX_RESULT_ID,
    },
    update: {},
  });
}

async function seedAchievements(tx: Tx): Promise<void> {
  await tx.achievementDefinition.upsert({
    where: { id: ACHIEVEMENT_DEF_RANK_ID },
    create: {
      id: ACHIEVEMENT_DEF_RANK_ID,
      code: 'RANK_MASTER_ARTISAN',
      title: 'Master Artisan Rank',
      description: 'Reached the Master Artisan rank in the Adorzia StyleBox ranking.',
      kind: 'rank',
      issuerType: 'studio',
      publicByDefault: true,
    },
    update: { title: 'Master Artisan Rank', publicByDefault: true },
  });
  await tx.achievementDefinition.upsert({
    where: { id: ACHIEVEMENT_DEF_SPOTLIGHT_ID },
    create: {
      id: ACHIEVEMENT_DEF_SPOTLIGHT_ID,
      code: 'SPOTLIGHT_FEATURED',
      title: 'Spotlight Featured Designer',
      description: 'Selected by the Adorzia Spotlight editorial team.',
      kind: 'spotlight',
      issuerType: 'spotlight',
      publicByDefault: true,
    },
    update: { title: 'Spotlight Featured Designer', publicByDefault: true },
  });

  const achievements = [
    {
      id: AMARA_RANK_ACHIEVEMENT_ID,
      profileId: AMARA_PROFILE_ID,
      definitionId: ACHIEVEMENT_DEF_RANK_ID,
      title: 'Master Artisan Rank',
      issuer: 'Adorzia Studio',
      kind: 'rank' as const,
      detail: 'Master Artisan rank awarded after six approved StyleBoxes.',
      awardedAt: SEED_TIMESTAMP,
      visibility: 'public' as const,
      status: 'active' as const,
      sourceService: 'studio',
      sourceEventId: 'seed:rank:amara-master-artisan',
    },
    {
      id: AMARA_PRIVATE_ACHIEVEMENT_ID,
      profileId: AMARA_PROFILE_ID,
      definitionId: ACHIEVEMENT_DEF_SPOTLIGHT_ID,
      title: 'Spotlight Featured Designer',
      issuer: 'Adorzia Spotlight',
      kind: 'spotlight' as const,
      detail: 'Private shortlist note that must not be published.',
      awardedAt: SEED_TIMESTAMP,
      visibility: 'private' as const,
      status: 'active' as const,
      sourceService: 'spotlight',
      sourceEventId: 'seed:spotlight:amara-featured',
    },
    {
      id: KOFI_SPOTLIGHT_ACHIEVEMENT_ID,
      profileId: KOFI_PROFILE_ID,
      definitionId: ACHIEVEMENT_DEF_SPOTLIGHT_ID,
      title: 'Spotlight Featured Designer',
      issuer: 'Adorzia Spotlight',
      kind: 'spotlight' as const,
      detail: 'Featured in the Emerging Tailoring editorial.',
      awardedAt: SEED_TIMESTAMP,
      visibility: 'public' as const,
      status: 'active' as const,
      sourceService: 'spotlight',
      sourceEventId: 'seed:spotlight:kofi-featured',
    },
  ];
  for (const row of achievements) {
    await tx.designerAchievement.upsert({
      where: { sourceService_sourceEventId: { sourceService: row.sourceService, sourceEventId: row.sourceEventId } },
      create: row,
      update: row,
    });
  }
}

async function seedCatalogChanges(tx: Tx): Promise<void> {
  // Deterministic change markers so the Discovery reconciler projects every seeded entity.
  const changes = [
    { id: 'aa000000-0000-4000-8000-000000000001', entityType: 'designer', entityId: AMARA_PROFILE_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000002', entityType: 'designer', entityId: KOFI_PROFILE_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000003', entityType: 'design', entityId: AMARA_GOWN_DESIGN_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000004', entityType: 'design', entityId: AMARA_VEIL_DESIGN_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000005', entityType: 'design', entityId: KOFI_SUIT_DESIGN_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000006', entityType: 'collection', entityId: AMARA_COLLECTION_ID, state: 'public', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000007', entityType: 'publication', entityId: AMARA_PUBLICATION_ID, state: 'published', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000008', entityType: 'passport', entityId: AMARA_DESIGN_PASSPORT_CODE, state: 'verified', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000009', entityType: 'passport', entityId: AMARA_DESIGNER_PASSPORT_CODE, state: 'active', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000010', entityType: 'credit', entityId: AMARA_CREDIT_ID, state: 'verified', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000011', entityType: 'rank', entityId: AMARA_PROFILE_ID, state: 'changed', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000012', entityType: 'rank', entityId: KOFI_PROFILE_ID, state: 'changed', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000013', entityType: 'achievement', entityId: AMARA_RANK_ACHIEVEMENT_ID, state: 'active', sourceVersion: 1 },
    { id: 'aa000000-0000-4000-8000-000000000014', entityType: 'achievement', entityId: KOFI_SPOTLIGHT_ACHIEVEMENT_ID, state: 'active', sourceVersion: 1 },
  ];
  for (const change of changes) {
    await tx.catalogChange.upsert({
      where: { id: change.id },
      create: { ...change, occurredAt: SEED_TIMESTAMP },
      update: { ...change },
    });
  }
}

export async function seedStudio(prisma: PrismaClient): Promise<void> {
  await prisma.$transaction(
    async (tx) => {
      await seedProfiles(tx);
      await seedMedia(tx);
      await seedPortfolio(tx);
      await seedPublication(tx);
      await seedCredits(tx);
      await seedPassports(tx);
      await seedRankings(tx);
      await seedAchievements(tx);
      await seedCatalogChanges(tx);
    },
    { timeout: 60_000 },
  );
}

async function main(): Promise<void> {
  const prisma = new PrismaClient({ datasourceUrl: process.env.DATABASE_URL });
  try {
    await seedStudio(prisma);
    console.log('Studio seed complete: canonical designer fixtures, passports and catalog change markers are in place.');
  } finally {
    await prisma.$disconnect();
  }
}

await main();
