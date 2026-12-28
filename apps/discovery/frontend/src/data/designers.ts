export const DESIGNER_SPECIALISATIONS = [
  'Couture',
  'Bridal',
  'Ready-to-Wear',
  'Menswear',
  'Luxury Pret',
  'Textile & Craft',
  'Sustainable Design',
  'Accessories',
] as const;

export type DesignerSpecialisation = (typeof DESIGNER_SPECIALISATIONS)[number];

export interface DirectoryDesigner {
  name: string;
  slug: string;
  specialisation: DesignerSpecialisation;
  city: string;
  country: string;
  mark: string;
  tone: string;
  tagline: string;
  collections: number;
  joinedYear: number;
  verified: boolean;
  featured: boolean;
  emerging: boolean;
  availableForCollaboration: boolean;
  trendingRank: number | null;
}

export const DESIGNER_DIRECTORY = [
  {
    name: 'Amara Okafor',
    slug: 'amara-okafor',
    specialisation: 'Couture',
    city: 'Lagos',
    country: 'Nigeria',
    mark: 'AO',
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    tagline:
      'Contemporary craft shaped by memory, material and the beauty of making by hand.',
    collections: 4,
    joinedYear: 2023,
    verified: true,
    featured: true,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: 3,
  },
  {
    name: 'Kofi Mensah',
    slug: 'kofi-mensah',
    specialisation: 'Menswear',
    city: 'Accra',
    country: 'Ghana',
    mark: 'KM',
    tone: 'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
    tagline:
      'Modern tailoring with an ease that moves between heritage and the everyday.',
    collections: 3,
    joinedYear: 2023,
    verified: true,
    featured: true,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Maison Lumière',
    slug: 'maison-lumiere',
    specialisation: 'Couture',
    city: 'Paris',
    country: 'France',
    mark: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
    tagline: 'Couture craft, precision and a study in light and movement.',
    collections: 6,
    joinedYear: 2022,
    verified: true,
    featured: true,
    emerging: false,
    availableForCollaboration: false,
    trendingRank: 1,
  },
  {
    name: 'Nia Adeyemi',
    slug: 'nia-adeyemi',
    specialisation: 'Textile & Craft',
    city: 'Lagos',
    country: 'Nigeria',
    mark: 'NA',
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    tagline:
      'Responsible textiles and living traditions reimagined for a modern wardrobe.',
    collections: 2,
    joinedYear: 2025,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Elias Laurent',
    slug: 'elias-laurent',
    specialisation: 'Ready-to-Wear',
    city: 'Brussels',
    country: 'Belgium',
    mark: 'EL',
    tone: 'from-[#4c5a52] via-[#88998c] to-[#d6d3bf]',
    tagline:
      'Experimental tailoring that questions proportion, structure and restraint.',
    collections: 2,
    joinedYear: 2025,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Mina Park',
    slug: 'mina-park',
    specialisation: 'Accessories',
    city: 'Seoul',
    country: 'South Korea',
    mark: 'MP',
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
    tagline: 'Sculptural accessories exploring form, silence and modern craft.',
    collections: 1,
    joinedYear: 2026,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: 2,
  },
  {
    name: 'Zainab Qureshi',
    slug: 'zainab-qureshi',
    specialisation: 'Bridal',
    city: 'Mumbai',
    country: 'India',
    mark: 'ZQ',
    tone: 'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
    tagline:
      'Bridal couture rooted in traditional embroidery and luminous handwork.',
    collections: 5,
    joinedYear: 2022,
    verified: true,
    featured: false,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: 4,
  },
  {
    name: 'Thabo Nkosi',
    slug: 'thabo-nkosi',
    specialisation: 'Sustainable Design',
    city: 'Cape Town',
    country: 'South Africa',
    mark: 'TN',
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
    tagline: 'Circular design and natural dyeing for pieces made to be kept.',
    collections: 3,
    joinedYear: 2024,
    verified: true,
    featured: false,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Sofia Marchetti',
    slug: 'sofia-marchetti',
    specialisation: 'Luxury Pret',
    city: 'Milan',
    country: 'Italy',
    mark: 'SM',
    tone: 'from-[#5d3e44] via-[#9d7268] to-[#e0c6af]',
    tagline: 'Refined everyday luxury with an archival Italian sensibility.',
    collections: 4,
    joinedYear: 2023,
    verified: true,
    featured: false,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Hana Kobayashi',
    slug: 'hana-kobayashi',
    specialisation: 'Ready-to-Wear',
    city: 'Tokyo',
    country: 'Japan',
    mark: 'HK',
    tone: 'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
    tagline:
      'Quiet silhouettes and precise construction, shaped by the city at dawn.',
    collections: 3,
    joinedYear: 2024,
    verified: true,
    featured: false,
    emerging: false,
    availableForCollaboration: false,
    trendingRank: 5,
  },
  {
    name: 'Omar Haddad',
    slug: 'omar-haddad',
    specialisation: 'Luxury Pret',
    city: 'Dubai',
    country: 'United Arab Emirates',
    mark: 'OH',
    tone: 'from-[#7a6449] via-[#b79a72] to-[#eadcc2]',
    tagline:
      'Modern modest luxury blending regional craft with global silhouettes.',
    collections: 2,
    joinedYear: 2025,
    verified: false,
    featured: false,
    emerging: false,
    availableForCollaboration: true,
    trendingRank: null,
  },
  {
    name: 'Clara Bennett',
    slug: 'clara-bennett',
    specialisation: 'Sustainable Design',
    city: 'London',
    country: 'United Kingdom',
    mark: 'CB',
    tone: 'from-[#4a5c4e] via-[#8ba086] to-[#dce0cb]',
    tagline:
      'Regenerative materials and timeless pattern-cutting for considered wardrobes.',
    collections: 2,
    joinedYear: 2025,
    verified: false,
    featured: false,
    emerging: true,
    availableForCollaboration: true,
    trendingRank: null,
  },
] as const satisfies readonly DirectoryDesigner[];

