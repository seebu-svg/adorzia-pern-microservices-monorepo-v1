export const BRAND_CATEGORIES = [
  'Ready-to-Wear',
  'Couture & Bridal',
  'Menswear',
  'Luxury Pret',
  'Heritage Craft',
  'Sustainable Fashion',
  'Accessories',
] as const;

export type BrandCategory = (typeof BRAND_CATEGORIES)[number];

export interface DirectoryBrand {
  name: string;
  slug: string;
  mark: string;
  tone: string;
  category: BrandCategory;
  city: string;
  country: string;
  tagline: string;
  foundedYear: number;
  collections: number;
  collaborators: number;
  verified: boolean;
  featured: boolean;
  established: boolean;
  emerging: boolean;
  independentLabel: boolean;
  seekingDesigners: boolean;
  seekingFor: string;
}

export const BRAND_DIRECTORY = [
  {
    name: 'Vela Studio',
    slug: 'vela-studio',
    mark: 'VS',
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
    category: 'Ready-to-Wear',
    city: 'Milan',
    country: 'Italy',
    tagline: 'Quiet luxury tailoring with an archival soul and a modern hand.',
    foundedYear: 2012,
    collections: 6,
    collaborators: 4,
    verified: true,
    featured: true,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: true,
    seekingFor: 'Couture hand finishing & textile development',
  },
  {
    name: 'Oja Collective',
    slug: 'oja-collective',
    mark: 'OC',
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
    category: 'Heritage Craft',
    city: 'Lagos',
    country: 'Nigeria',
    tagline:
      'Handwoven textiles, living traditions and contemporary silhouettes.',
    foundedYear: 2018,
    collections: 4,
    collaborators: 3,
    verified: true,
    featured: true,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Handloom weavers & surface designers',
  },
  {
    name: 'Maison Lumière',
    slug: 'maison-lumiere',
    mark: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
    category: 'Couture & Bridal',
    city: 'Paris',
    country: 'France',
    tagline: 'Couture craft, precision and a study in light and movement.',
    foundedYear: 2008,
    collections: 9,
    collaborators: 5,
    verified: true,
    featured: true,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: false,
    seekingFor: '',
  },
  {
    name: 'Nord Atelier',
    slug: 'nord-atelier',
    mark: 'NA',
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
    category: 'Menswear',
    city: 'Copenhagen',
    country: 'Denmark',
    tagline: 'Modern Nordic tailoring with a quiet, architectural hand.',
    foundedYear: 2014,
    collections: 5,
    collaborators: 3,
    verified: true,
    featured: false,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: true,
    seekingFor: 'Menswear pattern cutters & capsule designers',
  },
  {
    name: 'Zari House',
    slug: 'zari-house',
    mark: 'ZH',
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
    category: 'Luxury Pret',
    city: 'Mumbai',
    country: 'India',
    tagline: 'Festive luxury rooted in zardozi craft and modern drape.',
    foundedYear: 2016,
    collections: 6,
    collaborators: 4,
    verified: true,
    featured: false,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: true,
    seekingFor: 'Embroidery artists & festive capsule designers',
  },
  {
    name: 'Atelier Sable',
    slug: 'atelier-sable',
    mark: 'AS',
    tone: 'from-[#6d5c4a] via-[#a9917a] to-[#e3d6c3]',
    category: 'Couture & Bridal',
    city: 'Marrakech',
    country: 'Morocco',
    tagline: 'Hand-finished occasion wear in sand, ivory and bronze.',
    foundedYear: 2015,
    collections: 5,
    collaborators: 3,
    verified: true,
    featured: false,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: false,
    seekingFor: '',
  },
  {
    name: 'Arden & Vale',
    slug: 'arden-and-vale',
    mark: 'AV',
    tone: 'from-[#3c4654] via-[#7b8796] to-[#d5d9d8]',
    category: 'Menswear',
    city: 'New York',
    country: 'United States',
    tagline: 'City tailoring built for movement and modern workdays.',
    foundedYear: 2011,
    collections: 7,
    collaborators: 4,
    verified: true,
    featured: false,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: true,
    seekingFor: 'Tailoring designers & capsule collaborators',
  },
  {
    name: 'Maison Ondine',
    slug: 'maison-ondine',
    mark: 'MO',
    tone: 'from-[#5a4f63] via-[#9c8ba1] to-[#e8dcd8]',
    category: 'Couture & Bridal',
    city: 'Antwerp',
    country: 'Belgium',
    tagline: 'Sculptural bridal and eveningwear with an artist’s restraint.',
    foundedYear: 2013,
    collections: 5,
    collaborators: 3,
    verified: true,
    featured: false,
    established: true,
    emerging: false,
    independentLabel: false,
    seekingDesigners: false,
    seekingFor: '',
  },
  {
    name: 'Loom & Larder',
    slug: 'loom-and-larder',
    mark: 'LL',
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
    category: 'Sustainable Fashion',
    city: 'London',
    country: 'United Kingdom',
    tagline: 'Traceable fibres and timeless pieces made to be kept.',
    foundedYear: 2022,
    collections: 2,
    collaborators: 2,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Circular designers & natural-dye specialists',
  },
  {
    name: 'Studio Kestrel',
    slug: 'studio-kestrel',
    mark: 'SK',
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
    category: 'Accessories',
    city: 'Seoul',
    country: 'South Korea',
    tagline: 'Sculptural accessories exploring form, silence and modern craft.',
    foundedYear: 2023,
    collections: 2,
    collaborators: 2,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Accessories designers & material researchers',
  },
  {
    name: 'Solstice Pret',
    slug: 'solstice-pret',
    mark: 'SP',
    tone: 'from-[#7a6449] via-[#b79a72] to-[#eadcc2]',
    category: 'Luxury Pret',
    city: 'Dubai',
    country: 'United Arab Emirates',
    tagline:
      'Modern modest luxury blending regional craft with global silhouettes.',
    foundedYear: 2021,
    collections: 3,
    collaborators: 2,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: false,
    seekingDesigners: true,
    seekingFor: 'Modest-luxury designers & embellishment artists',
  },
  {
    name: 'Terra Atelier',
    slug: 'terra-atelier',
    mark: 'TA',
    tone: 'from-[#4a5c4e] via-[#8ba086] to-[#dce0cb]',
    category: 'Sustainable Fashion',
    city: 'Lisbon',
    country: 'Portugal',
    tagline:
      'Plant-dyed collections and regenerative materials for slow wardrobes.',
    foundedYear: 2022,
    collections: 2,
    collaborators: 2,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Sustainable designers & plant-dye specialists',
  },
  {
    name: 'Kaya Label',
    slug: 'kaya-label',
    mark: 'KL',
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    category: 'Ready-to-Wear',
    city: 'Accra',
    country: 'Ghana',
    tagline: 'Resort-ready separates in hand-loomed cotton and silk.',
    foundedYear: 2023,
    collections: 2,
    collaborators: 1,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Resort designers & print illustrators',
  },
  {
    name: 'Lumen Objects',
    slug: 'lumen-objects',
    mark: 'LO',
    tone: 'from-[#4e4a45] via-[#918a80] to-[#ddd6ca]',
    category: 'Accessories',
    city: 'Milan',
    country: 'Italy',
    tagline:
      'Quietly sculptural bags and small objects in recycled brass and leather.',
    foundedYear: 2021,
    collections: 2,
    collaborators: 1,
    verified: false,
    featured: false,
    established: false,
    emerging: true,
    independentLabel: true,
    seekingDesigners: true,
    seekingFor: 'Accessories designers & leather artisans',
  },
] as const satisfies readonly DirectoryBrand[];

