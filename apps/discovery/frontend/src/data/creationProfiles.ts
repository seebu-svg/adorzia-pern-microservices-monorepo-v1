import {
  getCollectionProfile,
  getRelatedCollections,
  type CollectionBehindScenes,
  type CollectionCraftStep,
  type CollectionCredit,
  type CollectionContributor,
  type CollectionCreation,
  type CollectionHouseIdentity,
  type CollectionInspirationNote,
  type CollectionLeadDesigner,
  type CollectionMaterial,
  type CollectionPassport,
  type CollectionProfile,
} from './collectionProfiles';
import { collectionCategoryHref, type CollectionCategory } from './collections';

export interface CreationFact {
  label: string;
  value: string;
}

export interface CreationGalleryView {
  number: string;
  view: string;
  caption: string;
  tone: string;
}

export interface CreationInspiration {
  concept: string;
  statement: string;
  notes: readonly CollectionInspirationNote[];
  keywords: readonly string[];
}

export interface CreationTechnique {
  name: string;
  hours: string;
  description: string;
}

export interface CreationVerification {
  status: string;
  issued: string;
  holder: string;
  ledger: string;
  checks: readonly string[];
}

export interface CreationCollectionSummary {
  name: string;
  slug: string;
  href: string;
  category: CollectionCategory;
  categoryHref: string;
  season: string;
  year: number;
  lookCount: number;
  description: string;
  tone: string;
  mark: string;
  houseName: string;
  houseHref: string;
  creations: number;
  verified: boolean;
  featured: boolean;
  trending: boolean;
  independent: boolean;
  collaborative: boolean;
  archive: boolean;
}

export interface RelatedCreation {
  name: string;
  slug: string;
  type: string;
  edition: string;
  tone: string;
  mark: string;
  passportId: string;
  collectionName: string;
  collectionSlug: string;
  houseName: string;
  season: string;
}

export interface CreationShareLink {
  label: string;
  href: string;
}

export interface CreationProfile {
  slug: string;
  name: string;
  type: string;
  edition: string;
  description: string;
  materials: string;
  tone: string;
  mark: string;
  season: string;
  year: number;
  verified: boolean;
  href: string;
  houseIdentity: CollectionHouseIdentity;
  designer: CollectionLeadDesigner;
  collection: CreationCollectionSummary;
  identity: readonly CreationFact[];
  gallery: readonly CreationGalleryView[];
  story: { paragraphs: readonly string[]; quote: string };
  inspiration: CreationInspiration;
  specifications: readonly CreationFact[];
  atelierNotes: readonly CreationFact[];
  materialList: readonly CollectionMaterial[];
  techniques: readonly CreationTechnique[];
  process: readonly CollectionCraftStep[];
  credits: readonly CollectionCredit[];
  contributors: readonly CollectionContributor[];
  passport: CollectionPassport;
  verification: CreationVerification;
  moments: readonly CollectionBehindScenes[];
  related: readonly RelatedCreation[];
  website: string;
  productUrl: string;
  productHost: string;
  shareUrl: string;
  shareLinks: readonly CreationShareLink[];
}

const CARE_NOTES: Record<CollectionCategory, string> = {
  Couture: 'Dry clean only — hand finishes are protected in cleaning.',
  Bridal: 'Dry clean only, then stored flat away from strong light.',
  'Luxury Pret': 'Dry clean recommended to preserve hand embroidery.',
  'Ready-to-Wear': 'Cold gentle wash or dry clean, then dried flat.',
  Menswear: 'Dry clean the jacket, press trousers inside out.',
  'Textile Design': 'Cold hand wash separately and dry in the shade.',
};

const GALLERY_VIEWS = [
  'Front view',
  'Back view',
  'Fabric detail',
  'Construction study',
  'In motion',
  'Styling look',
] as const;

const TECHNIQUE_HOURS = ['40+ hrs', '18 hrs', '6 hrs'] as const;

function materialAt(
  collection: CollectionProfile,
  index: number,
  fallback: string,
): string {
  return collection.materials[index]?.name ?? fallback;
}

