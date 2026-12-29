import { BRAND_DIRECTORY } from './brands';
import { COLLABORATIONS } from './collaborations';
import { COLLECTION_DIRECTORY, formatCollectionHouse } from './collections';
import { getCollectionProfile } from './collectionProfiles';
import { DESIGNER_DIRECTORY } from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';
import { DESIGNER_STORIES, EDITORIAL_ARTICLES } from './landing';
import { OPPORTUNITY_DIRECTORY } from './opportunities';
import {
  COMPETITION_WINNERS,
  DESIGNER_OF_THE_MONTH,
  FEATURED_CREATIVE_ACHIEVEMENTS,
  FEATURED_STYLEATHON_CHALLENGES,
  INDUSTRY_RECOGNITION,
  OUTSTANDING_COLLECTIONS,
  SPOTLIGHT_EDITION,
  UPCOMING_FASHION_EVENTS,
  type StyleathonChallengeStatus,
} from './spotlight';

/* -------------------------------------------------------------------------- */
/* Categories, tabs and sorting                                               */
/* -------------------------------------------------------------------------- */

export const SEARCH_CATEGORIES = [
  'Designers',
  'Brands',
  'Collections',
  'Fashion Creations',
  'Design Passports',
  'Collaborations',
  'Opportunities',
  'Spotlight',
  'Editorial',
] as const;

export type SearchResultCategory = (typeof SEARCH_CATEGORIES)[number];

export const SEARCH_TABS = [
  { value: 'all', label: 'All Results' },
  { value: 'designers', label: 'Designers' },
  { value: 'brands', label: 'Brands' },
  { value: 'collections', label: 'Collections' },
  { value: 'fashion-creations', label: 'Fashion Creations' },
  { value: 'design-passports', label: 'Design Passports' },
  { value: 'collaborations', label: 'Collaborations' },
  { value: 'opportunities', label: 'Opportunities' },
  { value: 'spotlight', label: 'Spotlight' },
  { value: 'editorial', label: 'Editorial' },
] as const satisfies readonly { value: string; label: string }[];

export type SearchResultTab = (typeof SEARCH_TABS)[number]['value'];

export const SEARCH_CATEGORY_TABS: Record<
  SearchResultCategory,
  Exclude<SearchResultTab, 'all'>
> = {
  Designers: 'designers',
  Brands: 'brands',
  Collections: 'collections',
  'Fashion Creations': 'fashion-creations',
  'Design Passports': 'design-passports',
  Collaborations: 'collaborations',
  Opportunities: 'opportunities',
  Spotlight: 'spotlight',
  Editorial: 'editorial',
};

const CATEGORY_ORDER: Record<SearchResultCategory, number> = {
  Designers: 0,
  Brands: 1,
  Collections: 2,
  'Fashion Creations': 3,
  'Design Passports': 4,
  Collaborations: 5,
  Opportunities: 6,
  Spotlight: 7,
  Editorial: 8,
};

export const SEARCH_SORT_OPTIONS = [
  {
    value: 'relevance',
    label: 'Relevance',
    description: 'Closest matches first, with featured work lifted.',
  },
  {
    value: 'featured',
    label: 'Featured first',
    description: 'Highlighted designers, houses and work at the top.',
  },
  {
    value: 'newest',
    label: 'Newest first',
    description: 'The most recent collections, listings and honours first.',
  },
  {
    value: 'title',
    label: 'Title A–Z',
    description: 'Alphabetical across every indexed result.',
  },
  {
    value: 'category',
    label: 'Category',
    description: 'Grouped in the Adorzia result category order.',
  },
] as const satisfies readonly {
  value: string;
  label: string;
  description: string;
}[];

export type SearchSort = (typeof SEARCH_SORT_OPTIONS)[number]['value'];

/* -------------------------------------------------------------------------- */
/* Result and filter shapes                                                   */
/* -------------------------------------------------------------------------- */

export interface SearchResult {
  id: string;
  category: SearchResultCategory;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  mark: string;
  tone: string;
  meta: readonly string[];
  verified: boolean;
  featured: boolean;
  /** ISO `YYYY-MM-DD` value used for newest sorting; empty when undated. */
  date: string;
  keywords: readonly string[];
}

export interface SearchFilters {
  query: string;
  tab: SearchResultTab;
  verifiedOnly: boolean;
  featuredOnly: boolean;
  sort: SearchSort;
}

