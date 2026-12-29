import { getBrandProfile } from './brandProfiles';
import { BRAND_DIRECTORY, type DirectoryBrand } from './brands';
import {
  COLLECTION_DIRECTORY,
  collectionCategoryHref,
  collectionHouseHref,
  formatCollectionHouse,
  type CollectionCategory,
  type CollectionHouseKind,
  type DirectoryCollection,
} from './collections';
import { getDesignerProfile } from './designerProfiles';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';

export interface CollectionHouseIdentity {
  name: string;
  slug: string;
  kind: CollectionHouseKind;
  href: string;
  mark: string;
  tone: string;
  tagline: string;
  city: string;
  country: string;
  verified: boolean;
  since: number;
  label: string;
  collaborationNote: string | null;
}

export interface CollectionLeadDesigner {
  name: string;
  slug: string;
  href: string;
  role: string;
  mark: string;
  tone: string;
  verified: boolean;
  city: string;
  country: string;
  specialisation: string;
  bio: string;
}

export interface CollectionStory {
  paragraphs: readonly string[];
  quote: string;
}

export interface CollectionInspirationNote {
  label: string;
  value: string;
}

export interface CollectionInspiration {
  concept: string;
  statement: string;
  notes: readonly CollectionInspirationNote[];
  keywords: readonly string[];
}

export interface CollectionLook {
  number: string;
  title: string;
  description: string;
  fabric: string;
  finish: string;
  tone: string;
}

export interface CollectionCreation {
  name: string;
  slug: string;
  type: string;
  description: string;
  materials: string;
  edition: string;
  tone: string;
  passportId: string;
}

export interface CollectionMaterial {
  name: string;
  role: string;
  note: string;
  tone: string;
}

export interface CollectionCraftStep {
  step: string;
  title: string;
  description: string;
}

export interface CollectionCredit {
  role: string;
  name: string;
  href: string;
  note: string;
}

export interface CollectionContributor {
  name: string;
  role: string;
  craft: string;
  initials: string;
  tone: string;
}

export interface CollectionPassport {
  id: string;
  piece: string;
  collection: string;
  issued: string;
  status: string;
}

export interface CollectionBehindScenes {
  title: string;
  stage: string;
  description: string;
  medium: string;
  tone: string;
}

export interface CollectionCampaignShot {
  number: string;
  title: string;
  caption: string;
  format: string;
  tone: string;
}

export interface CollectionCampaign {
  theme: string;
  photographer: string;
  stylist: string;
  location: string;
  summary: string;
  shots: readonly CollectionCampaignShot[];
}

export interface CollectionFilm {
  title: string;
  category: string;
  duration: string;
  description: string;
}

export interface CollectionEditorialFeature {
  type: string;
  title: string;
  description: string;
  slug: string;
  date: string;
}

export interface CollectionShareLink {
  label: string;
  href: string;
}

export interface CollectionProfile extends DirectoryCollection {
  houseIdentity: CollectionHouseIdentity;
  leadDesigner: CollectionLeadDesigner;
  story: CollectionStory;
  inspiration: CollectionInspiration;
  lookbook: readonly CollectionLook[];
  creations: readonly CollectionCreation[];
  materials: readonly CollectionMaterial[];
  craftSteps: readonly CollectionCraftStep[];
  credits: readonly CollectionCredit[];
  contributors: readonly CollectionContributor[];
  passports: readonly CollectionPassport[];
  behindScenes: readonly CollectionBehindScenes[];
  campaign: CollectionCampaign;
  nameStory: string;
  seasonNote: string;
  films: readonly CollectionFilm[];
  editorial: readonly CollectionEditorialFeature[];
  website: string;
  shareUrl: string;
  shareLinks: readonly CollectionShareLink[];
}

interface CollectionVoice {
  silhouettes: string;
  materials: readonly [string, string, string];
  finishes: readonly [string, string, string];
  craft: string;
  palette: string;
  concept: string;
  startingPoint: string;
  mood: string;
  inspiration: readonly [string, string];
  keywords: readonly string[];
  story: readonly [string, string];
  quote: string;
  lookTitles: readonly [string, string, string, string, string, string];
  signatures: readonly [string, string, string];
  creationTypes: readonly [string, string, string];
  edition: string;
}

