import {
  DESIGNER_DIRECTORY,
  type DesignerSpecialisation,
  type DirectoryDesigner,
} from './designers';
import { styleathonChallengesHref, styleathonHref } from './landing';

export { styleathonChallengesHref, styleathonHref };

export const TALENT_TRACKS = ['Independent', 'Student', 'Graduate'] as const;

export type TalentTrack = (typeof TALENT_TRACKS)[number];

export interface EmergingTalent extends DirectoryDesigner {
  track: TalentTrack;
  affiliation: string;
  focus: string;
  featuredEmerging: boolean;
  risingRank: number | null;
  portfolioHighlights: readonly [string, string, string];
}

interface TalentDetails {
  track: TalentTrack;
  affiliation: string;
  focus: string;
  featuredEmerging: boolean;
  risingRank: number | null;
  portfolioHighlights: readonly [string, string, string];
}

const EXTRA_EMERGING_DESIGNERS = [
  {
    name: 'Imani Osei',
    slug: 'imani-osei',
    specialisation: 'Textile & Craft',
    city: 'Accra',
    country: 'Ghana',
    mark: 'IO',
    tone: 'from-[#8a6a55] via-[#c7a98d] to-[#efe0cd]',
    tagline:
      'Final-year studies turning hand-dyed cloth into sculptural everyday silhouettes.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Luca Ferrante',
    slug: 'luca-ferrante',
    specialisation: 'Menswear',
    city: 'Milan',
    country: 'Italy',
    mark: 'LF',
    tone: 'from-[#414b52] via-[#7d8b93] to-[#d6d9d4]',
    tagline:
      'A student practice questioning the tailored uniform through deconstruction and pattern play.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Priya Raman',
    slug: 'priya-raman',
    specialisation: 'Bridal',
    city: 'Mumbai',
    country: 'India',
    mark: 'PR',
    tone: 'from-[#a06e6a] via-[#d9ad9e] to-[#f4e3d2]',
    tagline:
      'Student explorations in modular bridal embroidery made to be re-worn and passed on.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Mateo Silva',
    slug: 'mateo-silva',
    specialisation: 'Ready-to-Wear',
    city: 'São Paulo',
    country: 'Brazil',
    mark: 'MS',
    tone: 'from-[#5c4b3f] via-[#9d8470] to-[#e4d5c0]',
    tagline:
      'Graduate collection rethinking the everyday uniform through natural fibres and honest construction.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Aisha Bello',
    slug: 'aisha-bello',
    specialisation: 'Luxury Pret',
    city: 'Lagos',
    country: 'Nigeria',
    mark: 'AB',
    tone: 'from-[#7c5a44] via-[#b99372] to-[#ecdcc4]',
    tagline:
      'Graduate designer blending modest silhouettes with handloom texture and quiet detail.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Freya Lindqvist',
    slug: 'freya-lindqvist',
    specialisation: 'Sustainable Design',
    city: 'Stockholm',
    country: 'Sweden',
    mark: 'FL',
    tone: 'from-[#4f5a50] via-[#8d9a88] to-[#dde0cf]',
    tagline:
      'Graduating into circular design with plant-dyed knitwear built for repair and longevity.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
] as const satisfies readonly DirectoryDesigner[];

const TALENT_DETAILS: Record<string, TalentDetails> = {
  'nia-adeyemi': {
    track: 'Independent',
    affiliation: 'Oja Collective Studio',
    focus: 'Handwoven textiles & natural dye',
    featuredEmerging: true,
    risingRank: 2,
    portfolioHighlights: ['Woven Memory', 'Indigo Study', 'Loom Song'],
  },
  'elias-laurent': {
    track: 'Independent',
    affiliation: 'Elias Laurent Atelier',
    focus: 'Experimental tailoring & proportion',
    featuredEmerging: true,
    risingRank: 4,
    portfolioHighlights: [
      'The Unfinished Jacket',
      'Study in Grey',
      'Soft Structure',
    ],
  },
  'mina-park': {
    track: 'Independent',
    affiliation: 'Mina Park Studio',
    focus: 'Sculptural accessories & modern craft',
    featuredEmerging: true,
    risingRank: 1,
    portfolioHighlights: ['Sculpted Bag 01', 'Ear Study', 'Bronze Cuff'],
  },
  'clara-bennett': {
    track: 'Independent',
    affiliation: 'Clara Bennett Studio',
    focus: 'Regenerative materials & pattern-cutting',
    featuredEmerging: false,
    risingRank: null,
    portfolioHighlights: [
      'Circular Coat',
      'Root & Stem Tote',
      'Garden Dyed Shirt',
    ],
  },
  'imani-osei': {
    track: 'Student',
    affiliation: 'Accra Technical University',
    focus: 'Hand-dyed cloth & final-year collection',
    featuredEmerging: true,
    risingRank: null,
    portfolioHighlights: ['Indigo Wraparound', 'Dye Study 02', 'Loom Panel'],
  },
  'luca-ferrante': {
    track: 'Student',
    affiliation: 'Istituto Marangoni Milano',
    focus: 'Deconstructed tailoring & pattern research',
    featuredEmerging: false,
    risingRank: null,
    portfolioHighlights: [
      'Deconstructed Lapel',
      'Toile Study',
      'Quiet Armour Vest',
    ],
  },
  'priya-raman': {
    track: 'Student',
    affiliation: 'NIFT Mumbai',
    focus: 'Modular bridal embroidery',
    featuredEmerging: false,
    risingRank: 5,
    portfolioHighlights: ['Vow Panel', 'Modular Veil', 'Beadwork Study'],
  },
  'mateo-silva': {
    track: 'Graduate',
    affiliation: 'Universidade de São Paulo',
    focus: 'Natural-fibre everyday uniforms',
    featuredEmerging: false,
    risingRank: 3,
    portfolioHighlights: ['Meridian Coat', 'Everyday Trouser', 'Fibre Study'],
  },
  'aisha-bello': {
    track: 'Graduate',
    affiliation: 'Yaba College of Technology',
    focus: 'Modest silhouettes & handloom texture',
    featuredEmerging: false,
    risingRank: null,
    portfolioHighlights: [
      'Lagos Loom Set',
      'Handloom Dupatta',
      'Layered Abaya Study',
    ],
  },
  'freya-lindqvist': {
    track: 'Graduate',
    affiliation: 'Beckmans College of Design',
    focus: 'Circular knitwear & plant dye',
    featuredEmerging: false,
    risingRank: null,
    portfolioHighlights: [
      'Circular Bloom Knit',
      'Yarn Wrap',
      'Plant-Dye Cardigan',
    ],
  },
};

export const EXTRA_TALENT_DESIGNERS: readonly DirectoryDesigner[] =
  EXTRA_EMERGING_DESIGNERS;

const FALLBACK_DETAILS: TalentDetails = {
  track: 'Independent',
  affiliation: 'Independent Studio',
  focus: 'Original fashion design',
  featuredEmerging: false,
  risingRank: null,
  portfolioHighlights: ['Debut Study', 'Material Study', 'Signature Piece'],
};

const TALENT_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
];

