import {
  getCollectionProfile,
  type CollectionCreation,
  type CollectionLeadDesigner,
  type CollectionLook,
  type CollectionMaterial,
  type CollectionProfile,
} from '../../data/collectionProfiles';
import {
  COLLECTION_DIRECTORY,
  COLLECTION_SEASONS,
  getCollectionBySlug,
  type CollectionSeason,
  type DirectoryCollection,
} from '../../data/collections';
import {
  getDesignerProfile,
  type DesignerProfile,
  type PassportRecord,
  type PortfolioPiece,
  type PublishedCollection,
  type VerifiedCredit,
} from '../../data/designerProfiles';
import {
  DESIGNER_DIRECTORY,
  type DesignerSpecialisation,
  type DirectoryDesigner,
} from '../../data/designers';
import {
  getCreationProfile as _getCreationProfile,
  type CreationProfile,
  type CreationGalleryView,
  type RelatedCreation,
} from '../../data/creationProfiles';
import {
  getPassportProfile,
  getSamplePassportId,
  type PassportContributor,
  type PassportGalleryView,
  type PassportHistoryEvent,
  type PassportMaterial,
  type PassportPerson,
  type PassportProfile,
  type PassportTechnique,
} from '../../data/passportProfiles';
import type {
  SearchResult,
  SearchResultCategory,
} from '../../data/searchResults';
import type {
  CatalogCollectionCreationDto,
  CatalogCollectionDetailDto,
  CatalogCollectionSnapshotDto,
  CatalogCollectionSummaryDto,
  CatalogDesignerDetailDto,
  CatalogDesignerPassportSnapshotDto,
  CatalogDesignerSummaryDto,
  CatalogDesignPassportSnapshotDto,
  CatalogPassportSnapshotDto,
  CatalogSearchItemDto,
  CatalogVerifyDto,
} from './catalogDtos';

const TONES = [
  'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  'from-[#8a6d4b] via-[#c8ab84] to-[#eeddc4]',
] as const;

function toneForSeed(seed: string): string {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 9973;
  }
  return TONES[hash % TONES.length] ?? TONES[0];
}