export const BRAND_CATEGORY_DESCRIPTIONS: Record<BrandCategory, string> = {
  'Ready-to-Wear':
    'Considered collections designed for the rhythm of every day.',
  'Couture & Bridal':
    'Hand-finished, made-to-measure craft and ceremonial wear.',
  Menswear: 'Tailoring and modern silhouettes with a distinct house signature.',
  'Luxury Pret': 'Elevated occasion and everyday dressing in limited runs.',
  'Heritage Craft':
    'Material-led houses rooted in living traditions and handwork.',
  'Sustainable Fashion':
    'Circular, traceable and mindful approaches to modern dressing.',
  Accessories: 'Sculptural, functional objects that complete a look.',
};

export function brandCategoryHref(category: BrandCategory) {
  return `/brands?category=${encodeURIComponent(category)}#all-brands`;
}

export function brandLocationHref(city: string) {
  return `/brands?location=${encodeURIComponent(city)}#all-brands`;
}

export function formatBrandPlace(brand: DirectoryBrand) {
  return `${brand.city}, ${brand.country}`;
}

export interface BrandCategorySummary {
  category: BrandCategory;
  description: string;
  count: number;
  href: string;
}

export const BRAND_CATEGORY_SUMMARIES: readonly BrandCategorySummary[] =
  BRAND_CATEGORIES.map((category) => ({
    category,
    description: BRAND_CATEGORY_DESCRIPTIONS[category],
    count: BRAND_DIRECTORY.filter((brand) => brand.category === category)
      .length,
    href: brandCategoryHref(category),
  }));