export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
  query: '',
  tab: 'all',
  verifiedOnly: false,
  featuredOnly: false,
  sort: 'relevance',
};

/** Number of results shown per category when viewing All Results. */
export const ALL_RESULTS_PREVIEW_LIMIT = 6;

/* -------------------------------------------------------------------------- */
/* Category metadata helpers                                                  */
/* -------------------------------------------------------------------------- */

export function searchCategoryTab(
  category: SearchResultCategory,
): Exclude<SearchResultTab, 'all'> {
  return SEARCH_CATEGORY_TABS[category];
}

export function searchTabLabel(tab: SearchResultTab): string {
  return (
    SEARCH_TABS.find((entry) => entry.value === tab)?.label ?? 'All Results'
  );
}

export function normalizeSearchTab(
  value: string | null | undefined,
): SearchResultTab | null {
  if (!value) return null;
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-');
  const match = SEARCH_TABS.find(
    (tab) =>
      tab.value === normalized ||
      tab.label.toLowerCase().replace(/[_\s]+/g, '-') === normalized,
  );
  return match?.value ?? null;
}

export function buildSearchHref(filters: Partial<SearchFilters>): string {
  const params = new URLSearchParams();
  const query = filters.query?.trim();
  if (query) params.set('q', query);
  if (filters.tab && filters.tab !== 'all') {
    params.set('category', filters.tab);
  }
  if (filters.verifiedOnly) params.set('verified', '1');
  if (filters.featuredOnly) params.set('featured', '1');
  if (filters.sort && filters.sort !== 'relevance') {
    params.set('sort', filters.sort);
  }
  const search = params.toString();
  return search ? `/search?${search}` : '/search';
}

/* -------------------------------------------------------------------------- */
/* Index construction                                                         */
/* -------------------------------------------------------------------------- */

const MONTH_NUMBERS: Record<string, string> = {
  January: '01',
  February: '02',
  March: '03',
  April: '04',
  May: '05',
  June: '06',
  July: '07',
  August: '08',
  September: '09',
  October: '10',
  November: '11',
  December: '12',
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

function isoFromDateLabel(label: string): string {
  const trimmed = label.trim();
  const dayFirst = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (dayFirst) {
    const day = dayFirst[1];
    const month = dayFirst[2];
    const year = dayFirst[3];
    const monthNumber = month ? MONTH_NUMBERS[month] : undefined;
    if (day && monthNumber && year) {
      return `${year}-${monthNumber}-${day.padStart(2, '0')}`;
    }
  }
  const monthFirst = /^([A-Za-z]+)\s+(\d{4})$/.exec(trimmed);
  if (monthFirst) {
    const month = monthFirst[1];
    const year = monthFirst[2];
    const monthNumber = month ? MONTH_NUMBERS[month] : undefined;
    if (monthNumber && year) {
      return `${year}-${monthNumber}-01`;
    }
  }
  return '';
}

const ALL_DESIGNERS = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
] as const;

const VERIFIED_BRANDS = new Map<string, boolean>(
  BRAND_DIRECTORY.map((brand) => [brand.slug, brand.verified]),
);

const VERIFIED_DESIGNERS = new Map<string, boolean>(
  ALL_DESIGNERS.map((designer) => [designer.slug, designer.verified]),
);

const COLLECTION_YEARS = new Map<string, number>(
  COLLECTION_DIRECTORY.map((collection) => [collection.slug, collection.year]),
);

const VERIFIED_COLLECTIONS = new Map<string, boolean>(
  COLLECTION_DIRECTORY.map((collection) => [
    collection.slug,
    collection.verified,
  ]),
);

const SPOTLIGHT_TONE = 'from-[#3a2a2c] via-[#7a5a52] to-[#c6a76d]';
const EDITORIAL_TONE = 'from-[#2a2119] via-[#6f5636] to-[#c6a76d]';

const STYLEATHON_DATES: Record<StyleathonChallengeStatus, string> = {
  Open: '2026-04-18',
  Judging: '2026-05-02',
  Upcoming: '2026-06-01',
};