export const EMERGING_TALENTS: readonly EmergingTalent[] = TALENT_POOL.filter(
  (designer) => designer.emerging,
).map((designer) => ({
  ...designer,
  ...(TALENT_DETAILS[designer.slug] ?? FALLBACK_DETAILS),
}));

export const FEATURED_EMERGING_DESIGNERS = EMERGING_TALENTS.filter(
  (talent) => talent.featuredEmerging,
);

export const RISING_EMERGING_TALENT = EMERGING_TALENTS.filter(
  (talent) => talent.risingRank !== null,
).sort((a, b) => (a.risingRank ?? 0) - (b.risingRank ?? 0));

export const INDEPENDENT_DESIGNERS = EMERGING_TALENTS.filter(
  (talent) => talent.track === 'Independent',
);

export const FASHION_STUDENTS = EMERGING_TALENTS.filter(
  (talent) => talent.track === 'Student',
);

export const FASHION_GRADUATES = EMERGING_TALENTS.filter(
  (talent) => talent.track === 'Graduate',
);

export const CREATIVE_PORTFOLIOS = EMERGING_TALENTS.slice(0, 6);

/* -------------------------------------------------------------------------- */
/* Debut collections                                                          */
/* -------------------------------------------------------------------------- */

export interface DebutCollection {
  name: string;
  slug: string;
  season: string;
  description: string;
  lookCount: number;
  tone: string;
  designer: string;
  designerSlug: string;
}

