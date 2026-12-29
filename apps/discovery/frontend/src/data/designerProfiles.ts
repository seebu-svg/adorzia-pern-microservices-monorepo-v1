import { appUrls } from '../utils/env';
import {
  DESIGNER_DIRECTORY,
  type DesignerSpecialisation,
  type DirectoryDesigner,
} from './designers';
import { EXTRA_TALENT_DESIGNERS } from './emergingTalent';
import { styleathonHref } from './landing';

const studioUrl = appUrls.studio;

export { styleathonHref };

export interface PortfolioPiece {
  title: string;
  slug: string;
  category: string;
  season: string;
  description: string;
  tone: string;
}

export interface PublishedCollection {
  name: string;
  slug: string;
  season: string;
  description: string;
  lookCount: number;
  tone: string;
}

export interface VerifiedCredit {
  title: string;
  role: string;
  brand: string;
  year: string;
  passportId: string;
}

export interface PassportRecord {
  id: string;
  piece: string;
  collection: string;
  issued: string;
  status: string;
}

export interface BrandRelation {
  name: string;
  slug: string;
  initials: string;
  tone: string;
  role: string;
  period: string;
}

export interface CollaborationRecord {
  title: string;
  brand: string;
  year: string;
  description: string;
  slug: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface EducationEntry {
  qualification: string;
  institution: string;
  period: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
}

export interface AwardEntry {
  year: string;
  title: string;
  organisation: string;
}

export interface StyleathonEntry {
  challenge: string;
  placement: string;
  year: string;
  description: string;
}

export interface StoryEntry {
  type: string;
  title: string;
  description: string;
  slug: string;
}

export interface FilmEntry {
  title: string;
  category: string;
  duration: string;
  description: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface SignatureStyle {
  silhouettes: string;
  materials: string;
  palette: string;
  philosophy: string;
}

export interface DesignerProfile extends DirectoryDesigner {
  bio: string[];
  quote: string;
  specialisations: string[];
  signatureStyle: SignatureStyle;
  portfolio: PortfolioPiece[];
  publishedCollections: PublishedCollection[];
  credits: VerifiedCredit[];
  passports: PassportRecord[];
  brandsWorkedWith: BrandRelation[];
  collaborations: CollaborationRecord[];
  timeline: TimelineEntry[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  awards: AwardEntry[];
  styleathon: StyleathonEntry[];
  stories: StoryEntry[];
  films: FilmEntry[];
  socials: SocialLink[];
  followers: number;
}

interface SpecialisationVoice extends SignatureStyle {
  secondary: [string, string];
  pieces: [string, string, string, string];
  collections: [string, string, string];
}

const SPECIALISATION_VOICES: Record<
  DesignerSpecialisation,
  SpecialisationVoice
> = {
  Couture: {
    secondary: ['Bridal', 'Textile & Craft'],
    silhouettes: 'Sculpted columns, sweeping trains and fluid evening forms.',
    materials:
      'Hand-finished silks, structured crinoline and heirloom embroidery.',
    palette: 'Ivory, oxblood and warm antique gold.',
    philosophy:
      'Clothing should feel like a kept promise: precise, personal and made to last beyond the season.',
    pieces: [
      'First Light Gown',
      'Oxblood Column',
      'Heirloom Veil',
      'Evening Ritual',
    ],
    collections: ['Atelier Notes', 'The Golden Hour', 'Ceremony'],
  },
  Bridal: {
    secondary: ['Couture', 'Textile & Craft'],
    silhouettes:
      'Luminous veils, delicate corsetry and graceful floor-length lines.',
    materials: 'Hand-embroidered tulle, tissue silk and pearl detailing.',
    palette: 'Champagne, blush ivory and soft rose gold.',
    philosophy:
      'A wedding dress should carry the person wearing it, not the other way around.',
    pieces: ['Vow', 'Luminous Veil', 'Pearl Corset', 'Rose Court'],
    collections: ['Letters to the Bride', 'Soft Vows', 'Heirloom Romance'],
  },
  'Ready-to-Wear': {
    secondary: ['Menswear', 'Sustainable Design'],
    silhouettes:
      'Relaxed tailoring, considered proportions and quietly architectural layers.',
    materials: 'Washed cotton, summer wool and recycled silk blends.',
    palette: 'Stone, ink and muted olive.',
    philosophy:
      'Good design belongs in real life: clothes that are worn often and remembered for how they feel.',
    pieces: ['The Quiet Form', 'Everyday Coat', 'Study in Grey', 'Second Skin'],
    collections: [
      'Notes on Daily Dressing',
      'The In-Between',
      'Soft Structure',
    ],
  },
  Menswear: {
    secondary: ['Ready-to-Wear', 'Luxury Pret'],
    silhouettes:
      'Modern tailoring, eased shoulders and confident, clean lines.',
    materials: 'Wool suiting, textured linen and hand-finished leather.',
    palette: 'Charcoal, sand and deep forest green.',
    philosophy:
      'Tailoring is a conversation between structure and ease: confidence without noise.',
    pieces: [
      'The Unstructured Jacket',
      'After Hours Suit',
      'Linen Ease',
      'Midnight Overcoat',
    ],
    collections: ['Modern Ease', 'Architecture', 'After Hours'],
  },
  'Luxury Pret': {
    secondary: ['Ready-to-Wear', 'Couture'],
    silhouettes:
      'Floor-skimming kaftans, refined separates and richly detailed silhouettes.',
    materials: 'Hand-loomed silk, zardozi embroidery and fluid georgette.',
    palette: 'Emerald, deep burgundy and muted gold.',
    philosophy:
      'Everyday luxury should feel effortless: craftsmanship embedded into pieces you reach for again and again.',
    pieces: [
      'Silk Route Tunic',
      'Gold Thread Kaftan',
      'Emerald Drape',
      'Festive Noor',
    ],
    collections: ['Silk Route', 'Festive Edit', 'Modern Heirlooms'],
  },
  'Textile & Craft': {
    secondary: ['Sustainable Design', 'Couture'],
    silhouettes:
      'Hand-woven drapes, tactile layers and sculptural proportions.',
    materials: 'Indigo-dyed cotton, natural fibres and hand-loomed textiles.',
    palette: 'Indigo, terracotta and raw unbleached cream.',
    philosophy:
      'Every thread carries a story: design should honour the hands and traditions behind the cloth.',
    pieces: ['Woven Memory', 'Indigo Study', 'Terracotta Drape', 'Loom Song'],
    collections: [
      'Heritage, Rewoven',
      'Hands of the Weaver',
      'Natural Selvedge',
    ],
  },
  'Sustainable Design': {
    secondary: ['Ready-to-Wear', 'Textile & Craft'],
    silhouettes:
      'Timeless classics, reworked surplus and considered multi-wear layers.',
    materials: 'Deadstock fabric, regenerative fibres and plant-based dyes.',
    palette: 'Moss, clay and undyed ecru.',
    philosophy:
      'The most sustainable garment is the one you keep wearing: beauty with responsibility built in.',
    pieces: [
      'Circular Coat',
      'Regenerative Linen Dress',
      'Zero-Waste Trouser',
      'Garden Dyed Shirt',
    ],
    collections: ['Made to Be Kept', 'Root & Stem', 'Circular Wardrobe'],
  },
  Accessories: {
    secondary: ['Couture', 'Textile & Craft'],
    silhouettes:
      'Sculptural bags, bold jewellery and considered finishing touches.',
    materials:
      'Vegetable-tanned leather, recycled brass and hand-turned resin.',
    palette: 'Onyx, pearl white and burnished bronze.',
    philosophy:
      'Accessories are the punctuation of a look: small objects that carry immense character.',
    pieces: ['Sculpted Bag 01', 'Ear Study', 'Bronze Cuff', 'Pearl Clasp'],
    collections: ['Form & Silence', 'Small Objects', 'Modern Artefacts'],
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

const PORTFOLIO_SEASONS = [
  'Couture 2026',
  'Resort 2026',
  'Autumn / Winter 2025',
  'Spring / Summer 2026',
] as const;

const COLLECTION_SEASONS = [
  'Couture 2026',
  'Resort 2026',
  'Autumn / Winter 2025',
] as const;

const CREDIT_ROLES = [
  'Lead Designer',
  'Creative Director',
  'Co-Creator',
] as const;

const PASSPORT_ISSUED = ['12 Jan 2026', '04 Sep 2025', '21 May 2025'] as const;

interface House {
  name: string;
  slug: string;
  initials: string;
  tone: string;
}

const HOUSES: Record<string, House> = {
  'vela-studio': {
    name: 'Vela Studio',
    slug: 'vela-studio',
    initials: 'VS',
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
  },
  'oja-collective': {
    name: 'Oja Collective',
    slug: 'oja-collective',
    initials: 'OC',
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
  },
  'maison-lumiere': {
    name: 'Maison Lumière',
    slug: 'maison-lumiere',
    initials: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
  'nord-atelier': {
    name: 'Nord Atelier',
    slug: 'nord-atelier',
    initials: 'NA',
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
  },
  'zari-house': {
    name: 'Zari House',
    slug: 'zari-house',
    initials: 'ZH',
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
  },
  'atelier-sable': {
    name: 'Atelier Sable',
    slug: 'atelier-sable',
    initials: 'AS',
    tone: 'from-[#6d5c4a] via-[#a9917a] to-[#e3d6c3]',
  },
};

const DESIGNER_HOUSE_IDS: Record<string, readonly [string, string]> = {
  'amara-okafor': ['vela-studio', 'maison-lumiere'],
  'kofi-mensah': ['nord-atelier', 'vela-studio'],
  'maison-lumiere': ['vela-studio', 'zari-house'],
  'nia-adeyemi': ['oja-collective', 'atelier-sable'],
  'elias-laurent': ['nord-atelier', 'atelier-sable'],
  'mina-park': ['nord-atelier', 'vela-studio'],
  'zainab-qureshi': ['zari-house', 'atelier-sable'],
  'thabo-nkosi': ['oja-collective', 'atelier-sable'],
  'sofia-marchetti': ['vela-studio', 'nord-atelier'],
  'hana-kobayashi': ['vela-studio', 'nord-atelier'],
  'omar-haddad': ['zari-house', 'maison-lumiere'],
  'clara-bennett': ['oja-collective', 'vela-studio'],
};

const FALLBACK_HOUSE_IDS: readonly [string, string] = [
  'vela-studio',
  'nord-atelier',
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function passportId(
  designer: DirectoryDesigner,
  rosterIndex: number,
  offset: number,
) {
  const seed = 6000 + rosterIndex * 10 + offset;
  return `ADZ-${designer.joinedYear}-${String(seed).padStart(4, '0')}`;
}

function buildProfile(
  designer: DirectoryDesigner,
  index: number,
): DesignerProfile {
  const voice = SPECIALISATION_VOICES[designer.specialisation];
  const defaultTone = STUDIO_TONES[0];

  const specialisations = [designer.specialisation, ...voice.secondary].filter(
    (value, position, list) => list.indexOf(value) === position,
  );

  const houseIds = DESIGNER_HOUSE_IDS[designer.slug] ?? FALLBACK_HOUSE_IDS;
  const brandsWorkedWith: BrandRelation[] = houseIds
    .map((id) => HOUSES[id])
    .filter((house): house is House => house !== undefined)
    .map((house, brandIndex) => ({
      name: house.name,
      slug: house.slug,
      initials: house.initials,
      tone: house.tone,
      role: brandIndex === 0 ? 'Design collaborator' : 'Guest designer',
      period:
        brandIndex === 0
          ? `${designer.joinedYear}–Present`
          : `${designer.joinedYear - 1}–${designer.joinedYear}`,
    }));

  const portfolio: PortfolioPiece[] = voice.pieces.map((title, pieceIndex) => ({
    title,
    slug: `${designer.slug}-${slugify(title)}`,
    category:
      pieceIndex === 0 || pieceIndex === 3
        ? designer.specialisation
        : (voice.secondary[pieceIndex % 2] ?? designer.specialisation),
    season: PORTFOLIO_SEASONS[pieceIndex] ?? PORTFOLIO_SEASONS[0],
    description: `${title} distils the studio's ${voice.palette.split(',')[0]?.toLowerCase() ?? 'signature'} palette into a ${designer.specialisation.toLowerCase()} statement.`,
    tone:
      STUDIO_TONES[(index + pieceIndex) % STUDIO_TONES.length] ?? defaultTone,
  }));

  const publishedCollections: PublishedCollection[] = voice.collections.map(
    (name, collectionIndex) => ({
      name,
      slug: `${designer.slug}-${slugify(name)}`,
      season: COLLECTION_SEASONS[collectionIndex] ?? COLLECTION_SEASONS[0],
      description: `A ${designer.specialisation.toLowerCase()} collection shaped by ${voice.materials.split(',')[0]?.toLowerCase() ?? 'considered materials'} and a ${voice.palette.split(',')[0]?.toLowerCase() ?? 'quiet'} palette.`,
      lookCount: 8 + collectionIndex * 4 + designer.collections,
      tone:
        STUDIO_TONES[(index + collectionIndex + 1) % STUDIO_TONES.length] ??
        defaultTone,
    }),
  );

  const credits: VerifiedCredit[] = portfolio
    .slice(0, 3)
    .map((piece, creditIndex) => ({
      title: piece.title,
      role: CREDIT_ROLES[creditIndex] ?? CREDIT_ROLES[0],
      brand:
        brandsWorkedWith[creditIndex % brandsWorkedWith.length]?.name ??
        `${designer.name} Studio`,
      year: String(designer.joinedYear + (creditIndex % 2)),
      passportId: passportId(designer, index, creditIndex),
    }));

  const passports: PassportRecord[] = credits.map((credit, passportIndex) => ({
    id: credit.passportId,
    piece: credit.title,
    collection:
      publishedCollections[passportIndex % publishedCollections.length]?.name ??
      credit.title,
    issued: PASSPORT_ISSUED[passportIndex] ?? PASSPORT_ISSUED[0],
    status: 'Verified',
  }));

  const collaborations: CollaborationRecord[] = brandsWorkedWith.map(
    (brand, brandIndex) => ({
      title: `${brand.name} × ${designer.name}`,
      brand: brand.name,
      year: String(designer.joinedYear + (brandIndex === 0 ? 1 : 0)),
      description: `A limited ${designer.specialisation.toLowerCase()} capsule that pairs ${brand.name}'s house codes with ${designer.name}'s ${voice.palette.split(',')[0]?.toLowerCase() ?? 'signature'} world.`,
      slug: `${designer.slug}-${brand.slug}`,
    }),
  );

  const timeline: TimelineEntry[] = [
    {
      year: '2026',
      title: `Unveils the ${voice.collections[0] ?? 'new'} collection`,
      description: `A new chapter for ${designer.name}, bringing ${voice.materials.split(',')[0]?.toLowerCase() ?? 'signature materials'} into a focused seasonal wardrobe.`,
    },
    {
      year: String(designer.joinedYear),
      title: 'Joins Adorzia',
      description:
        'Publishes a public portfolio, begins collecting verified design credits and joins the Adorzia creative community.',
    },
    {
      year: String(Math.max(designer.joinedYear - 1, 2018)),
      title: `Founds ${designer.name} Studio`,
      description: `Establishes an independent practice in ${designer.city} focused on ${designer.specialisation.toLowerCase()}.`,
    },
    {
      year: String(Math.max(designer.joinedYear - 3, 2016)),
      title: 'Presents first full collection',
      description:
        'A debut runway presentation introduces the studio’s signature silhouette and palette.',
    },
  ];

  const education: EducationEntry[] = [
    {
      qualification: 'BA (Hons) Fashion Design',
      institution: `${designer.city} School of Fashion & Textile Design`,
      period: `${designer.joinedYear - 5}–${designer.joinedYear - 2}`,
    },
    {
      qualification: 'Foundation Diploma in Art & Design',
      institution: `${designer.country} Institute of Creative Arts`,
      period: `${designer.joinedYear - 6}–${designer.joinedYear - 5}`,
    },
  ];

  const experience: ExperienceEntry[] = [
    {
      role: 'Founder & Creative Director',
      company: `${designer.name} Studio`,
      period: `${Math.max(designer.joinedYear - 1, 2018)}–Present`,
    },
    {
      role: `Senior ${designer.specialisation} Designer`,
      company: brandsWorkedWith[0]?.name ?? 'Independent Studio',
      period: `${designer.joinedYear - 3}–${designer.joinedYear - 1}`,
    },
    {
      role: 'Design Assistant',
      company: brandsWorkedWith[1]?.name ?? 'Independent Atelier',
      period: `${designer.joinedYear - 5}–${designer.joinedYear - 3}`,
    },
  ];

  const awards: AwardEntry[] = [
    {
      year: '2026',
      title: 'Adorzia Spotlight · Designer to Watch',
      organisation: 'Adorzia',
    },
    {
      year: '2025',
      title: `${designer.specialisation} Craft Award`,
      organisation: `${designer.country} Fashion Council`,
    },
    designer.emerging
      ? {
          year: '2025',
          title: 'Emerging Talent Showcase · Selected Designer',
          organisation: 'Adorzia',
        }
      : {
          year: '2024',
          title: `Innovation in ${voice.secondary[0] ?? 'Design'}`,
          organisation: 'International Fashion Forum',
        },
  ];

  const styleathon: StyleathonEntry[] = [
    {
      challenge: `The ${voice.collections[1] ?? 'Next Chapter'} Challenge`,
      placement: designer.trendingRank !== null ? 'Finalist' : 'Featured Entry',
      year: '2025',
      description: `Recognised for a ${designer.specialisation.toLowerCase()} response created under a live creative brief.`,
    },
    {
      challenge: 'Future Craft Brief',
      placement: 'Top 10',
      year: '2024',
      description: `A material-led submission celebrating ${voice.materials.split(',')[0]?.toLowerCase() ?? 'craftsmanship'}.`,
    },
  ];

  const stories: StoryEntry[] = [
    {
      type: 'Designer story',
      title: `The making of ${designer.name}`,
      description: `${designer.name} on the inspirations, challenges and quiet rituals behind a signature practice.`,
      slug: `${designer.slug}-story`,
    },
    {
      type: 'Interview',
      title: `A conversation with ${designer.name}`,
      description: `Inside the ${designer.city} studio: process, material and what comes next.`,
      slug: `${designer.slug}-interview`,
    },
  ];

  const films: FilmEntry[] = [
    {
      title: `Inside ${designer.name}'s Studio`,
      category: 'Behind the scenes',
      duration: '05:48',
      description: `A quiet portrait of the ${designer.city} studio: sketchbooks, fittings and the hands behind the work.`,
    },
    {
      title: `The Making of ${voice.collections[0] ?? 'the Collection'}`,
      category: 'Craft film',
      duration: '07:21',
      description:
        'From first toile to final look, the patience and precision behind the collection.',
    },
  ];

  const handle = designer.slug.replaceAll('-', '');
  const socials: SocialLink[] = [
    {
      label: 'Instagram',
      handle: `@${handle}`,
      href: `https://instagram.com/${handle}`,
    },
    {
      label: 'Behance',
      handle: `behance.net/${handle}`,
      href: `https://www.behance.net/${handle}`,
    },
    {
      label: 'LinkedIn',
      handle: `in/${designer.slug}`,
      href: `https://www.linkedin.com/in/${designer.slug}`,
    },
    {
      label: 'Website',
      handle: `${handle}.studio`,
      href: `https://${handle}.studio`,
    },
    {
      label: 'Adorzia Studio',
      handle: 'Professional profile',
      href: `${studioUrl}/designers/${designer.slug}`,
    },
  ];

  const bio: string[] = [
    `${designer.name} is a ${designer.specialisation.toLowerCase()} designer based in ${designer.city}, ${designer.country}. ${designer.tagline}`,
    `${designer.name} works with ${voice.materials.toLowerCase()}, shaping collections that favour ${voice.silhouettes.toLowerCase().replace(/\.$/, '')}. Every piece begins in the studio with material studies before finding its final form.`,
    designer.emerging
      ? `Selected as part of Adorzia's emerging talent cohort, ${designer.name} represents a rising generation of designers challenging conventions and building a distinctly personal creative language.`
      : `${designer.name} has published ${designer.collections} collections on Adorzia, with ${brandsWorkedWith.length} brand collaborations and a growing body of verified creative credits.`,
  ];

  const followers =
    1800 +
    designer.collections * 420 +
    (designer.featured ? 2200 : 0) +
    (designer.trendingRank !== null ? 650 : 0);

  return {
    ...designer,
    bio,
    quote: voice.philosophy,
    specialisations,
    signatureStyle: {
      silhouettes: voice.silhouettes,
      materials: voice.materials,
      palette: voice.palette,
      philosophy: voice.philosophy,
    },
    portfolio,
    publishedCollections,
    credits,
    passports,
    brandsWorkedWith,
    collaborations,
    timeline,
    education,
    experience,
    awards,
    styleathon,
    stories,
    films,
    socials,
    followers,
  };
}

const PROFILE_POOL: readonly DirectoryDesigner[] = [
  ...DESIGNER_DIRECTORY,
  ...EXTRA_TALENT_DESIGNERS,
];

export function getDesignerProfile(username: string): DesignerProfile | null {
  const index = PROFILE_POOL.findIndex(
    (designer) => designer.slug === username,
  );
  if (index === -1) return null;

  const designer = PROFILE_POOL[index];
  if (!designer) return null;

  return buildProfile(designer, index);
}

export function getSimilarDesigners(
  profile: DesignerProfile,
  limit = 3,
): DirectoryDesigner[] {
  return [...DESIGNER_DIRECTORY]
    .filter((designer) => designer.slug !== profile.slug)
    .sort((a, b) => {
      const score = (designer: DirectoryDesigner) =>
        Number(designer.specialisation === profile.specialisation) * 4 +
        Number(
          designer.availableForCollaboration &&
            profile.availableForCollaboration,
        ) *
          2 +
        Number(designer.verified === profile.verified);

      return (
        score(b) - score(a) ||
        Number(b.featured) - Number(a.featured) ||
        a.name.localeCompare(b.name)
      );
    })
    .slice(0, limit);
}