function buildDesignerResults(): SearchResult[] {
  return ALL_DESIGNERS.map((designer) => ({
    id: `designer-${designer.slug}`,
    category: 'Designers',
    title: designer.name,
    subtitle: `${designer.specialisation} · ${designer.city}, ${designer.country}`,
    description: designer.tagline,
    href: `/designers/${designer.slug}`,
    mark: designer.mark,
    tone: designer.tone,
    meta: [
      designer.specialisation,
      `${designer.city}, ${designer.country}`,
      `${designer.collections} ${designer.collections === 1 ? 'collection' : 'collections'}`,
      ...(designer.emerging ? ['Emerging talent'] : []),
    ],
    verified: designer.verified,
    featured: designer.featured,
    date: `${designer.joinedYear}-01-01`,
    keywords: [
      designer.name,
      designer.specialisation,
      designer.city,
      designer.country,
      designer.tagline,
      'designer',
      'designers',
      ...(designer.emerging ? ['emerging talent'] : []),
      ...(designer.availableForCollaboration
        ? ['available for collaboration']
        : []),
    ],
  }));
}

function buildBrandResults(): SearchResult[] {
  return BRAND_DIRECTORY.map((brand) => ({
    id: `brand-${brand.slug}`,
    category: 'Brands',
    title: brand.name,
    subtitle: `${brand.category} · ${brand.city}, ${brand.country}`,
    description: brand.tagline,
    href: `/brands/${brand.slug}`,
    mark: brand.mark,
    tone: brand.tone,
    meta: [
      brand.category,
      `${brand.city}, ${brand.country}`,
      `Est. ${brand.foundedYear}`,
    ],
    verified: brand.verified,
    featured: brand.featured,
    date: `${brand.foundedYear}-01-01`,
    keywords: [
      brand.name,
      brand.category,
      brand.city,
      brand.country,
      brand.tagline,
      brand.seekingFor,
      'brand',
      'brands',
      ...(brand.seekingDesigners ? ['seeking designers'] : []),
      ...(brand.independentLabel ? ['independent label'] : []),
    ],
  }));
}

function buildCollectionResults(): SearchResult[] {
  return COLLECTION_DIRECTORY.map((collection) => ({
    id: `collection-${collection.slug}`,
    category: 'Collections',
    title: collection.name,
    subtitle: `${formatCollectionHouse(collection)} · ${collection.season}`,
    description: collection.description,
    href: `/collections/${collection.slug}`,
    mark: collection.mark,
    tone: collection.tone,
    meta: [
      collection.category,
      collection.season,
      `${collection.lookCount} looks`,
    ],
    verified: collection.verified,
    featured: collection.featured,
    date: `${collection.year}-01-01`,
    keywords: [
      collection.name,
      collection.house,
      collection.collaborator ?? '',
      collection.category,
      collection.season,
      collection.description,
      'collection',
      'collections',
      ...collection.tags,
    ],
  }));
}

function buildCreationAndPassportResults(): {
  creations: SearchResult[];
  passports: SearchResult[];
} {
  const creations: SearchResult[] = [];
  const passports: SearchResult[] = [];

  for (const collection of COLLECTION_DIRECTORY) {
    const profile = getCollectionProfile(collection.slug);
    if (!profile) continue;
    const house = formatCollectionHouse(collection);

    for (const creation of profile.creations) {
      const href = `/collections/${collection.slug}/${creation.slug}`;
      creations.push({
        id: `creation-${collection.slug}-${creation.slug}`,
        category: 'Fashion Creations',
        title: creation.name,
        subtitle: `${collection.name} · ${house}`,
        description: creation.description,
        href,
        mark: collection.mark,
        tone: creation.tone,
        meta: [creation.type, collection.season, creation.edition],
        verified: collection.verified,
        featured: collection.featured,
        date: `${collection.year}-01-01`,
        keywords: [
          creation.name,
          creation.type,
          creation.materials,
          creation.description,
          creation.edition,
          collection.name,
          collection.house,
          house,
          collection.category,
          collection.season,
          'creation',
          'fashion creation',
          'fashion creations',
          ...collection.tags,
        ],
      });

      passports.push({
        id: `passport-${creation.passportId}`,
        category: 'Design Passports',
        title: `${creation.name} · Design Passport`,
        subtitle: `${creation.passportId} · ${collection.name}`,
        description: `${creation.name} from ${collection.name} by ${house}, recorded on Digital Design Passport ${creation.passportId}.`,
        href: `/design-passport/${creation.passportId}`,
        mark: collection.mark,
        tone: creation.tone,
        meta: [
          creation.passportId,
          collection.category,
          collection.season,
          creation.type,
        ],
        verified: collection.verified,
        featured: collection.featured,
        date: `${collection.year}-01-01`,
        keywords: [
          creation.passportId,
          creation.name,
          creation.type,
          creation.materials,
          collection.name,
          collection.house,
          house,
          collection.category,
          collection.season,
          'design passport',
          'design passports',
          'passport',
          'digital design passport',
          ...collection.tags,
        ],
      });
    }
  }

  return { creations, passports };
}