const COLLECTION_VOICES: Record<CollectionCategory, CollectionVoice> = {
  Couture: {
    silhouettes:
      'Sculpted columns, sweeping trains and hand-finished evening forms.',
    materials: [
      'Hand-finished silk',
      'Structured crinoline',
      'Antique gold thread',
    ],
    finishes: ['Hand-rolled hem', 'Hand-embroidered motif', 'Boned corsetry'],
    craft: 'hand finishing and surface embellishment',
    palette: 'Ivory, oxblood and warm antique gold.',
    concept: 'Light and movement, held still in cloth.',
    startingPoint: 'Cathedral light at late afternoon',
    mood: 'Ceremonial, quiet and deliberately slow.',
    inspiration: [
      'The collection began with a single photograph of light falling across stone: a study in contrast that guided every silhouette.',
      'Architectural pleating and long, clean lines carry that light through the line-up, while hand embroidery adds depth only up close.',
    ],
    keywords: ['Light', 'Sculpture', 'Handwork', 'Ceremony'],
    story: [
      'Each piece was developed over months of toile fittings, with the atelier refining proportion until the silhouette sat exactly right.',
      'Hand finishing runs through every look, from rolled hems to embroidered motifs stitched slowly, one thread at a time.',
    ],
    quote: 'Light is the first material: everything else follows.',
    lookTitles: [
      'Opening Column',
      'Gilded Cape',
      'Nocturne Tail',
      'Sculpted Bodice',
      'Shadow Drape',
      'Closing Veil',
    ],
    signatures: [
      'The Cathedral Column',
      'Gilded Shoulder Cape',
      'Heirloom Train',
    ],
    creationTypes: ['Evening gown', 'Ceremonial cape', 'Train study'],
    edition: 'Made to measure',
  },
  Bridal: {
    silhouettes:
      'Luminous veils, delicate corsetry and graceful floor-length lines.',
    materials: ['Hand-embroidered tulle', 'Tissue silk', 'Pearl detailing'],
    finishes: [
      'Hand-appliqué lace',
      'Silk-covered buttons',
      'Hand-stitched hem',
    ],
    craft: 'lace appliqué and hand-stitched finishing',
    palette: 'Champagne, blush ivory and soft rose gold.',
    concept: 'The quiet architecture of a promise.',
    startingPoint: 'A veil caught in the wind',
    mood: 'Luminous, tender and composed.',
    inspiration: [
      'The starting point was a single veil moving in the wind: light fabric that keeps its shape only in motion.',
      'Corsetry and tulle are worked together so structure disappears into softness, with pearl and lace details placed by hand.',
    ],
    keywords: ['Veil', 'Pearl', 'Tulle', 'Vow'],
    story: [
      'Every silhouette begins with a toile made to the wearer’s measure, then refined through fittings until nothing pulls or pinches.',
      'Lace is appliquéd by hand and each hem is rolled and stitched slowly, so the dress feels light on the day and keeps well beyond it.',
    ],
    quote:
      'A wedding dress should carry the person wearing it, not the other way around.',
    lookTitles: [
      'First Veil',
      'Pearl Corset',
      'Tulle Cloud',
      'Soft Column',
      'Lace Appliqué',
      'Closing Vow',
    ],
    signatures: ['The First Veil', 'Pearl Corset Gown', 'Blush Tulle Train'],
    creationTypes: ['Bridal gown', 'Bridal veil', 'Ceremonial tulle'],
    edition: 'Made to measure',
  },
  'Luxury Pret': {
    silhouettes:
      'Floor-skimming kaftans, refined separates and richly detailed silhouettes.',
    materials: ['Hand-loomed silk', 'Fluid georgette', 'Zardozi embroidery'],
    finishes: ['Zardozi handwork', 'Rolled edge finish', 'Hand embroidery'],
    craft: 'zardozi handwork and fine edge finishing',
    palette: 'Emerald, deep burgundy and muted gold.',
    concept: 'Everyday luxury with a sense of occasion.',
    startingPoint: 'The shimmer of evening light on water',
    mood: 'Festive, fluid and effortless.',
    inspiration: [
      'The collection draws on the way evening light moves on water: colour layered over colour with a quiet shimmer.',
      'Fluid georgette carries zardozi motifs placed by hand at the shoulder, cuff and hem, balancing richness with ease.',
    ],
    keywords: ['Zardozi', 'Drape', 'Festive', 'Gold'],
    story: [
      'Silhouettes were kept light and fluid so embroidery feels effortless to wear, tested through movement before cutting.',
      'Each drop is produced in small runs, with artisan partners credited for every embroidered panel.',
    ],
    quote:
      'Everyday luxury should feel effortless: craft you reach for again and again.',
    lookTitles: [
      'Emerald Kaftan',
      'Gold Zardozi Tunic',
      'Burgundy Drape',
      'Festive Separates',
      'Muted Gold Slip',
      'Closing Noir',
    ],
    signatures: [
      'Gold Thread Kaftan',
      'Emerald Drape Set',
      'Zardozi Evening Tunic',
    ],
    creationTypes: ['Kaftan', 'Festive separates', 'Evening tunic'],
    edition: 'Limited run',
  },
  'Ready-to-Wear': {
    silhouettes:
      'Relaxed tailoring, considered proportions and quietly architectural layers.',
    materials: ['Washed cotton', 'Summer wool', 'Recycled silk blends'],
    finishes: ['Washed finish', 'Bound seam', 'Clean topstitch'],
    craft: 'pattern cutting and soft tailoring',
    palette: 'Stone, ink and muted olive.',
    concept: 'A wardrobe built for the rhythm of real life.',
    startingPoint: 'The first morning light in an empty studio',
    mood: 'Quiet, composed and lived-in.',
    inspiration: [
      'The collection starts from a simple question: what does a modern wardrobe actually need? The answer shaped every piece.',
      'Workwear proportions are softened with washed cloth and clean lines, so each look layers easily across seasons.',
    ],
    keywords: ['Everyday', 'Tailoring', 'Softness', 'Structure'],
    story: [
      'Patterns are developed in-house and tested through fittings, balancing structure with an easy, lived-in hand.',
      'Fabric studies come first, covering weight, wash and drape, before a single garment is cut in the studio.',
    ],
    quote:
      'Good design belongs in real life: clothes worn often and remembered for how they feel.',
    lookTitles: [
      'The Everyday Coat',
      'Washed Silk Shirt',
      'Soft Structure Trouser',
      'Studio Blazer',
      'Layered Knit',
      'Closing Slip',
    ],
    signatures: [
      'The Everyday Coat',
      'Washed Silk Shirt',
      'Soft Structure Trouser',
    ],
    creationTypes: ['Outerwear', 'Shirt', 'Trouser'],
    edition: 'Ready to wear',
  },
  Menswear: {
    silhouettes:
      'Modern tailoring, eased shoulders and confident, clean lines.',
    materials: ['Wool suiting', 'Textured linen', 'Hand-finished leather'],
    finishes: ['Canvas front', 'Hand-padded lapel', 'Pick-stitched edge'],
    craft: 'canvassing, pressing and hand finishing',
    palette: 'Charcoal, sand and deep forest green.',
    concept: 'Tailoring as a conversation between structure and ease.',
    startingPoint: 'The line of a bench-cut shoulder',
    mood: 'Assured, modern and understated.',
    inspiration: [
      'The collection was shaped around a single tailoring detail: the line of a shoulder cut away from the body.',
      'Eased construction and lighter canvases carry that idea into every jacket, with cloth chosen for movement and drape.',
    ],
    keywords: ['Tailoring', 'Ease', 'Structure', 'Cloth'],
    story: [
      'Built around a tailoring bench, the collection moves traditional construction toward a lighter, more contemporary ease.',
      'Each jacket is cut, canvassed and pressed slowly, with fittings used to refine balance and proportion.',
    ],
    quote:
      'Tailoring is a conversation between structure and ease: confidence without noise.',
    lookTitles: [
      'The Unstructured Jacket',
      'Ease Suit',
      'Overcoat Study',
      'Pleated Trouser',
      'Evening Blazer',
      'Closing Coat',
    ],
    signatures: ['The Unstructured Jacket', 'Ease Suit', 'Midnight Overcoat'],
    creationTypes: ['Jacket', 'Suit', 'Overcoat'],
    edition: 'Made in small runs',
  },
  'Textile Design': {
    silhouettes:
      'Hand-woven drapes, tactile layers and sculptural proportions.',
    materials: ['Indigo-dyed cotton', 'Hand-loomed cloth', 'Natural fibres'],
    finishes: ['Natural dye bath', 'Hand-knotted fringe', 'Loom-finished edge'],
    craft: 'hand weaving, natural dyeing and finishing',
    palette: 'Indigo, terracotta and raw unbleached cream.',
    concept: 'Every thread carries a story.',
    startingPoint: 'A single loom and a bundle of raw cotton',
    mood: 'Earthy, tactile and deeply human.',
    inspiration: [
      'The collection began at the loom: a study of plain weave, natural dye and the quiet rhythm of the shuttle.',
      'Undyed cotton and indigo are worked together in panels and drapes, letting the hand of the maker stay visible.',
    ],
    keywords: ['Loom', 'Indigo', 'Natural dye', 'Thread'],
    story: [
      'Each textile is woven on hand looms in small runs, with natural dyes prepared and tested across successive baths.',
      'Patterns follow the loom rather than forcing it, so selvedges, fringes and irregularities remain part of the design.',
    ],
    quote:
      'Every thread carries a story: design should honour the hands behind the cloth.',
    lookTitles: [
      'Raw Selvedge Drape',
      'Indigo Wrap',
      'Loom-Stitched Tunic',
      'Terracotta Panel',
      'Natural Fringe',
      'Closing Cloth',
    ],
    signatures: ['Loom-Stitched Tunic', 'Indigo Drape', 'Raw Selvedge Wrap'],
    creationTypes: ['Woven drape', 'Tunic', 'Textile panel'],
    edition: 'Numbered edition',
  },
};

