export const COLLECTION_CATEGORIES = [
  'Couture',
  'Bridal',
  'Luxury Pret',
  'Ready-to-Wear',
  'Menswear',
  'Textile Design',
] as const;

export type CollectionCategory = (typeof COLLECTION_CATEGORIES)[number];

export const COLLECTION_SEASONS = [
  'Spring / Summer 2026',
  'Resort 2026',
  'Couture 2026',
  'Bridal 2026',
  'Bridal 2025',
  'Festive 2026',
  'Student Debut 2026',
  'Autumn / Winter 2025',
  'Spring / Summer 2025',
  'Resort 2025',
  'Graduate Collection 2025',
  'Festive 2025',
  'Couture 2024',
  'Bridal 2024',
  'Autumn / Winter 2024',
] as const;

export type CollectionSeason = (typeof COLLECTION_SEASONS)[number];

export type CollectionHouseKind = 'Brand' | 'Designer';

export interface DirectoryCollection {
  name: string;
  slug: string;
  house: string;
  houseSlug: string;
  houseKind: CollectionHouseKind;
  collaborator?: string;
  collaboratorSlug?: string;
  category: CollectionCategory;
  season: CollectionSeason;
  year: number;
  description: string;
  lookCount: number;
  tone: string;
  mark: string;
  featured: boolean;
  trending: boolean;
  verified: boolean;
  independent: boolean;
  collaborative: boolean;
  archive: boolean;
  tags: readonly string[];
}

type CollectionFlag =
  | 'featured'
  | 'trending'
  | 'verified'
  | 'independent'
  | 'collaborative'
  | 'archive';

interface CollectionSeed
  extends Omit<
    DirectoryCollection,
    | 'featured'
    | 'trending'
    | 'verified'
    | 'independent'
    | 'collaborative'
    | 'archive'
  > {
  flags?: readonly CollectionFlag[];
}

function collection(seed: CollectionSeed): DirectoryCollection {
  const flags = new Set<CollectionFlag>(seed.flags ?? []);

  return {
    name: seed.name,
    slug: seed.slug,
    house: seed.house,
    houseSlug: seed.houseSlug,
    houseKind: seed.houseKind,
    ...(seed.collaborator ? { collaborator: seed.collaborator } : {}),
    ...(seed.collaboratorSlug
      ? { collaboratorSlug: seed.collaboratorSlug }
      : {}),
    category: seed.category,
    season: seed.season,
    year: seed.year,
    description: seed.description,
    lookCount: seed.lookCount,
    tone: seed.tone,
    mark: seed.mark,
    tags: seed.tags,
    featured: flags.has('featured'),
    trending: flags.has('trending'),
    verified: flags.has('verified'),
    independent: flags.has('independent'),
    collaborative: flags.has('collaborative'),
    archive: flags.has('archive'),
  };
}