function buildCollaborationResults(): SearchResult[] {
  return COLLABORATIONS.map((record) => {
    const brandVerified = VERIFIED_BRANDS.get(record.brand.slug) ?? false;
    const designerVerified =
      VERIFIED_DESIGNERS.get(record.designer.slug) ?? false;

    return {
      id: `collaboration-${record.slug}`,
      category: 'Collaborations',
      title: record.title,
      subtitle: `${record.kind} · ${record.brand.name} × ${record.designer.name}`,
      description: record.description,
      href: `/collaborations/${record.slug}`,
      mark: record.brand.mark,
      tone: record.tone,
      meta: [record.kind, record.focus, record.season, record.location],
      verified: brandVerified && designerVerified,
      featured: record.featured,
      date: record.isoDate,
      keywords: [
        record.title,
        record.kind,
        record.focus,
        record.description,
        record.outcome,
        record.location,
        record.brand.name,
        record.designer.name,
        record.year,
        record.season,
        record.collectionName ?? '',
        'collaboration',
        'collaborations',
      ],
    };
  });
}

function buildOpportunityResults(): SearchResult[] {
  return OPPORTUNITY_DIRECTORY.map((opportunity) => ({
    id: `opportunity-${opportunity.slug}`,
    category: 'Opportunities',
    title: opportunity.title,
    subtitle: `${opportunity.organisation} · ${opportunity.location}`,
    description: opportunity.description,
    href: `/opportunities/${opportunity.slug}`,
    mark: opportunity.mark,
    tone: opportunity.tone,
    meta: [opportunity.type, opportunity.workMode, opportunity.compensation],
    verified: opportunity.verified,
    featured: opportunity.featured,
    date: opportunity.isoDate,
    keywords: [
      opportunity.title,
      opportunity.type,
      opportunity.organisation,
      opportunity.description,
      opportunity.seekingFor,
      opportunity.city,
      opportunity.country,
      opportunity.workMode,
      opportunity.location,
      opportunity.commitment,
      opportunity.compensation,
      'opportunity',
      'opportunities',
      ...opportunity.skills,
    ],
  }));
}

