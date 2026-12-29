import {
  BRAND_DIRECTORY,
  BRANDS_SEEKING_DESIGNERS,
  type DirectoryBrand,
} from './brands';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import { EMERGING_TALENTS } from './emergingTalent';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export const COLLABORATION_KINDS = [
  'Brand × Designer',
  'Independent Partnership',
  'Emerging Talent Partnership',
] as const;

export type CollaborationKind = (typeof COLLABORATION_KINDS)[number];

export interface CollaborationParty {
  name: string;
  slug: string;
  role: string;
  href: string;
  mark: string;
  tone: string;
}

export interface CollaborationRecord {
  slug: string;
  title: string;
  kind: CollaborationKind;
  year: string;
  season: string;
  focus: string;
  description: string;
  outcome: string;
  location: string;
  isoDate: string;
  published: string;
  brand: CollaborationParty;
  designer: CollaborationParty;
  tone: string;
  featured: boolean;
  archive: boolean;
  collectionName?: string;
  collectionSlug?: string;
  looks?: number;
}

export interface CollaborationCampaign {
  slug: string;
  kicker: string;
  title: string;
  season: string;
  year: string;
  description: string;
  collaborationSlug: string;
  collectionName: string;
  collectionSlug: string;
  looks: number;
  status: string;
  highlights: readonly [string, string, string];
  brand: CollaborationParty;
  designer: CollaborationParty;
  tone: string;
}

export interface CollaborationOpportunity {
  slug: string;
  title: string;
  brand: string;
  brandSlug: string;
  brandMark: string;
  brandTone: string;
  href: string;
  type: string;
  seekingFor: string;
  description: string;
  location: string;
  commitment: string;
  posted: string;
  status: 'Open' | 'Closing soon';
}

/* -------------------------------------------------------------------------- */
/* Directory resolution                                                       */
/* -------------------------------------------------------------------------- */

const brandBySlug: ReadonlyMap<string, DirectoryBrand> = new Map(
  BRAND_DIRECTORY.map((brand) => [brand.slug, brand] as const),
);

const designerBySlug = new Map<string, DirectoryDesigner>([
  ...DESIGNER_DIRECTORY.map((designer) => [designer.slug, designer] as const),
  ...EMERGING_TALENTS.map((talent) => [talent.slug, talent] as const),
]);

function resolveBrand(slug: string): DirectoryBrand {
  const brand = brandBySlug.get(slug);
  if (!brand) {
    throw new Error(`Unknown brand slug in collaboration data: ${slug}`);
  }
  return brand;
}

function resolveDesigner(slug: string): DirectoryDesigner {
  const designer = designerBySlug.get(slug);
  if (!designer) {
    throw new Error(`Unknown designer slug in collaboration data: ${slug}`);
  }
  return designer;
}

function brandParty(slug: string, role = 'Brand'): CollaborationParty {
  const brand = resolveBrand(slug);
  return {
    name: brand.name,
    slug: brand.slug,
    role,
    href: `/brands/${brand.slug}`,
    mark: brand.mark,
    tone: brand.tone,
  };
}

function designerParty(slug: string, role = 'Designer'): CollaborationParty {
  const designer = resolveDesigner(slug);
  return {
    name: designer.name,
    slug: designer.slug,
    role,
    href: `/designers/${designer.slug}`,
    mark: designer.mark,
    tone: designer.tone,
  };
}

/* -------------------------------------------------------------------------- */
/* Collaboration records                                                      */
/* -------------------------------------------------------------------------- */

interface CollaborationSeed {
  slug: string;
  kind: CollaborationKind;
  lead: string;
  partner: string;
  partnerRole?: string;
  year: string;
  season: string;
  focus: string;
  description: string;
  outcome: string;
  location: string;
  isoDate: string;
  published: string;
  tone?: string;
  featured?: boolean;
  archive?: boolean;
  collectionName?: string;
  collectionSlug?: string;
  looks?: number;
}