export interface BrandLocationSummary {
  city: string;
  country: string;
  count: number;
  href: string;
}

export const BRAND_LOCATIONS: readonly BrandLocationSummary[] = Array.from(
  new Set(BRAND_DIRECTORY.map((brand) => brand.city)),
)
  .map((city) => {
    const match = BRAND_DIRECTORY.find((brand) => brand.city === city);

    return {
      city,
      country: match?.country ?? '',
      count: BRAND_DIRECTORY.filter((brand) => brand.city === city).length,
      href: brandLocationHref(city),
    };
  })
  .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));

export const BRAND_CITIES = BRAND_LOCATIONS.map((location) => location.city);

export const BRAND_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'newest', label: 'Newest first' },
  { value: 'collections', label: 'Most collections' },
] as const;

export type BrandSort = (typeof BRAND_SORT_OPTIONS)[number]['value'];

export interface BrandFilters {
  query: string;
  category: 'All' | BrandCategory;
  location: 'All' | string;
  verifiedOnly: boolean;
  seekingOnly: boolean;
  sort: BrandSort;
}

export const DEFAULT_BRAND_FILTERS: BrandFilters = {
  query: '',
  category: 'All',
  location: 'All',
  verifiedOnly: false,
  seekingOnly: false,
  sort: 'featured',
};