function buildGallery(
  collection: CollectionProfile,
  creation: CollectionCreation,
  index: number,
): CreationGalleryView[] {
  const tones = collection.lookbook.map((look) => look.tone);
  const fabric = collection.lookbook[0]?.fabric ?? creation.materials;
  const finish = collection.lookbook[0]?.finish ?? creation.edition;
  const city = collection.houseIdentity.city;
  const type = creation.type.toLowerCase();

  const captions: Record<(typeof GALLERY_VIEWS)[number], string> = {
    'Front view': `${creation.name} from the front — the full ${type} silhouette as photographed for ${collection.name}.`,
    'Back view': `The reverse of ${creation.name}, showing how ${fabric.toLowerCase()} falls from the shoulder.`,
    'Fabric detail': `A close study of ${fabric.toLowerCase()} — ${finish.toLowerCase()} worked by hand in the ${city} atelier.`,
    'Construction study': `Seams, lining and internal finishing mapped across ${creation.name}, panel by panel.`,
    'In motion': `${creation.name} moving on the body, cut for the ${collection.season.toLowerCase()} line-up.`,
    'Styling look': `${creation.name} styled within the ${collection.name} line-up by the ${collection.houseIdentity.name} studio.`,
  };

  return GALLERY_VIEWS.map((view, viewIndex) => ({
    number: String(viewIndex + 1).padStart(2, '0'),
    view,
    caption: captions[view],
    tone:
      tones[(index + viewIndex) % Math.max(tones.length, 1)] ?? creation.tone,
  }));
}

function buildTechniques(
  collection: CollectionProfile,
  creation: CollectionCreation,
): CreationTechnique[] {
  const finishes = Array.from(
    new Set(collection.lookbook.map((look) => look.finish)),
  );
  while (finishes.length < TECHNIQUE_HOURS.length) {
    finishes.push(materialAt(collection, finishes.length, 'Hand finishing'));
  }

  return finishes.slice(0, TECHNIQUE_HOURS.length).map((finish, index) => ({
    name: finish,
    hours: TECHNIQUE_HOURS[index] ?? TECHNIQUE_HOURS[0],
    description:
      index === 0
        ? `${finish} is applied by hand across every ${creation.name.toLowerCase()} and checked against the toile.`
        : index === 1
          ? `${finish} carries ${materialAt(collection, 1, 'the cloth').toLowerCase()} through the construction, holding shape without stiffening it.`
          : `${finish} finishes the piece — seams, edges and ${materialAt(collection, 2, 'surface detail').toLowerCase()} detailed in the ${collection.houseIdentity.city} atelier.`,
  }));
}

function buildVerification(
  collection: CollectionProfile,
  passport: CollectionPassport,
): CreationVerification {
  return {
    status: collection.verified ? 'Verified design' : 'Review in progress',
    issued: passport.issued,
    holder: `${collection.houseIdentity.name} · ${collection.leadDesigner.name}`,
    ledger: 'Adorzia Attribution Ledger',
    checks: [
      'Design registered by the credited studio at production',
      'Materials and technique notes logged with each piece',
      'Lead designer and contributor credits confirmed',
      'Passport record matched against the published collection',
    ],
  };
}

function buildMoments(
  collection: CollectionProfile,
  creation: CollectionCreation,
  index: number,
): CollectionBehindScenes[] {
  const tones = collection.lookbook.map((look) => look.tone);
  const tone = (offset: number) =>
    tones[(index + offset) % Math.max(tones.length, 1)] ?? creation.tone;

  return [
    {
      title: `Sketch to toile: ${creation.name}`,
      stage: 'First drawings',
      description: `Proportion and ${materialAt(collection, 0, 'the cloth').toLowerCase()} tested on the stand before ${creation.name.toLowerCase()} was cut in the final cloth.`,
      medium: 'Sketch book',
      tone: tone(0),
    },
    {
      title: `Cloth tests: ${creation.name}`,
      stage: 'Material study',
      description: `Wash, drape and light tests decided how ${materialAt(collection, 2, 'the surface').toLowerCase()} would behave across the piece.`,
      medium: 'Swatch archive',
      tone: tone(1),
    },
    {
      title: `Final fitting: ${creation.name}`,
      stage: 'Before the shoot',
      description: `The last ${collection.leadDesigner.name} fitting before ${creation.name.toLowerCase()} was photographed for ${collection.name}.`,
      medium: 'Fitting notes',
      tone: tone(2),
    },
  ];
}