function buildCollaboration(seed: CollaborationSeed): CollaborationRecord {
  const isIndependent = seed.kind === 'Independent Partnership';
  const leadParty = isIndependent
    ? designerParty(seed.lead, 'Independent designer')
    : brandParty(seed.lead);
  const partnerParty = designerParty(
    seed.partner,
    seed.partnerRole ??
      (seed.kind === 'Emerging Talent Partnership'
        ? 'Emerging talent'
        : isIndependent
          ? 'Independent designer'
          : 'Designer'),
  );

  return {
    slug: seed.slug,
    title: `${leadParty.name} × ${partnerParty.name}`,
    kind: seed.kind,
    year: seed.year,
    season: seed.season,
    focus: seed.focus,
    description: seed.description,
    outcome: seed.outcome,
    location: seed.location,
    isoDate: seed.isoDate,
    published: seed.published,
    brand: leadParty,
    designer: partnerParty,
    tone: seed.tone ?? leadParty.tone,
    featured: seed.featured ?? false,
    archive: seed.archive ?? false,
    ...(seed.collectionName ? { collectionName: seed.collectionName } : {}),
    ...(seed.collectionSlug ? { collectionSlug: seed.collectionSlug } : {}),
    ...(seed.looks ? { looks: seed.looks } : {}),
  };
}