const STUDIO_TONES = [
  'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
  'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
  'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
] as const;

const CONTRIBUTOR_NAMES = [
  'Ifeoma Nwosu',
  'Matteo Ricci',
  'Leila Haddad',
  'Jonas Berg',
  'Yuki Tanaka',
  'Sofia Alvarez',
  'Noor Rahman',
  'Dario Conti',
] as const;

const CONTRIBUTOR_ROLES = [
  { role: 'Fashion Stylist', craft: 'Look styling and campaign direction' },
  {
    role: 'Campaign Photographer',
    craft: 'Editorial and lookbook photography',
  },
  {
    role: 'Makeup Artist',
    craft: 'Beauty direction and backstage artistry',
  },
  {
    role: 'Textile Artisan',
    craft: 'Hand finishing and surface embellishment',
  },
] as const;

const MATERIAL_ROLES = [
  'Primary cloth',
  'Structure & volume',
  'Surface & finish',
] as const;

const PASSPORT_ISSUED_DAYS = ['12 Jan', '04 Sep', '21 May'] as const;

const DESIGNER_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
];

const FALLBACK_DESIGNER: DirectoryDesigner = DESIGNER_DIRECTORY[0];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function studioTone(step: number, fallback: string) {
  return (
    STUDIO_TONES[
      ((step % STUDIO_TONES.length) + STUDIO_TONES.length) % STUDIO_TONES.length
    ] ?? fallback
  );
}