function buildRelated(
  collection: CollectionProfile,
  creation: CollectionCreation,
  limit: number,
): RelatedCreation[] {
  const map = (
    source: CollectionProfile,
    item: CollectionCreation,
  ): RelatedCreation => ({
    name: item.name,
    slug: item.slug,
    type: item.type,
    edition: item.edition,
    tone: item.tone,
    mark: source.mark,
    passportId: item.passportId,
    collectionName: source.name,
    collectionSlug: source.slug,
    houseName: source.houseIdentity.name,
    season: source.season,
  });

  const siblings = collection.creations
    .filter((item) => item.slug !== creation.slug)
    .map((item) => map(collection, item));

  const neighbours: RelatedCreation[] = [];
  for (const neighbour of getRelatedCollections(collection, 6)) {
    const built = getCollectionProfile(neighbour.slug);
    if (!built) continue;
    for (const item of built.creations) {
      neighbours.push(map(built, item));
    }
  }

  return [...siblings, ...neighbours]
    .filter(
      (item) =>
        !(
          item.collectionSlug === collection.slug && item.slug === creation.slug
        ),
    )
    .slice(0, limit);
}

function buildCreationProfile(
  collection: CollectionProfile,
  creation: CollectionCreation,
  index: number,
): CreationProfile {
  const house = collection.houseIdentity;
  const designer = collection.leadDesigner;
  const passport =
    collection.passports.find((item) => item.id === creation.passportId) ??
    ({
      id: creation.passportId,
      piece: creation.name,
      collection: collection.name,
      issued: String(collection.year),
      status: collection.verified ? 'Verified' : 'In review',
    } satisfies CollectionPassport);

  const gallery = buildGallery(collection, creation, index);
  const techniques = buildTechniques(collection, creation);
  const moments = buildMoments(collection, creation, index);
  const verification = buildVerification(collection, passport);
  const type = creation.type.toLowerCase();

  const identity: CreationFact[] = [
    { label: 'Design name', value: creation.name },
    { label: 'Creation type', value: creation.type },
    { label: 'Collection', value: collection.name },
    { label: 'Season', value: collection.season },
    { label: 'Year', value: String(collection.year) },
    { label: 'Edition', value: creation.edition },
    { label: 'House', value: house.name },
    {
      label: 'Attribution',
      value: collection.verified
        ? `Verified · ${passport.id}`
        : `In review · ${passport.id}`,
    },
  ];

  const specifications: CreationFact[] = [
    { label: 'Garment type', value: creation.type },
    { label: 'Edition', value: creation.edition },
    {
      label: 'Primary cloth',
      value: materialAt(collection, 0, creation.materials),
    },
    {
      label: 'Structure',
      value: materialAt(collection, 1, creation.materials),
    },
    { label: 'Surface', value: materialAt(collection, 2, creation.materials) },
    { label: 'Hand finish', value: techniques[0]?.name ?? 'Hand finishing' },
    { label: 'Made in', value: `${house.city}, ${house.country}` },
    { label: 'Design passport', value: passport.id },
  ];

  const atelierNotes: CreationFact[] = [
    {
      label: 'Atelier sample',
      value: `Sample ${index + 1} of ${collection.creations.length}`,
    },
    { label: 'Fitting sessions', value: `${3 + index} fitted on the stand` },
    { label: 'Production window', value: `${collection.season} atelier run` },
    { label: 'Care', value: CARE_NOTES[collection.category] },
  ];

  const supportingCredits = collection.credits
    .filter((credit) => credit.role !== 'Lead Designer')
    .map((credit) => ({
      ...credit,
      note: `${credit.note} · ${creation.name}`,
    }));

  const credits: CollectionCredit[] = [
    {
      role: 'Lead Designer',
      name: designer.name,
      href: designer.href,
      note: `${designer.role} · ${designer.specialisation}`,
    },
    ...supportingCredits,
    {
      role: 'Attribution Record',
      name: `Passport ${passport.id}`,
      href: `/design-passport/${passport.id}`,
      note: `Issued ${passport.issued} · ${passport.status}`,
    },
  ];

  const storyParagraphs = [
    `${creation.name} is a ${type} from ${collection.name}, the ${collection.season} ${collection.category.toLowerCase()} collection by ${house.name}. ${creation.description}`,
    `${collection.inspiration.concept} That idea was worked through ${creation.name.toLowerCase()} in toiles and fittings, balancing ${materialAt(collection, 0, 'the cloth').toLowerCase()} with ${techniques[0]?.name.toLowerCase() ?? 'hand finishing'}.`,
    `Produced as a ${creation.edition.toLowerCase()} piece and recorded on Digital Design Passport ${passport.id}, with every contributor credited alongside ${designer.name} at ${house.name}.`,
  ];

  const inspiration: CreationInspiration = {
    concept: collection.inspiration.concept,
    statement: `${collection.inspiration.statement} ${creation.name} was developed from that research — ${creation.materials.toLowerCase()} shaped around the ${collection.category.toLowerCase()} silhouette of the wider line-up.`,
    notes: collection.inspiration.notes,
    keywords: collection.inspiration.keywords.slice(0, 6),
  };

  const collectionSummary: CreationCollectionSummary = {
    name: collection.name,
    slug: collection.slug,
    href: `/collections/${collection.slug}`,
    category: collection.category,
    categoryHref: collectionCategoryHref(collection.category),
    season: collection.season,
    year: collection.year,
    lookCount: collection.lookCount,
    description: collection.description,
    tone: collection.tone,
    mark: collection.mark,
    houseName: house.name,
    houseHref: house.href,
    creations: collection.creations.length,
    verified: collection.verified,
    featured: collection.featured,
    trending: collection.trending,
    independent: collection.independent,
    collaborative: collection.collaborative,
    archive: collection.archive,
  };

  const productPath = `/collections/${collection.slug}/${creation.slug}`;
  const website = collection.website.replace(/\/+$/, '');
  const productUrl = `${website}${productPath}`;
  const shareUrl = `https://adorzia.com${productPath}`;
  const shareTitle = encodeURIComponent(
    `${creation.name} — ${collection.name} · ${house.name}`,
  );
  const shareLinks: CreationShareLink[] = [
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

  return {
    slug: creation.slug,
    name: creation.name,
    type: creation.type,
    edition: creation.edition,
    description: creation.description,
    materials: creation.materials,
    tone: creation.tone,
    mark: collection.mark,
    season: collection.season,
    year: collection.year,
    verified: collection.verified,
    href: productPath,
    houseIdentity: house,
    designer,
    collection: collectionSummary,
    identity,
    gallery,
    story: {
      paragraphs: storyParagraphs,
      quote: collection.story.quote,
    },
    inspiration,
    specifications,
    atelierNotes,
    materialList: collection.materials,
    techniques,
    process: collection.craftSteps,
    credits,
    contributors: collection.contributors,
    passport,
    verification,
    moments,
    related: buildRelated(collection, creation, 6),
    website: collection.website,
    productUrl,
    productHost: productUrl.replace(/^https?:\/\//, ''),
    shareUrl,
    shareLinks,
  };
}

export function getCreationProfile(
  collectionSlug: string,
  creationSlug: string,
): CreationProfile | null {
  const collection = getCollectionProfile(collectionSlug);
  if (!collection) return null;

  const index = collection.creations.findIndex(
    (creation) => creation.slug === creationSlug,
  );
  if (index === -1) return null;

  const creation = collection.creations[index];
  if (!creation) return null;

  return buildCreationProfile(collection, creation, index);
}

export { collectionCategoryHref };
