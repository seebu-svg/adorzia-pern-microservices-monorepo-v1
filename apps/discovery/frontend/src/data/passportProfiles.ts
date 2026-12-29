import {
  getBrandProfile,
  type BrandDirector,
  type BrandProfile,
  type PreviousDesigner,
} from './brandProfiles';
import { BRAND_DIRECTORY } from './brands';
import {
  getCollectionProfile,
  type CollectionCredit,
  type CollectionHouseIdentity,
} from './collectionProfiles';
import { COLLECTION_DIRECTORY } from './collections';
import { getCreationProfile, type CreationProfile } from './creationProfiles';
import {
  getDesignerProfile,
  type DesignerProfile,
  type PassportRecord,
  type VerifiedCredit,
} from './designerProfiles';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';

export type PassportSource = 'collection' | 'designer' | 'brand';

export interface PassportPerson {
  name: string;
  role: string;
  href: string;
  note: string;
  mark: string;
  tone: string;
  verified: boolean;
  bio: string;
}

export interface PassportContributor {
  name: string;
  role: string;
  craft: string;
  initials: string;
  tone: string;
}

export interface PassportBrandInfo {
  name: string;
  slug: string;
  href: string;
  label: string;
  tagline: string;
  city: string;
  country: string;
  mark: string;
  tone: string;
  verified: boolean;
  since: number;
  website: string | null;
}

export interface PassportCollectionInfo {
  name: string;
  slug: string;
  href: string | null;
  season: string;
  year: string;
  category: string;
  description: string;
  tone: string;
  mark: string;
}

export interface PassportMaterial {
  name: string;
  role: string;
  note: string;
  tone: string;
}

export interface PassportTechnique {
  name: string;
  hours: string;
  description: string;
}

export interface PassportGalleryView {
  number: string;
  view: string;
  caption: string;
  tone: string;
}

export interface PassportShareLink {
  label: string;
  href: string;
}

export interface PassportHistoryEvent {
  date: string;
  stage: string;
  title: string;
  description: string;
}

export interface PassportVerificationRecord {
  ledger: string;
  holder: string;
  checks: readonly string[];
}

export interface PassportProfile {
  id: string;
  piece: string;
  pieceType: string;
  edition: string;
  description: string;
  tone: string;
  mark: string;
  status: string;
  verified: boolean;
  issued: string;
  source: PassportSource;
  gallery: readonly PassportGalleryView[];
  house: PassportBrandInfo;
  leadDesigner: PassportPerson;
  coDesigners: readonly PassportPerson[];
  textileDesigner: PassportPerson;
  embroideryDesigner: PassportPerson;
  patternMaker: PassportPerson;
  contributors: readonly PassportContributor[];
  collection: PassportCollectionInfo;
  materials: readonly PassportMaterial[];
  techniques: readonly PassportTechnique[];
  origin: { city: string; country: string; atelier: string };
  verification: PassportVerificationRecord;
  attributionHistory: readonly PassportHistoryEvent[];
  qrPayload: string;
  verifyHref: string;
  shareUrl: string;
  shareLinks: readonly PassportShareLink[];
  reportHref: string;
  creationHref: string | null;
  productUrl: string | null;
}

const GALLERY_VIEWS = [
  'Front view',
  'Back view',
  'Fabric detail',
  'Construction study',
  'In motion',
  'Styling look',
] as const;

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

const ALTERNATE_TONES = [
  'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
] as const;

const DESIGNER_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
];

const FALLBACK_DESIGNER: DirectoryDesigner = DESIGNER_DIRECTORY[0];

const passportCache = new Map<string, PassportProfile | null>();

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function hashSeed(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 1000003;
  }
  return hash;
}

function yearOf(passportId: string): string | null {
  return /^ADZ-(\d{4})-\d+$/.exec(passportId)?.[1] ?? null;
}

function pickPool(
  seed: number,
  exclude: readonly string[],
  count: number,
): DirectoryDesigner[] {
  const pool = DESIGNER_POOL.filter(
    (designer) => !exclude.includes(designer.slug),
  );
  const size = pool.length;
  const picks: DirectoryDesigner[] = [];
  if (size === 0 || count <= 0) return picks;
  const start = ((seed % size) + size) % size;
  for (let offset = 0; offset < size && picks.length < count; offset += 1) {
    const candidate = pool[(start + offset) % size];
    if (candidate) picks.push(candidate);
  }
  return picks;
}