function findDesigner(slug: string | undefined): DirectoryDesigner | null {
  if (!slug) return null;
  return DESIGNER_POOL.find((designer) => designer.slug === slug) ?? null;
}

function findBrand(slug: string): DirectoryBrand | null {
  return BRAND_DIRECTORY.find((brand) => brand.slug === slug) ?? null;
}

function collectionPassportId(
  collection: DirectoryCollection,
  index: number,
  offset: number,
) {
  const seed = 1000 + index * 10 + offset;
  return `ADZ-${collection.year}-${String(seed).padStart(4, '0')}`;
}

function buildHouseIdentity(
  collection: DirectoryCollection,
  brand: DirectoryBrand | null,
  designerHouse: DirectoryDesigner | null,
): CollectionHouseIdentity {
  return {
    name: collection.house,
    slug: collection.houseSlug,
    kind: collection.houseKind,
    href: collectionHouseHref(collection),
    mark: brand?.mark ?? designerHouse?.mark ?? collection.mark,
    tone: brand?.tone ?? designerHouse?.tone ?? collection.tone,
    tagline: brand?.tagline ?? designerHouse?.tagline ?? collection.description,
    city: brand?.city ?? designerHouse?.city ?? '',
    country: brand?.country ?? designerHouse?.country ?? '',
    verified: brand?.verified ?? designerHouse?.verified ?? collection.verified,
    since: brand?.foundedYear ?? designerHouse?.joinedYear ?? collection.year,
    label:
      collection.houseKind === 'Brand'
        ? 'Fashion House'
        : 'Independent Design Studio',
    collaborationNote: collection.collaborator
      ? formatCollectionHouse(collection)
      : null,
  };
}