export const DEBUT_COLLECTIONS: readonly DebutCollection[] = [
  {
    name: 'Root & Thread',
    slug: 'root-and-thread',
    season: 'Student Debut 2026',
    description:
      'Six looks dyed with local roots and woven on hand looms — a first collection about belonging and touch.',
    lookCount: 6,
    tone: 'from-[#8a6a55] via-[#c7a98d] to-[#efe0cd]',
    designer: 'Imani Osei',
    designerSlug: 'imani-osei',
  },
  {
    name: 'Quiet Armour',
    slug: 'quiet-armour',
    season: 'Student Debut 2026',
    description:
      'Deconstructed tailoring reworked into protective, softly structured layers for everyday rituals.',
    lookCount: 5,
    tone: 'from-[#414b52] via-[#7d8b93] to-[#d6d9d4]',
    designer: 'Luca Ferrante',
    designerSlug: 'luca-ferrante',
  },
  {
    name: 'Vows in Bloom',
    slug: 'vows-in-bloom',
    season: 'Student Debut 2026',
    description:
      'Modular bridal embroideries that detach and reattach, designed to live beyond a single ceremony.',
    lookCount: 7,
    tone: 'from-[#a06e6a] via-[#d9ad9e] to-[#f4e3d2]',
    designer: 'Priya Raman',
    designerSlug: 'priya-raman',
  },
  {
    name: 'Meridian',
    slug: 'meridian',
    season: 'Graduate Collection 2025',
    description:
      'Natural-fibre uniforms in undyed tones — a graduate line-up focused on fit, wear and repair.',
    lookCount: 8,
    tone: 'from-[#5c4b3f] via-[#9d8470] to-[#e4d5c0]',
    designer: 'Mateo Silva',
    designerSlug: 'mateo-silva',
  },
  {
    name: 'Lagos Loom',
    slug: 'lagos-loom',
    season: 'Graduate Collection 2025',
    description:
      'Modest silhouettes cut from handloom cloth, pairing traditional texture with relaxed contemporary lines.',
    lookCount: 8,
    tone: 'from-[#7c5a44] via-[#b99372] to-[#ecdcc4]',
    designer: 'Aisha Bello',
    designerSlug: 'aisha-bello',
  },
  {
    name: 'Circular Bloom',
    slug: 'circular-bloom',
    season: 'Graduate Collection 2025',
    description:
      'Plant-dyed knitwear built from a single recycled yarn system and finished with visible repair stitching.',
    lookCount: 6,
    tone: 'from-[#4f5a50] via-[#8d9a88] to-[#dde0cf]',
    designer: 'Freya Lindqvist',
    designerSlug: 'freya-lindqvist',
  },
];

/* -------------------------------------------------------------------------- */
/* Original sketches & design concepts                                        */
/* -------------------------------------------------------------------------- */

export interface DesignConcept {
  title: string;
  slug: string;
  medium: string;
  stage: string;
  description: string;
  designer: string;
  designerSlug: string;
}

export const DESIGN_CONCEPTS: readonly DesignConcept[] = [
  {
    title: 'Indigo wraparound study',
    slug: 'indigo-wraparound-study',
    medium: 'Hand drawing & natural dye swatches',
    stage: 'Concept sketch',
    description:
      'A wraparound silhouette developed from three indigo dye baths and a single folded cloth study.',
    designer: 'Imani Osei',
    designerSlug: 'imani-osei',
  },
  {
    title: 'Deconstructed lapel',
    slug: 'deconstructed-lapel',
    medium: 'Graphite & pattern paper',
    stage: 'Technical sketch',
    description:
      'Lapel, collar and shoulder explored as separate removable planes for an adaptable jacket.',
    designer: 'Luca Ferrante',
    designerSlug: 'luca-ferrante',
  },
  {
    title: 'Modular veil panel',
    slug: 'modular-veil-panel',
    medium: 'Watercolour & beadwork study',
    stage: 'Concept board',
    description:
      'A detachable veil panel designed to be rearranged across three bridal silhouettes.',
    designer: 'Priya Raman',
    designerSlug: 'priya-raman',
  },
  {
    title: 'Meridian coat',
    slug: 'meridian-coat',
    medium: 'Pencil & fabric swatch',
    stage: 'Final line-up',
    description:
      'The closing coat of a graduate collection — a single natural-fibre shell with hidden reinforcements.',
    designer: 'Mateo Silva',
    designerSlug: 'mateo-silva',
  },
  {
    title: 'Handloom dupatta',
    slug: 'handloom-dupatta',
    medium: 'Ink & woven sample',
    stage: 'Concept sketch',
    description:
      'A dupatta study mapping handloom borders onto relaxed modern separates.',
    designer: 'Aisha Bello',
    designerSlug: 'aisha-bello',
  },
  {
    title: 'Plant-dyed knit',
    slug: 'plant-dyed-knit',
    medium: 'Digital render & yarn wrap',
    stage: 'Material study',
    description:
      'A ribbed knit swatch developed with madder and indigo dyes for the Circular Bloom line-up.',
    designer: 'Freya Lindqvist',
    designerSlug: 'freya-lindqvist',
  },
];

/* -------------------------------------------------------------------------- */
/* Styleathon discoveries                                                     */
/* -------------------------------------------------------------------------- */

export interface StyleathonDiscovery {
  talent: string;
  slug: string;
  challenge: string;
  placement: string;
  year: string;
  description: string;
}

