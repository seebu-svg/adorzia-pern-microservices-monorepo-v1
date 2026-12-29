import { BRAND_DIRECTORY, type DirectoryBrand } from './brands';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export const OPPORTUNITY_TYPES = [
  'Paid Design Projects',
  'Freelance Opportunities',
  'Full-Time Positions',
  'Internships',
  'Design Commissions',
] as const;

export type OpportunityType = (typeof OPPORTUNITY_TYPES)[number];

export const OPPORTUNITY_WORK_MODES = ['Remote', 'Hybrid', 'On-site'] as const;

export type OpportunityWorkMode = (typeof OPPORTUNITY_WORK_MODES)[number];

export type OpportunityOrganisationKind = 'Brand' | 'Independent studio';

export type OpportunityStatus = 'Open' | 'Closing soon';

export interface OpportunityRecord {
  slug: string;
  title: string;
  type: OpportunityType;
  organisation: string;
  organisationSlug: string;
  organisationKind: OpportunityOrganisationKind;
  organisationHref: string;
  mark: string;
  tone: string;
  description: string;
  seekingFor: string;
  skills: readonly string[];
  city: string;
  country: string;
  workMode: OpportunityWorkMode;
  location: string;
  commitment: string;
  compensation: string;
  posted: string;
  isoDate: string;
  closes: string;
  closesIso: string;
  status: OpportunityStatus;
  featured: boolean;
  verified: boolean;
  remote: boolean;
}

export type OpportunitySort =
  (typeof OPPORTUNITY_SORT_OPTIONS)[number]['value'];

export interface OpportunityFilters {
  query: string;
  type: 'All' | OpportunityType;
  workMode: 'All' | OpportunityWorkMode;
  city: string;
  remoteOnly: boolean;
  closingSoonOnly: boolean;
  verifiedOnly: boolean;
  sort: OpportunitySort;
}

interface OpportunityOrganisation {
  name: string;
  slug: string;
  kind: OpportunityOrganisationKind;
  href: string;
  mark: string;
  tone: string;
  city: string;
  country: string;
  verified: boolean;
}

interface OpportunitySeed {
  type: OpportunityType;
  title: string;
  description: string;
  seekingFor: string;
  commitment: string;
  compensation: string;
  skills: readonly string[];
  featured?: boolean;
}

interface ResolvedOpportunitySeed extends OpportunitySeed {
  workMode: OpportunityWorkMode;
}

/* -------------------------------------------------------------------------- */
/* Deterministic helpers                                                      */
/* -------------------------------------------------------------------------- */

const DAY_MS = 86_400_000;
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isoFromUtc(year: number, monthIndex: number, day: number) {
  return new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);
}

export function formatOpportunityDate(iso: string) {
  const date = new Date(`${iso}T00:00:00.000Z`);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = MONTHS[date.getUTCMonth()] ?? 'Jan';
  return `${day} ${month} ${date.getUTCFullYear()}`;
}

function postedIsoFor(index: number) {
  const date = new Date(
    Date.UTC(2026, 1, 18) - Math.floor(index * 1.5) * DAY_MS,
  );
  return date.toISOString().slice(0, 10);
}

function closingSoonIsoFor(index: number) {
  return isoFromUtc(2026, 2, 6 + (index % 5) * 2);
}

function openClosingIsoFor(index: number) {
  return isoFromUtc(2026, 3, 10 + (index % 6) * 5);
}

const WORK_MODE_PATTERNS: Record<
  OpportunityType,
  readonly OpportunityWorkMode[]
> = {
  'Paid Design Projects': [
    'Hybrid',
    'Remote',
    'On-site',
    'Hybrid',
    'Remote',
    'On-site',
  ],
  'Freelance Opportunities': ['Remote', 'Hybrid', 'Remote', 'Remote', 'Hybrid'],
  'Full-Time Positions': [
    'On-site',
    'Hybrid',
    'Remote',
    'On-site',
    'Hybrid',
    'On-site',
  ],
  Internships: ['On-site', 'Hybrid', 'On-site', 'Remote', 'On-site', 'Hybrid'],
  'Design Commissions': ['Remote', 'Hybrid', 'Remote', 'Hybrid', 'Remote'],
};