function buildLeadDesigner(
  collection: DirectoryCollection,
  house: CollectionHouseIdentity,
  brand: DirectoryBrand | null,
  designerHouse: DirectoryDesigner | null,
): CollectionLeadDesigner {
  if (collection.collaborator && collection.collaboratorSlug) {
    const designer = findDesigner(collection.collaboratorSlug);
    const designerProfile = getDesignerProfile(collection.collaboratorSlug);

    return {
      name: collection.collaborator,
      slug: collection.collaboratorSlug,
      href: `/designers/${collection.collaboratorSlug}`,
      role: 'Collaborating Designer',
      mark: designer?.mark ?? initialsOf(collection.collaborator),
      tone: designer?.tone ?? house.tone,
      verified: designer?.verified ?? collection.verified,
      city: designer?.city ?? house.city,
      country: designer?.country ?? house.country,
      specialisation: designer?.specialisation ?? collection.category,
      bio:
        designerProfile?.bio[0] ??
        `${collection.collaborator} is a ${designer?.specialisation.toLowerCase() ?? 'fashion'} designer collaborating with ${collection.house} on ${collection.name}.`,
    };
  }

  if (collection.houseKind === 'Brand') {
    const brandProfile = getBrandProfile(collection.houseSlug);
    const director = brandProfile?.creativeDirector;
    const slug = director?.slug ?? collection.houseSlug;
    const designer = findDesigner(slug);

    return {
      name: director?.name ?? collection.house,
      slug,
      href: `/designers/${slug}`,
      role: 'Creative Director',
      mark: director?.mark ?? designer?.mark ?? house.mark,
      tone: director?.tone ?? designer?.tone ?? house.tone,
      verified: director?.verified ?? designer?.verified ?? collection.verified,
      city: designer?.city ?? brand?.city ?? house.city,
      country: designer?.country ?? brand?.country ?? house.country,
      specialisation:
        director?.specialisation ??
        designer?.specialisation ??
        collection.category,
      bio:
        director?.bio ??
        `Creative direction at ${collection.house} is led by ${director?.name ?? collection.house}.`,
    };
  }

  const designerProfile = getDesignerProfile(collection.houseSlug);
  const designer = designerHouse;

  return {
    name: collection.house,
    slug: collection.houseSlug,
    href: `/designers/${collection.houseSlug}`,
    role: 'Founder & Lead Designer',
    mark: designer?.mark ?? house.mark,
    tone: designer?.tone ?? house.tone,
    verified: designer?.verified ?? collection.verified,
    city: designer?.city ?? house.city,
    country: designer?.country ?? house.country,
    specialisation: designer?.specialisation ?? collection.category,
    bio:
      designerProfile?.bio[0] ??
      `${collection.house} is an independent ${designer?.specialisation.toLowerCase() ?? 'fashion'} designer based in ${house.city}, ${house.country}.`,
  };
}

function pickCreditDesigners(
  seed: number,
  excludeSlug: string,
): readonly [DirectoryDesigner, DirectoryDesigner] {
  const pool = DESIGNER_POOL.filter(
    (designer) => designer.slug !== excludeSlug,
  );
  const size = pool.length;
  if (size === 0) return [FALLBACK_DESIGNER, FALLBACK_DESIGNER];

  const firstIndex = ((seed % size) + size) % size;
  const secondIndex = (firstIndex + 4) % size;
  const first = pool[firstIndex] ?? FALLBACK_DESIGNER;
  const second = pool[secondIndex] ?? FALLBACK_DESIGNER;
  return [first, second];
}