const COLLABORATION_SEEDS: readonly CollaborationSeed[] = [
  /* Brand × Designer */
  {
    slug: 'vela-studio-amara-okafor',
    kind: 'Brand × Designer',
    lead: 'vela-studio',
    partner: 'amara-okafor',
    year: '2026',
    season: 'Spring / Summer 2026',
    focus: 'Capsule collection',
    description:
      'A limited ready-to-wear capsule pairing Vela Studio’s archival tailoring with Amara Okafor’s material-led craft.',
    outcome: '10 looks · Ready-to-Wear',
    location: 'Milan × Lagos',
    isoDate: '2026-02-12',
    published: '12 Feb 2026',
    featured: true,
    collectionName: 'Archival Study',
    collectionSlug: 'archival-study',
    looks: 10,
  },
  {
    slug: 'maison-lumiere-kofi-mensah',
    kind: 'Brand × Designer',
    lead: 'maison-lumiere',
    partner: 'kofi-mensah',
    year: '2026',
    season: 'Festive 2026',
    focus: 'Evening capsule',
    description:
      'A tailored evening capsule bringing couture precision into modern menswear silhouettes.',
    outcome: '8 looks · Menswear',
    location: 'Paris × Accra',
    isoDate: '2026-01-24',
    published: '24 Jan 2026',
    featured: true,
    collectionName: 'Evening Tailoring',
    collectionSlug: 'evening-tailoring',
    looks: 8,
  },
  {
    slug: 'oja-collective-nia-adeyemi',
    kind: 'Brand × Designer',
    lead: 'oja-collective',
    partner: 'nia-adeyemi',
    year: '2026',
    season: 'Resort 2026',
    focus: 'Textile series',
    description:
      'A handwoven textile series celebrating living traditions and responsible making in Lagos.',
    outcome: '9 looks · Textile Design',
    location: 'Lagos',
    isoDate: '2026-01-08',
    published: '08 Jan 2026',
    featured: true,
    collectionName: 'Handwoven Series',
    collectionSlug: 'handwoven-series',
    looks: 9,
  },
  {
    slug: 'nord-atelier-elias-laurent',
    kind: 'Brand × Designer',
    lead: 'nord-atelier',
    partner: 'elias-laurent',
    year: '2025',
    season: 'Autumn / Winter 2025',
    focus: 'Tailoring study',
    description:
      'Experimental tailoring for the next generation: proportion studies developed in Copenhagen.',
    outcome: '9 looks · Menswear',
    location: 'Copenhagen × Brussels',
    isoDate: '2025-09-18',
    published: '18 Sep 2025',
    featured: true,
    collectionName: 'Proportion Studies',
    collectionSlug: 'proportion-studies',
    looks: 9,
  },
  {
    slug: 'zari-house-sofia-marchetti',
    kind: 'Brand × Designer',
    lead: 'zari-house',
    partner: 'sofia-marchetti',
    year: '2026',
    season: 'Festive 2026',
    focus: 'Festive capsule',
    description:
      'A festive luxury pret capsule marrying Zari House’s zardozi craft with Sofia Marchetti’s Milanese ease.',
    outcome: '12 looks · Luxury Pret',
    location: 'Mumbai × Milan',
    isoDate: '2026-02-26',
    published: '26 Feb 2026',
    looks: 12,
  },
  {
    slug: 'atelier-sable-zainab-qureshi',
    kind: 'Brand × Designer',
    lead: 'atelier-sable',
    partner: 'zainab-qureshi',
    year: '2026',
    season: 'Bridal 2026',
    focus: 'Bridal capsule',
    description:
      'Hand-finished bridal silhouettes in sand, ivory and bronze, shaped with Zainab Qureshi’s luminous embroidery.',
    outcome: '7 looks · Bridal',
    location: 'Marrakech × Mumbai',
    isoDate: '2026-01-16',
    published: '16 Jan 2026',
    looks: 7,
  },
  {
    slug: 'arden-and-vale-hana-kobayashi',
    kind: 'Brand × Designer',
    lead: 'arden-and-vale',
    partner: 'hana-kobayashi',
    year: '2025',
    season: 'Spring / Summer 2026',
    focus: 'Tailoring capsule',
    description:
      'City tailoring reworked with Hana Kobayashi’s quiet silhouettes and precise construction.',
    outcome: '11 looks · Menswear',
    location: 'New York × Tokyo',
    isoDate: '2025-11-20',
    published: '20 Nov 2025',
    looks: 11,
  },
  {
    slug: 'loom-and-larder-thabo-nkosi',
    kind: 'Brand × Designer',
    lead: 'loom-and-larder',
    partner: 'thabo-nkosi',
    year: '2025',
    season: 'Autumn / Winter 2025',
    focus: 'Natural-dye series',
    description:
      'A regenerative capsule of plant-dyed cloth and circular patterns for everyday wardrobes.',
    outcome: '6 looks · Sustainable Fashion',
    location: 'London × Cape Town',
    isoDate: '2025-10-09',
    published: '09 Oct 2025',
    looks: 6,
  },
  {
    slug: 'solstice-pret-omar-haddad',
    kind: 'Brand × Designer',
    lead: 'solstice-pret',
    partner: 'omar-haddad',
    year: '2025',
    season: 'Resort 2026',
    focus: 'Resort capsule',
    description:
      'Modern modest luxury in luminous fabrics, developed between two Dubai studios.',
    outcome: '9 looks · Luxury Pret',
    location: 'Dubai',
    isoDate: '2025-12-04',
    published: '04 Dec 2025',
    looks: 9,
  },

  /* Independent designer partnerships */
  {
    slug: 'thabo-nkosi-clara-bennett',
    kind: 'Independent Partnership',
    lead: 'thabo-nkosi',
    partner: 'clara-bennett',
    year: '2026',
    season: 'Spring / Summer 2026',
    focus: 'Circular capsule',
    description:
      'A shared study in circular knitwear, plant dye and pattern-cutting that wastes less.',
    outcome: '6 pieces · Sustainable Design',
    location: 'Cape Town × London',
    isoDate: '2026-01-30',
    published: '30 Jan 2026',
    looks: 6,
  },
  {
    slug: 'amara-okafor-zainab-qureshi',
    kind: 'Independent Partnership',
    lead: 'amara-okafor',
    partner: 'zainab-qureshi',
    year: '2025',
    season: 'Resort 2026',
    focus: 'Couture craft study',
    description:
      'Hand-finished couture and bridal embroidery in dialogue between Lagos and Mumbai.',
    outcome: '8 looks · Couture & Bridal',
    location: 'Lagos × Mumbai',
    isoDate: '2025-11-06',
    published: '06 Nov 2025',
    looks: 8,
  },
  {
    slug: 'hana-kobayashi-kofi-mensah',
    kind: 'Independent Partnership',
    lead: 'hana-kobayashi',
    partner: 'kofi-mensah',
    year: '2025',
    season: 'Autumn / Winter 2025',
    focus: 'Tailoring exchange',
    description:
      'Quiet silhouettes meet modern tailoring in a joint study of proportion and construction.',
    outcome: '9 looks · Ready-to-Wear & Menswear',
    location: 'Tokyo × Accra',
    isoDate: '2025-09-12',
    published: '12 Sep 2025',
    looks: 9,
  },
  {
    slug: 'sofia-marchetti-omar-haddad',
    kind: 'Independent Partnership',
    lead: 'sofia-marchetti',
    partner: 'omar-haddad',
    year: '2025',
    season: 'Resort 2026',
    focus: 'Luxury pret series',
    description:
      'A meeting of Milanese ease and Dubai modest luxury in a shared resort wardrobe.',
    outcome: '10 looks · Luxury Pret',
    location: 'Milan × Dubai',
    isoDate: '2025-12-11',
    published: '11 Dec 2025',
    looks: 10,
  },

  /* Emerging talent partnerships */
  {
    slug: 'studio-kestrel-mina-park',
    kind: 'Emerging Talent Partnership',
    lead: 'studio-kestrel',
    partner: 'mina-park',
    year: '2026',
    season: 'Spring / Summer 2026',
    focus: 'Accessories capsule',
    description:
      'Sculptural bags, cuffs and ear studies developed by Mina Park with Studio Kestrel’s Seoul workshop.',
    outcome: '8 pieces · Accessories',
    location: 'Seoul',
    isoDate: '2026-02-05',
    published: '05 Feb 2026',
    looks: 8,
  },
  {
    slug: 'oja-collective-imani-osei',
    kind: 'Emerging Talent Partnership',
    lead: 'oja-collective',
    partner: 'imani-osei',
    year: '2026',
    season: 'Resort 2026',
    focus: 'Textile mentorship',
    description:
      'Final-year studies in hand-dyed cloth become a limited textile series with Oja Collective.',
    outcome: '5 pieces · Textile & Craft',
    location: 'Lagos × Accra',
    isoDate: '2026-01-18',
    published: '18 Jan 2026',
    looks: 5,
  },
  {
    slug: 'zari-house-aisha-bello',
    kind: 'Emerging Talent Partnership',
    lead: 'zari-house',
    partner: 'aisha-bello',
    year: '2025',
    season: 'Festive 2026',
    focus: 'Capsule residency',
    description:
      'Handloom texture and modest silhouettes developed with Zari House’s festive atelier.',
    outcome: '7 looks · Luxury Pret',
    location: 'Mumbai × Lagos',
    isoDate: '2025-12-18',
    published: '18 Dec 2025',
    looks: 7,
  },
  {
    slug: 'arden-and-vale-luca-ferrante',
    kind: 'Emerging Talent Partnership',
    lead: 'arden-and-vale',
    partner: 'luca-ferrante',
    year: '2025',
    season: 'Spring / Summer 2026',
    focus: 'Tailoring residency',
    description:
      'Experimental deconstruction and pattern research shaped alongside Arden & Vale’s tailoring team.',
    outcome: '6 looks · Menswear',
    location: 'New York × Milan',
    isoDate: '2025-11-27',
    published: '27 Nov 2025',
    looks: 6,
  },
  {
    slug: 'terra-atelier-freya-lindqvist',
    kind: 'Emerging Talent Partnership',
    lead: 'terra-atelier',
    partner: 'freya-lindqvist',
    year: '2026',
    season: 'Spring / Summer 2026',
    focus: 'Material research',
    description:
      'Circular knitwear and plant-dye experiments developed with Terra Atelier in Lisbon and Stockholm.',
    outcome: '6 pieces · Sustainable Design',
    location: 'Lisbon × Stockholm',
    isoDate: '2026-02-01',
    published: '01 Feb 2026',
    looks: 6,
  },
  {
    slug: 'vela-studio-mateo-silva',
    kind: 'Emerging Talent Partnership',
    lead: 'vela-studio',
    partner: 'mateo-silva',
    year: '2025',
    season: 'Spring / Summer 2025',
    focus: 'Wardrobe study',
    description:
      'Natural-fibre everyday uniforms refined within Vela Studio’s ready-to-wear studio.',
    outcome: '8 looks · Ready-to-Wear',
    location: 'Milan × São Paulo',
    isoDate: '2025-08-14',
    published: '14 Aug 2025',
    looks: 8,
  },

  /* Archive */
  {
    slug: 'vela-studio-thabo-nkosi',
    kind: 'Brand × Designer',
    lead: 'vela-studio',
    partner: 'thabo-nkosi',
    year: '2024',
    season: 'Autumn / Winter 2024',
    focus: 'Upcycled capsule',
    description:
      'An early upcycling capsule giving archival Vela Studio tailoring a second life.',
    outcome: '6 looks · Ready-to-Wear',
    location: 'Milan × Cape Town',
    isoDate: '2024-10-10',
    published: '10 Oct 2024',
    archive: true,
    looks: 6,
  },
  {
    slug: 'maison-lumiere-hana-kobayashi',
    kind: 'Brand × Designer',
    lead: 'maison-lumiere',
    partner: 'hana-kobayashi',
    year: '2024',
    season: 'Spring / Summer 2024',
    focus: 'Couture study',
    description:
      'A study in quiet geometry pairing couture precision with Tokyo’s exacting construction.',
    outcome: '5 looks · Couture',
    location: 'Paris × Tokyo',
    isoDate: '2024-06-20',
    published: '20 Jun 2024',
    archive: true,
    looks: 5,
  },
  {
    slug: 'kaya-label-priya-raman',
    kind: 'Emerging Talent Partnership',
    lead: 'kaya-label',
    partner: 'priya-raman',
    year: '2024',
    season: 'Resort 2024',
    focus: 'Embroidery study',
    description:
      'A first studio exchange bringing modular hand embroidery onto everyday silhouettes.',
    outcome: '4 looks · Ready-to-Wear',
    location: 'Accra × Mumbai',
    isoDate: '2024-04-18',
    published: '18 Apr 2024',
    archive: true,
    looks: 4,
  },
  {
    slug: 'nord-atelier-omar-haddad',
    kind: 'Brand × Designer',
    lead: 'nord-atelier',
    partner: 'omar-haddad',
    year: '2023',
    season: 'Autumn / Winter 2023',
    focus: 'Menswear exchange',
    description:
      'An archived winter exchange exploring modest layering through a Nordic tailoring lens.',
    outcome: '5 looks · Menswear',
    location: 'Copenhagen × Dubai',
    isoDate: '2023-11-09',
    published: '09 Nov 2023',
    archive: true,
    looks: 5,
  },
];