function buildSpotlightFeatureResults(): SearchResult[] {
  const features: SearchResult[] = [
    {
      id: 'spotlight-edition',
      category: 'Spotlight',
      title: `Adorzia Spotlight ${SPOTLIGHT_EDITION.season}: ${SPOTLIGHT_EDITION.theme}`,
      subtitle: `${SPOTLIGHT_EDITION.eyebrow} · ${SPOTLIGHT_EDITION.year}`,
      description: SPOTLIGHT_EDITION.description,
      href: '/spotlight',
      mark: 'AS',
      tone: SPOTLIGHT_TONE,
      meta: [
        SPOTLIGHT_EDITION.season,
        SPOTLIGHT_EDITION.theme,
        SPOTLIGHT_EDITION.prizePool,
      ],
      verified: true,
      featured: true,
      date: '2026-04-18',
      keywords: [
        SPOTLIGHT_EDITION.season,
        SPOTLIGHT_EDITION.year,
        SPOTLIGHT_EDITION.theme,
        SPOTLIGHT_EDITION.title,
        SPOTLIGHT_EDITION.description,
        'spotlight',
        'current edition',
      ],
    },
    {
      id: 'spotlight-designer-of-the-month',
      category: 'Spotlight',
      title: `Designer of the Month · ${DESIGNER_OF_THE_MONTH.designer.name}`,
      subtitle: `${DESIGNER_OF_THE_MONTH.month} · ${DESIGNER_OF_THE_MONTH.eyebrow}`,
      description: DESIGNER_OF_THE_MONTH.citation,
      href: '/spotlight/designer-of-the-month',
      mark: DESIGNER_OF_THE_MONTH.designer.mark,
      tone: DESIGNER_OF_THE_MONTH.designer.tone,
      meta: [
        'Designer of the Month',
        DESIGNER_OF_THE_MONTH.month,
        DESIGNER_OF_THE_MONTH.designer.specialisation,
      ],
      verified: true,
      featured: true,
      date: isoFromDateLabel(DESIGNER_OF_THE_MONTH.month),
      keywords: [
        DESIGNER_OF_THE_MONTH.designer.name,
        DESIGNER_OF_THE_MONTH.citation,
        DESIGNER_OF_THE_MONTH.spotlightNote,
        DESIGNER_OF_THE_MONTH.designer.specialisation,
        DESIGNER_OF_THE_MONTH.designer.city,
        'designer of the month',
        'spotlight honour',
        ...DESIGNER_OF_THE_MONTH.highlights,
      ],
    },
  ];

  for (const challenge of FEATURED_STYLEATHON_CHALLENGES) {
    features.push({
      id: `spotlight-${challenge.id}`,
      category: 'Spotlight',
      title: `Styleathon · ${challenge.title}`,
      subtitle: `${challenge.theme} · ${challenge.status}`,
      description: challenge.summary,
      href: '/spotlight/styleathon',
      mark: 'SA',
      tone: SPOTLIGHT_TONE,
      meta: ['Styleathon', challenge.status, challenge.prize],
      verified: true,
      featured: challenge.status === 'Open',
      date: STYLEATHON_DATES[challenge.status],
      keywords: [
        challenge.title,
        challenge.theme,
        challenge.summary,
        challenge.brief,
        challenge.prize,
        challenge.entries,
        challenge.status,
        'styleathon',
        'challenge',
      ],
    });
  }

  for (const winner of COMPETITION_WINNERS) {
    features.push({
      id: `spotlight-${winner.id}`,
      category: 'Spotlight',
      title: `${winner.competition} ${winner.placement}: ${winner.projectTitle}`,
      subtitle: `${winner.designer} · ${winner.challenge} · ${winner.year}`,
      description: winner.description,
      href: '/spotlight/awards',
      mark: winner.mark,
      tone: winner.tone,
      meta: [winner.placement, winner.challenge, winner.prize],
      verified: true,
      featured: winner.placement === 'Winner',
      date: `${winner.year}-01-01`,
      keywords: [
        winner.projectTitle,
        winner.designer,
        winner.challenge,
        winner.competition,
        winner.description,
        winner.prize,
        winner.placement,
        'styleathon',
        'winner',
        'competition',
        'spotlight',
      ],
    });
  }

  for (const collection of OUTSTANDING_COLLECTIONS) {
    features.push({
      id: `spotlight-collection-${collection.slug}`,
      category: 'Spotlight',
      title: `${collection.name} · ${collection.honour}`,
      subtitle: `${collection.house} · ${collection.category} · ${collection.season}`,
      description: collection.description,
      href: '/spotlight',
      mark: collection.mark,
      tone: collection.tone,
      meta: ['Spotlight honour', collection.honour, collection.season],
      verified: VERIFIED_COLLECTIONS.get(collection.slug) ?? false,
      featured: true,
      date: `${COLLECTION_YEARS.get(collection.slug) ?? 2026}-01-01`,
      keywords: [
        collection.name,
        collection.house,
        collection.category,
        collection.season,
        collection.description,
        collection.honour,
        collection.citation,
        'outstanding collection',
        'spotlight',
      ],
    });
  }

  for (const recognition of INDUSTRY_RECOGNITION) {
    features.push({
      id: `spotlight-${recognition.id}`,
      category: 'Spotlight',
      title: `${recognition.programme} · ${recognition.recipient}`,
      subtitle: `${recognition.organisation} · ${recognition.year}`,
      description: recognition.description,
      href: '/spotlight/awards',
      mark: recognition.monogram,
      tone: SPOTLIGHT_TONE,
      meta: ['Industry recognition', recognition.category, recognition.year],
      verified: true,
      featured: true,
      date: `${recognition.year}-01-01`,
      keywords: [
        recognition.programme,
        recognition.organisation,
        recognition.recipient,
        recognition.category,
        recognition.description,
        'industry recognition',
        'award',
        'awards',
        'spotlight',
      ],
    });
  }

  for (const event of UPCOMING_FASHION_EVENTS) {
    features.push({
      id: `spotlight-${event.id}`,
      category: 'Spotlight',
      title: event.title,
      subtitle: `${event.type} · ${event.dateLabel} · ${event.city}, ${event.country}`,
      description: event.description,
      href: '/spotlight',
      mark: 'EV',
      tone: SPOTLIGHT_TONE,
      meta: [event.type, event.dateLabel, event.venue, event.status],
      verified: true,
      featured: false,
      date: isoFromDateLabel(event.dateLabel),
      keywords: [
        event.title,
        event.type,
        event.city,
        event.country,
        event.venue,
        event.description,
        event.status,
        'event',
        'fashion event',
        'spotlight',
      ],
    });
  }

  for (const achievement of FEATURED_CREATIVE_ACHIEVEMENTS) {
    features.push({
      id: `spotlight-${achievement.id}`,
      category: 'Spotlight',
      title: achievement.title,
      subtitle: `${achievement.type} · ${achievement.designer} · ${achievement.dateLabel}`,
      description: achievement.description,
      href: '/spotlight',
      mark: achievement.mark,
      tone: achievement.tone,
      meta: ['Creative achievement', achievement.type, achievement.metric],
      verified: true,
      featured: true,
      date: isoFromDateLabel(achievement.dateLabel),
      keywords: [
        achievement.title,
        achievement.type,
        achievement.designer,
        achievement.description,
        achievement.metric,
        'achievement',
        'creative achievement',
        'spotlight',
      ],
    });
  }

  return features;
}