function buildCollectionProfile(
  collection: DirectoryCollection,
  index: number,
): CollectionProfile {
  const voice = COLLECTION_VOICES[collection.category];
  const brand =
    collection.houseKind === 'Brand' ? findBrand(collection.houseSlug) : null;
  const designerHouse =
    collection.houseKind === 'Designer'
      ? findDesigner(collection.houseSlug)
      : null;
  const house = buildHouseIdentity(collection, brand, designerHouse);
  const leadDesigner = buildLeadDesigner(
    collection,
    house,
    brand,
    designerHouse,
  );

  const paletteLead = voice.palette.split(',')[0]?.toLowerCase() ?? 'signature';
  const moodLead = voice.mood.toLowerCase().replace(/\.$/, '');
  const silhouetteLead = voice.silhouettes.toLowerCase().replace(/\.$/, '');

  const passports: CollectionPassport[] = voice.signatures.map(
    (piece, passportIndex) => ({
      id: collectionPassportId(collection, index, passportIndex),
      piece,
      collection: collection.name,
      issued: `${PASSPORT_ISSUED_DAYS[passportIndex % PASSPORT_ISSUED_DAYS.length] ?? PASSPORT_ISSUED_DAYS[0]} ${collection.year}`,
      status: collection.verified ? 'Verified' : 'In review',
    }),
  );

  const creations: CollectionCreation[] = voice.signatures.map(
    (name, creationIndex) => ({
      name,
      slug: `${collection.slug}-${slugify(name)}`,
      type:
        voice.creationTypes[creationIndex % voice.creationTypes.length] ??
        voice.creationTypes[0],
      description: `${name} carries ${collection.name}’s ${paletteLead} palette through a ${silhouetteLead} line.`,
      materials: `${voice.materials[creationIndex % voice.materials.length] ?? voice.materials[0]} with ${(voice.finishes[creationIndex % voice.finishes.length] ?? voice.finishes[0]).toLowerCase()}`,
      edition: voice.edition,
      tone:
        creationIndex === 0
          ? collection.tone
          : studioTone(index + creationIndex + 1, collection.tone),
      passportId: collectionPassportId(collection, index, creationIndex),
    }),
  );

  const lookbook: CollectionLook[] = Array.from(
    { length: Math.min(collection.lookCount, 6) },
    (_, lookIndex) => {
      const finish =
        voice.finishes[lookIndex % voice.finishes.length] ?? voice.finishes[0];
      return {
        number: String(lookIndex + 1).padStart(2, '0'),
        title:
          voice.lookTitles[lookIndex % voice.lookTitles.length] ??
          `${collection.name} Look ${lookIndex + 1}`,
        description: `Look ${lookIndex + 1} explores ${finish.toLowerCase()} across a ${voice.silhouettes.split(',')[0]?.toLowerCase() ?? 'refined'} silhouette, drawn from ${voice.startingPoint.toLowerCase()}.`,
        fabric:
          voice.materials[lookIndex % voice.materials.length] ??
          voice.materials[0],
        finish,
        tone:
          lookIndex === 0
            ? collection.tone
            : studioTone(index + lookIndex, collection.tone),
      };
    },
  );

  const materials: CollectionMaterial[] = voice.materials.map(
    (name, materialIndex) => ({
      name,
      role: MATERIAL_ROLES[materialIndex] ?? MATERIAL_ROLES[0],
      note:
        materialIndex === 0
          ? `${name} leads the line-up, chosen for a ${moodLead} hand and a ${paletteLead} palette.`
          : materialIndex === 1
            ? `${name} gives the silhouettes their shape, built up through toile fittings in the ${house.city} atelier.`
            : `${name} finishes every look: ${(voice.finishes[0] ?? '').toLowerCase()} and other details applied by hand.`,
      tone:
        materialIndex === 0
          ? collection.tone
          : studioTone(index + materialIndex + 2, collection.tone),
    }),
  );

  const craftSteps: CollectionCraftStep[] = [
    {
      step: '01',
      title: 'Concept & research',
      description: `${voice.startingPoint} became the starting point for ${collection.name}; sketches and swatches were gathered before a single pattern was cut.`,
    },
    {
      step: '02',
      title: 'Pattern & toile',
      description:
        'Patterns were developed in-house and tested in toile, with fittings refining proportion, balance and movement.',
    },
    {
      step: '03',
      title: 'Cutting & construction',
      description: `${voice.materials[0]} is cut by hand and built slowly, with ${(voice.finishes[0] ?? '').toLowerCase()} guiding the construction.`,
    },
    {
      step: '04',
      title: 'Finishing & fittings',
      description: `Final fittings and hand finishes, including ${voice.craft}, complete each look in the ${house.city} atelier.`,
    },
  ];

  const creditDesigners = pickCreditDesigners(index * 5 + 3, leadDesigner.slug);
  const credits: CollectionCredit[] = [
    {
      role: 'Lead Designer',
      name: leadDesigner.name,
      href: leadDesigner.href,
      note: `${leadDesigner.role} · ${leadDesigner.specialisation}`,
    },
    {
      role: 'Pattern & Construction',
      name: creditDesigners[0].name,
      href: `/designers/${creditDesigners[0].slug}`,
      note: `${creditDesigners[0].specialisation} · ${creditDesigners[0].city}`,
    },
    {
      role: 'Textile & Surface',
      name: creditDesigners[1].name,
      href: `/designers/${creditDesigners[1].slug}`,
      note: `${creditDesigners[1].specialisation} · ${creditDesigners[1].city}`,
    },
    {
      role: 'Atelier & Production',
      name: `${house.name} Atelier`,
      href: house.href,
      note: `${house.city}, ${house.country}`,
    },
  ];

  const contributors: CollectionContributor[] = CONTRIBUTOR_ROLES.map(
    (entry, contributorIndex) => {
      const name =
        CONTRIBUTOR_NAMES[
          (index * 3 + contributorIndex) % CONTRIBUTOR_NAMES.length
        ] ?? CONTRIBUTOR_NAMES[0];
      return {
        name,
        role: entry.role,
        craft: entry.craft,
        initials: initialsOf(name),
        tone: studioTone(index + contributorIndex, collection.tone),
      };
    },
  );

  const campaignPhotographer =
    contributors.find((entry) => entry.role === 'Campaign Photographer')
      ?.name ?? CONTRIBUTOR_NAMES[1];
  const campaignStylist =
    contributors.find((entry) => entry.role === 'Fashion Stylist')?.name ??
    CONTRIBUTOR_NAMES[0];
  const campaignFormats = ['Landscape', 'Still life', 'Contact sheet'] as const;
  const campaignShots: CollectionCampaignShot[] = [
    {
      number: '01',
      title: `${collection.name} · Campaign Key Visual`,
      caption: `${campaignPhotographer} frames ${collection.name} around ${voice.startingPoint.toLowerCase()}, with styling led by ${campaignStylist}.`,
      format: 'Portrait',
      tone: collection.tone,
    },
    ...voice.signatures.map((piece, shotIndex) => ({
      number: String(shotIndex + 2).padStart(2, '0'),
      title: `${piece} on location`,
      caption: `A ${(campaignFormats[shotIndex] ?? 'Portrait').toLowerCase()} study of ${piece}, shot in ${house.city} for the ${collection.season} campaign.`,
      format: campaignFormats[shotIndex] ?? 'Portrait',
      tone: studioTone(index + shotIndex + 3, collection.tone),
    })),
  ];
  const conceptLine = voice.concept.replace(/\.$/, '').toLowerCase();
  const campaign: CollectionCampaign = {
    theme: `${voice.mood} Framed around ${voice.startingPoint.toLowerCase()}.`,
    photographer: campaignPhotographer,
    stylist: campaignStylist,
    location: house.country ? `${house.city}, ${house.country}` : house.city,
    summary: `Campaign photography for ${collection.name}, shot in ${house.city} and built around the concept that shaped the collection: ${conceptLine}.`,
    shots: campaignShots,
  };
  const nameStory = `${collection.name} takes its name from ${voice.startingPoint.toLowerCase()}: the starting point that guided the ${collection.category.toLowerCase()} line-up for ${collection.season}.`;
  const seasonNote = `${collection.name} was released by ${house.name} for ${collection.season} in ${collection.year}, presented as ${collection.archive ? 'a released archive chapter' : 'a current collection'} with ${collection.lookCount} looks.`;

  const behindScenes: CollectionBehindScenes[] = [
    {
      title: `Inside the ${house.name} studio`,
      stage: 'Studio diary',
      description: `Sketches, cloth swatches and quiet mornings in ${house.city} as ${collection.name} took shape.`,
      medium: 'Photo diary',
      tone: collection.tone,
    },
    {
      title: 'Pattern room notes',
      stage: 'Work in progress',
      description: `Toiles, chalk lines and fittings: the slow work of getting ${voice.concept.toLowerCase()} right.`,
      medium: 'Archive prints',
      tone: studioTone(index + 2, collection.tone),
    },
    {
      title: 'Final fittings',
      stage: 'Before the reveal',
      description: `The last adjustments before the ${collection.season} line-up was photographed look by look.`,
      medium: 'Contact sheet',
      tone: studioTone(index + 4, collection.tone),
    },
  ];

  const films: CollectionFilm[] = [
    {
      title: `${collection.name} · ${collection.season} Campaign Film`,
      category: 'Campaign film',
      duration: '02:18',
      description: `The campaign film for ${collection.name}, shot on location in ${house.city} and built around the mood of the collection: ${moodLead}.`,
    },
    {
      title: `Inside the Atelier: The Making of ${collection.name}`,
      category: 'Behind the scenes',
      duration: '05:36',
      description: `From first sketch to final fitting: a quiet look inside the ${house.city} atelier and the hands behind ${collection.name}.`,
    },
  ];

  const editorial: CollectionEditorialFeature[] = [
    {
      type: 'Collection story',
      title: `Inside ${collection.name}: the making of a collection`,
      description: `How ${house.name} turned ${voice.concept.toLowerCase()} into ${collection.lookCount} looks for ${collection.season}.`,
      slug: `${collection.slug}-story`,
      date: '14 Feb 2026',
    },
    {
      type: 'Interview',
      title: `A conversation with ${leadDesigner.name}`,
      description: `${leadDesigner.name} on ${collection.name}, ${voice.startingPoint.toLowerCase()} and the ideas behind the season.`,
      slug: `${collection.slug}-interview`,
      date: '08 Jan 2026',
    },
    {
      type: 'Lookbook feature',
      title: `${collection.name} up close`,
      description: `A close reading of the ${collection.season} line-up: silhouette notes, materials and the credits behind every look.`,
      slug: `${collection.slug}-lookbook`,
      date: '21 Nov 2025',
    },
  ];

  const handle = collection.houseSlug.replaceAll('-', '');
  const website =
    collection.houseKind === 'Brand'
      ? (getBrandProfile(collection.houseSlug)?.website ??
        `https://${handle}.com`)
      : (getDesignerProfile(collection.houseSlug)?.socials.find(
          (social) => social.label === 'Website',
        )?.href ?? `https://${handle}.studio`);

  const shareUrl = `https://adorzia.com/collections/${collection.slug}`;
  const shareTitle = encodeURIComponent(
    `${collection.name} · ${collection.season} · ${house.name}`,
  );
  const shareLinks: CollectionShareLink[] = [
    {
      label: 'Share on X',
      href: `https://twitter.com/intent/tweet?text=${shareTitle}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      label: 'Share on Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&description=${shareTitle}`,
    },
    {
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
  ];

  const storyParagraphs: string[] = [
    `${collection.name} is the ${collection.season} ${collection.category.toLowerCase()} collection from ${house.name}. ${collection.description}`,
    `${voice.story[0]} ${voice.story[1]}`,
    collection.collaborator
      ? `A Brand × Designer collaboration, ${collection.name} pairs ${collection.house}’s house codes with ${collection.collaborator}’s ${leadDesigner.specialisation.toLowerCase()} practice across ${collection.lookCount} looks.`
      : collection.independent
        ? `As an independent designer release, ${collection.name} was developed from concept to final fitting by ${leadDesigner.name} across ${collection.lookCount} looks.`
        : `${collection.name} is a ${collection.archive ? 'released archive chapter' : 'current chapter'} from ${house.name}, presented with ${collection.lookCount} looks and a full set of creative credits on Adorzia.`,
  ];

  const inspiration: CollectionInspiration = {
    concept: voice.concept,
    statement: `${voice.startingPoint} became the starting point for ${collection.name}. ${voice.inspiration[0]} ${voice.inspiration[1]}`,
    notes: [
      { label: 'Starting point', value: voice.startingPoint },
      { label: 'Mood', value: voice.mood },
      { label: 'Palette', value: voice.palette },
      { label: 'Silhouette', value: voice.silhouettes },
    ],
    keywords: Array.from(new Set([...collection.tags, ...voice.keywords])),
  };

  return {
    ...collection,
    houseIdentity: house,
    leadDesigner,
    story: {
      paragraphs: storyParagraphs,
      quote: voice.quote,
    },
    inspiration,
    lookbook,
    creations,
    materials,
    craftSteps,
    credits,
    contributors,
    passports,
    behindScenes,
    campaign,
    nameStory,
    seasonNote,
    films,
    editorial,
    website,
    shareUrl,
    shareLinks,
  };
}

export function getCollectionProfile(slug: string): CollectionProfile | null {
  const index = COLLECTION_DIRECTORY.findIndex(
    (collection) => collection.slug === slug,
  );
  if (index === -1) return null;

  const collection = COLLECTION_DIRECTORY[index];
  if (!collection) return null;

  return buildCollectionProfile(collection, index);
}

export function getRelatedCollections(
  profile: DirectoryCollection,
  limit = 3,
): DirectoryCollection[] {
  return [...COLLECTION_DIRECTORY]
    .filter((collection) => collection.slug !== profile.slug)
    .sort((a, b) => {
      const score = (collection: DirectoryCollection) =>
        Number(collection.category === profile.category) * 4 +
        Number(collection.houseSlug === profile.houseSlug) * 2 +
        Number(collection.season === profile.season) +
        Number(collection.verified === profile.verified);

      return (
        score(b) - score(a) ||
        Number(b.featured) - Number(a.featured) ||
        b.year - a.year ||
        a.name.localeCompare(b.name)
      );
    })
    .slice(0, limit);
}

export { collectionCategoryHref };