export const STYLEATHON_DISCOVERIES: readonly StyleathonDiscovery[] = [
  {
    talent: 'Mina Park',
    slug: 'mina-park',
    challenge: 'Future Craft Brief',
    placement: 'Winner',
    year: '2026',
    description:
      'A sculptural accessory series carved from recycled resin that earned the brief’s top honour.',
  },
  {
    talent: 'Nia Adeyemi',
    slug: 'nia-adeyemi',
    challenge: 'Heritage, Rewoven Challenge',
    placement: 'Finalist',
    year: '2025',
    description:
      'Handwoven textile responses rethinking how traditional patterns move into modern wardrobes.',
  },
  {
    talent: 'Elias Laurent',
    slug: 'elias-laurent',
    challenge: 'The Unfinished Silhouette',
    placement: 'Top 10',
    year: '2025',
    description:
      'A tailoring study that left seams intentionally exposed to reveal the construction process.',
  },
  {
    talent: 'Imani Osei',
    slug: 'imani-osei',
    challenge: 'Natural Selves Brief',
    placement: 'Featured Entry',
    year: '2026',
    description:
      'A dye-led concept explored entirely with local roots and unbleached cotton.',
  },
];

/* -------------------------------------------------------------------------- */
/* Emerging designer stories                                                  */
/* -------------------------------------------------------------------------- */

export interface EmergingStory {
  type: string;
  title: string;
  description: string;
  slug: string;
}

export const EMERGING_STORIES: readonly EmergingStory[] = [
  {
    type: 'Designer story',
    title: 'Cloth as a second skin',
    description:
      'Imani Osei on dye, texture and the final-year collection that became a quiet manifesto.',
    slug: 'cloth-as-a-second-skin',
  },
  {
    type: 'Interview',
    title: 'Tailoring outside the lines',
    description:
      'Elias Laurent discusses proportion, restraint and designing beyond the expected silhouette.',
    slug: 'tailoring-outside-the-lines',
  },
  {
    type: 'Graduate story',
    title: 'From campus to collection',
    description:
      'Mateo Silva traces how a university brief became Meridian, his first full line-up.',
    slug: 'from-campus-to-collection',
  },
  {
    type: 'Studio visit',
    title: 'The accessories of tomorrow',
    description:
      'Inside Mina Park’s Seoul studio, where small objects carry an outsized point of view.',
    slug: 'accessories-of-tomorrow',
  },
];

/* -------------------------------------------------------------------------- */
/* Directory search, filters & sorting                                        */
/* -------------------------------------------------------------------------- */

export const EMERGING_TALENT_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'rising', label: 'Rising first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'newest', label: 'Newest first' },
] as const;

export type EmergingTalentSort =
  (typeof EMERGING_TALENT_SORT_OPTIONS)[number]['value'];

export type TalentTrackFilter = 'All' | TalentTrack;

export interface EmergingTalentFilters {
  query: string;
  track: TalentTrackFilter;
  specialisation: 'All' | DesignerSpecialisation;
  location: 'All' | string;
  sort: EmergingTalentSort;
}

export const DEFAULT_EMERGING_TALENT_FILTERS: EmergingTalentFilters = {
  query: '',
  track: 'All',
  specialisation: 'All',
  location: 'All',
  sort: 'featured',
};

export const EMERGING_TALENT_SPECIALISATIONS: readonly DesignerSpecialisation[] =
  Array.from(
    new Set(EMERGING_TALENTS.map((talent) => talent.specialisation)),
  ).sort((a, b) => a.localeCompare(b));

export const EMERGING_TALENT_CITIES: readonly string[] = Array.from(
  new Set(EMERGING_TALENTS.map((talent) => talent.city)),
).sort((a, b) => a.localeCompare(b));

export function filterAndSortEmergingTalent(
  talents: readonly EmergingTalent[],
  filters: EmergingTalentFilters,
): EmergingTalent[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = talents.filter((talent) => {
    if (filters.track !== 'All' && talent.track !== filters.track) {
      return false;
    }
    if (
      filters.specialisation !== 'All' &&
      talent.specialisation !== filters.specialisation
    ) {
      return false;
    }
    if (filters.location !== 'All' && talent.city !== filters.location) {
      return false;
    }
    if (!query) return true;

    return [
      talent.name,
      talent.specialisation,
      talent.city,
      talent.country,
      talent.tagline,
      talent.focus,
      talent.affiliation,
      talent.track,
    ].some((field) => field.toLowerCase().includes(query));
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return b.joinedYear - a.joinedYear || a.name.localeCompare(b.name);
      case 'rising':
        return (
          (a.risingRank ?? Number.MAX_SAFE_INTEGER) -
            (b.risingRank ?? Number.MAX_SAFE_INTEGER) ||
          Number(b.featuredEmerging) - Number(a.featuredEmerging) ||
          a.name.localeCompare(b.name)
        );
      case 'featured':
      default:
        return (
          Number(b.featuredEmerging) - Number(a.featuredEmerging) ||
          (a.risingRank ?? Number.MAX_SAFE_INTEGER) -
            (b.risingRank ?? Number.MAX_SAFE_INTEGER) ||
          a.name.localeCompare(b.name)
        );
    }
  });
}