function personFromDirectory(
  designer: DirectoryDesigner,
  role: string,
  note?: string,
): PassportPerson {
  return {
    name: designer.name,
    role,
    href: `/designers/${designer.slug}`,
    note:
      note ??
      `${designer.specialisation} · ${designer.city}, ${designer.country}`,
    mark: designer.mark,
    tone: designer.tone,
    verified: designer.verified,
    bio: `${designer.name} is a ${designer.specialisation.toLowerCase()} designer based in ${designer.city}, ${designer.country}.`,
  };
}

function personFromCredit(
  credit: CollectionCredit,
  role: string,
  fallbackTone: string,
  piece: string,
): PassportPerson {
  const slug = credit.href.startsWith('/designers/')
    ? credit.href.slice('/designers/'.length)
    : '';
  const designer = slug
    ? DESIGNER_POOL.find((item) => item.slug === slug)
    : undefined;

  if (designer) return personFromDirectory(designer, role, credit.note);

  return {
    name: credit.name,
    role,
    href: credit.href,
    note: credit.note,
    mark: initialsOf(credit.name),
    tone: fallbackTone,
    verified: true,
    bio: `${credit.name} is credited as ${role.toLowerCase()} on ${piece}.`,
  };
}

function directorPerson(
  director: BrandDirector,
  role = director.role,
): PassportPerson {
  return {
    name: director.name,
    role,
    href: `/designers/${director.slug}`,
    note: `${director.role} · ${director.specialisation}`,
    mark: director.mark,
    tone: director.tone,
    verified: director.verified,
    bio: director.bio,
  };
}

function teamPerson(
  member: BrandProfile['team'][number],
  brandName: string,
): PassportPerson {
  return {
    name: member.name,
    role: 'Co-Designer',
    href: `/designers/${member.slug}`,
    note: `${member.role} · ${member.focus}`,
    mark: member.mark,
    tone: member.tone,
    verified: member.verified,
    bio: `${member.name} serves as ${member.role} at ${brandName}, since ${member.since}, focused on ${member.focus.toLowerCase()}.`,
  };
}

function parseIssuedDate(value: string): Date | null {
  const match = /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const monthName = (match[2] ?? '').toLowerCase();
  const month = MONTHS.findIndex((item) => item.toLowerCase() === monthName);
  const year = Number(match[3]);
  if (Number.isNaN(day) || month === -1 || Number.isNaN(year)) return null;
  return new Date(Date.UTC(year, month, day));
}

function shiftIssuedDate(value: string, offsetDays: number): string {
  const parsed = parseIssuedDate(value);
  if (!parsed) return value;
  const shifted = new Date(parsed.getTime() - offsetDays * 86400000);
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  const month = MONTHS[shifted.getUTCMonth()] ?? 'Jan';
  return `${day} ${month} ${shifted.getUTCFullYear()}`;
}

function splitMaterials(text: string): string[] {
  return text
    .replace(/\.$/, '')
    .split(/,\s*|\s+and\s+/i)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .slice(0, 3);
}

function buildMaterials(
  names: readonly string[],
  piece: string,
  houseName: string,
  city: string,
  tone: string,
): PassportMaterial[] {
  const roles = [
    'Primary cloth',
    'Structure & volume',
    'Surface & finish',
  ] as const;
  const fallbacks = [
    'Signature cloth',
    'Structured lining',
    'Hand finishing',
  ] as const;
  const padded = [...names];
  while (padded.length < 3) {
    padded.push(fallbacks[padded.length] ?? 'Hand finishing');
  }

  return padded.slice(0, 3).map((name, index) => ({
    name,
    role: roles[index] ?? roles[0],
    note:
      index === 0
        ? `${name} leads ${piece}, chosen for its hand and finished in the ${city} atelier.`
        : index === 1
          ? `${name} gives ${piece} its structure and volume, built up through toile fittings at ${houseName}.`
          : `${name} finishes the piece: edges, seams and surface detail applied by hand.`,
    tone:
      index === 0 ? tone : (ALTERNATE_TONES[index - 1] ?? ALTERNATE_TONES[0]),
  }));
}