export function filterAndSortBrands(
  brands: readonly DirectoryBrand[],
  filters: BrandFilters,
): DirectoryBrand[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = brands.filter((brand) => {
    if (filters.category !== 'All' && brand.category !== filters.category) {
      return false;
    }
    if (filters.location !== 'All' && brand.city !== filters.location) {
      return false;
    }
    if (filters.verifiedOnly && !brand.verified) return false;
    if (filters.seekingOnly && !brand.seekingDesigners) return false;
    if (!query) return true;

    return [
      brand.name,
      brand.category,
      brand.city,
      brand.country,
      brand.tagline,
      brand.seekingFor,
    ].some((field) => field.toLowerCase().includes(query));
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return b.foundedYear - a.foundedYear || a.name.localeCompare(b.name);
      case 'collections':
        return b.collections - a.collections || a.name.localeCompare(b.name);
      case 'featured':
      default:
        return (
          Number(b.featured) - Number(a.featured) ||
          a.name.localeCompare(b.name)
        );
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Latest brand collections                                                   */
/* -------------------------------------------------------------------------- */

export interface BrandCollection {
  name: string;
  slug: string;
  brand: string;
  brandSlug: string;
  season: string;
  category: BrandCategory;
  description: string;
  lookCount: number;
  tone: string;
}

export const BRAND_COLLECTIONS: readonly BrandCollection[] = [
  {
    name: 'Atelier No. 9',
    slug: 'atelier-no-9',
    brand: 'Maison Lumière',
    brandSlug: 'maison-lumiere',
    season: 'Couture 2026',
    category: 'Couture & Bridal',
    description:
      'A study in light and movement — nine hand-finished silhouettes in silk and crinoline.',
    lookCount: 12,
    tone: 'from-[#7a6a72] via-[#c8aeb1] to-[#efe3d9]',
  },
  {
    name: 'Heritage, Rewoven',
    slug: 'heritage-rewoven',
    brand: 'Oja Collective',
    brandSlug: 'oja-collective',
    season: 'Resort 2026',
    category: 'Heritage Craft',
    description:
      'Hand-loomed textiles and natural dyes reimagined in a contemporary resort wardrobe.',
    lookCount: 14,
    tone: 'from-[#68746a] to-[#c5b790]',
  },
  {
    name: 'The Quiet Form',
    slug: 'the-quiet-form',
    brand: 'Vela Studio',
    brandSlug: 'vela-studio',
    season: 'Spring / Summer 2026',
    category: 'Ready-to-Wear',
    description:
      'Architectural tailoring softened with washed silks and a restrained neutral palette.',
    lookCount: 18,
    tone: 'from-[#b8a18a] to-[#e6d9ca]',
  },
  {
    name: 'After Hours',
    slug: 'after-hours',
    brand: 'Nord Atelier',
    brandSlug: 'nord-atelier',
    season: 'Autumn / Winter 2025',
    category: 'Menswear',
    description:
      'Evening tailoring in deep charcoals and textured wool for the modern city.',
    lookCount: 16,
    tone: 'from-[#4b4548] to-[#a48a78]',
  },
  {
    name: 'Silk Route',
    slug: 'silk-route',
    brand: 'Zari House',
    brandSlug: 'zari-house',
    season: 'Festive 2026',
    category: 'Luxury Pret',
    description:
      'Zardozi detailing and fluid georgette in emerald, burgundy and muted gold.',
    lookCount: 15,
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
  },
  {
    name: 'Small Objects',
    slug: 'small-objects',
    brand: 'Studio Kestrel',
    brandSlug: 'studio-kestrel',
    season: 'Spring / Summer 2026',
    category: 'Accessories',
    description:
      'Sculptural bags, cuffs and ear studies in recycled brass and hand-turned resin.',
    lookCount: 9,
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
  },
];

/* -------------------------------------------------------------------------- */
/* Featured brand × designer collaborations                                   */
/* -------------------------------------------------------------------------- */

export interface BrandCollaboration {
  title: string;
  slug: string;
  brand: string;
  brandSlug: string;
  designer: string;
  designerSlug: string;
  year: string;
  description: string;
  tone: string;
}

export const BRAND_COLLABORATIONS: readonly BrandCollaboration[] = [
  {
    title: 'Vela Studio × Amara Okafor',
    slug: 'vela-studio-amara-okafor',
    brand: 'Vela Studio',
    brandSlug: 'vela-studio',
    designer: 'Amara Okafor',
    designerSlug: 'amara-okafor',
    year: '2026',
    description:
      'A limited ready-to-wear capsule pairing Vela Studio’s archival tailoring with Amara Okafor’s material-led craft.',
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
  },
  {
    title: 'Oja Collective × Nia Adeyemi',
    slug: 'oja-collective-nia-adeyemi',
    brand: 'Oja Collective',
    brandSlug: 'oja-collective',
    designer: 'Nia Adeyemi',
    designerSlug: 'nia-adeyemi',
    year: '2025',
    description:
      'A handwoven textile series celebrating living traditions and responsible making in Lagos.',
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
  },
  {
    title: 'Maison Lumière × Kofi Mensah',
    slug: 'maison-lumiere-kofi-mensah',
    brand: 'Maison Lumière',
    brandSlug: 'maison-lumiere',
    designer: 'Kofi Mensah',
    designerSlug: 'kofi-mensah',
    year: '2025',
    description:
      'A tailored evening capsule bringing couture precision into modern menswear silhouettes.',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
  {
    title: 'Nord Atelier × Elias Laurent',
    slug: 'nord-atelier-elias-laurent',
    brand: 'Nord Atelier',
    brandSlug: 'nord-atelier',
    designer: 'Elias Laurent',
    designerSlug: 'elias-laurent',
    year: '2026',
    description:
      'Experimental tailoring for the next generation — proportion studies developed in Copenhagen.',
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
  },
];

export const ESTABLISHED_BRANDS = BRAND_DIRECTORY.filter(
  (brand) => brand.established,
);

export const EMERGING_BRANDS = BRAND_DIRECTORY.filter(
  (brand) => brand.emerging,
);

export const INDEPENDENT_LABELS = BRAND_DIRECTORY.filter(
  (brand) => brand.independentLabel,
);

export const BRANDS_SEEKING_DESIGNERS = BRAND_DIRECTORY.filter(
  (brand) => brand.seekingDesigners,
).slice(0, 6);
