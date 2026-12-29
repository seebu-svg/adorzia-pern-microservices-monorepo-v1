import { getBrandProfile, type BrandProfile } from './brandProfiles';
import { BRAND_DIRECTORY, type DirectoryBrand } from './brands';
import { COLLABORATIONS, type CollaborationRecord } from './collaborations';
import {
  getCollectionProfile,
  type CollectionCampaign,
  type CollectionCampaignShot,
  type CollectionContributor,
  type CollectionProfile,
} from './collectionProfiles';
import { getDesignerProfile, type DesignerProfile } from './designerProfiles';
import { DESIGNER_DIRECTORY, type DirectoryDesigner } from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface CollaborationIdentity {
  name: string;
  slug: string;
  role: string;
  label: string;
  href: string;
  mark: string;
  tone: string;
  verified: boolean;
  city: string;
  country: string;
  specialisation: string;
  tagline: string;
  bio: string;
  since: string;
  website: string | null;
  isIndependent: boolean;
}

export interface CollaborationStory {
  paragraphs: readonly string[];
  quote: string;
}

export interface CollaborationBriefFact {
  label: string;
  value: string;
}

export interface CollaborationBrief {
  summary: string;
  objectives: readonly [string, string, string];
  facts: readonly CollaborationBriefFact[];
  keywords: readonly string[];
}

export interface CollaborationResponsibility {
  party: 'brand' | 'designer';
  role: string;
  name: string;
  href: string;
  mark: string;
  tone: string;
  items: readonly string[];
}

export interface CollaborationGalleryItem {
  number: string;
  title: string;
  description: string;
  material: string;
  tone: string;
  href: string | null;
  passportId: string | null;
}

export interface CollaborationCreditEntry {
  role: string;
  name: string;
  href: string;
  note: string;
}

export interface CollaborationPassportRecord {
  id: string;
  piece: string;
  collection: string;
  issued: string;
  status: string;
}

export interface CollaborationBehindScenesEntry {
  title: string;
  stage: string;
  description: string;
  medium: string;
  tone: string;
}

export interface CollaborationProfile extends CollaborationRecord {
  brandIdentity: CollaborationIdentity;
  designerIdentity: CollaborationIdentity;
  campaign: CollectionCampaign;
  story: CollaborationStory;
  brief: CollaborationBrief;
  responsibilities: readonly CollaborationResponsibility[];
  gallery: readonly CollaborationGalleryItem[];
  credits: readonly CollaborationCreditEntry[];
  contributors: readonly CollectionContributor[];
  passports: readonly CollaborationPassportRecord[];
  behindScenes: readonly CollaborationBehindScenesEntry[];
  related: readonly CollaborationRecord[];
  collectionHref: string | null;
  shareUrl: string;
}

/* -------------------------------------------------------------------------- */
/* Shared helpers                                                             */
/* -------------------------------------------------------------------------- */

const DESIGNER_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
];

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

