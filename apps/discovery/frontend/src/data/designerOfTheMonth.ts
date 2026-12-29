import { COLLECTION_DIRECTORY, type DirectoryCollection } from './collections';
import { getCreationProfile } from './creationProfiles';
import { getDesignerProfile } from './designerProfiles';
import {
  DESIGNER_DIRECTORY,
  type DesignerSpecialisation,
  type DirectoryDesigner,
} from './designers';
import {
  DESIGNER_OF_THE_MONTH as SPOTLIGHT_HONOUREE,
  SPOTLIGHT_EDITION,
} from './spotlight';

function requireDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((item) => item.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug: ${slug}`);
  }
  return designer;
}

function requireCollection(slug: string): DirectoryCollection {
  const collection = COLLECTION_DIRECTORY.find((item) => item.slug === slug);
  if (!collection) {
    throw new Error(`Unknown collection slug: ${slug}`);
  }
  return collection;
}

const honouree = requireDesigner(SPOTLIGHT_HONOUREE.designer.slug);
const honoureeProfile = getDesignerProfile(honouree.slug);
if (!honoureeProfile) {
  throw new Error(`Missing designer profile for ${honouree.slug}`);
}

/* -------------------------------------------------------------------------- */
/* 01: Designer Portrait                                                     */
/* -------------------------------------------------------------------------- */

export interface DesignerPortrait {
  month: string;
  edition: string;
  eyebrow: string;
  description: string;
  designer: DirectoryDesigner;
  profileHref: string;
  collectionName: string;
  collectionHref: string;
  citation: string;
  quote: string;
  spotlightNote: string;
  badges: readonly string[];
  stats: readonly { label: string; value: string }[];
}

export const DESIGNER_PORTRAIT: DesignerPortrait = {
  month: SPOTLIGHT_HONOUREE.month,
  edition: `${SPOTLIGHT_EDITION.season} · ${SPOTLIGHT_EDITION.year}`,
  eyebrow: 'Designer of the Month',
  description:
    'A closer portrait of the designer holding the Spotlight this month: the eye, the craft and the quiet conviction behind the work.',
  designer: honouree,
  profileHref: SPOTLIGHT_HONOUREE.profileHref,
  collectionName: SPOTLIGHT_HONOUREE.collection.name,
  collectionHref: SPOTLIGHT_HONOUREE.collectionHref,
  citation: SPOTLIGHT_HONOUREE.citation,
  quote: SPOTLIGHT_HONOUREE.quote,
  spotlightNote: SPOTLIGHT_HONOUREE.spotlightNote,
  badges: [
    'Designer of the Month',
    'Verified designer',
    `${honouree.specialisation} · ${honouree.city}`,
  ],
  stats: SPOTLIGHT_HONOUREE.stats,
};

/* -------------------------------------------------------------------------- */
/* 02: Designer Biography                                                    */
/* -------------------------------------------------------------------------- */

export interface DesignerBiography {
  paragraphs: readonly string[];
  quote: string;
  spotlightNote: string;
  highlights: readonly string[];
  facts: readonly { label: string; value: string }[];
  pillars: readonly { label: string; value: string }[];
}

export const DESIGNER_BIOGRAPHY: DesignerBiography = {
  paragraphs: [
    ...honoureeProfile.bio,
    `Named Adorzia’s Designer of the Month for ${SPOTLIGHT_HONOUREE.month}, ${honouree.name} is recognised for a material-led couture practice that treats cloth as memory: hand-finished silhouettes made in ${honouree.city} and carried by the hands behind them.`,
  ],
  quote: SPOTLIGHT_HONOUREE.quote,
  spotlightNote: SPOTLIGHT_HONOUREE.spotlightNote,
  highlights: SPOTLIGHT_HONOUREE.highlights,
  facts: [
    { label: 'Based in', value: `${honouree.city}, ${honouree.country}` },
    { label: 'Specialisation', value: honouree.specialisation },
    { label: 'On Adorzia since', value: String(honouree.joinedYear) },
    { label: 'Collections published', value: String(honouree.collections) },
    {
      label: 'Verified design credits',
      value: String(honoureeProfile.credits.length),
    },
    {
      label: 'Brand collaborations',
      value: String(honoureeProfile.brandsWorkedWith.length),
    },
    {
      label: 'Followers',
      value: honoureeProfile.followers.toLocaleString('en-US'),
    },
  ],
  pillars: [
    {
      label: 'Signature silhouettes',
      value: honoureeProfile.signatureStyle.silhouettes,
    },
    {
      label: 'Materials & craft',
      value: honoureeProfile.signatureStyle.materials,
    },
    { label: 'Palette', value: honoureeProfile.signatureStyle.palette },
    {
      label: 'Creative philosophy',
      value: honoureeProfile.signatureStyle.philosophy,
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 03: Creative Journey                                                      */
/* -------------------------------------------------------------------------- */

export interface JourneyMilestone {
  year: string;
  title: string;
  stage: string;
  description: string;
}

export const CREATIVE_JOURNEY: readonly JourneyMilestone[] = [
  {
    year: String(Math.max(honouree.joinedYear - 1, 2018)),
    title: `Founds ${honouree.name} Studio`,
    stage: 'Studio',
    description: `Establishes an independent couture practice in ${honouree.city}, focused on material-led eveningwear and hand finishing.`,
  },
  {
    year: String(honouree.joinedYear),
    title: 'Joins Adorzia',
    stage: 'Community',
    description:
      'Publishes a public portfolio, begins collecting verified design credits and joins the Adorzia creative community.',
  },
  {
    year: '2025',
    title: 'Releases Velvet Noir',
    stage: 'Collection',
    description:
      'Twelve hand-finished evening silhouettes in deep velvet and silk take the studio’s couture language into shadow and sheen.',
  },
  {
    year: '2026',
    title: 'Presents Sculpted Light',
    stage: 'Collection',
    description:
      'Sculpted column gowns and sweeping trains in hand-finished silk, made to measure in Lagos as the current couture chapter.',
  },
  {
    year: '2026',
    title: 'Collaborates with Vela Studio',
    stage: 'Collaboration',
    description:
      'Archival Study pairs Vela Studio’s archival tailoring with Amara Okafor’s material-led craft across a limited ready-to-wear capsule.',
  },
  {
    year: '2026',
    title: 'Named Designer of the Month',
    stage: `Spotlight · ${SPOTLIGHT_HONOUREE.month}`,
    description: SPOTLIGHT_HONOUREE.citation,
  },
] as const satisfies readonly JourneyMilestone[];

/* -------------------------------------------------------------------------- */
/* 04: Signature Creations                                                   */
/* -------------------------------------------------------------------------- */

export interface SignatureCreation {
  name: string;
  slug: string;
  type: string;
  description: string;
  materials: string;
  edition: string;
  tone: string;
  mark: string;
  passportId: string;
  href: string;
  collectionName: string;
  collectionSlug: string;
  collectionHref: string;
  season: string;
}

function signatureCreation(
  collectionSlug: string,
  creationSlug: string,
): SignatureCreation {
  const creation = getCreationProfile(collectionSlug, creationSlug);
  if (!creation) {
    throw new Error(`Unknown creation: ${collectionSlug}/${creationSlug}`);
  }
  return {
    name: creation.name,
    slug: creation.slug,
    type: creation.type,
    description: creation.description,
    materials: creation.materials,
    edition: creation.edition,
    tone: creation.tone,
    mark: creation.mark,
    passportId: creation.passport.id,
    href: creation.href,
    collectionName: creation.collection.name,
    collectionSlug: creation.collection.slug,
    collectionHref: creation.collection.href,
    season: creation.season,
  };
}

export const SIGNATURE_CREATIONS: readonly SignatureCreation[] = [
  signatureCreation('velvet-noir', 'velvet-noir-the-cathedral-column'),
  signatureCreation('velvet-noir', 'velvet-noir-gilded-shoulder-cape'),
  signatureCreation('velvet-noir', 'velvet-noir-heirloom-train'),
  signatureCreation('archival-study', 'archival-study-the-everyday-coat'),
];

/* -------------------------------------------------------------------------- */
/* 05: Featured Collections                                                  */
/* -------------------------------------------------------------------------- */

export interface FeaturedDesignerCollection {
  name: string;
  slug: string;
  category: string;
  season: string;
  year: number;
  description: string;
  lookCount: number;
  tone: string;
  mark: string;
  verified: boolean;
  honour: string;
  citation: string;
  href: string;
}

function featuredDesignerCollection(
  slug: string,
  honour: string,
  citation: string,
): FeaturedDesignerCollection {
  const collection = requireCollection(slug);
  return {
    name: collection.name,
    slug: collection.slug,
    category: collection.category,
    season: collection.season,
    year: collection.year,
    description: collection.description,
    lookCount: collection.lookCount,
    tone: collection.tone,
    mark: collection.mark,
    verified: collection.verified,
    honour,
    citation,
    href: `/collections/${collection.slug}`,
  };
}

export const FEATURED_DESIGNER_COLLECTIONS: readonly FeaturedDesignerCollection[] =
  [
    featuredDesignerCollection(
      'velvet-noir',
      'Editorial Pick',
      'A study in shadow and sheen: twelve hand-finished silhouettes that show couture restraint at its most confident.',
    ),
    featuredDesignerCollection(
      'sculpted-light',
      'Latest Release',
      'Sculpted column gowns and sweeping trains in hand-finished silk: the current couture chapter, made to measure in Lagos.',
    ),
    featuredDesignerCollection(
      'first-light',
      'Debut Chapter',
      'The debut couture chapter: eight hand-finished silhouettes in raw silk and heirloom embroidery, now held in the archive.',
    ),
    featuredDesignerCollection(
      'archival-study',
      'Capsule Collaboration',
      'A limited ready-to-wear capsule pairing Vela Studio’s archival tailoring with Amara Okafor’s material-led craft.',
    ),
  ];

/* -------------------------------------------------------------------------- */
/* 06: Creative Achievements                                                 */
/* -------------------------------------------------------------------------- */

export interface DesignerAchievement {
  id: string;
  year: string;
  title: string;
  organisation: string;
  category: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const CREATIVE_ACHIEVEMENTS: readonly DesignerAchievement[] = [
  {
    id: 'achievement-spotlight-honour',
    year: '2026',
    title: `Designer of the Month · ${SPOTLIGHT_HONOUREE.month}`,
    organisation: 'Adorzia Spotlight',
    category: 'Spotlight Honour',
    description: SPOTLIGHT_HONOUREE.citation,
    href: '/spotlight',
    ctaLabel: 'Explore Spotlight',
  },
  {
    id: 'achievement-ifc-citation',
    year: '2026',
    title: 'Emerging Designer Citation',
    organisation: 'International Fashion Council',
    category: 'Industry Award',
    description:
      'Recognised for a material-led couture practice that puts craft, traceability and the maker at the centre.',
    href: '/designers/amara-okafor',
    ctaLabel: 'View Designer Profile',
  },
  {
    id: 'achievement-velvet-noir',
    year: '2026',
    title: 'Velvet Noir Named a Defining Collection of the Season',
    organisation: 'Adorzia Editorial',
    category: 'Collection Milestone',
    description:
      'Twelve hand-finished evening silhouettes in deep velvet and silk earned a place among the season’s most considered couture chapters.',
    href: '/collections/velvet-noir',
    ctaLabel: 'Explore Velvet Noir',
  },
  {
    id: 'achievement-passports',
    year: '2025',
    title: 'Twelve Verified Design Passports Issued',
    organisation: 'Adorzia Attribution',
    category: 'Attribution Milestone',
    description:
      'Every look in Velvet Noir carries a verified Digital Design Passport, opening a visible record of authorship, craft and the hands behind the work.',
    href: '/design-passport',
    ctaLabel: 'Explore Design Passports',
  },
] as const satisfies readonly DesignerAchievement[];

/* -------------------------------------------------------------------------- */
/* 07: Exclusive Interview                                                   */
/* -------------------------------------------------------------------------- */

export interface InterviewExchange {
  id: string;
  question: string;
  answer: string;
}

export interface ExclusiveInterview {
  eyebrow: string;
  title: string;
  standfirst: string;
  interviewer: string;
  date: string;
  readTime: string;
  editorialHref: string;
  editorialLabel: string;
  quote: string;
  quoteAttribution: string;
  topics: readonly string[];
  exchanges: readonly InterviewExchange[];
}

export const EXCLUSIVE_INTERVIEW: ExclusiveInterview = {
  eyebrow: 'In Her Own Words',
  title: `The Future of Craft: A Conversation with ${honouree.name}`,
  standfirst: `The Designer of the Month on hand finishing, the making of Velvet Noir and why attribution belongs at the centre of couture.`,
  interviewer: 'Adorzia Editorial',
  date: SPOTLIGHT_HONOUREE.month,
  readTime: '8 min read',
  editorialHref: SPOTLIGHT_HONOUREE.editorialHref,
  editorialLabel: 'Read the Full Story',
  quote: SPOTLIGHT_HONOUREE.quote,
  quoteAttribution: honouree.name,
  topics: ['Craft', 'Material memory', 'Velvet Noir', 'Attribution'],
  exchanges: [
    {
      id: 'interview-meaning',
      question: 'What does being named Designer of the Month mean to you?',
      answer:
        'It feels like a spotlight on the whole studio, not just one collection. The work is slow and collaborative, with pattern cutters, embroiderers and pressers, and an honour like this acknowledges every pair of hands behind the cloth.',
    },
    {
      id: 'interview-velvet-noir',
      question: 'How did Velvet Noir take shape?',
      answer:
        'It began with shadow and sheen: the way deep velvet holds light. We developed twelve hand-finished silhouettes around that idea, cutting in silk and velvet, then finishing every edge by hand so the pieces feel as considered inside as they look on the body.',
    },
    {
      id: 'interview-hand-finishing',
      question: 'Why is hand finishing so central to your practice?',
      answer:
        'For me, craft is where the story lives. A hand-rolled hem or a stitched motif carries the maker’s hand. It means a garment has a memory, and that is why attribution matters: the people who make the work should be seen.',
    },
    {
      id: 'interview-collaboration',
      question:
        'How do you approach collaboration with a house like Vela Studio?',
      answer:
        'Archival Study was a conversation between Vela’s archive and my material-led world. We kept the tailoring precise and let the cloth carry the softness, which is a balance I return to in every collection.',
    },
    {
      id: 'interview-next',
      question: 'What comes next for the studio?',
      answer:
        'More work with textile makers here in Lagos, and time in the atelier to develop the next chapter of Sculpted Light. I want each collection to stand on its own and take the people behind it visibly with it.',
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 08: View Designer Profile                                                 */
/* -------------------------------------------------------------------------- */

export interface DesignerProfileCta {
  eyebrow: string;
  description: string;
  profileHref: string;
  profileLabel: string;
  highlights: readonly string[];
  actions: readonly { label: string; href: string }[];
}

export const DESIGNER_PROFILE_CTA = {
  eyebrow: 'Full Public Profile',
  description: `Explore ${honouree.name}’s complete public profile on Adorzia: the full portfolio, verified credits, Digital Design Passports, published collections, awards and collaborations.`,
  profileHref: SPOTLIGHT_HONOUREE.profileHref,
  profileLabel: 'View Designer Profile',
  highlights: [
    'Complete public portfolio and signature style',
    'Verified design credits and Digital Design Passports',
    'Published collections, brand relations and awards',
    'Styleathon recognition and designer stories',
  ],
  actions: [
    { label: 'Explore Collections', href: '/collections' },
    { label: 'Explore Design Passports', href: '/design-passport' },
  ],
} as const satisfies DesignerProfileCta;

/* -------------------------------------------------------------------------- */
/* 09: Previous Featured Designers                                           */
/* -------------------------------------------------------------------------- */

export interface PreviousFeaturedDesigner {
  month: string;
  year: string;
  name: string;
  slug: string;
  mark: string;
  tone: string;
  specialisation: DesignerSpecialisation;
  city: string;
  country: string;
  verified: boolean;
  citation: string;
  collectionName: string;
  collectionHref: string;
  href: string;
}

function previousFeaturedDesigner(
  month: string,
  year: string,
  slug: string,
  citation: string,
  collectionSlug: string,
): PreviousFeaturedDesigner {
  const designer = requireDesigner(slug);
  const collection = requireCollection(collectionSlug);
  return {
    month,
    year,
    name: designer.name,
    slug: designer.slug,
    mark: designer.mark,
    tone: designer.tone,
    specialisation: designer.specialisation,
    city: designer.city,
    country: designer.country,
    verified: designer.verified,
    citation,
    collectionName: collection.name,
    collectionHref: `/collections/${collection.slug}`,
    href: `/designers/${designer.slug}`,
  };
}

export const PREVIOUS_FEATURED_DESIGNERS: readonly PreviousFeaturedDesigner[] =
  [
    previousFeaturedDesigner(
      'February',
      '2026',
      'maison-lumiere',
      'Recognised for a couture practice that studies light and movement, with Atelier No. 9 defining the season’s most considered silhouettes.',
      'atelier-no-9',
    ),
    previousFeaturedDesigner(
      'January',
      '2026',
      'nia-adeyemi',
      'Honoured for carrying living weaving traditions into contemporary wardrobes through hand-loomed cloth and natural indigo.',
      'heritage-weave',
    ),
    previousFeaturedDesigner(
      'December',
      '2025',
      'kofi-mensah',
      'Celebrated for modern tailoring with an easy hand: heritage cloth cut into clean, confident lines for the everyday.',
      'midnight-tailoring',
    ),
    previousFeaturedDesigner(
      'November',
      '2025',
      'zainab-qureshi',
      'Recognised for bridal couture rooted in traditional embroidery and luminous handwork made to be kept beyond the day.',
      'modest-veil',
    ),
    previousFeaturedDesigner(
      'October',
      '2025',
      'thabo-nkosi',
      'Spotlighted for circular design and natural dyeing: pieces built for repair and made to be kept season after season.',
      'indigo-lines',
    ),
    previousFeaturedDesigner(
      'September',
      '2025',
      'sofia-marchetti',
      'Honoured for refined everyday luxury with an archival Italian sensibility, made in small runs to be passed on.',
      'modern-heirlooms',
    ),
  ] as const satisfies readonly PreviousFeaturedDesigner[];