function buildTechniques(
  piece: string,
  houseName: string,
  material: string,
  city: string,
): PassportTechnique[] {
  return [
    {
      name: 'Hand finishing',
      hours: '40+ hrs',
      description: `${piece} is finished by hand in the ${city} atelier, with edges and seams checked against the toile.`,
    },
    {
      name: 'Pattern cutting',
      hours: '18 hrs',
      description: `The pattern for ${piece} was developed in-house at ${houseName} and refined through fittings before cutting.`,
    },
    {
      name: 'Surface detail',
      hours: '6 hrs',
      description: `${material} carries the surface work across ${piece}, detailed by hand before the piece is logged.`,
    },
  ];
}

function buildGallery(input: {
  piece: string;
  collectionName: string;
  houseName: string;
  city: string;
  tones: readonly string[];
  material: string;
}): PassportGalleryView[] {
  const material = input.material.toLowerCase();
  const captions: Record<(typeof GALLERY_VIEWS)[number], string> = {
    'Front view': `${input.piece} from the front: the full silhouette as photographed for ${input.collectionName}.`,
    'Back view': `The reverse of ${input.piece}, showing how ${material} falls from the shoulder.`,
    'Fabric detail': `A close study of ${material}, worked by hand in the ${input.city} atelier.`,
    'Construction study': `Seams, lining and internal finishing mapped across ${input.piece}, panel by panel.`,
    'In motion': `${input.piece} moving on the body, cut for the ${input.collectionName} release.`,
    'Styling look': `${input.piece} styled within the ${input.collectionName} line-up by the ${input.houseName} studio.`,
  };

  return GALLERY_VIEWS.map((view, index) => ({
    number: String(index + 1).padStart(2, '0'),
    view,
    caption: captions[view],
    tone:
      input.tones[index % Math.max(input.tones.length, 1)] ??
      input.tones[0] ??
      '',
  }));
}

function buildChecks(
  piece: string,
  houseName: string,
  collectionName: string,
): string[] {
  return [
    `${houseName} confirmed as the publishing house for ${piece}`,
    'Materials and technique notes logged with the piece',
    'Lead designer and contributor credits confirmed',
    `Passport record matched against ${collectionName}`,
  ];
}

function buildHistory(input: {
  id: string;
  piece: string;
  houseName: string;
  city: string;
  country: string;
  collectionName: string;
  season: string;
  year: string;
  issued: string;
  verified: boolean;
  leadName: string;
  credits: number;
}): PassportHistoryEvent[] {
  const place = input.country ? `${input.city}, ${input.country}` : input.city;
  return [
    {
      date: shiftIssuedDate(input.issued, 14),
      stage: 'Registration',
      title: 'Design registered at production',
      description: `${input.houseName} registered ${input.piece} in ${place} under Digital Design Passport ${input.id}.`,
    },
    {
      date: shiftIssuedDate(input.issued, 7),
      stage: 'Documentation',
      title: 'Materials & techniques logged',
      description: `Cloth, techniques and country of origin recorded against ${input.id} by the ${input.houseName} atelier.`,
    },
    {
      date: shiftIssuedDate(input.issued, 2),
      stage: input.verified ? 'Verification' : 'Review',
      title: input.verified
        ? 'Attribution verified'
        : 'Attribution review opened',
      description: input.verified
        ? `${input.leadName}, ${input.credits} credited contributors and ${input.houseName} confirmed on ${input.piece}.`
        : `The Adorzia attribution team is reviewing the credits recorded on ${input.piece}.`,
    },
    {
      date: input.issued,
      stage: 'Publication',
      title: 'Passport published',
      description: `Digital Design Passport ${input.id} published with ${input.collectionName} (${input.season} ${input.year}).`,
    },
  ];
}