export const COLLECTION_DIRECTORY: readonly DirectoryCollection[] = [
  /* ------------------------------ Couture ------------------------------ */
  collection({
    name: 'Atelier No. 9',
    slug: 'atelier-no-9',
    house: 'Maison Lumière',
    houseSlug: 'maison-lumiere',
    houseKind: 'Brand',
    category: 'Couture',
    season: 'Couture 2026',
    year: 2026,
    description:
      'A study in light and movement — nine hand-finished silhouettes in silk and crinoline.',
    lookCount: 12,
    tone: 'from-[#7a6a72] via-[#c8aeb1] to-[#efe3d9]',
    mark: 'ML',
    tags: ['Hand-finished', 'Silk', 'Couture'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Velvet Noir',
    slug: 'velvet-noir',
    house: 'Amara Okafor',
    houseSlug: 'amara-okafor',
    houseKind: 'Designer',
    category: 'Couture',
    season: 'Autumn / Winter 2025',
    year: 2025,
    description:
      'Eveningwear cut in deep velvet and hand-finished silk — twelve silhouettes exploring shadow and sheen.',
    lookCount: 12,
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    mark: 'AO',
    tags: ['Eveningwear', 'Velvet', 'Hand-finished'],
    flags: ['featured', 'trending', 'verified', 'independent'],
  }),
  collection({
    name: 'Ceremony in Gold',
    slug: 'ceremony-in-gold',
    house: 'Atelier Sable',
    houseSlug: 'atelier-sable',
    houseKind: 'Brand',
    category: 'Couture',
    season: 'Couture 2026',
    year: 2026,
    description:
      'Hand-finished occasion wear in sand, ivory and bronze, embroidered in the Marrakech atelier.',
    lookCount: 10,
    tone: 'from-[#6d5c4a] via-[#a9917a] to-[#e3d6c3]',
    mark: 'AS',
    tags: ['Occasion wear', 'Embroidery', 'Ivory'],
    flags: ['verified'],
  }),
  collection({
    name: 'Sculpted Light',
    slug: 'sculpted-light',
    house: 'Amara Okafor',
    houseSlug: 'amara-okafor',
    houseKind: 'Designer',
    category: 'Couture',
    season: 'Couture 2026',
    year: 2026,
    description:
      'Sculpted column gowns and sweeping trains in hand-finished silk, made to measure in Lagos.',
    lookCount: 9,
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    mark: 'AO',
    tags: ['Made to measure', 'Silk', 'Eveningwear'],
    flags: ['trending', 'verified', 'independent'],
  }),
  collection({
    name: 'First Light',
    slug: 'first-light',
    house: 'Amara Okafor',
    houseSlug: 'amara-okafor',
    houseKind: 'Designer',
    category: 'Couture',
    season: 'Couture 2024',
    year: 2024,
    description:
      'The debut couture chapter — eight hand-finished silhouettes in raw silk and heirloom embroidery.',
    lookCount: 8,
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    mark: 'AO',
    tags: ['Debut', 'Heirloom embroidery', 'Archive'],
    flags: ['verified', 'independent', 'archive'],
  }),
  collection({
    name: 'Atelier Reserve',
    slug: 'atelier-reserve',
    house: 'Maison Lumière',
    houseSlug: 'maison-lumiere',
    houseKind: 'Brand',
    category: 'Couture',
    season: 'Couture 2024',
    year: 2024,
    description:
      'A quiet archival release of atelier studies in crinoline and antique gold.',
    lookCount: 10,
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
    mark: 'ML',
    tags: ['Archive', 'Crinoline', 'Atelier'],
    flags: ['verified', 'archive'],
  }),

  /* ------------------------------- Bridal ------------------------------ */
  collection({
    name: 'Lumière Bridal',
    slug: 'lumiere-bridal',
    house: 'Maison Lumière',
    houseSlug: 'maison-lumiere',
    houseKind: 'Brand',
    category: 'Bridal',
    season: 'Bridal 2026',
    year: 2026,
    description:
      'Luminous bridal silhouettes in ivory silk and hand-embroidered tulle, finished by hand in Paris.',
    lookCount: 14,
    tone: 'from-[#b7a58d] via-[#eadfce] to-[#faf5ec]',
    mark: 'ML',
    tags: ['Bridal', 'Ivory silk', 'Hand-embroidered'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Vows in Bloom',
    slug: 'vows-in-bloom',
    house: 'Priya Raman',
    houseSlug: 'priya-raman',
    houseKind: 'Designer',
    category: 'Bridal',
    season: 'Student Debut 2026',
    year: 2026,
    description:
      'Modular bridal embroideries that detach and reattach, designed to live beyond a single ceremony.',
    lookCount: 7,
    tone: 'from-[#a06e6a] via-[#d9ad9e] to-[#f4e3d2]',
    mark: 'PR',
    tags: ['Modular', 'Embroidery', 'Emerging'],
    flags: ['independent'],
  }),
  collection({
    name: 'Modest Veil',
    slug: 'modest-veil',
    house: 'Zainab Qureshi',
    houseSlug: 'zainab-qureshi',
    houseKind: 'Designer',
    category: 'Bridal',
    season: 'Bridal 2026',
    year: 2026,
    description:
      'Traditional handwork and luminous re-embroidery across eleven bridal silhouettes made for keeps.',
    lookCount: 11,
    tone: 'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
    mark: 'ZQ',
    tags: ['Handwork', 'Bridal', 'Made to measure'],
    flags: ['verified', 'independent'],
  }),
  collection({
    name: 'Heirloom Lace',
    slug: 'heirloom-lace',
    house: 'Maison Ondine',
    houseSlug: 'maison-ondine',
    houseKind: 'Brand',
    category: 'Bridal',
    season: 'Bridal 2025',
    year: 2025,
    description:
      "Sculptural bridal and eveningwear in antique lace with an artist's restraint.",
    lookCount: 12,
    tone: 'from-[#5a4f63] via-[#9c8ba1] to-[#e8dcd8]',
    mark: 'MO',
    tags: ['Lace', 'Bridal', 'Antwerp'],
    flags: ['verified'],
  }),
  collection({
    name: 'The Veil Series',
    slug: 'the-veil-series',
    house: 'Zainab Qureshi',
    houseSlug: 'zainab-qureshi',
    houseKind: 'Designer',
    category: 'Bridal',
    season: 'Bridal 2024',
    year: 2024,
    description:
      'An early study in veils, heirloom embroidery and the quiet architecture of the bridal silhouette.',
    lookCount: 9,
    tone: 'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
    mark: 'ZQ',
    tags: ['Archive', 'Veils', 'Embroidery'],
    flags: ['verified', 'independent', 'archive'],
  }),
  collection({
    name: 'First Lace',
    slug: 'first-lace',
    house: 'Maison Ondine',
    houseSlug: 'maison-ondine',
    houseKind: 'Brand',
    category: 'Bridal',
    season: 'Bridal 2024',
    year: 2024,
    description:
      'The first bridal release from the Antwerp studio — hand-finished lace panels and sculpted bodices.',
    lookCount: 8,
    tone: 'from-[#5a4f63] via-[#9c8ba1] to-[#e8dcd8]',
    mark: 'MO',
    tags: ['Archive', 'Lace', 'Debut'],
    flags: ['verified', 'archive'],
  }),

  /* ---------------------------- Luxury Pret ---------------------------- */
  collection({
    name: 'Silk Route',
    slug: 'silk-route',
    house: 'Zari House',
    houseSlug: 'zari-house',
    houseKind: 'Brand',
    category: 'Luxury Pret',
    season: 'Festive 2026',
    year: 2026,
    description:
      'Zardozi detailing and fluid georgette in emerald, burgundy and muted gold.',
    lookCount: 15,
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
    mark: 'ZH',
    tags: ['Zardozi', 'Georgette', 'Festive'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Festive Edit',
    slug: 'festive-edit',
    house: 'Zari House',
    houseSlug: 'zari-house',
    houseKind: 'Brand',
    category: 'Luxury Pret',
    season: 'Festive 2025',
    year: 2025,
    description:
      'Limited-run festive pieces pairing hand embroidery with light, fluid silhouettes.',
    lookCount: 12,
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
    mark: 'ZH',
    tags: ['Festive', 'Limited run', 'Hand embroidery'],
    flags: ['verified'],
  }),
  collection({
    name: 'Lagos Loom',
    slug: 'lagos-loom',
    house: 'Aisha Bello',
    houseSlug: 'aisha-bello',
    houseKind: 'Designer',
    category: 'Luxury Pret',
    season: 'Graduate Collection 2025',
    year: 2025,
    description:
      'Modest silhouettes cut from handloom cloth, pairing traditional texture with relaxed contemporary lines.',
    lookCount: 8,
    tone: 'from-[#7c5a44] via-[#b99372] to-[#ecdcc4]',
    mark: 'AB',
    tags: ['Handloom', 'Modest luxury', 'Graduate'],
    flags: ['independent'],
  }),
  collection({
    name: 'Modern Heirlooms',
    slug: 'modern-heirlooms',
    house: 'Sofia Marchetti',
    houseSlug: 'sofia-marchetti',
    houseKind: 'Designer',
    category: 'Luxury Pret',
    season: 'Resort 2026',
    year: 2026,
    description:
      'Refined everyday luxury with an archival Italian sensibility — separates made to be passed on.',
    lookCount: 10,
    tone: 'from-[#5d3e44] via-[#9d7268] to-[#e0c6af]',
    mark: 'SM',
    tags: ['Resort', 'Archival', 'Everyday luxury'],
    flags: ['trending', 'verified', 'independent'],
  }),
  collection({
    name: 'Noor Nights',
    slug: 'noor-nights',
    house: 'Omar Haddad',
    houseSlug: 'omar-haddad',
    houseKind: 'Designer',
    category: 'Luxury Pret',
    season: 'Festive 2025',
    year: 2025,
    description:
      'Modern modest luxury blending regional craft with global silhouettes for the festive season.',
    lookCount: 11,
    tone: 'from-[#7a6449] via-[#b79a72] to-[#eadcc2]',
    mark: 'OH',
    tags: ['Modest luxury', 'Festive', 'Craft'],
    flags: ['independent'],
  }),
  collection({
    name: 'The Kaftan Series',
    slug: 'the-kaftan-series',
    house: 'Solstice Pret',
    houseSlug: 'solstice-pret',
    houseKind: 'Brand',
    category: 'Luxury Pret',
    season: 'Resort 2025',
    year: 2025,
    description:
      'Floor-skimming kaftans in fluid georgette — an early archive exploration of modern modest luxury.',
    lookCount: 10,
    tone: 'from-[#7a6449] via-[#b79a72] to-[#eadcc2]',
    mark: 'SP',
    tags: ['Archive', 'Kaftan', 'Resort'],
    flags: ['archive'],
  }),

  /* --------------------------- Ready-to-Wear --------------------------- */
  collection({
    name: 'The Quiet Form',
    slug: 'the-quiet-form',
    house: 'Vela Studio',
    houseSlug: 'vela-studio',
    houseKind: 'Brand',
    category: 'Ready-to-Wear',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'Architectural tailoring softened with washed silks and a restrained neutral palette.',
    lookCount: 18,
    tone: 'from-[#b8a18a] to-[#e6d9ca]',
    mark: 'VS',
    tags: ['Tailoring', 'Washed silk', 'Neutral palette'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Quiet Hours',
    slug: 'quiet-hours',
    house: 'Vela Studio',
    houseSlug: 'vela-studio',
    houseKind: 'Brand',
    category: 'Ready-to-Wear',
    season: 'Autumn / Winter 2025',
    year: 2025,
    description:
      'Evening layers and soft tailoring in wool, washed cotton and recycled silk blends.',
    lookCount: 14,
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
    mark: 'VS',
    tags: ['Autumn / Winter', 'Tailoring', 'Wool'],
    flags: ['verified'],
  }),
  collection({
    name: 'Meridian',
    slug: 'meridian',
    house: 'Mateo Silva',
    houseSlug: 'mateo-silva',
    houseKind: 'Designer',
    category: 'Ready-to-Wear',
    season: 'Graduate Collection 2025',
    year: 2025,
    description:
      'Natural-fibre uniforms in undyed tones — a graduate line-up focused on fit, wear and repair.',
    lookCount: 8,
    tone: 'from-[#5c4b3f] via-[#9d8470] to-[#e4d5c0]',
    mark: 'MS',
    tags: ['Natural fibres', 'Uniform', 'Graduate'],
    flags: ['independent'],
  }),
  collection({
    name: 'Low Tide',
    slug: 'low-tide',
    house: 'Kaya Label',
    houseSlug: 'kaya-label',
    houseKind: 'Brand',
    category: 'Ready-to-Wear',
    season: 'Resort 2026',
    year: 2026,
    description:
      'Resort-ready separates in hand-loomed cotton and silk, cut for warm evenings and long days.',
    lookCount: 10,
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    mark: 'KL',
    tags: ['Resort', 'Hand-loomed cotton', 'Separates'],
  }),
  collection({
    name: 'Soft Utility',
    slug: 'soft-utility',
    house: 'Clara Bennett',
    houseSlug: 'clara-bennett',
    houseKind: 'Designer',
    category: 'Ready-to-Wear',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'Regenerative materials and timeless pattern-cutting in a quiet, considered wardrobe.',
    lookCount: 12,
    tone: 'from-[#4a5c4e] via-[#8ba086] to-[#dce0cb]',
    mark: 'CB',
    tags: ['Regenerative', 'Pattern-cutting', 'Wardrobe'],
    flags: ['independent'],
  }),
  collection({
    name: 'City Studies',
    slug: 'city-studies',
    house: 'Hana Kobayashi',
    houseSlug: 'hana-kobayashi',
    houseKind: 'Designer',
    category: 'Ready-to-Wear',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'Quiet silhouettes and precise construction, shaped by the city at dawn.',
    lookCount: 12,
    tone: 'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
    mark: 'HK',
    tags: ['Precision', 'Everyday', 'Tokyo'],
    flags: ['featured', 'verified', 'independent'],
  }),
  collection({
    name: 'Archival Study',
    slug: 'archival-study',
    house: 'Vela Studio',
    houseSlug: 'vela-studio',
    houseKind: 'Brand',
    collaborator: 'Amara Okafor',
    collaboratorSlug: 'amara-okafor',
    category: 'Ready-to-Wear',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      "A limited ready-to-wear capsule pairing Vela Studio's archival tailoring with Amara Okafor's material-led craft.",
    lookCount: 10,
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
    mark: 'VS',
    tags: ['Capsule', 'Tailoring', 'Hand-finished'],
    flags: ['featured', 'trending', 'verified', 'collaborative'],
  }),
  collection({
    name: 'Everyday Studies',
    slug: 'everyday-studies',
    house: 'Vela Studio',
    houseSlug: 'vela-studio',
    houseKind: 'Brand',
    category: 'Ready-to-Wear',
    season: 'Spring / Summer 2025',
    year: 2025,
    description:
      'An earlier chapter of washed cotton and summer wool — the everyday wardrobe, refined.',
    lookCount: 10,
    tone: 'from-[#b8a18a] to-[#e6d9ca]',
    mark: 'VS',
    tags: ['Archive', 'Wardrobe', 'Cotton'],
    flags: ['verified', 'archive'],
  }),
  collection({
    name: 'First Fittings',
    slug: 'first-fittings',
    house: 'Kaya Label',
    houseSlug: 'kaya-label',
    houseKind: 'Brand',
    category: 'Ready-to-Wear',
    season: 'Resort 2025',
    year: 2025,
    description:
      "The label's first resort fittings — hand-loomed cotton separates in warm, sun-washed tones.",
    lookCount: 9,
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    mark: 'KL',
    tags: ['Archive', 'Debut', 'Resort'],
    flags: ['archive'],
  }),

  /* ------------------------------ Menswear ----------------------------- */
  collection({
    name: 'After Hours',
    slug: 'after-hours',
    house: 'Nord Atelier',
    houseSlug: 'nord-atelier',
    houseKind: 'Brand',
    category: 'Menswear',
    season: 'Autumn / Winter 2025',
    year: 2025,
    description:
      'Evening tailoring in deep charcoals and textured wool for the modern city.',
    lookCount: 16,
    tone: 'from-[#4b4548] to-[#a48a78]',
    mark: 'NA',
    tags: ['Evening tailoring', 'Wool', 'Charcoal'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Midnight Tailoring',
    slug: 'midnight-tailoring',
    house: 'Kofi Mensah',
    houseSlug: 'kofi-mensah',
    houseKind: 'Designer',
    category: 'Menswear',
    season: 'Autumn / Winter 2025',
    year: 2025,
    description:
      'Modern tailoring with an ease that moves between heritage and the everyday, cut in deep midnight cloth.',
    lookCount: 9,
    tone: 'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
    mark: 'KM',
    tags: ['Tailoring', 'Midnight', 'Heritage'],
    flags: ['featured', 'verified', 'independent'],
  }),
  collection({
    name: 'Quiet Armour',
    slug: 'quiet-armour',
    house: 'Luca Ferrante',
    houseSlug: 'luca-ferrante',
    houseKind: 'Designer',
    category: 'Menswear',
    season: 'Student Debut 2026',
    year: 2026,
    description:
      'Deconstructed tailoring reworked into protective, softly structured layers for everyday rituals.',
    lookCount: 5,
    tone: 'from-[#414b52] via-[#7d8b93] to-[#d6d9d4]',
    mark: 'LF',
    tags: ['Deconstruction', 'Student', 'Layers'],
    flags: ['independent'],
  }),
  collection({
    name: 'City Tailoring',
    slug: 'city-tailoring',
    house: 'Arden & Vale',
    houseSlug: 'arden-and-vale',
    houseKind: 'Brand',
    category: 'Menswear',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'City tailoring built for movement and modern workdays, in wool suiting and textured linen.',
    lookCount: 13,
    tone: 'from-[#3c4654] via-[#7b8796] to-[#d5d9d8]',
    mark: 'AV',
    tags: ['Tailoring', 'Linen', 'Workwear'],
    flags: ['verified'],
  }),
  collection({
    name: 'Evening Tailoring',
    slug: 'evening-tailoring',
    house: 'Maison Lumière',
    houseSlug: 'maison-lumiere',
    houseKind: 'Brand',
    collaborator: 'Kofi Mensah',
    collaboratorSlug: 'kofi-mensah',
    category: 'Menswear',
    season: 'Festive 2026',
    year: 2026,
    description:
      'A tailored evening capsule bringing couture precision into modern menswear silhouettes.',
    lookCount: 8,
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
    mark: 'ML',
    tags: ['Capsule', 'Evening tailoring', 'Couture precision'],
    flags: ['trending', 'verified', 'collaborative'],
  }),
  collection({
    name: 'Proportion Studies',
    slug: 'proportion-studies',
    house: 'Nord Atelier',
    houseSlug: 'nord-atelier',
    houseKind: 'Brand',
    collaborator: 'Elias Laurent',
    collaboratorSlug: 'elias-laurent',
    category: 'Menswear',
    season: 'Autumn / Winter 2025',
    year: 2025,
    description:
      'Experimental tailoring for the next generation — proportion studies developed in Copenhagen.',
    lookCount: 9,
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
    mark: 'NA',
    tags: ['Experimental', 'Tailoring', 'Copenhagen'],
    flags: ['verified', 'collaborative'],
  }),
  collection({
    name: 'Bench Studies',
    slug: 'bench-studies',
    house: 'Nord Atelier',
    houseSlug: 'nord-atelier',
    houseKind: 'Brand',
    category: 'Menswear',
    season: 'Autumn / Winter 2024',
    year: 2024,
    description:
      'An archive release of tailoring experiments from the Copenhagen bench — cloth, cut and proportion.',
    lookCount: 11,
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
    mark: 'NA',
    tags: ['Archive', 'Bench', 'Tailoring'],
    flags: ['verified', 'archive'],
  }),

  /* --------------------------- Textile Design -------------------------- */
  collection({
    name: 'Heritage, Rewoven',
    slug: 'heritage-rewoven',
    house: 'Oja Collective',
    houseSlug: 'oja-collective',
    houseKind: 'Brand',
    category: 'Textile Design',
    season: 'Resort 2026',
    year: 2026,
    description:
      'Hand-loomed textiles and natural dyes reimagined in a contemporary resort wardrobe.',
    lookCount: 14,
    tone: 'from-[#68746a] to-[#c5b790]',
    mark: 'OC',
    tags: ['Hand-loomed', 'Natural dyes', 'Resort'],
    flags: ['featured', 'trending', 'verified'],
  }),
  collection({
    name: 'Heritage Weave',
    slug: 'heritage-weave',
    house: 'Nia Adeyemi',
    houseSlug: 'nia-adeyemi',
    houseKind: 'Designer',
    category: 'Textile Design',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'Living weaving traditions carried into a modern wardrobe through indigo dye and hand-loomed cloth.',
    lookCount: 18,
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    mark: 'NA',
    tags: ['Handwoven', 'Indigo', 'Natural dye'],
    flags: ['independent'],
  }),
  collection({
    name: 'Root & Thread',
    slug: 'root-and-thread',
    house: 'Imani Osei',
    houseSlug: 'imani-osei',
    houseKind: 'Designer',
    category: 'Textile Design',
    season: 'Student Debut 2026',
    year: 2026,
    description:
      'Six looks dyed with local roots and woven on hand looms — a first collection about belonging and touch.',
    lookCount: 6,
    tone: 'from-[#8a6a55] via-[#c7a98d] to-[#efe0cd]',
    mark: 'IO',
    tags: ['Natural dye', 'Handwoven', 'Student'],
    flags: ['independent'],
  }),
  collection({
    name: 'Circular Bloom',
    slug: 'circular-bloom',
    house: 'Freya Lindqvist',
    houseSlug: 'freya-lindqvist',
    houseKind: 'Designer',
    category: 'Textile Design',
    season: 'Graduate Collection 2025',
    year: 2025,
    description:
      'Plant-dyed knitwear built from a single recycled yarn system and finished with visible repair stitching.',
    lookCount: 6,
    tone: 'from-[#4f5a50] via-[#8d9a88] to-[#dde0cf]',
    mark: 'FL',
    tags: ['Circular', 'Plant-dyed', 'Knitwear'],
    flags: ['independent'],
  }),
  collection({
    name: 'Indigo Lines',
    slug: 'indigo-lines',
    house: 'Thabo Nkosi',
    houseSlug: 'thabo-nkosi',
    houseKind: 'Designer',
    category: 'Textile Design',
    season: 'Spring / Summer 2026',
    year: 2026,
    description:
      'Circular design and natural dyeing in indigo and undyed cotton, made to be kept and repaired.',
    lookCount: 12,
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
    mark: 'TN',
    tags: ['Indigo', 'Natural dye', 'Circular'],
    flags: ['verified', 'independent'],
  }),
  collection({
    name: 'Handwoven Series',
    slug: 'handwoven-series',
    house: 'Oja Collective',
    houseSlug: 'oja-collective',
    houseKind: 'Brand',
    collaborator: 'Nia Adeyemi',
    collaboratorSlug: 'nia-adeyemi',
    category: 'Textile Design',
    season: 'Resort 2026',
    year: 2026,
    description:
      'A handwoven textile series celebrating living traditions and responsible making in Lagos.',
    lookCount: 9,
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
    mark: 'OC',
    tags: ['Handwoven', 'Capsule', 'Responsible making'],
    flags: ['verified', 'collaborative'],
  }),
  collection({
    name: 'First Loom',
    slug: 'first-loom',
    house: 'Oja Collective',
    houseSlug: 'oja-collective',
    houseKind: 'Brand',
    category: 'Textile Design',
    season: 'Resort 2025',
    year: 2025,
    description:
      'The first loom studies from Lagos — hand-woven cloth in natural dyes and raw selvedge.',
    lookCount: 10,
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
    mark: 'OC',
    tags: ['Archive', 'Handloom', 'Debut'],
    flags: ['verified', 'archive'],
  }),
];

export const COLLECTION_CATEGORY_DESCRIPTIONS: Record<
  CollectionCategory,
  string
> = {
  Couture: 'Hand-finished, made-to-measure pieces built around the individual.',
  Bridal: 'Ceremonial and wedding design with a contemporary signature.',
  'Luxury Pret': 'Elevated occasion and everyday dressing in limited runs.',
  'Ready-to-Wear': 'Collections designed for the rhythm of everyday life.',
  Menswear: 'Tailoring and modern silhouettes with a distinct house signature.',
  'Textile Design':
    'Material-led collections rooted in handwork and tradition.',
};

export function collectionCategoryHref(category: CollectionCategory) {
  return `/collections?category=${encodeURIComponent(category)}#all-collections`;
}

export function formatCollectionHouse(collection: DirectoryCollection) {
  return collection.collaborator
    ? `${collection.house} × ${collection.collaborator}`
    : collection.house;
}

export function collectionHouseHref(collection: DirectoryCollection) {
  return collection.houseKind === 'Brand'
    ? `/brands/${collection.houseSlug}`
    : `/designers/${collection.houseSlug}`;
}

export function getCollectionBySlug(slug: string): DirectoryCollection | null {
  return (
    COLLECTION_DIRECTORY.find((collection) => collection.slug === slug) ?? null
  );
}

export interface CollectionCategorySummary {
  category: CollectionCategory;
  description: string;
  count: number;
  href: string;
}

export const COLLECTION_CATEGORY_SUMMARIES: readonly CollectionCategorySummary[] =
  COLLECTION_CATEGORIES.map((category) => ({
    category,
    description: COLLECTION_CATEGORY_DESCRIPTIONS[category],
    count: COLLECTION_DIRECTORY.filter(
      (collection) => collection.category === category,
    ).length,
    href: collectionCategoryHref(category),
  }));

/* -------------------------------------------------------------------------- */
/* Derived showcases                                                          */
/* -------------------------------------------------------------------------- */

function byNewest(a: DirectoryCollection, b: DirectoryCollection) {
  return (
    b.year - a.year || b.lookCount - a.lookCount || a.name.localeCompare(b.name)
  );
}

function nonArchivedByCategory(
  category: CollectionCategory,
): readonly DirectoryCollection[] {
  return COLLECTION_DIRECTORY.filter(
    (collection) => collection.category === category && !collection.archive,
  ).sort(byNewest);
}

export const FEATURED_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter((collection) => collection.featured);

export const LATEST_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter((collection) => !collection.archive)
    .sort(byNewest)
    .slice(0, 6);

export const TRENDING_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter(
    (collection) => collection.trending && !collection.archive,
  ).sort(byNewest);

export const SEASONAL_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter(
    (collection) =>
      !collection.archive &&
      (collection.season === 'Spring / Summer 2026' ||
        collection.season === 'Resort 2026'),
  )
    .sort(byNewest)
    .slice(0, 6);

export const COUTURE_COLLECTIONS = nonArchivedByCategory('Couture');
export const BRIDAL_COLLECTIONS = nonArchivedByCategory('Bridal');
export const LUXURY_PRET_COLLECTIONS = nonArchivedByCategory('Luxury Pret');
export const READY_TO_WEAR_COLLECTIONS = nonArchivedByCategory('Ready-to-Wear');
export const MENSWEAR_COLLECTIONS = nonArchivedByCategory('Menswear');
export const TEXTILE_DESIGN_COLLECTIONS =
  nonArchivedByCategory('Textile Design');

export const INDEPENDENT_DESIGNER_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter(
    (collection) => collection.independent && !collection.archive,
  )
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        Number(b.trending) - Number(a.trending) ||
        a.name.localeCompare(b.name),
    )
    .slice(0, 6);

export const COLLABORATIVE_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter((collection) => collection.collaborative);

export const ARCHIVE_COLLECTIONS: readonly DirectoryCollection[] =
  COLLECTION_DIRECTORY.filter((collection) => collection.archive).sort(
    byNewest,
  );

/* -------------------------------------------------------------------------- */
/* Search, filters and sorting                                                */
/* -------------------------------------------------------------------------- */

export const COLLECTION_SORT_OPTIONS = [
  { value: 'featured', label: 'Featured first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'newest', label: 'Newest first' },
  { value: 'looks', label: 'Most looks' },
] as const;

export type CollectionSort = (typeof COLLECTION_SORT_OPTIONS)[number]['value'];

export interface CollectionFilters {
  query: string;
  category: 'All' | CollectionCategory;
  season: 'All' | CollectionSeason;
  verifiedOnly: boolean;
  independentOnly: boolean;
  sort: CollectionSort;
}

export const DEFAULT_COLLECTION_FILTERS: CollectionFilters = {
  query: '',
  category: 'All',
  season: 'All',
  verifiedOnly: false,
  independentOnly: false,
  sort: 'featured',
};

export function filterAndSortCollections(
  collections: readonly DirectoryCollection[],
  filters: CollectionFilters,
): DirectoryCollection[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = collections.filter((collection) => {
    if (
      filters.category !== 'All' &&
      collection.category !== filters.category
    ) {
      return false;
    }
    if (filters.season !== 'All' && collection.season !== filters.season) {
      return false;
    }
    if (filters.verifiedOnly && !collection.verified) return false;
    if (filters.independentOnly && !collection.independent) return false;
    if (!query) return true;

    return [
      collection.name,
      collection.house,
      collection.collaborator ?? '',
      collection.category,
      collection.season,
      collection.description,
      ...collection.tags,
    ].some((field) => field.toLowerCase().includes(query));
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return byNewest(a, b);
      case 'looks':
        return b.lookCount - a.lookCount || a.name.localeCompare(b.name);
      case 'featured':
      default:
        return Number(b.featured) - Number(a.featured) || byNewest(a, b);
    }
  });
}