const STUDIO_TONES = [
  'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  'from-[#9d6b63] via-[#d3a48f] to-[#f0dcc4]',
  'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
  'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
] as const;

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

function findBrand(slug: string): DirectoryBrand | null {
  return BRAND_DIRECTORY.find((brand) => brand.slug === slug) ?? null;
}

function findDesigner(slug: string): DirectoryDesigner | null {
  return DESIGNER_POOL.find((designer) => designer.slug === slug) ?? null;
}

function findCollection(
  collaboration: CollaborationRecord,
): CollectionProfile | null {
  if (!collaboration.collectionSlug) return null;
  return getCollectionProfile(collaboration.collectionSlug);
}

/* -------------------------------------------------------------------------- */
/* Identity builders                                                          */
/* -------------------------------------------------------------------------- */

function buildBrandIdentity(
  collaboration: CollaborationRecord,
): CollaborationIdentity {
  const brand = findBrand(collaboration.brand.slug);
  if (brand) {
    const profile = getBrandProfile(brand.slug);
    return {
      name: brand.name,
      slug: brand.slug,
      role: collaboration.brand.role,
      label: 'Fashion House',
      href: collaboration.brand.href,
      mark: brand.mark,
      tone: brand.tone,
      verified: brand.verified,
      city: brand.city,
      country: brand.country,
      specialisation: brand.category,
      tagline: brand.tagline,
      bio:
        profile?.overview[0] ??
        profile?.story[0] ??
        `${brand.name} is a ${brand.category.toLowerCase()} house based in ${brand.city}, ${brand.country}.`,
      since: `Founded ${brand.foundedYear}`,
      website: profile?.website ?? null,
      isIndependent: false,
    };
  }

  const designer = findDesigner(collaboration.brand.slug);
  const profile = getDesignerProfile(collaboration.brand.slug);
  return {
    name: collaboration.brand.name,
    slug: collaboration.brand.slug,
    role: collaboration.brand.role,
    label: 'Independent Studio',
    href: collaboration.brand.href,
    mark: collaboration.brand.mark,
    tone: collaboration.brand.tone,
    verified: designer?.verified ?? false,
    city: designer?.city ?? '',
    country: designer?.country ?? '',
    specialisation: designer?.specialisation ?? 'Independent design',
    tagline: designer?.tagline ?? collaboration.description,
    bio:
      profile?.bio[0] ??
      `${collaboration.brand.name} is an independent studio exploring ${collaboration.focus.toLowerCase()}.`,
    since: designer
      ? `On Adorzia since ${designer.joinedYear}`
      : 'Independent studio',
    website:
      profile?.socials.find((social) => social.label === 'Website')?.href ??
      null,
    isIndependent: true,
  };
}

function buildDesignerIdentity(
  collaboration: CollaborationRecord,
): CollaborationIdentity {
  const designer = findDesigner(collaboration.designer.slug);
  const profile = getDesignerProfile(collaboration.designer.slug);
  const label =
    collaboration.designer.role === 'Emerging talent'
      ? 'Emerging Talent'
      : collaboration.designer.role === 'Independent designer'
        ? 'Independent Designer'
        : 'Designer';

  return {
    name: collaboration.designer.name,
    slug: collaboration.designer.slug,
    role: collaboration.designer.role,
    label,
    href: collaboration.designer.href,
    mark: designer?.mark ?? collaboration.designer.mark,
    tone: designer?.tone ?? collaboration.designer.tone,
    verified: designer?.verified ?? false,
    city: designer?.city ?? '',
    country: designer?.country ?? '',
    specialisation: designer?.specialisation ?? 'Fashion design',
    tagline: designer?.tagline ?? collaboration.description,
    bio:
      profile?.bio[0] ??
      `${collaboration.designer.name} is a designer collaborating on ${collaboration.title}.`,
    since: designer ? `On Adorzia since ${designer.joinedYear}` : 'Designer',
    website:
      profile?.socials.find((social) => social.label === 'Website')?.href ??
      null,
    isIndependent:
      collaboration.kind === 'Independent Partnership' ||
      collaboration.designer.role === 'Emerging talent',
  };
}

/* -------------------------------------------------------------------------- */
/* Section builders                                                           */
/* -------------------------------------------------------------------------- */

function buildContributors(
  index: number,
  tone: string,
  collection: CollectionProfile | null,
): readonly CollectionContributor[] {
  if (collection) return collection.contributors;

  return CONTRIBUTOR_ROLES.map((entry, contributorIndex) => {
    const name =
      CONTRIBUTOR_NAMES[
        (index * 3 + contributorIndex) % CONTRIBUTOR_NAMES.length
      ] ?? CONTRIBUTOR_NAMES[0];
    return {
      name,
      role: entry.role,
      craft: entry.craft,
      initials: initialsOf(name),
      tone: studioTone(index + contributorIndex, tone),
    };
  });
}

function buildCampaign(
  collaboration: CollaborationRecord,
  index: number,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
  collection: CollectionProfile | null,
  contributors: readonly CollectionContributor[],
): CollectionCampaign {
  if (collection) return collection.campaign;

  const photographer =
    contributors.find((entry) => entry.role === 'Campaign Photographer')
      ?.name ?? CONTRIBUTOR_NAMES[1];
  const stylist =
    contributors.find((entry) => entry.role === 'Fashion Stylist')?.name ??
    CONTRIBUTOR_NAMES[0];
  const location =
    collaboration.location ||
    `${brandIdentity.city} × ${designerIdentity.city}`.trim();
  const focus = collaboration.focus.toLowerCase();
  const shots: CollectionCampaignShot[] = [
    {
      number: '01',
      title: `${collaboration.title} · Campaign Key Visual`,
      caption: `${photographer} frames ${collaboration.title} around ${focus}, with styling led by ${stylist}.`,
      format: 'Portrait',
      tone: collaboration.tone,
    },
    {
      number: '02',
      title: `${collaboration.focus} in focus`,
      caption: `A landscape study of the ${focus} developed between ${brandIdentity.name} and ${designerIdentity.name}.`,
      format: 'Landscape',
      tone: brandIdentity.tone,
    },
    {
      number: '03',
      title: `Inside the ${brandIdentity.name} studio`,
      caption: `Behind-the-scenes stills from ${brandIdentity.city || 'the studio'} as the collaboration took shape.`,
      format: 'Contact sheet',
      tone: designerIdentity.tone,
    },
    {
      number: '04',
      title: `On location in ${location}`,
      caption: `The closing still from the ${collaboration.season} campaign, photographed across ${location}.`,
      format: 'Still life',
      tone: studioTone(index + 1, collaboration.tone),
    },
  ];

  return {
    theme: `A ${collaboration.season} study of ${focus}, shot across ${location}.`,
    photographer,
    stylist,
    location,
    summary: `Campaign photography for ${collaboration.title}, shot across ${location} and built around the collaboration's focus: ${focus}.`,
    shots,
  };
}

function buildStory(
  collaboration: CollaborationRecord,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
  collection: CollectionProfile | null,
  brandProfile: BrandProfile | null,
  designerProfile: DesignerProfile | null,
): CollaborationStory {
  const paragraphs = [
    `${collaboration.title} is a ${collaboration.kind.toLowerCase()} for ${collaboration.season}. ${collaboration.description}`,
    `${brandIdentity.name} in ${brandIdentity.city || 'its studio'} and ${designerIdentity.name} in ${designerIdentity.city || 'their studio'} worked together on ${collaboration.focus.toLowerCase()}, drawing on ${brandIdentity.specialisation.toLowerCase()} and ${designerIdentity.specialisation.toLowerCase()} to create ${collaboration.outcome.toLowerCase()}.`,
    collection
      ? `The finished work is published as ${collection.name}, a ${collection.lookCount}-look collection documented on Adorzia with contributor credits and Digital Design Passports.`
      : 'Every piece from the collaboration is recorded on Adorzia with contributor credits and Digital Design Passports, keeping the public attribution record complete.',
  ];
  const quote =
    designerProfile?.quote ??
    brandProfile?.philosophyQuote ??
    'Collaboration works best when every voice is credited.';

  return { paragraphs, quote };
}

function buildBrief(
  collaboration: CollaborationRecord,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
): CollaborationBrief {
  const focus = collaboration.focus.toLowerCase();
  const summary = `The creative brief for ${collaboration.title} asked ${brandIdentity.name} and ${designerIdentity.name} to build ${focus} together for ${collaboration.season}, with ${collaboration.outcome.toLowerCase()} as the outcome.`;
  const objectives: readonly [string, string, string] = [
    `Translate ${brandIdentity.name}’s ${brandIdentity.specialisation.toLowerCase()} perspective into ${focus}`,
    `Bring ${designerIdentity.name}’s ${designerIdentity.specialisation.toLowerCase()} practice into every look`,
    'Document the finished work with contributor credits and Digital Design Passports',
  ];
  const facts: CollaborationBriefFact[] = [
    { label: 'Brief type', value: collaboration.kind },
    { label: 'Focus', value: collaboration.focus },
    {
      label: 'Season',
      value: `${collaboration.season} · ${collaboration.year}`,
    },
    { label: 'Location', value: collaboration.location },
    { label: 'Outcome', value: collaboration.outcome },
    { label: 'Published', value: collaboration.published },
  ];
  const keywords = Array.from(
    new Set([
      collaboration.kind,
      collaboration.focus,
      collaboration.season,
      brandIdentity.specialisation,
      designerIdentity.specialisation,
    ]),
  );

  return { summary, objectives, facts, keywords };
}

function buildResponsibilities(
  collaboration: CollaborationRecord,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
): readonly CollaborationResponsibility[] {
  const focus = collaboration.focus.toLowerCase();
  const outcomeCount =
    collaboration.outcome.split('·')[0]?.trim() ?? collaboration.outcome;

  const brandItems = brandIdentity.isIndependent
    ? [
        `Lead ${focus} through ${brandIdentity.name}’s ${brandIdentity.specialisation.toLowerCase()} practice`,
        `Develop the shared silhouettes and material palette for ${outcomeCount}`,
        `Host fittings and production review in ${brandIdentity.city || 'the studio'}`,
      ]
    : [
        `Set creative direction and house codes for the ${focus}`,
        `Lead fittings, production and quality review in ${brandIdentity.city || 'the studio'}`,
        `Present the finished collaboration through ${brandIdentity.name}`,
      ];

  const designerItems = [
    `Develop ${designerIdentity.specialisation.toLowerCase()} concepts and material studies`,
    `Shape the look-by-look design language with ${brandIdentity.name}`,
    collaboration.kind === 'Emerging Talent Partnership'
      ? `Complete the residency and verification record for ${outcomeCount}`
      : 'Verify contributor credits and Digital Design Passport records',
  ];

  return [
    {
      party: 'brand',
      role: brandIdentity.isIndependent
        ? 'Independent Studio'
        : 'Brand Partner',
      name: brandIdentity.name,
      href: brandIdentity.href,
      mark: brandIdentity.mark,
      tone: brandIdentity.tone,
      items: brandItems,
    },
    {
      party: 'designer',
      role:
        collaboration.kind === 'Emerging Talent Partnership'
          ? 'Emerging Talent'
          : 'Designer Partner',
      name: designerIdentity.name,
      href: designerIdentity.href,
      mark: designerIdentity.mark,
      tone: designerIdentity.tone,
      items: designerItems,
    },
  ];
}

function buildGallery(
  collaboration: CollaborationRecord,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
  collection: CollectionProfile | null,
): readonly CollaborationGalleryItem[] {
  if (collection) {
    return collection.lookbook.map((look, lookIndex) => ({
      number: look.number,
      title: look.title,
      description: look.description,
      material: `${look.fabric} · ${look.finish}`,
      tone: look.tone,
      href: `/collections/${collection.slug}`,
      passportId:
        collection.creations[
          lookIndex % Math.max(collection.creations.length, 1)
        ]?.passportId ??
        collection.passports[lookIndex]?.id ??
        null,
    }));
  }

  const focus = collaboration.focus;
  const titles = [
    `${focus} · Opening Look`,
    `${designerIdentity.name} Signature Study`,
    `${brandIdentity.name} House Codes`,
    `${focus} Study 02`,
    `${designerIdentity.specialisation} Detail`,
    `Closing Look: ${focus}`,
  ];
  const total = Math.min(collaboration.looks ?? 6, 6);

  return Array.from({ length: total }, (_, lookIndex) => {
    const number = String(lookIndex + 1).padStart(2, '0');
    return {
      number,
      title: titles[lookIndex] ?? `${focus} Look ${number}`,
      description: `Look ${number} from ${collaboration.title}, exploring ${focus.toLowerCase()} through ${designerIdentity.specialisation.toLowerCase()} and ${brandIdentity.specialisation.toLowerCase()}.`,
      material: `${brandIdentity.specialisation} × ${designerIdentity.specialisation}`,
      tone:
        lookIndex === 0
          ? collaboration.tone
          : lookIndex === 1
            ? brandIdentity.tone
            : designerIdentity.tone,
      href: null,
      passportId: null,
    };
  });
}

function buildCredits(
  index: number,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
  brandProfile: BrandProfile | null,
  collection: CollectionProfile | null,
): readonly CollaborationCreditEntry[] {
  const credits: CollaborationCreditEntry[] = [
    {
      role: brandIdentity.isIndependent
        ? 'Independent Studio'
        : 'Brand Partner',
      name: brandIdentity.name,
      href: brandIdentity.href,
      note: `${brandIdentity.label}${brandIdentity.city ? ` · ${brandIdentity.city}` : ''}`,
    },
    {
      role:
        designerIdentity.role === 'Emerging talent'
          ? 'Emerging Talent'
          : 'Designer Partner',
      name: designerIdentity.name,
      href: designerIdentity.href,
      note: `${designerIdentity.specialisation}${designerIdentity.city ? ` · ${designerIdentity.city}` : ''}`,
    },
  ];

  if (collection) {
    credits.push(
      ...collection.credits
        .filter((credit) => credit.role !== 'Lead Designer')
        .map((credit) => ({
          role: credit.role,
          name: credit.name,
          href: credit.href,
          note: credit.note,
        })),
    );
    return credits;
  }

  if (brandProfile) {
    credits.push({
      role: 'Creative Director',
      name: brandProfile.creativeDirector.name,
      href: `/designers/${brandProfile.creativeDirector.slug}`,
      note: `${brandProfile.name} · Creative direction`,
    });
  }

  const pool = DESIGNER_POOL.filter(
    (designer) =>
      designer.slug !== designerIdentity.slug &&
      designer.slug !== brandIdentity.slug,
  );
  const size = Math.max(pool.length, 1);
  const first = pool[(index * 5 + 3) % size];
  const second = pool[(index * 5 + 7) % size];

  if (first) {
    credits.push({
      role: 'Pattern & Construction',
      name: first.name,
      href: `/designers/${first.slug}`,
      note: `${first.specialisation} · ${first.city}`,
    });
  }
  if (second && second.slug !== first?.slug) {
    credits.push({
      role: 'Textile & Surface',
      name: second.name,
      href: `/designers/${second.slug}`,
      note: `${second.specialisation} · ${second.city}`,
    });
  }
  credits.push({
    role: 'Atelier & Production',
    name: `${brandIdentity.name} Atelier`,
    href: brandIdentity.href,
    note: brandIdentity.city
      ? `${brandIdentity.city}, ${brandIdentity.country}`
      : 'Studio production',
  });

  return credits;
}

function buildPassports(
  collection: CollectionProfile | null,
  designerProfile: DesignerProfile | null,
  brandProfile: BrandProfile | null,
): readonly CollaborationPassportRecord[] {
  if (collection) {
    return collection.passports.map((passport) => ({
      id: passport.id,
      piece: passport.piece,
      collection: passport.collection,
      issued: passport.issued,
      status: passport.status,
    }));
  }

  const designerRecords = designerProfile?.passports ?? [];
  if (designerRecords.length > 0) {
    return designerRecords.map((record) => ({
      id: record.id,
      piece: record.piece,
      collection: record.collection,
      issued: record.issued,
      status: record.status,
    }));
  }

  return (brandProfile?.passports ?? []).slice(0, 3).map((record) => ({
    id: record.id,
    piece: record.piece,
    collection: record.collection,
    issued: record.issued,
    status: record.status,
  }));
}

function buildBehindScenes(
  collaboration: CollaborationRecord,
  brandIdentity: CollaborationIdentity,
  designerIdentity: CollaborationIdentity,
): readonly CollaborationBehindScenesEntry[] {
  return [
    {
      title: `Inside the ${brandIdentity.name} studio`,
      stage: 'Studio diary',
      description: `Sketches, cloth swatches and quiet mornings in ${brandIdentity.city || 'the studio'} as the collaboration took shape.`,
      medium: 'Photo diary',
      tone: collaboration.tone,
    },
    {
      title: `In the ${designerIdentity.name} atelier`,
      stage: 'Work in progress',
      description: `Fittings, material tests and the slow work behind ${collaboration.focus.toLowerCase()} in ${designerIdentity.city || 'the studio'}.`,
      medium: 'Archive prints',
      tone: brandIdentity.tone,
    },
    {
      title: `Campaign day in ${collaboration.location}`,
      stage: 'Before the reveal',
      description: `The last adjustments before the ${collaboration.season} collaboration was photographed look by look.`,
      medium: 'Contact sheet',
      tone: designerIdentity.tone,
    },
  ];
}

/* -------------------------------------------------------------------------- */
/* Profile assembly                                                           */
/* -------------------------------------------------------------------------- */

function buildProfile(
  collaboration: CollaborationRecord,
  index: number,
): CollaborationProfile {
  const collection = findCollection(collaboration);
  const brandIdentity = buildBrandIdentity(collaboration);
  const designerIdentity = buildDesignerIdentity(collaboration);
  const brandProfile = brandIdentity.isIndependent
    ? null
    : getBrandProfile(collaboration.brand.slug);
  const designerProfile = getDesignerProfile(collaboration.designer.slug);
  const contributors = buildContributors(index, collaboration.tone, collection);
  const campaign = buildCampaign(
    collaboration,
    index,
    brandIdentity,
    designerIdentity,
    collection,
    contributors,
  );

  return {
    ...collaboration,
    brandIdentity,
    designerIdentity,
    campaign,
    story: buildStory(
      collaboration,
      brandIdentity,
      designerIdentity,
      collection,
      brandProfile,
      designerProfile,
    ),
    brief: buildBrief(collaboration, brandIdentity, designerIdentity),
    responsibilities: buildResponsibilities(
      collaboration,
      brandIdentity,
      designerIdentity,
    ),
    gallery: buildGallery(
      collaboration,
      brandIdentity,
      designerIdentity,
      collection,
    ),
    credits: buildCredits(
      index,
      brandIdentity,
      designerIdentity,
      brandProfile,
      collection,
    ),
    contributors,
    passports: buildPassports(collection, designerProfile, brandProfile),
    behindScenes: buildBehindScenes(
      collaboration,
      brandIdentity,
      designerIdentity,
    ),
    related: getRelatedCollaborations(collaboration),
    collectionHref: collection ? `/collections/${collection.slug}` : null,
    shareUrl: `https://adorzia.com/collaborations/${collaboration.slug}`,
  };
}

export function getCollaborationProfile(
  slug: string,
): CollaborationProfile | null {
  const normalized = slug.trim().toLowerCase();
  const index = COLLABORATIONS.findIndex((item) => item.slug === normalized);
  if (index === -1) return null;

  const collaboration = COLLABORATIONS[index];
  if (!collaboration) return null;

  return buildProfile(collaboration, index);
}

export function getRelatedCollaborations(
  profile: CollaborationRecord,
  limit = 3,
): CollaborationRecord[] {
  return [...COLLABORATIONS]
    .filter((item) => item.slug !== profile.slug)
    .sort((a, b) => {
      const score = (item: CollaborationRecord) =>
        Number(item.kind === profile.kind) * 4 +
        Number(
          item.brand.slug === profile.brand.slug ||
            item.designer.slug === profile.designer.slug,
        ) *
          3 +
        Number(
          item.brand.slug === profile.designer.slug ||
            item.designer.slug === profile.brand.slug,
        ) *
          2 +
        Number(item.season === profile.season) +
        Number(item.archive === profile.archive);

      return (
        score(b) - score(a) ||
        Number(b.featured) - Number(a.featured) ||
        b.isoDate.localeCompare(a.isoDate) ||
        a.title.localeCompare(b.title)
      );
    })
    .slice(0, limit);
}