export const COLLABORATIONS: readonly CollaborationRecord[] =
  COLLABORATION_SEEDS.map(buildCollaboration);

const collaborationBySlug = new Map(
  COLLABORATIONS.map((collaboration) => [collaboration.slug, collaboration]),
);

export function getCollaborationBySlug(
  slug: string,
): CollaborationRecord | null {
  return collaborationBySlug.get(slug.trim().toLowerCase()) ?? null;
}

export const ACTIVE_COLLABORATIONS = COLLABORATIONS.filter(
  (collaboration) => !collaboration.archive,
);

export const FEATURED_COLLABORATIONS = COLLABORATIONS.filter(
  (collaboration) => collaboration.featured,
);

export const LATEST_COLLABORATIONS = [...ACTIVE_COLLABORATIONS]
  .sort((a, b) => b.isoDate.localeCompare(a.isoDate))
  .slice(0, 6);

export const INDEPENDENT_PARTNERSHIPS = ACTIVE_COLLABORATIONS.filter(
  (collaboration) => collaboration.kind === 'Independent Partnership',
);

export const EMERGING_TALENT_PARTNERSHIPS = ACTIVE_COLLABORATIONS.filter(
  (collaboration) => collaboration.kind === 'Emerging Talent Partnership',
);

export const COLLABORATION_ARCHIVE = COLLABORATIONS.filter(
  (collaboration) => collaboration.archive,
);