const workModeCounters = new Map<OpportunityType, number>();

function nextWorkMode(type: OpportunityType): OpportunityWorkMode {
  const pattern = WORK_MODE_PATTERNS[type];
  const count = workModeCounters.get(type) ?? 0;
  workModeCounters.set(type, count + 1);
  return pattern[count % pattern.length] ?? 'On-site';
}

/* -------------------------------------------------------------------------- */
/* Opportunity builders                                                       */
/* -------------------------------------------------------------------------- */

function buildBrandSeed(
  brand: DirectoryBrand,
  type: OpportunityType,
): OpportunitySeed {
  const category = brand.category;
  const categoryLower = category.toLowerCase();
  const seeking = brand.seekingFor || `${category} design and development`;

  switch (type) {
    case 'Paid Design Projects':
      return {
        type,
        title: `${category} Capsule Design Project`,
        description: `${brand.name} is commissioning a paid designer to develop a limited ${categoryLower} capsule, from first sketches and material studies through to fit approval with the in-house atelier.`,
        seekingFor: seeking,
        commitment: '12-week project',
        compensation: 'Paid · Project fee',
        skills: [category, 'Pattern cutting', 'Sample development'],
      };
    case 'Freelance Opportunities':
      return {
        type,
        title: `Freelance ${category} Designer`,
        description: `A flexible freelance engagement supporting ${brand.name}’s next release: concept research, technical sketches and sample reviews with the ${brand.city} studio.`,
        seekingFor: brand.seekingFor || `Freelance ${categoryLower} designer`,
        commitment: '3-month freelance',
        compensation: 'Paid · Day rate',
        skills: ['Technical flats', 'Sample development', category],
      };
    case 'Full-Time Positions':
      return {
        type,
        title: `Full-Time ${category} Designer`,
        description: `${brand.name} is hiring a full-time designer to join the ${brand.city} studio across seasonal concept, development and final collection delivery.`,
        seekingFor: `Full-time ${categoryLower} designer`,
        commitment: 'Full-time · Permanent',
        compensation: 'Paid · Annual salary',
        skills: [
          'Collection development',
          'Illustration',
          'Garment construction',
        ],
      };
    case 'Internships':
      return {
        type,
        title: `${category} Design Internship`,
        description: `A paid studio internship at ${brand.name}, working across research, atelier support and collection preparation with mentorship from the design team.`,
        seekingFor: 'Design students & recent graduates',
        commitment: '6-month internship',
        compensation: 'Paid · Monthly stipend',
        skills: ['Research', 'Atelier support', 'Illustration'],
      };
    case 'Design Commissions':
    default: {
      const subject = brand.seekingFor
        ? (brand.seekingFor.split(' & ')[0] ?? category)
        : `${category} Piece`;

      return {
        type,
        title: `Open Commission: ${subject}`,
        description: `A focused, paid commission to create original work for an upcoming ${brand.name} release: open to independent designers with a distinct material or silhouette point of view.`,
        seekingFor:
          brand.seekingFor || `Independent ${categoryLower} designers`,
        commitment: 'Per commission',
        compensation: 'Paid · Fixed fee',
        skills: [category, 'Material research', 'Hand finishing'],
      };
    }
  }
}

function brandOrganisation(brand: DirectoryBrand): OpportunityOrganisation {
  return {
    name: brand.name,
    slug: brand.slug,
    kind: 'Brand',
    href: `/brands/${brand.slug}`,
    mark: brand.mark,
    tone: brand.tone,
    city: brand.city,
    country: brand.country,
    verified: brand.verified,
  };
}