const FEATURED_EDITORIAL_ENTRIES = [
  {
    slug: 'digital-design-passports',
    title: 'The Rise of Digital Design Passports',
    description:
      'How verified authorship and digital records are reshaping fashion attribution.',
    category: 'Design passports',
    readTime: '6 min read',
  },
  {
    slug: 'styleathon-2026',
    title: 'Inside Styleathon 2026',
    description:
      'A closer look at the emerging talent platform, its briefs and the people building what comes next.',
    category: 'Styleathon',
    readTime: '8 min read',
  },
  {
    slug: 'emerging-talent-fellows',
    title: 'Meet the Emerging Talent Fellows',
    description:
      'Introducing the next generation of designers shaping what comes next on Adorzia.',
    category: 'Emerging talent',
    readTime: '5 min read',
  },
] as const;

function buildEditorialResults(): SearchResult[] {
  const stories: SearchResult[] = DESIGNER_STORIES.map((story) => ({
    id: `editorial-${story.slug}`,
    category: 'Editorial',
    title: story.title,
    subtitle: `${story.type} · Designers`,
    description: story.description,
    href: `/editorial/${story.slug}`,
    mark: 'ED',
    tone: EDITORIAL_TONE,
    meta: [story.type, 'Designer story'],
    verified: false,
    featured: true,
    date: '',
    keywords: [
      story.title,
      story.description,
      story.type,
      'editorial',
      'designer story',
      'interview',
    ],
  }));

  const articles: SearchResult[] = EDITORIAL_ARTICLES.map((article) => ({
    id: `editorial-${article.slug}`,
    category: 'Editorial',
    title: article.title,
    subtitle: `${article.category} · The Journal`,
    description: article.description,
    href: `/editorial/${article.slug}`,
    mark: 'ED',
    tone: EDITORIAL_TONE,
    meta: [article.category, 'The Journal'],
    verified: false,
    featured: false,
    date: '',
    keywords: [
      article.title,
      article.description,
      article.category,
      'editorial',
      'journal',
      'fashion news',
    ],
  }));

  const features: SearchResult[] = FEATURED_EDITORIAL_ENTRIES.map((entry) => ({
    id: `editorial-${entry.slug}`,
    category: 'Editorial',
    title: entry.title,
    subtitle: `Editorial · ${entry.readTime}`,
    description: entry.description,
    href: `/editorial/${entry.slug}`,
    mark: 'ED',
    tone: EDITORIAL_TONE,
    meta: ['Editorial', entry.category, entry.readTime],
    verified: false,
    featured: true,
    date: '',
    keywords: [
      entry.title,
      entry.description,
      entry.category,
      entry.readTime,
      'editorial',
      'journal',
    ],
  }));

  return [...stories, ...articles, ...features];
}