function buildShareLinks(shareUrl: string, title: string): PassportShareLink[] {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(shareUrl);
  return [
    {
      label: 'Share on X',
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: 'Share on Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
    },
    {
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
  ];
}

function brandInfoFromProfile(profile: BrandProfile): PassportBrandInfo {
  return {
    name: profile.name,
    slug: profile.slug,
    href: `/brands/${profile.slug}`,
    label: 'Fashion House',
    tagline: profile.tagline,
    city: profile.city,
    country: profile.country,
    mark: profile.mark,
    tone: profile.tone,
    verified: profile.verified,
    since: profile.foundedYear,
    website: profile.website,
  };
}

function houseFromIdentity(
  house: CollectionHouseIdentity,
  website: string,
): PassportBrandInfo {
  return {
    name: house.name,
    slug: house.slug,
    href: house.href,
    label: house.label,
    tagline: house.tagline,
    city: house.city,
    country: house.country,
    mark: house.mark,
    tone: house.tone,
    verified: house.verified,
    since: house.since,
    website,
  };
}

function buildRoleTeam(
  seed: number,
  exclude: readonly string[],
): {
  patternMaker: PassportPerson;
  textileDesigner: PassportPerson;
  embroideryDesigner: PassportPerson;
} {
  const [pattern, textile, embroidery] = [...pickPool(seed + 37, exclude, 3)];
  return {
    patternMaker: personFromDirectory(
      pattern ?? FALLBACK_DESIGNER,
      'Pattern Maker',
    ),
    textileDesigner: personFromDirectory(
      textile ?? FALLBACK_DESIGNER,
      'Textile Designer',
    ),
    embroideryDesigner: personFromDirectory(
      embroidery ?? FALLBACK_DESIGNER,
      'Embroidery Designer',
    ),
  };
}

function buildCollectionPassport(profile: CreationProfile): PassportProfile {
  const id = profile.passport.id;
  const seed = hashSeed(id);
  const house = profile.houseIdentity;
  const designer = profile.designer;
  const collection = profile.collection;

  const leadDesigner: PassportPerson = {
    name: designer.name,
    role: designer.role,
    href: designer.href,
    note: `${designer.specialisation} · ${designer.city}, ${designer.country}`,
    mark: designer.mark,
    tone: designer.tone,
    verified: designer.verified,
    bio: designer.bio,
  };

  const usedSlugs = new Set<string>([designer.slug]);
  const creditFor = (role: string) =>
    profile.credits.find((credit) => credit.role === role);

  const registerDesigner = (person: PassportPerson) => {
    if (person.href.startsWith('/designers/')) {
      usedSlugs.add(person.href.slice('/designers/'.length));
    }
    return person;
  };

  const patternCredit = creditFor('Pattern & Construction');
  const textileCredit = creditFor('Textile & Surface');
  const patternMaker = patternCredit
    ? registerDesigner(
        personFromCredit(
          patternCredit,
          'Pattern Maker',
          house.tone,
          profile.name,
        ),
      )
    : registerDesigner(
        personFromDirectory(
          pickPool(seed + 37, [...usedSlugs], 1)[0] ?? FALLBACK_DESIGNER,
          'Pattern Maker',
        ),
      );
  const textileDesigner = textileCredit
    ? registerDesigner(
        personFromCredit(
          textileCredit,
          'Textile Designer',
          house.tone,
          profile.name,
        ),
      )
    : registerDesigner(
        personFromDirectory(
          pickPool(seed + 53, [...usedSlugs], 1)[0] ?? FALLBACK_DESIGNER,
          'Textile Designer',
        ),
      );

  const coDesigners: PassportPerson[] = [];
  if (collection.collaborative && house.kind === 'Brand') {
    const director = getBrandProfile(house.slug)?.creativeDirector;
    if (director && !usedSlugs.has(director.slug)) {
      coDesigners.push(directorPerson(director, 'Co-Designer'));
      usedSlugs.add(director.slug);
    }
  }
  for (const pick of pickPool(
    seed + 23,
    [...usedSlugs],
    2 - coDesigners.length,
  )) {
    coDesigners.push(personFromDirectory(pick, 'Co-Designer'));
    usedSlugs.add(pick.slug);
  }

  const embroideryPick =
    pickPool(seed + 71, [...usedSlugs], 1)[0] ?? FALLBACK_DESIGNER;
  const embroideryDesigner = personFromDirectory(
    embroideryPick,
    'Embroidery Designer',
  );

  const creditedRoles = 3 + coDesigners.length;
  const origin = {
    city: house.city,
    country: house.country,
    atelier: `${house.name} Atelier`,
  };
  const shareUrl = `https://adorzia.com/design-passport/${id}`;
  const verifyHref = `/verify?passport=${encodeURIComponent(id)}`;

  return {
    id,
    piece: profile.name,
    pieceType: profile.type,
    edition: profile.edition,
    description: profile.description,
    tone: profile.tone,
    mark: profile.mark,
    status: profile.passport.status,
    verified: profile.verified,
    issued: profile.passport.issued,
    source: 'collection',
    gallery: profile.gallery,
    house: houseFromIdentity(house, profile.website),
    leadDesigner,
    coDesigners,
    textileDesigner,
    embroideryDesigner,
    patternMaker,
    contributors: profile.contributors,
    collection: {
      name: collection.name,
      slug: collection.slug,
      href: collection.href,
      season: collection.season,
      year: String(collection.year),
      category: collection.category,
      description: collection.description,
      tone: collection.tone,
      mark: collection.mark,
    },
    materials: profile.materialList,
    techniques: profile.techniques,
    origin,
    verification: {
      ledger: profile.verification.ledger,
      holder: profile.verification.holder,
      checks: profile.verification.checks,
    },
    attributionHistory: buildHistory({
      id,
      piece: profile.name,
      houseName: house.name,
      city: house.city,
      country: house.country,
      collectionName: collection.name,
      season: collection.season,
      year: String(collection.year),
      issued: profile.passport.issued,
      verified: profile.verified,
      leadName: designer.name,
      credits:
        creditedRoles +
        profile.contributors.length +
        (profile.credits.length - 1),
    }),
    qrPayload: `https://adorzia.com${verifyHref}`,
    verifyHref,
    shareUrl,
    shareLinks: buildShareLinks(
      shareUrl,
      `${profile.name} · ${collection.name} · ${house.name}`,
    ),
    reportHref: `/report-attribution?passport=${encodeURIComponent(id)}`,
    creationHref: profile.href,
    productUrl: profile.productUrl,
  };
}

function buildDesignerPassport(
  profile: DesignerProfile,
  record: PassportRecord,
  credit: VerifiedCredit | undefined,
): PassportProfile {
  const id = record.id;
  const seed = hashSeed(id);
  const brandDirectory = credit
    ? BRAND_DIRECTORY.find((brand) => brand.name === credit.brand)
    : undefined;
  const relatedBrand = brandDirectory
    ? getBrandProfile(brandDirectory.slug)
    : null;
  const fallbackBrand = !relatedBrand
    ? getBrandProfile(profile.brandsWorkedWith[0]?.slug ?? '')
    : null;
  const houseBrand = relatedBrand ?? fallbackBrand;

  const house: PassportBrandInfo = houseBrand
    ? brandInfoFromProfile(houseBrand)
    : {
        name: `${profile.name} Studio`,
        slug: profile.slug,
        href: `/designers/${profile.slug}`,
        label: 'Independent Design Studio',
        tagline: profile.tagline,
        city: profile.city,
        country: profile.country,
        mark: profile.mark,
        tone: profile.tone,
        verified: profile.verified,
        since: profile.joinedYear,
        website:
          profile.socials.find((social) => social.label === 'Website')?.href ??
          null,
      };

  const published = profile.publishedCollections.find(
    (item) => item.name === record.collection,
  );
  const directoryCollection = COLLECTION_DIRECTORY.find(
    (item) => item.name === record.collection,
  );
  const collection: PassportCollectionInfo = directoryCollection
    ? {
        name: directoryCollection.name,
        slug: directoryCollection.slug,
        href: `/collections/${directoryCollection.slug}`,
        season: directoryCollection.season,
        year: String(directoryCollection.year),
        category: directoryCollection.category,
        description: directoryCollection.description,
        tone: directoryCollection.tone,
        mark: directoryCollection.mark,
      }
    : {
        name: record.collection,
        slug: published?.slug ?? '',
        href: null,
        season: published?.season ?? 'Studio release',
        year:
          /(\d{4})/.exec(published?.season ?? '')?.[1] ??
          credit?.year ??
          String(profile.joinedYear),
        category: profile.specialisation,
        description:
          published?.description ??
          `${record.collection} is a ${profile.specialisation.toLowerCase()} release from ${profile.name} featuring ${record.piece}.`,
        tone: published?.tone ?? profile.tone,
        mark: profile.mark,
      };

  const leadDesigner: PassportPerson = {
    name: profile.name,
    role: credit?.role ?? profile.specialisation,
    href: `/designers/${profile.slug}`,
    note: `${profile.specialisation} · ${profile.city}, ${profile.country}`,
    mark: profile.mark,
    tone: profile.tone,
    verified: profile.verified,
    bio:
      profile.bio[0] ??
      `${profile.name} is a ${profile.specialisation.toLowerCase()} designer based in ${profile.city}, ${profile.country}.`,
  };

  const usedSlugs = new Set<string>([profile.slug]);
  const coDesigners: PassportPerson[] = [];
  if (houseBrand && houseBrand.creativeDirector.slug !== profile.slug) {
    coDesigners.push(
      directorPerson(houseBrand.creativeDirector, 'Co-Designer'),
    );
    usedSlugs.add(houseBrand.creativeDirector.slug);
  }
  for (const pick of pickPool(
    seed + 23,
    [...usedSlugs],
    2 - coDesigners.length,
  )) {
    coDesigners.push(personFromDirectory(pick, 'Co-Designer'));
    usedSlugs.add(pick.slug);
  }

  const roles = buildRoleTeam(seed, [...usedSlugs]);
  const materialNames = splitMaterials(profile.signatureStyle.materials);
  const materialLead = materialNames[0] ?? 'the signature cloth';
  const materials = buildMaterials(
    materialNames,
    record.piece,
    house.name,
    house.city,
    house.tone,
  );
  const techniques = buildTechniques(
    record.piece,
    house.name,
    materialLead,
    house.city,
  );
  const gallery = buildGallery({
    piece: record.piece,
    collectionName: record.collection,
    houseName: house.name,
    city: house.city,
    tones: [profile.tone, ...profile.portfolio.map((piece) => piece.tone)],
    material: materialLead,
  });
  const origin = {
    city: house.city,
    country: house.country,
    atelier:
      house.label === 'Fashion House'
        ? `${house.name} Atelier`
        : `${house.name} Studio`,
  };
  const status = record.status;
  const verified = status === 'Verified';
  const shareUrl = `https://adorzia.com/design-passport/${id}`;
  const verifyHref = `/verify?passport=${encodeURIComponent(id)}`;
  const contributors = houseBrand?.contributors ?? [];

  return {
    id,
    piece: record.piece,
    pieceType: profile.specialisation,
    edition: 'Studio edition',
    description: `${record.piece} is a ${profile.specialisation.toLowerCase()} piece by ${profile.name}, released in ${record.collection} and recorded on Digital Design Passport ${id}.`,
    tone: profile.tone,
    mark: profile.mark,
    status,
    verified,
    issued: record.issued,
    source: 'designer',
    gallery,
    house,
    leadDesigner,
    coDesigners,
    textileDesigner: roles.textileDesigner,
    embroideryDesigner: roles.embroideryDesigner,
    patternMaker: roles.patternMaker,
    contributors,
    collection,
    materials,
    techniques,
    origin,
    verification: {
      ledger: 'Adorzia Attribution Ledger',
      holder: `${house.name} · ${leadDesigner.name}`,
      checks: buildChecks(record.piece, house.name, record.collection),
    },
    attributionHistory: buildHistory({
      id,
      piece: record.piece,
      houseName: house.name,
      city: house.city,
      country: house.country,
      collectionName: record.collection,
      season: collection.season,
      year: collection.year,
      issued: record.issued,
      verified,
      leadName: leadDesigner.name,
      credits: coDesigners.length + 3 + contributors.length + 1,
    }),
    qrPayload: `https://adorzia.com${verifyHref}`,
    verifyHref,
    shareUrl,
    shareLinks: buildShareLinks(
      shareUrl,
      `${record.piece} · ${record.collection} · ${house.name}`,
    ),
    reportHref: `/report-attribution?passport=${encodeURIComponent(id)}`,
    creationHref: null,
    productUrl: null,
  };
}

function buildBrandPassport(
  profile: BrandProfile,
  id: string,
  record: BrandPassportRecordLike | undefined,
  previous: PreviousDesigner | undefined,
): PassportProfile {
  const seed = hashSeed(id);
  const piece = record?.piece ?? previous?.credit ?? profile.name;
  const collectionName =
    record?.collection ??
    previous?.credit ??
    profile.latestCollections[0]?.name ??
    profile.name;
  const issued =
    record?.issued ?? profile.passports[0]?.issued ?? '12 Jan 2026';
  const status =
    record?.status ?? (profile.verified ? 'Verified' : 'In review');
  const verified = status === 'Verified';
  const house = brandInfoFromProfile(profile);

  const directoryCollection = COLLECTION_DIRECTORY.find(
    (item) => item.name === collectionName,
  );
  const latest = profile.latestCollections.find(
    (item) => item.name === collectionName,
  );
  const archive = profile.archive.find((item) => item.name === collectionName);
  const collection: PassportCollectionInfo = directoryCollection
    ? {
        name: directoryCollection.name,
        slug: directoryCollection.slug,
        href: `/collections/${directoryCollection.slug}`,
        season: directoryCollection.season,
        year: String(directoryCollection.year),
        category: directoryCollection.category,
        description: directoryCollection.description,
        tone: directoryCollection.tone,
        mark: directoryCollection.mark,
      }
    : {
        name: collectionName,
        slug: latest?.slug ?? archive?.slug ?? '',
        href: null,
        season: latest?.season ?? archive?.season ?? 'House release',
        year: archive?.year
          ? String(archive.year)
          : String(profile.foundedYear + 1),
        category: profile.category,
        description:
          latest?.description ??
          archive?.description ??
          `${collectionName} is a ${profile.category.toLowerCase()} release from ${profile.name} featuring ${piece}.`,
        tone: latest?.tone ?? archive?.tone ?? profile.tone,
        mark: profile.mark,
      };

  let leadDesigner: PassportPerson;
  if (previous) {
    const poolDesigner = DESIGNER_POOL.find(
      (designer) => designer.slug === previous.slug,
    );
    leadDesigner = {
      name: previous.name,
      role: previous.role,
      href: `/designers/${previous.slug}`,
      note: previous.period,
      mark: poolDesigner?.mark ?? initialsOf(previous.name),
      tone: poolDesigner?.tone ?? profile.tone,
      verified: poolDesigner?.verified ?? profile.verified,
      bio: previous.contribution,
    };
  } else {
    const director = profile.creativeDirector;
    leadDesigner = {
      name: director.name,
      role: director.role,
      href: `/designers/${director.slug}`,
      note: `${director.specialisation} · ${profile.city}, ${profile.country}`,
      mark: director.mark,
      tone: director.tone,
      verified: director.verified,
      bio: director.bio,
    };
  }

  const usedSlugs = new Set<string>(
    previous?.slug ? [previous.slug] : [profile.creativeDirector.slug],
  );
  const coDesigners = profile.team.map((member) => {
    usedSlugs.add(member.slug);
    return teamPerson(member, profile.name);
  });
  const roles = buildRoleTeam(seed, [...usedSlugs]);

  const pillar = profile.pillars.find(
    (item) => item.label === 'Materials & craft',
  );
  const materialNames = splitMaterials(pillar?.value ?? profile.tagline);
  const materialLead = materialNames[0] ?? 'the signature cloth';
  const materials = buildMaterials(
    materialNames,
    piece,
    profile.name,
    profile.city,
    profile.tone,
  );
  const techniques = buildTechniques(
    piece,
    profile.name,
    materialLead,
    profile.city,
  );
  const gallery = buildGallery({
    piece,
    collectionName,
    houseName: profile.name,
    city: profile.city,
    tones: [
      profile.tone,
      ...profile.latestCollections.map((item) => item.tone),
      ...profile.archive.map((item) => item.tone),
    ],
    material: materialLead,
  });

  const origin = {
    city: profile.city,
    country: profile.country,
    atelier: `${profile.name} Atelier`,
  };
  const credits = coDesigners.length + 4 + profile.contributors.length;
  const shareUrl = `https://adorzia.com/design-passport/${id}`;
  const verifyHref = `/verify?passport=${encodeURIComponent(id)}`;

  return {
    id,
    piece,
    pieceType: profile.category,
    edition: 'House edition',
    description: record
      ? `${piece} is a ${profile.category.toLowerCase()} piece from ${collectionName} by ${profile.name}, recorded on Digital Design Passport ${id}.`
      : previous
        ? `${collectionName} by ${profile.name}: ${previous.name} served as ${previous.role} (${previous.period}). ${previous.contribution}`
        : `${piece} is a ${profile.category.toLowerCase()} piece by ${profile.name}, recorded on Digital Design Passport ${id}.`,
    tone: profile.tone,
    mark: profile.mark,
    status,
    verified,
    issued,
    source: 'brand',
    gallery,
    house,
    leadDesigner,
    coDesigners,
    textileDesigner: roles.textileDesigner,
    embroideryDesigner: roles.embroideryDesigner,
    patternMaker: roles.patternMaker,
    contributors: profile.contributors,
    collection,
    materials,
    techniques,
    origin,
    verification: {
      ledger: 'Adorzia Attribution Ledger',
      holder: `${profile.name} · ${leadDesigner.name}`,
      checks: buildChecks(piece, profile.name, collectionName),
    },
    attributionHistory: buildHistory({
      id,
      piece,
      houseName: profile.name,
      city: profile.city,
      country: profile.country,
      collectionName,
      season: collection.season,
      year: collection.year,
      issued,
      verified,
      leadName: leadDesigner.name,
      credits,
    }),
    qrPayload: `https://adorzia.com${verifyHref}`,
    verifyHref,
    shareUrl,
    shareLinks: buildShareLinks(
      shareUrl,
      `${piece} · ${collectionName} · ${profile.name}`,
    ),
    reportHref: `/report-attribution?passport=${encodeURIComponent(id)}`,
    creationHref: null,
    productUrl: null,
  };
}

type BrandPassportRecordLike = BrandProfile['passports'][number];

function resolveCollectionPassport(
  id: string,
  year: string,
): PassportProfile | null {
  for (const collection of COLLECTION_DIRECTORY) {
    if (String(collection.year) !== year) continue;
    const profile = getCollectionProfile(collection.slug);
    if (!profile) continue;
    const creation = profile.creations.find((entry) => entry.passportId === id);
    if (!creation) continue;
    const creationProfile = getCreationProfile(collection.slug, creation.slug);
    if (creationProfile) return buildCollectionPassport(creationProfile);
  }
  return null;
}

function resolveDesignerPassport(
  id: string,
  year: string,
): PassportProfile | null {
  for (const directory of DESIGNER_POOL) {
    if (String(directory.joinedYear) !== year) continue;
    const profile = getDesignerProfile(directory.slug);
    if (!profile) continue;
    const record = profile.passports.find((item) => item.id === id);
    const credit = profile.credits.find((item) => item.passportId === id);
    if (!record && !credit) continue;
    const resolvedRecord: PassportRecord = record ?? {
      id,
      piece: credit?.title ?? directory.specialisation,
      collection:
        profile.publishedCollections[0]?.name ??
        credit?.title ??
        'Studio release',
      issued: '12 Jan 2026',
      status: 'Verified',
    };
    return buildDesignerPassport(profile, resolvedRecord, credit);
  }
  return null;
}

function resolveBrandPassport(
  id: string,
  year: string,
): PassportProfile | null {
  for (const brand of BRAND_DIRECTORY) {
    if (String(brand.foundedYear + 1) !== year) continue;
    const profile = getBrandProfile(brand.slug);
    if (!profile) continue;
    const record = profile.passports.find((item) => item.id === id);
    if (record) return buildBrandPassport(profile, id, record, undefined);
    const previous = profile.previousDesigners.find(
      (item) => item.passportId === id,
    );
    if (previous) return buildBrandPassport(profile, id, undefined, previous);
  }
  return null;
}

let samplePassportIdCache: string | null | undefined;

/**
 * Returns a deterministic published passport ID from the registry, used as the
 * example lookup on the verification page.
 */
export function getSamplePassportId(): string | null {
  if (samplePassportIdCache !== undefined) return samplePassportIdCache;
  samplePassportIdCache = null;
  for (const collection of COLLECTION_DIRECTORY) {
    const profile = getCollectionProfile(collection.slug);
    const passportId = profile?.creations[0]?.passportId;
    if (passportId && getPassportProfile(passportId)) {
      samplePassportIdCache = passportId;
      break;
    }
  }
  return samplePassportIdCache;
}

/**
 * Resolves a Digital Design Passport identifier across collection creations,
 * designer credits and brand house records. Unknown identifiers return null.
 */
export function getPassportProfile(passportId: string): PassportProfile | null {
  const id = passportId.trim().toUpperCase();
  if (!id) return null;
  if (passportCache.has(id)) return passportCache.get(id) ?? null;

  const year = yearOf(id);
  const profile = year
    ? (resolveCollectionPassport(id, year) ??
      resolveDesignerPassport(id, year) ??
      resolveBrandPassport(id, year))
    : null;

  passportCache.set(id, profile);
  return profile;
}