export const SPECIALISATION_DESCRIPTIONS: Record<
  DesignerSpecialisation,
  string
> = {
  Couture: 'Hand-finished, made-to-measure pieces built around the individual.',
  Bridal: 'Ceremonial and wedding design with a contemporary signature.',
  'Ready-to-Wear': 'Collections designed for the rhythm of everyday life.',
  Menswear: 'Tailoring and modern silhouettes with a distinct point of view.',
  'Luxury Pret': 'Elevated occasion and everyday dressing in limited runs.',
  'Textile & Craft': 'Material-led practices rooted in handwork and tradition.',
  'Sustainable Design': 'Circular, ethical and mindful approaches to fashion.',
  Accessories: 'Sculptural, functional objects that complete a look.',
};

export function designerSpecialisationHref(
  specialisation: DesignerSpecialisation,
) {
  return `/designers?specialisation=${encodeURIComponent(specialisation)}#all-designers`;
}

export function designerLocationHref(city: string) {
  return `/designers?location=${encodeURIComponent(city)}#all-designers`;
}

export function formatDesignerPlace(designer: DirectoryDesigner) {
  return `${designer.city}, ${designer.country}`;
}

export interface SpecialisationSummary {
  specialisation: DesignerSpecialisation;
  description: string;
  count: number;
  href: string;
}

export const SPECIALISATION_SUMMARIES: readonly SpecialisationSummary[] =
  DESIGNER_SPECIALISATIONS.map((specialisation) => ({
    specialisation,
    description: SPECIALISATION_DESCRIPTIONS[specialisation],
    count: DESIGNER_DIRECTORY.filter(
      (designer) => designer.specialisation === specialisation,
    ).length,
    href: designerSpecialisationHref(specialisation),
  }));

export interface LocationSummary {
  city: string;
  country: string;
  count: number;
  href: string;
}

export const DESIGNER_LOCATIONS: readonly LocationSummary[] = Array.from(
  new Set(DESIGNER_DIRECTORY.map((designer) => designer.city)),
)
  .map((city) => {
    const match = DESIGNER_DIRECTORY.find((designer) => designer.city === city);

    return {
      city,
      country: match?.country ?? '',
      count: DESIGNER_DIRECTORY.filter((designer) => designer.city === city)
        .length,
      href: designerLocationHref(city),
    };
  })
  .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));

export const DESIGNER_CITIES = DESIGNER_LOCATIONS.map(
  (location) => location.city,
);

export const DESIGNER_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'newest', label: 'Newest first' },
  { value: 'collections', label: 'Most collections' },
] as const;

export type DesignerSort = (typeof DESIGNER_SORT_OPTIONS)[number]['value'];

export interface DesignerFilters {
  query: string;
  specialisation: 'All' | DesignerSpecialisation;
  location: string;
  verifiedOnly: boolean;
  availableOnly: boolean;
  sort: DesignerSort;
}

export const DEFAULT_DESIGNER_FILTERS: DesignerFilters = {
  query: '',
  specialisation: 'All',
  location: 'All',
  verifiedOnly: false,
  availableOnly: false,
  sort: 'featured',
};

export function filterAndSortDesigners(
  designers: readonly DirectoryDesigner[],
  filters: DesignerFilters,
): DirectoryDesigner[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = designers.filter((designer) => {
    if (
      filters.specialisation !== 'All' &&
      designer.specialisation !== filters.specialisation
    ) {
      return false;
    }
    if (filters.location !== 'All' && designer.city !== filters.location) {
      return false;
    }
    if (filters.verifiedOnly && !designer.verified) return false;
    if (filters.availableOnly && !designer.availableForCollaboration) {
      return false;
    }
    if (!query) return true;

    return [
      designer.name,
      designer.specialisation,
      designer.city,
      designer.country,
      designer.tagline,
    ].some((field) => field.toLowerCase().includes(query));
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return b.joinedYear - a.joinedYear || a.name.localeCompare(b.name);
      case 'collections':
        return b.collections - a.collections || a.name.localeCompare(b.name);
      case 'featured':
      default:
        return (
          Number(b.featured) - Number(a.featured) ||
          (a.trendingRank ?? Number.MAX_SAFE_INTEGER) -
            (b.trendingRank ?? Number.MAX_SAFE_INTEGER) ||
          a.name.localeCompare(b.name)
        );
    }
  });
}