function initialsOf(value: string): string {
  return value
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(value: string | null | undefined): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function titleCase(value: string): string {
  return value
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function bioParagraphs(
  bio: { paragraphs?: string[] } | string | null | undefined,
): string[] {
  if (Array.isArray((bio as { paragraphs?: unknown })?.paragraphs)) {
    return ((bio as { paragraphs?: unknown[] }).paragraphs ?? []).filter(
      (entry): entry is string =>
        typeof entry === 'string' && entry.trim().length > 0,
    );
  }
  if (typeof bio === 'string' && bio.trim().length > 0) {
    return bio
      .split(/\n\s*\n/)
      .map((part) => part.trim())
      .filter(Boolean);
  }
  return [];
}

// ---------------------------------------------------------------------------
// Designer directory + profile
// ---------------------------------------------------------------------------

function mapSpecialisation(
  labels: readonly string[] | undefined,
  fallback: DesignerSpecialisation,
): DesignerSpecialisation {
  const key = (labels?.[0] ?? '').trim().toLowerCase();
  if (!key) return fallback;
  const alias: Record<string, DesignerSpecialisation> = {
    couture: 'Couture',
    eveningwear: 'Couture',
    bridal: 'Bridal',
    'ready-to-wear': 'Ready-to-Wear',
    'ready to wear': 'Ready-to-Wear',
    tailoring: 'Ready-to-Wear',
    menswear: 'Menswear',
    'luxury pret': 'Luxury Pret',
    'textile & craft': 'Textile & Craft',
    textile: 'Textile & Craft',
    'sustainable design': 'Sustainable Design',
    accessories: 'Accessories',
  };
  return alias[key] ?? fallback;
}

export function designerSummaryToDirectoryDesigner(
  dto: CatalogDesignerSummaryDto,
  fallback?: DirectoryDesigner,
): DirectoryDesigner {
  const name = dto.displayName || fallback?.name || dto.slug;
  return {
    name,
    slug: dto.slug,
    specialisation: mapSpecialisation(
      dto.specialisations,
      fallback?.specialisation ?? 'Couture',
    ),
    city: dto.city ?? fallback?.city ?? 'Unknown',
    country: dto.country ?? fallback?.country ?? '',
    mark: initialsOf(name) || fallback?.mark || 'AD',
    tone: fallback?.tone ?? toneForSeed(dto.slug),
    tagline:
      dto.headline ??
      dto.studioName ??
      fallback?.tagline ??
      'Independent designer on Adorzia.',
    collections: fallback?.collections ?? 0,
    joinedYear: fallback?.joinedYear ?? 2026,
    verified: dto.verified || dto.verificationStatus === 'verified',
    featured: dto.curation?.featured ?? fallback?.featured ?? false,
    emerging: fallback?.emerging ?? false,
    availableForCollaboration: fallback?.availableForCollaboration ?? false,
    trendingRank: dto.curation?.trending ? (fallback?.trendingRank ?? 1) : null,
  };
}

export function liveDesignerDirectory(
  items: readonly CatalogDesignerSummaryDto[],
): DirectoryDesigner[] {
  return items.map((item) =>
    designerSummaryToDirectoryDesigner(
      item,
      DESIGNER_DIRECTORY.find((designer) => designer.slug === item.slug),
    ),
  );
}

function designerTemplate(): DesignerProfile {
  const profile = getDesignerProfile(DESIGNER_DIRECTORY[0]?.slug ?? '');
  if (!profile) throw new Error('Designer fixture template is unavailable');
  return profile;
}

export function designerDetailToProfile(
  dto: CatalogDesignerDetailDto,
  fallback?: DesignerProfile | null,
): DesignerProfile {
  const base = fallback ?? designerTemplate();
  const snapshot = dto.designer;
  const directory = designerSummaryToDirectoryDesigner(
    {
      id: snapshot.id,
      slug: snapshot.slug || base.slug,
      displayName: snapshot.displayName || base.name,
      headline: snapshot.headline ?? null,
      studioName: snapshot.studioName ?? null,
      city: snapshot.city ?? null,
      country: snapshot.country ?? null,
      avatarUrl: snapshot.avatarUrl ?? null,
      verificationStatus: snapshot.verificationStatus ?? 'unverified',
      verified: snapshot.verificationStatus === 'verified',
      specialisations: snapshot.specialisations ?? [],
      skills: snapshot.skills ?? [],
      curation: dto.curation ?? {
        featured: false,
        trending: false,
        editorialNote: null,
      },
    },
    base,
  );

  const livePortfolio: PortfolioPiece[] = (dto.designs ?? []).map((design) => ({
    title: design.title,
    slug: design.slug,
    category: design.category ?? 'Design',
    season: design.season ?? '',
    description: design.tagline ?? design.description ?? '',
    tone: toneForSeed(design.slug),
  }));

  const liveCollections: PublishedCollection[] = (dto.collections ?? []).map(
    (collection, index) => ({
      name: collection.name,
      slug: collection.slug,
      season: collection.season ?? '',
      description: collection.description ?? '',
      lookCount: collection.designs?.length ?? 0,
      tone:
        base.publishedCollections[index]?.tone ?? toneForSeed(collection.slug),
    }),
  );

  const liveCredits: VerifiedCredit[] = (dto.credits ?? []).map((credit) => ({
    title: credit.title,
    role: credit.roles.join(' / ') || 'Contributor',
    brand: credit.brandName ?? 'Independent brand',
    year: credit.year ? String(credit.year) : (credit.season ?? ''),
    passportId: credit.passportId ?? '',
  }));

  const livePassports: PassportRecord[] = [
    ...(snapshot.designerPassport
      ? [
          {
            id: snapshot.designerPassport.passportCode,
            piece: 'Designer passport',
            collection: snapshot.studioName ?? 'Designer credential',
            issued: formatDate(snapshot.designerPassport.issuedAt),
            status: titleCase(snapshot.designerPassport.status),
          },
        ]
      : []),
    ...(dto.passports ?? []).map((passport) => ({
      id: passport.passportCode,
      piece: passport.design?.title ?? 'Design passport',
      collection: passport.design?.slug ?? '',
      issued: formatDate(passport.issuedAt),
      status: titleCase(passport.status),
    })),
  ];

  return {
    ...base,
    ...directory,
    bio:
      bioParagraphs(snapshot.bio).length > 0
        ? bioParagraphs(snapshot.bio)
        : base.bio,
    quote: snapshot.quote ?? base.quote,
    specialisations:
      snapshot.specialisations && snapshot.specialisations.length > 0
        ? snapshot.specialisations
        : base.specialisations,
    portfolio: livePortfolio.length > 0 ? livePortfolio : base.portfolio,
    publishedCollections:
      liveCollections.length > 0 ? liveCollections : base.publishedCollections,
    credits: liveCredits.length > 0 ? liveCredits : base.credits,
    passports: livePassports.length > 0 ? livePassports : base.passports,
    awards:
      dto.achievements && dto.achievements.length > 0
        ? dto.achievements.map((achievement) => ({
            year: achievement.awardedAt
              ? achievement.awardedAt.slice(0, 4)
              : '',
            title: achievement.title,
            organisation: achievement.issuer,
          }))
        : base.awards,
  };
}

// ---------------------------------------------------------------------------
// Collections
// ---------------------------------------------------------------------------

function normalizeSeason(
  value: string | null | undefined,
  fallback: CollectionSeason,
): CollectionSeason {
  if (!value) return fallback;
  const key = value.trim().toLowerCase();
  const exact = COLLECTION_SEASONS.find(
    (season) => season.toLowerCase() === key,
  );
  if (exact) return exact;
  const yearMatch = /(20\d{2})/.exec(value);
  const year = yearMatch?.[1];
  if (year) {
    const target = COLLECTION_SEASONS.find((season) => season.includes(year));
    if (target) return target;
  }
  return fallback;
}

export function collectionSummaryToDirectory(
  dto: CatalogCollectionSummaryDto,
  fallback?: DirectoryCollection | null,
): DirectoryCollection {
  const category = fallback?.category ?? 'Ready-to-Wear';
  const season = normalizeSeason(
    dto.season,
    fallback?.season ?? 'Spring / Summer 2026',
  );
  const year = dto.year ?? fallback?.year ?? 2026;
  const name = dto.name || fallback?.name || dto.slug;
  const house = dto.designerName ?? fallback?.house ?? 'Independent designer';
  return {
    name,
    slug: dto.slug,
    house,
    houseSlug: dto.designerSlug || fallback?.houseSlug || dto.slug,
    houseKind: fallback?.houseKind ?? 'Designer',
    category,
    season,
    year,
    description: dto.description ?? fallback?.description ?? '',
    lookCount: dto.designCount ?? fallback?.lookCount ?? 0,
    tone: fallback?.tone ?? toneForSeed(dto.slug),
    mark: fallback?.mark ?? initialsOf(house),
    featured: fallback?.featured ?? false,
    trending: fallback?.trending ?? false,
    verified: fallback?.verified ?? true,
    independent: fallback?.independent ?? true,
    collaborative: fallback?.collaborative ?? false,
    archive: fallback?.archive ?? false,
    tags: fallback?.tags ?? [],
  };
}

export function liveCollectionDirectory(
  items: readonly CatalogCollectionSummaryDto[],
): DirectoryCollection[] {
  return items.map((item) =>
    collectionSummaryToDirectory(item, getCollectionBySlug(item.slug)),
  );
}

function collectionTemplate(): CollectionProfile {
  for (const collection of COLLECTION_DIRECTORY) {
    const profile = getCollectionProfile(collection.slug);
    if (profile) return profile;
  }
  throw new Error('Collection fixture template is unavailable');
}

function snapshotToSummary(
  snapshot: CatalogCollectionSnapshotDto,
): CatalogCollectionSummaryDto {
  return {
    id: snapshot.id,
    slug: snapshot.slug,
    name: snapshot.name,
    description: snapshot.description,
    season: snapshot.season,
    year: snapshot.year,
    designerSlug: snapshot.designerSlug ?? '',
    designerName: snapshot.designerName,
    designCount: snapshot.designs?.length ?? 0,
    coverImageUrl: null,
    publishedAt: snapshot.publishedAt,
  };
}

export function collectionDetailToProfile(
  dto: CatalogCollectionDetailDto,
  fallback?: CollectionProfile | null,
): CollectionProfile {
  const snapshot = dto.collection;
  const base = fallback ?? collectionTemplate();
  const directory = collectionSummaryToDirectory(
    snapshotToSummary({
      ...snapshot,
      designerName: dto.designer?.displayName ?? snapshot.designerName,
      designerSlug: dto.designer?.slug ?? snapshot.designerSlug,
    }),
    getCollectionBySlug(snapshot.slug),
  );
  const designs = snapshot.designs ?? [];
  const creations: readonly CollectionCreation[] =
    designs.length > 0
      ? designs.map((design, index) => ({
          name: design.title,
          slug: design.slug,
          type: design.category ?? base.creations[index]?.type ?? 'Design',
          description: design.tagline ?? design.description ?? '',
          materials: (design.materials ?? []).join(', '),
          edition: design.season ?? directory.season,
          tone:
            base.creations[index]?.tone ??
            (index === 0 ? directory.tone : toneForSeed(design.slug)),
          passportId:
            base.creations.find((creation) => creation.slug === design.slug)
              ?.passportId ?? '',
        }))
      : base.creations;
  const lookbook: readonly CollectionLook[] =
    designs.length > 0
      ? designs.map((design, index) => ({
          number: String(index + 1).padStart(2, '0'),
          title: design.title,
          description: design.tagline ?? design.description ?? '',
          fabric: (design.materials ?? []).join(', ') || 'Atelier materials',
          finish: design.category ?? 'Hand finished',
          tone:
            base.lookbook[index]?.tone ??
            (index === 0 ? directory.tone : toneForSeed(design.slug)),
        }))
      : base.lookbook;

  const materialNames = Array.from(
    new Set(designs.flatMap((design) => design.materials ?? [])),
  );
  const materials: readonly CollectionMaterial[] =
    materialNames.length > 0
      ? materialNames.slice(0, 6).map((name, index) => ({
          name,
          role: base.materials[index]?.role ?? 'Primary material',
          note:
            base.materials[index]?.note ??
            `${name} is used across ${directory.name}.`,
          tone: base.materials[index]?.tone ?? toneForSeed(name),
        }))
      : base.materials;

  return {
    ...base,
    ...directory,
    houseIdentity: {
      ...base.houseIdentity,
      name: directory.house,
      slug: directory.houseSlug,
      kind: directory.houseKind,
      href: `/designers/${directory.houseSlug}`,
      mark: directory.mark,
      tone: directory.tone,
      city: base.houseIdentity.city,
      country: base.houseIdentity.country,
      verified: directory.verified,
      label: directory.houseKind,
      tagline: directory.description || base.houseIdentity.tagline,
    },
    leadDesigner: {
      ...base.leadDesigner,
      name: directory.house,
      slug: directory.houseSlug,
      href: `/designers/${directory.houseSlug}`,
      mark: directory.mark,
      tone: directory.tone,
      verified: directory.verified,
    },
    story:
      directory.description.length > 0
        ? {
            paragraphs: [
              directory.description,
              `${directory.name} is presented by ${directory.house} for ${directory.season} ${directory.year}.`,
            ],
            quote: base.story.quote,
          }
        : base.story,
    lookbook,
    creations,
    materials,
    lookCount: designs.length > 0 ? designs.length : directory.lookCount,
    shareUrl: `https://adorzia.com/collections/${directory.slug}`,
  };
}

// ---------------------------------------------------------------------------
// Creations
// ---------------------------------------------------------------------------

function creationTemplate(): CreationProfile {
  for (const collection of COLLECTION_DIRECTORY) {
    const profile = getCollectionProfile(collection.slug);
    const creation = profile?.creations[0];
    if (profile && creation) {
      const creationProfile = _getCreationProfile(
        collection.slug,
        creation.slug,
      );
      if (creationProfile) return creationProfile;
    }
  }
  throw new Error('Creation fixture template is unavailable');
}

export function creationDetailToProfile(
  dto: CatalogCollectionCreationDto,
  fallback?: CreationProfile | null,
): CreationProfile {
  const creation = dto.creation;
  const base = fallback ?? creationTemplate();
  const collectionLive = dto.collection;
  const designerName =
    creation.designerName ?? collectionLive.designerName ?? base.designer.name;
  const designerSlug =
    creation.designerSlug ?? collectionLive.designerSlug ?? base.designer.slug;
  const name = creation.title || base.name;
  const description =
    creation.tagline ?? creation.description ?? base.description;
  const gallery: readonly CreationGalleryView[] =
    (creation.media ?? []).length > 0
      ? (creation.media ?? []).map((media, index) => ({
          number: String(index + 1).padStart(2, '0'),
          view: media.altText ?? media.caption ?? `View ${index + 1}`,
          caption: media.caption ?? media.altText ?? name,
          tone:
            base.gallery[index]?.tone ??
            (index === 0 ? base.tone : toneForSeed(media.url ?? name)),
        }))
      : base.gallery;

  const designer: CollectionLeadDesigner = {
    ...base.designer,
    name: designerName,
    slug: designerSlug,
    href: `/designers/${designerSlug}`,
    mark: initialsOf(designerName),
    verified: true,
  };

  const related: RelatedCreation[] = base.related.map((entry) => ({
    ...entry,
    collectionName: collectionLive.name,
    collectionSlug: collectionLive.slug,
    houseName: designerName,
  }));

  return {
    ...base,
    slug: creation.slug || base.slug,
    name,
    type: creation.category ?? base.type,
    edition: creation.season ?? base.edition,
    description,
    materials: (creation.materials ?? []).join(', ') || base.materials,
    season: creation.season ?? base.season,
    year: creation.year ?? base.year,
    verified: true,
    href: `/collections/${collectionLive.slug}/${creation.slug}`,
    designer,
    houseIdentity: {
      ...base.houseIdentity,
      name: designerName,
      slug: designerSlug,
      href: `/designers/${designerSlug}`,
      mark: initialsOf(designerName),
      verified: true,
    },
    collection: {
      ...base.collection,
      name: collectionLive.name,
      slug: collectionLive.slug,
      href: `/collections/${collectionLive.slug}`,
      season: creation.season ?? base.collection.season,
      year: creation.year ?? base.collection.year,
      description: description || base.collection.description,
      houseName: designerName,
      houseHref: `/designers/${designerSlug}`,
      creations: Math.max(related.length, base.collection.creations),
    },
    gallery,
    story: {
      paragraphs: [description, ...base.story.paragraphs.slice(1)],
      quote: base.story.quote,
    },
    passport: {
      ...base.passport,
      piece: name,
      collection: collectionLive.name,
    },
    related,
    shareUrl: `https://adorzia.com/collections/${collectionLive.slug}/${creation.slug}`,
  };
}

// ---------------------------------------------------------------------------
// Passports + verification
// ---------------------------------------------------------------------------

function passportTemplate(): PassportProfile {
  const sampleId = getSamplePassportId();
  const profile = sampleId ? getPassportProfile(sampleId) : null;
  if (!profile) throw new Error('Passport fixture template is unavailable');
  return profile;
}

function personFromDesigner(
  designer: CatalogDesignPassportSnapshotDto['designer'],
  base: PassportPerson,
): PassportPerson {
  return {
    ...base,
    name: designer.displayName || base.name,
    href: `/designers/${designer.publicSlug || base.href}`,
    mark: initialsOf(designer.displayName || base.name),
    verified: true,
  };
}

function passportGallery(
  media:
    | readonly {
        kind: string;
        caption: string | null;
        altText: string | null;
        url: string | null;
      }[]
    | undefined,
  fallback: readonly PassportGalleryView[],
  title: string,
): PassportGalleryView[] {
  if (!media || media.length === 0) return [...fallback];
  return media.map((entry, index) => ({
    number: String(index + 1).padStart(2, '0'),
    view: entry.altText ?? entry.caption ?? `${title} view ${index + 1}`,
    caption: entry.caption ?? entry.altText ?? title,
    tone:
      fallback[index]?.tone ??
      (index === 0
        ? (fallback[0]?.tone ?? toneForSeed(title))
        : toneForSeed(entry.url ?? title)),
  }));
}

function passportStatusLabel(status: string): {
  label: string;
  verified: boolean;
} {
  const normalized = status.toLowerCase();
  const verified = normalized === 'verified' || normalized === 'active';
  return { label: titleCase(status), verified };
}

export function passportSnapshotToProfile(
  snapshot: CatalogPassportSnapshotDto,
  options: {
    fallback?: PassportProfile | null;
    verify?: CatalogVerifyDto | null;
  } = {},
): PassportProfile {
  const base = options.fallback ?? passportTemplate();
  const { label: statusLabel, verified: statusVerified } = passportStatusLabel(
    snapshot.status,
  );
  const verify = options.verify ?? null;
  const attestationValid =
    verify?.attestationVerification?.valid === true ||
    verify?.attestationVerification?.valid === null ||
    verify?.attestationVerification?.valid === undefined;
  const verified =
    statusVerified &&
    (verify ? verify.verified !== false && attestationValid : true);
  const issued = formatDate(snapshot.issuedAt) || base.issued;
  const verifyCode = snapshot.passportCode;
  const qrPayload = `https://adorzia.com/verify?code=${encodeURIComponent(verifyCode)}`;

  if (snapshot.scope === 'designer') {
    const designerPassport = snapshot as CatalogDesignerPassportSnapshotDto;
    const designer = designerPassport.designer;
    return {
      ...base,
      id: designerPassport.passportCode,
      piece: `${designer.displayName || base.piece} · Designer Passport`,
      pieceType: 'Designer Passport',
      edition: 'Designer credential',
      description: designerPassport.summary ?? base.description,
      status: statusLabel,
      verified,
      issued,
      source: 'designer',
      house: {
        ...base.house,
        name: designer.studioName ?? base.house.name,
        slug: designer.publicSlug || base.house.slug,
        href: `/designers/${designer.publicSlug || base.house.slug}`,
        verified,
      },
      leadDesigner: personFromDesigner(designer, base.leadDesigner),
      coDesigners: [],
      contributors: [],
      verification: {
        ledger: verify?.attestation
          ? 'Studio attestation'
          : base.verification.ledger,
        holder: designer.displayName || base.verification.holder,
        checks:
          designerPassport.checks.length > 0
            ? designerPassport.checks.map((check) => check.label)
            : base.verification.checks,
      },
      attributionHistory: [
        ...(designerPassport.issuedAt
          ? [
              {
                date: issued,
                stage: 'Issued',
                title: 'Designer passport issued',
                description:
                  designerPassport.summary ?? 'Designer credential issued.',
              },
            ]
          : []),
        ...base.attributionHistory,
      ],
      qrPayload,
      verifyHref: `/verify?passport=${encodeURIComponent(verifyCode)}`,
      shareUrl: `https://adorzia.com/design-passport/${encodeURIComponent(verifyCode)}`,
      reportHref: `/report-attribution?passport=${encodeURIComponent(verifyCode)}`,
      creationHref: null,
      productUrl: null,
    };
  }

  const designPassport = snapshot as CatalogDesignPassportSnapshotDto;
  const design = designPassport.design;
  const designer = designPassport.designer;
  const title = design.title || base.piece;
  const contributors: readonly PassportContributor[] =
    designPassport.contributors.length > 0
      ? designPassport.contributors.map((entry, index) => ({
          name: entry.name,
          role: entry.role,
          craft: entry.craft,
          initials: initialsOf(entry.name),
          tone: base.contributors[index]?.tone ?? toneForSeed(entry.name),
        }))
      : base.contributors;
  const materials: readonly PassportMaterial[] =
    designPassport.materials.length > 0
      ? designPassport.materials.map((entry, index) => ({
          name: entry.name,
          role: entry.role,
          note: entry.note,
          tone: base.materials[index]?.tone ?? toneForSeed(entry.name),
        }))
      : base.materials;
  const techniques: readonly PassportTechnique[] =
    designPassport.techniques.length > 0
      ? designPassport.techniques.map((entry) => ({
          name: entry.name,
          hours: entry.hours,
          description: entry.description,
        }))
      : base.techniques;
  const attributionHistory: readonly PassportHistoryEvent[] =
    designPassport.events.length > 0
      ? designPassport.events.map((event) => ({
          date: formatDate(event.effectiveAt),
          stage: event.stage ?? titleCase(event.eventType),
          title: event.title,
          description: event.description ?? '',
        }))
      : base.attributionHistory;

  return {
    ...base,
    id: designPassport.passportCode,
    piece: title,
    pieceType: design.category ?? design.discipline ?? base.pieceType,
    edition: designPassport.edition ?? base.edition,
    description: design.tagline ?? base.description,
    status: statusLabel,
    verified,
    issued,
    source: 'collection',
    gallery: passportGallery(design.media, base.gallery, title),
    house: {
      ...base.house,
      name: designer.studioName ?? designer.displayName ?? base.house.name,
      slug: designer.publicSlug || base.house.slug,
      href: `/designers/${designer.publicSlug || base.house.slug}`,
      verified,
    },
    leadDesigner: personFromDesigner(designer, base.leadDesigner),
    contributors,
    collection: {
      ...base.collection,
      name: base.collection.name,
      season: design.season ?? base.collection.season,
      year: design.year ? String(design.year) : base.collection.year,
      category: design.category ?? base.collection.category,
    },
    materials,
    techniques,
    verification: {
      ledger: verify?.attestation
        ? 'Studio attestation'
        : base.verification.ledger,
      holder: designer.displayName || base.verification.holder,
      checks:
        designPassport.checks.length > 0
          ? designPassport.checks.map((check) => check.label)
          : base.verification.checks,
    },
    attributionHistory,
    qrPayload,
    verifyHref: `/verify?passport=${encodeURIComponent(verifyCode)}`,
    shareUrl: `https://adorzia.com/design-passport/${encodeURIComponent(verifyCode)}`,
    reportHref: `/report-attribution?passport=${encodeURIComponent(verifyCode)}`,
    creationHref: null,
  };
}

export function verifyDtoToProfile(
  dto: CatalogVerifyDto,
  fallback?: PassportProfile | null,
): PassportProfile | null {
  if (!dto.found || !dto.snapshot) return null;
  return passportSnapshotToProfile(dto.snapshot, { fallback, verify: dto });
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

function searchCategoryFor(entityType: string): SearchResultCategory {
  switch (entityType) {
    case 'designer':
      return 'Designers';
    case 'collection':
      return 'Collections';
    case 'design':
      return 'Fashion Creations';
    case 'passport':
      return 'Design Passports';
    case 'publication':
    case 'credit':
    case 'achievement':
      return 'Editorial';
    default:
      return 'Collections';
  }
}

function searchHrefFor(item: CatalogSearchItemDto): string {
  const slug = item.slug ?? item.entityId;
  switch (item.entityType) {
    case 'designer':
      return `/designers/${slug}`;
    case 'collection':
      return `/collections/${slug}`;
    case 'passport':
      return `/design-passport/${slug}`;
    case 'design':
      return `/designs/${slug}`;
    case 'publication':
      return `/editorial/${slug}`;
    default:
      return `/collections/${slug}`;
  }
}

export function searchItemToResult(
  item: CatalogSearchItemDto,
  index = 0,
): SearchResult {
  const category = searchCategoryFor(item.entityType);
  const date = item.updatedAt ? item.updatedAt.slice(0, 10) : '';
  return {
    id: `${item.entityType}-${item.entityId}`,
    category,
    title: item.title,
    subtitle: item.slug ?? item.entityType,
    description: item.snippet,
    href: searchHrefFor(item),
    mark: initialsOf(item.title) || 'AD',
    tone: TONES[index % TONES.length] ?? TONES[0],
    meta: [titleCase(item.entityType), date].filter(
      (entry) => entry.length > 0,
    ),
    verified: item.verified,
    featured: false,
    date,
    keywords: [
      item.title,
      item.slug ?? '',
      item.snippet,
      titleCase(item.entityType),
    ],
  };
}

export function searchItemsToResults(
  items: readonly CatalogSearchItemDto[],
): SearchResult[] {
  return items.map((item, index) => searchItemToResult(item, index));
}