function designerOrganisation(
  designer: DirectoryDesigner,
): OpportunityOrganisation {
  return {
    name: designer.name,
    slug: designer.slug,
    kind: 'Independent studio',
    href: `/designers/${designer.slug}`,
    mark: designer.mark,
    tone: designer.tone,
    city: designer.city,
    country: designer.country,
    verified: designer.verified,
  };
}

function resolveDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((entry) => entry.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug in opportunity data: ${slug}`);
  }
  return designer;
}

function createOpportunity(
  organisation: OpportunityOrganisation,
  seed: ResolvedOpportunitySeed,
  index: number,
): OpportunityRecord {
  const closingSoon = index % 3 === 2 || index % 7 === 4;
  const isoDate = postedIsoFor(index);
  const closesIso = closingSoon
    ? closingSoonIsoFor(index)
    : openClosingIsoFor(index);

  return {
    slug: `${organisation.slug}-${slugify(seed.title)}`,
    title: seed.title,
    type: seed.type,
    organisation: organisation.name,
    organisationSlug: organisation.slug,
    organisationKind: organisation.kind,
    organisationHref: organisation.href,
    mark: organisation.mark,
    tone: organisation.tone,
    description: seed.description,
    seekingFor: seed.seekingFor,
    skills: seed.skills,
    city: organisation.city,
    country: organisation.country,
    workMode: seed.workMode,
    location: `${organisation.city} · ${seed.workMode}`,
    commitment: seed.commitment,
    compensation: seed.compensation,
    posted: formatOpportunityDate(isoDate),
    isoDate,
    closes: formatOpportunityDate(closesIso),
    closesIso,
    status: closingSoon ? 'Closing soon' : 'Open',
    featured: seed.featured ?? false,
    verified: organisation.verified,
    remote: seed.workMode === 'Remote',
  };
}

/* -------------------------------------------------------------------------- */
/* Directory                                                                  */
/* -------------------------------------------------------------------------- */

const DESIGNER_SEEDS: readonly {
  designer: DirectoryDesigner;
  seed: OpportunitySeed;
}[] = [
  {
    designer: resolveDesigner('amara-okafor'),
    seed: {
      type: 'Freelance Opportunities',
      title: 'Freelance Couture Hand Finisher',
      description:
        'Amara Okafor’s Lagos atelier is looking for a freelance hand finisher to support beadwork, hemming and final touches on a limited couture run.',
      seekingFor: 'Couture hand finishers & beadwork artists',
      commitment: 'Per collection',
      compensation: 'Paid · Day rate',
      skills: ['Hand finishing', 'Beadwork', 'Couture'],
    },
  },
  {
    designer: resolveDesigner('nia-adeyemi'),
    seed: {
      type: 'Design Commissions',
      title: 'Open Commission: Handwoven Textile Series',
      description:
        'A paid commission to develop a small series of handwoven textiles for an upcoming narrative-led collection, from dye studies to final yardage.',
      seekingFor: 'Handloom weavers & textile artists',
      commitment: 'Per commission',
      compensation: 'Paid · Fixed fee',
      skills: ['Handloom weaving', 'Natural dye', 'Textile design'],
    },
  },
  {
    designer: resolveDesigner('zainab-qureshi'),
    seed: {
      type: 'Paid Design Projects',
      title: 'Paid Project: Bridal Embroidery Capsule',
      description:
        'A paid project to co-develop a six-piece bridal embroidery capsule with Zainab Qureshi’s Mumbai studio, blending traditional zardozi with modular, re-wearable construction.',
      seekingFor: 'Embroidery artists & bridal designers',
      commitment: '10-week project',
      compensation: 'Paid · Project fee',
      skills: ['Zardozi embroidery', 'Bridal design', 'Surface work'],
    },
  },
  {
    designer: resolveDesigner('thabo-nkosi'),
    seed: {
      type: 'Internships',
      title: 'Sustainable Design Studio Internship',
      description:
        'A paid remote internship with Thabo Nkosi’s Cape Town studio, supporting circular material research, natural-dye tests and pattern documentation.',
      seekingFor: 'Sustainable design students & graduates',
      commitment: '4-month internship',
      compensation: 'Paid · Monthly stipend',
      skills: ['Material research', 'Natural dye', 'Pattern documentation'],
    },
  },
  {
    designer: resolveDesigner('sofia-marchetti'),
    seed: {
      type: 'Full-Time Positions',
      title: 'Full-Time Atelier Design Assistant',
      description:
        'Sofia Marchetti’s Milan studio is hiring a full-time design assistant across luxury pret development, fittings and production coordination.',
      seekingFor: 'Luxury pret designers & atelier assistants',
      commitment: 'Full-time · Permanent',
      compensation: 'Paid · Annual salary',
      skills: ['Luxury pret', 'Fittings', 'Production coordination'],
    },
  },
];

const opportunityRecords: OpportunityRecord[] = [];

for (const [brandIndex, brand] of BRAND_DIRECTORY.entries()) {
  const firstType =
    OPPORTUNITY_TYPES[brandIndex % OPPORTUNITY_TYPES.length] ??
    'Paid Design Projects';
  const secondType =
    OPPORTUNITY_TYPES[(brandIndex + 2) % OPPORTUNITY_TYPES.length] ??
    'Paid Design Projects';
  const slots = [
    { type: firstType, featured: brand.featured },
    { type: secondType, featured: false },
  ] as const;

  for (const slot of slots) {
    const seed = buildBrandSeed(brand, slot.type);
    opportunityRecords.push(
      createOpportunity(
        brandOrganisation(brand),
        {
          ...seed,
          featured: seed.featured ?? slot.featured,
          workMode: nextWorkMode(slot.type),
        },
        opportunityRecords.length,
      ),
    );
  }
}

for (const entry of DESIGNER_SEEDS) {
  opportunityRecords.push(
    createOpportunity(
      designerOrganisation(entry.designer),
      {
        ...entry.seed,
        featured: entry.seed.featured ?? false,
        workMode: nextWorkMode(entry.seed.type),
      },
      opportunityRecords.length,
    ),
  );
}

export const OPPORTUNITY_DIRECTORY: readonly OpportunityRecord[] =
  opportunityRecords;

/* -------------------------------------------------------------------------- */
/* Filters and sorting                                                        */
/* -------------------------------------------------------------------------- */

export const OPPORTUNITY_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'newest', label: 'Newest first' },
  { value: 'closing', label: 'Closing soonest' },
  { value: 'title', label: 'Title A–Z' },
] as const;

export const DEFAULT_OPPORTUNITY_FILTERS: OpportunityFilters = {
  query: '',
  type: 'All',
  workMode: 'All',
  city: 'All',
  remoteOnly: false,
  closingSoonOnly: false,
  verifiedOnly: false,
  sort: 'featured',
};

export function filterAndSortOpportunities(
  opportunities: readonly OpportunityRecord[],
  filters: OpportunityFilters,
): OpportunityRecord[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = opportunities.filter((opportunity) => {
    if (filters.type !== 'All' && opportunity.type !== filters.type) {
      return false;
    }
    if (
      filters.workMode !== 'All' &&
      opportunity.workMode !== filters.workMode
    ) {
      return false;
    }
    if (filters.city !== 'All' && opportunity.city !== filters.city) {
      return false;
    }
    if (filters.remoteOnly && !opportunity.remote) return false;
    if (filters.closingSoonOnly && opportunity.status !== 'Closing soon') {
      return false;
    }
    if (filters.verifiedOnly && !opportunity.verified) return false;
    if (!query) return true;

    return [
      opportunity.title,
      opportunity.type,
      opportunity.organisation,
      opportunity.organisationKind,
      opportunity.description,
      opportunity.seekingFor,
      opportunity.city,
      opportunity.country,
      opportunity.workMode,
      opportunity.location,
      opportunity.commitment,
      opportunity.compensation,
      ...opportunity.skills,
    ].some((field) => field.toLowerCase().includes(query));
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'newest':
        return (
          b.isoDate.localeCompare(a.isoDate) || a.title.localeCompare(b.title)
        );
      case 'closing':
        return (
          a.closesIso.localeCompare(b.closesIso) ||
          a.title.localeCompare(b.title)
        );
      case 'title':
        return a.title.localeCompare(b.title);
      case 'featured':
      default:
        return (
          Number(b.featured) - Number(a.featured) ||
          b.isoDate.localeCompare(a.isoDate) ||
          a.title.localeCompare(b.title)
        );
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Derived collections and summaries                                          */
/* -------------------------------------------------------------------------- */

export const OPPORTUNITY_CITIES: readonly string[] = Array.from(
  new Set(OPPORTUNITY_DIRECTORY.map((opportunity) => opportunity.city)),
).sort((a, b) => a.localeCompare(b));

export const FEATURED_OPPORTUNITIES: readonly OpportunityRecord[] =
  filterAndSortOpportunities(
    OPPORTUNITY_DIRECTORY,
    DEFAULT_OPPORTUNITY_FILTERS,
  ).filter((opportunity) => opportunity.featured);

export const PAID_DESIGN_PROJECTS: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    type: 'Paid Design Projects',
  });

export const FREELANCE_OPPORTUNITIES: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    type: 'Freelance Opportunities',
  });

export const FULL_TIME_POSITIONS: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    type: 'Full-Time Positions',
  });

export const INTERNSHIPS: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    type: 'Internships',
  });

export const DESIGN_COMMISSIONS: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    type: 'Design Commissions',
  });

export const REMOTE_OPPORTUNITIES: readonly OpportunityRecord[] =
  filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
    ...DEFAULT_OPPORTUNITY_FILTERS,
    remoteOnly: true,
  });

export const OPPORTUNITY_TYPE_DESCRIPTIONS: Record<OpportunityType, string> = {
  'Paid Design Projects':
    'Scoped, paid capsule and collection projects with defined deliverables.',
  'Freelance Opportunities':
    'Flexible project and day-rate engagements for independent designers.',
  'Full-Time Positions':
    'Permanent roles inside fashion houses and independent studios.',
  Internships: 'Paid, mentored placements for students and recent graduates.',
  'Design Commissions':
    'Focused one-off commissions for original work and craft.',
};

export function opportunityTypeHref(type: OpportunityType) {
  return `/opportunities?type=${encodeURIComponent(type)}#all-opportunities`;
}

export const REMOTE_OPPORTUNITIES_HREF =
  '/opportunities?remote=1#all-opportunities';

export interface OpportunityShortcut {
  label: string;
  description: string;
  count: number;
  href: string;
}

export const OPPORTUNITY_SHORTCUTS: readonly OpportunityShortcut[] = [
  ...OPPORTUNITY_TYPES.map((type) => ({
    label: type,
    description: OPPORTUNITY_TYPE_DESCRIPTIONS[type],
    count: OPPORTUNITY_DIRECTORY.filter(
      (opportunity) => opportunity.type === type,
    ).length,
    href: opportunityTypeHref(type),
  })),
  {
    label: 'Remote Opportunities',
    description:
      'Paid briefs open to remote collaboration across cities and time zones.',
    count: REMOTE_OPPORTUNITIES.length,
    href: REMOTE_OPPORTUNITIES_HREF,
  },
];

export function getOpportunityBySlug(slug: string): OpportunityRecord | null {
  const normalized = slug.trim().toLowerCase();
  return (
    OPPORTUNITY_DIRECTORY.find(
      (opportunity) => opportunity.slug === normalized,
    ) ?? null
  );
}