/* -------------------------------------------------------------------------- */
/* Campaigns                                                                  */
/* -------------------------------------------------------------------------- */

function campaignFrom(
  collaborationSlug: string,
  seed: {
    slug: string;
    kicker: string;
    title: string;
    description: string;
    status: string;
    highlights: readonly [string, string, string];
  },
): CollaborationCampaign {
  const collaboration = getCollaborationBySlug(collaborationSlug);
  if (
    !collaboration ||
    !collaboration.collectionName ||
    !collaboration.collectionSlug ||
    !collaboration.looks
  ) {
    throw new Error(
      `Campaign ${seed.slug} requires a collaboration with a published collection.`,
    );
  }

  return {
    slug: seed.slug,
    kicker: seed.kicker,
    title: seed.title,
    season: collaboration.season,
    year: collaboration.year,
    description: seed.description,
    collaborationSlug: collaboration.slug,
    collectionName: collaboration.collectionName,
    collectionSlug: collaboration.collectionSlug,
    looks: collaboration.looks,
    status: seed.status,
    highlights: seed.highlights,
    brand: collaboration.brand,
    designer: collaboration.designer,
    tone: collaboration.tone,
  };
}

export const COLLABORATION_CAMPAIGNS: readonly CollaborationCampaign[] = [
  campaignFrom('vela-studio-amara-okafor', {
    slug: 'archival-study-campaign',
    kicker: 'Spring / Summer 2026 Campaign',
    title: 'The Archival Study Campaign',
    description:
      'A cinematic study of archive tailoring, hand finishing and the quiet drama of cloth in motion.',
    status: 'Campaign live',
    highlights: [
      'Campaign film · 02:16',
      '24 campaign stills',
      'Atelier diary from Milan and Lagos',
    ],
  }),
  campaignFrom('maison-lumiere-kofi-mensah', {
    slug: 'evening-tailoring-after-dark',
    kicker: 'Festive 2026 Campaign',
    title: 'Evening Tailoring: After Dark',
    description:
      'Couture precision meets modern menswear in an after-hours campaign shot across Paris and Accra.',
    status: 'Campaign live',
    highlights: [
      'Campaign film · 01:48',
      '16 evening looks',
      'Behind the seams with both studios',
    ],
  }),
  campaignFrom('oja-collective-nia-adeyemi', {
    slug: 'handwoven-made-in-lagos',
    kicker: 'Resort 2026 Campaign',
    title: 'Handwoven: Made in Lagos',
    description:
      'A sunlit campaign following living weaving traditions from loom to final look.',
    status: 'Campaign live',
    highlights: [
      'Campaign film · 02:04',
      '20 campaign stills',
      'Weaver portraits from Lagos',
    ],
  }),
];