function buildSearchIndex(): SearchResult[] {
  const { creations, passports } = buildCreationAndPassportResults();
  return [
    ...buildDesignerResults(),
    ...buildBrandResults(),
    ...buildCollectionResults(),
    ...creations,
    ...passports,
    ...buildCollaborationResults(),
    ...buildOpportunityResults(),
    ...buildSpotlightFeatureResults(),
    ...buildEditorialResults(),
  ];
}

/** Deterministic global search index across all nine Adorzia categories. */
export const SEARCH_INDEX: readonly SearchResult[] = buildSearchIndex();

/* -------------------------------------------------------------------------- */
/* Filtering, sorting and grouping                                            */
/* -------------------------------------------------------------------------- */

function relevanceScore(result: SearchResult, query: string): number {
  if (!query) return 0;
  const title = result.title.toLowerCase();

  let score = 0;
  if (title === query) score += 100;
  else if (title.startsWith(query)) score += 60;
  else if (title.includes(query)) score += 40;

  if (result.subtitle.toLowerCase().includes(query)) score += 20;
  if (result.meta.some((value) => value.toLowerCase().includes(query))) {
    score += 15;
  }
  if (result.keywords.some((value) => value.toLowerCase().includes(query))) {
    score += 10;
  }
  if (result.description.toLowerCase().includes(query)) score += 5;

  return score;
}

function matchesQuery(result: SearchResult, query: string): boolean {
  if (!query) return true;
  return relevanceScore(result, query) > 0;
}

interface ScoredResult {
  result: SearchResult;
  score: number;
}

export function filterAndSortSearchResults(
  results: readonly SearchResult[],
  filters: SearchFilters,
): SearchResult[] {
  const query = filters.query.trim().toLowerCase();
  const scored: ScoredResult[] = [];

  for (const result of results) {
    if (
      filters.tab !== 'all' &&
      searchCategoryTab(result.category) !== filters.tab
    ) {
      continue;
    }
    if (filters.verifiedOnly && !result.verified) continue;
    if (filters.featuredOnly && !result.featured) continue;
    if (!matchesQuery(result, query)) continue;

    scored.push({
      result,
      score: query ? relevanceScore(result, query) : 0,
    });
  }

  scored.sort((a, b) => {
    const titleOrder = a.result.title.localeCompare(b.result.title);
    const categoryOrder =
      CATEGORY_ORDER[a.result.category] - CATEGORY_ORDER[b.result.category];

    switch (filters.sort) {
      case 'featured':
        return (
          Number(b.result.featured) - Number(a.result.featured) ||
          categoryOrder ||
          titleOrder
        );
      case 'newest':
        return (
          b.result.date.localeCompare(a.result.date) ||
          categoryOrder ||
          titleOrder
        );
      case 'title':
        return titleOrder || categoryOrder;
      case 'category':
        return categoryOrder || titleOrder;
      case 'relevance':
      default:
        return (
          b.score - a.score ||
          Number(b.result.featured) - Number(a.result.featured) ||
          categoryOrder ||
          titleOrder
        );
    }
  });

  return scored.map((entry) => entry.result);
}

export function countSearchResultsByTab(
  results: readonly SearchResult[],
  filters: SearchFilters,
): Record<SearchResultTab, number> {
  const query = filters.query.trim().toLowerCase();
  const counts = Object.fromEntries(
    SEARCH_TABS.map((tab) => [tab.value, 0]),
  ) as Record<SearchResultTab, number>;

  for (const result of results) {
    if (filters.verifiedOnly && !result.verified) continue;
    if (filters.featuredOnly && !result.featured) continue;
    if (!matchesQuery(result, query)) continue;

    counts.all += 1;
    counts[searchCategoryTab(result.category)] += 1;
  }

  return counts;
}

export interface SearchResultGroup {
  category: SearchResultCategory;
  results: SearchResult[];
}

/** Groups results in the fixed category order, omitting empty categories. */
export function groupSearchResults(
  results: readonly SearchResult[],
): SearchResultGroup[] {
  const groups: SearchResultGroup[] = [];

  for (const category of SEARCH_CATEGORIES) {
    const grouped = results.filter((result) => result.category === category);
    if (grouped.length > 0) groups.push({ category, results: grouped });
  }

  return groups;
}