/* -------------------------------------------------------------------------- */
/* Open collaboration opportunities                                           */
/* -------------------------------------------------------------------------- */

function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const OPPORTUNITY_POSTED = [
  '18 Feb 2026',
  '11 Feb 2026',
  '04 Feb 2026',
  '27 Jan 2026',
  '20 Jan 2026',
  '13 Jan 2026',
] as const;

function buildOpportunity(
  brand: DirectoryBrand,
  index: number,
): CollaborationOpportunity {
  const variant = index % 3;
  const title =
    variant === 0
      ? `${brand.category} Capsule Collaboration`
      : variant === 1
        ? `Open Brief: ${brand.seekingFor}`
        : 'Design Studio Residency';
  const type =
    variant === 0
      ? 'Freelance Collaborations'
      : variant === 1
        ? 'Design Commissions'
        : 'Paid Design Projects';
  const commitment =
    variant === 0
      ? '3-month project'
      : variant === 1
        ? 'Per project'
        : '6-month residency';
  const description =
    variant === 0
      ? `${brand.name} is looking for a designer to co-create a limited capsule that extends the house’s ${brand.category.toLowerCase()} world.`
      : variant === 1
        ? `A focused commission to develop original work for an upcoming ${brand.name} release.`
        : `Join the ${brand.name} studio in ${brand.city} for a paid residency supporting an upcoming collection from concept to final look.`;
  const location =
    variant === 0
      ? `${brand.city} · Hybrid`
      : variant === 1
        ? `${brand.city} · Remote`
        : `${brand.city} · On-site`;

  return {
    slug: `${brand.slug}-${slugify(title)}`,
    title,
    brand: brand.name,
    brandSlug: brand.slug,
    brandMark: brand.mark,
    brandTone: brand.tone,
    href: `/brands/${brand.slug}`,
    type,
    seekingFor: brand.seekingFor,
    description,
    location,
    commitment,
    posted:
      OPPORTUNITY_POSTED[index % OPPORTUNITY_POSTED.length] ?? '18 Feb 2026',
    status: variant === 2 ? 'Closing soon' : 'Open',
  };
}

export const OPEN_COLLABORATION_OPPORTUNITIES: readonly CollaborationOpportunity[] =
  BRANDS_SEEKING_DESIGNERS.map(buildOpportunity);
