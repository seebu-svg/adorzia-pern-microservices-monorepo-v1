import {
  COLLECTION_DIRECTORY,
  collectionHouseHref,
  formatCollectionHouse,
  type DirectoryCollection,
} from './collections';
import { getDesignerProfile } from './designerProfiles';
import {
  DESIGNER_DIRECTORY,
  type DesignerSpecialisation,
  type DirectoryDesigner,
} from './designers';
import { RISING_EMERGING_TALENT } from './emergingTalent';
import { styleathonChallengesHref, styleathonHref } from './landing';

export { styleathonChallengesHref, styleathonHref };

function findDesigner(slug: string): DirectoryDesigner {
  const designer = DESIGNER_DIRECTORY.find((item) => item.slug === slug);
  if (!designer) {
    throw new Error(`Unknown designer slug: ${slug}`);
  }
  return designer;
}

function findCollection(slug: string): DirectoryCollection {
  const collection = COLLECTION_DIRECTORY.find((item) => item.slug === slug);
  if (!collection) {
    throw new Error(`Unknown collection slug: ${slug}`);
  }
  return collection;
}

/* -------------------------------------------------------------------------- */
/* Spotlight Hero edition                                                     */
/* -------------------------------------------------------------------------- */

export interface SpotlightEdition {
  season: string;
  year: string;
  theme: string;
  eyebrow: string;
  title: string;
  description: string;
  showcaseDate: string;
  prizePool: string;
}

export const SPOTLIGHT_EDITION = {
  season: 'Season 05',
  year: '2026',
  theme: 'The Future of Craft',
  eyebrow: 'Adorzia Spotlight',
  title: 'Where Creative Excellence Takes Centre Stage.',
  description:
    'Celebrating the designers, collections and creative achievements shaping the future of fashion, selected by the Adorzia community and recognised across the industry.',
  showcaseDate: '18 April 2026',
  prizePool: '€25,000 + editorial features',
} as const satisfies SpotlightEdition;

/* -------------------------------------------------------------------------- */
/* Designer of the Month                                                      */
/* -------------------------------------------------------------------------- */

const featuredDesigner = findDesigner('amara-okafor');
const featuredCollection = findCollection('velvet-noir');
const featuredProfile = getDesignerProfile(featuredDesigner.slug);

export interface DesignerOfTheMonth {
  month: string;
  eyebrow: string;
  designer: DirectoryDesigner;
  citation: string;
  quote: string;
  spotlightNote: string;
  highlights: readonly string[];
  stats: readonly { label: string; value: string }[];
  profileHref: string;
  collection: {
    name: string;
    slug: string;
    season: string;
    tone: string;
  };
  collectionHref: string;
  editorialHref: string;
}

export const DESIGNER_OF_THE_MONTH: DesignerOfTheMonth = {
  month: 'March 2026',
  eyebrow: 'Spotlight Honour',
  designer: featuredDesigner,
  citation:
    'Amara Okafor is recognised for a couture practice that treats material as memory: hand-finished silhouettes that carry the story of the hands behind them.',
  quote:
    featuredProfile?.quote ??
    'Clothing should feel like a kept promise: precise, personal and made to last beyond the season.',
  spotlightNote:
    'From the Velvet Noir collection to her work with emerging textile makers, Amara is building a body of work that makes craft visible and attribution second nature.',
  highlights: [
    'Velvet Noir selected among the season’s defining couture collections.',
    'Verified credits across couture, textile craft and brand collaborations.',
    'Mentors emerging designers through the Adorzia Studio community.',
  ],
  stats: [
    {
      label: 'Collections published',
      value: String(featuredDesigner.collections),
    },
    {
      label: 'Verified design credits',
      value: String(featuredProfile?.credits.length ?? 3),
    },
    {
      label: 'Brand collaborations',
      value: String(featuredProfile?.brandsWorkedWith.length ?? 2),
    },
    { label: 'Member since', value: String(featuredDesigner.joinedYear) },
  ],
  profileHref: `/designers/${featuredDesigner.slug}`,
  collection: {
    name: featuredCollection.name,
    slug: featuredCollection.slug,
    season: featuredCollection.season,
    tone: featuredCollection.tone,
  },
  collectionHref: `/collections/${featuredCollection.slug}`,
  editorialHref: '/editorial/a-softer-kind-of-statement',
};

/* -------------------------------------------------------------------------- */
/* Rising Stars                                                               */
/* -------------------------------------------------------------------------- */

export interface RisingStar {
  slug: string;
  name: string;
  mark: string;
  tone: string;
  specialisation: DesignerSpecialisation;
  city: string;
  country: string;
  focus: string;
  rank: number;
  verified: boolean;
  note: string;
}

const RISING_STAR_NOTES: Record<string, string> = {
  'mina-park':
    'Winner of the Future Craft Brief, turning recycled resin into sculptural accessories.',
  'nia-adeyemi':
    'Textile innovator weaving handloom traditions into contemporary wardrobes.',
  'mateo-silva':
    'Graduate designer making natural-fibre uniforms with repair built in.',
  'elias-laurent':
    'Experimental tailor questioning proportion, structure and restraint.',
  'priya-raman':
    'Bridal designer rethinking heirloom embroidery as modular, re-wearable pieces.',
};

export const RISING_STARS: readonly RisingStar[] = RISING_EMERGING_TALENT.map(
  (talent, index): RisingStar => ({
    slug: talent.slug,
    name: talent.name,
    mark: talent.mark,
    tone: talent.tone,
    specialisation: talent.specialisation,
    city: talent.city,
    country: talent.country,
    focus: talent.focus,
    rank: talent.risingRank ?? index + 1,
    verified: talent.verified,
    note: RISING_STAR_NOTES[talent.slug] ?? talent.focus,
  }),
);

/* -------------------------------------------------------------------------- */
/* Featured Creative Achievements                                             */
/* -------------------------------------------------------------------------- */

export interface CreativeAchievement {
  id: string;
  title: string;
  type: string;
  designer: string;
  designerSlug: string;
  dateLabel: string;
  description: string;
  metric: string;
  mark: string;
  tone: string;
  href: string;
}

export const FEATURED_CREATIVE_ACHIEVEMENTS: readonly CreativeAchievement[] = [
  {
    id: 'achievement-velvet-noir',
    title: 'Velvet Noir Named a Defining Collection of the Season',
    type: 'Collection milestone',
    designer: 'Amara Okafor',
    designerSlug: 'amara-okafor',
    dateLabel: 'March 2026',
    description:
      'Twelve hand-finished evening silhouettes in deep velvet and silk earned a place among the season’s most considered couture chapters.',
    metric: '12 looks · 3 verified passports',
    mark: 'AO',
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
    href: '/collections/velvet-noir',
  },
  {
    id: 'achievement-future-craft',
    title: 'Future Craft Brief Crowns a New Generation of Makers',
    type: 'Styleathon spotlight',
    designer: 'Mina Park',
    designerSlug: 'mina-park',
    dateLabel: 'February 2026',
    description:
      'Sculptural accessories carved from recycled resin took the brief’s top honour, pairing material innovation with a singular point of view.',
    metric: 'Winner · 240+ entries',
    mark: 'MP',
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
    href: '/designers/mina-park',
  },
  {
    id: 'achievement-heritage-rewoven',
    title: 'Heritage, Rewoven Brings Handloom to the Resort Wardrobe',
    type: 'Craft feature',
    designer: 'Nia Adeyemi',
    designerSlug: 'nia-adeyemi',
    dateLabel: 'January 2026',
    description:
      'Living weaving traditions meet indigo dye and contemporary lines in a collection that celebrates responsible making in Lagos.',
    metric: '18 looks · 100% natural dye',
    mark: 'NA',
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    href: '/collections/heritage-rewoven',
  },
  {
    id: 'achievement-atelier-passports',
    title: 'Atelier No. 9 Passports Trace Every Hand Behind the Look',
    type: 'Attribution milestone',
    designer: 'Maison Lumière',
    designerSlug: 'maison-lumiere',
    dateLabel: 'December 2025',
    description:
      'Every look in the couture collection now carries a verified Digital Design Passport, opening a visible record of authorship and craft.',
    metric: '12 passports issued',
    mark: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
    href: '/design-passport',
  },
] as const satisfies readonly CreativeAchievement[];

/* -------------------------------------------------------------------------- */
/* Outstanding Collections                                                    */
/* -------------------------------------------------------------------------- */

export interface OutstandingCollection {
  slug: string;
  name: string;
  house: string;
  houseHref: string;
  category: string;
  season: string;
  description: string;
  lookCount: number;
  mark: string;
  tone: string;
  honour: string;
  citation: string;
  href: string;
}

function outstandingCollection(
  slug: string,
  honour: string,
  citation: string,
): OutstandingCollection {
  const collection = findCollection(slug);
  return {
    slug: collection.slug,
    name: collection.name,
    house: formatCollectionHouse(collection),
    houseHref: collectionHouseHref(collection),
    category: collection.category,
    season: collection.season,
    description: collection.description,
    lookCount: collection.lookCount,
    mark: collection.mark,
    tone: collection.tone,
    honour,
    citation,
    href: `/collections/${collection.slug}`,
  };
}

export const OUTSTANDING_COLLECTIONS: readonly OutstandingCollection[] = [
  outstandingCollection(
    'velvet-noir',
    'Editorial Pick',
    'A study in shadow and sheen: twelve hand-finished silhouettes that show couture restraint at its most confident.',
  ),
  outstandingCollection(
    'atelier-no-9',
    'Couture Selection',
    'Maison Lumière’s light-filled couture chapter, where crinoline and silk are handled with sculptural precision.',
  ),
  outstandingCollection(
    'the-quiet-form',
    'Reader Favourite',
    'Vela Studio’s quiet tailoring softened with washed silks: an architectural wardrobe with nothing left to prove.',
  ),
  outstandingCollection(
    'heritage-rewoven',
    'Craft Honour',
    'Hand-loomed textiles and natural dyes reimagined for a contemporary resort wardrobe, made with Oja Collective.',
  ),
  outstandingCollection(
    'silk-route',
    'Seasonal Spotlight',
    'Zardozi detailing and fluid georgette in emerald, burgundy and muted gold: festive dressing with a modern hand.',
  ),
  outstandingCollection(
    'city-studies',
    'Studio Pick',
    'Hana Kobayashi’s precise everyday silhouettes, shaped by the city at dawn and cut for the rhythm of real life.',
  ),
];

/* -------------------------------------------------------------------------- */
/* Industry Recognition                                                       */
/* -------------------------------------------------------------------------- */

export interface IndustryRecognition {
  id: string;
  organisation: string;
  monogram: string;
  programme: string;
  recipient: string;
  recipientSlug: string;
  recipientHref: string;
  year: string;
  category: string;
  description: string;
}

export const INDUSTRY_RECOGNITION: readonly IndustryRecognition[] = [
  {
    id: 'recognition-ifc-citation',
    organisation: 'International Fashion Council',
    monogram: 'IFC',
    programme: 'Emerging Designer Citation',
    recipient: 'Amara Okafor',
    recipientSlug: 'amara-okafor',
    recipientHref: '/designers/amara-okafor',
    year: '2026',
    category: 'Award',
    description:
      'Recognised for a material-led couture practice that puts craft, traceability and the maker at the centre.',
  },
  {
    id: 'recognition-tfl-circular',
    organisation: 'Textile Futures Lab',
    monogram: 'TFL',
    programme: 'Circular Innovation Prize',
    recipient: 'Thabo Nkosi',
    recipientSlug: 'thabo-nkosi',
    recipientHref: '/designers/thabo-nkosi',
    year: '2026',
    category: 'Innovation',
    description:
      'Honoured for natural-dye systems and repair-first construction, designing pieces made to be kept.',
  },
  {
    id: 'recognition-craft-journal',
    organisation: 'The Craft Journal',
    monogram: 'TCJ',
    programme: 'Studio to Watch',
    recipient: 'Maison Lumière',
    recipientSlug: 'maison-lumiere',
    recipientHref: '/designers/maison-lumiere',
    year: '2026',
    category: 'Editorial',
    description:
      'Named among the season’s most considered couture ateliers for Atelier No. 9 and its study in light and movement.',
  },
  {
    id: 'recognition-fcwa-fellowship',
    organisation: 'Fashion Council of West Africa',
    monogram: 'FCWA',
    programme: 'Heritage Craft Fellowship',
    recipient: 'Nia Adeyemi',
    recipientSlug: 'nia-adeyemi',
    recipientHref: '/designers/nia-adeyemi',
    year: '2025',
    category: 'Fellowship',
    description:
      'Awarded for carrying handloom traditions into contemporary wardrobes through responsible making.',
  },
] as const satisfies readonly IndustryRecognition[];

/* -------------------------------------------------------------------------- */
/* Featured Styleathon Challenges                                             */
/* -------------------------------------------------------------------------- */

export type StyleathonChallengeStatus = 'Open' | 'Judging' | 'Upcoming';

export interface StyleathonChallenge {
  id: string;
  slug: string;
  title: string;
  theme: string;
  status: StyleathonChallengeStatus;
  deadline: string;
  prize: string;
  summary: string;
  brief: string;
  entries: string;
  href: string;
}

export const FEATURED_STYLEATHON_CHALLENGES: readonly StyleathonChallenge[] = [
  {
    id: 'challenge-future-craft-brief',
    slug: 'future-craft-brief',
    title: 'Future Craft Brief',
    theme: 'Material innovation & circular design',
    status: 'Open',
    deadline: 'Entries close 18 April 2026',
    prize: '€10,000 + editorial feature',
    summary:
      'Design a future-facing capsule that proves responsible materials can carry real desire and a clear design signature.',
    brief:
      'Create a three-look concept using recycled or regenerated materials, with an honest account of how each piece is made.',
    entries: '240+ entries',
    href: styleathonChallengesHref,
  },
  {
    id: 'challenge-heritage-rewoven',
    slug: 'heritage-rewoven-challenge',
    title: 'Heritage, Rewoven Challenge',
    theme: 'Handloom, natural dye & living craft',
    status: 'Judging',
    deadline: 'Judging 02 – 16 May 2026',
    prize: '€8,000 + collection spotlight',
    summary:
      'Explore how living craft traditions can shape contemporary silhouettes without losing the story of the hands that make them.',
    brief:
      'Respond to a regional textile tradition through a modern wardrobe piece, documenting your process, materials and makers.',
    entries: '180+ entries',
    href: styleathonChallengesHref,
  },
  {
    id: 'challenge-unfinished-silhouette',
    slug: 'the-unfinished-silhouette',
    title: 'The Unfinished Silhouette',
    theme: 'Deconstruction & process-led tailoring',
    status: 'Upcoming',
    deadline: 'Opens 01 June 2026',
    prize: '€8,000 + Styleathon showcase',
    summary:
      'A brief for designers who treat the toile, the seam and the process as part of the finished statement.',
    brief:
      'Develop a tailoring study that leaves construction visible, balancing technical precision with an unfinished edge.',
    entries: 'Registration opens soon',
    href: styleathonChallengesHref,
  },
] as const satisfies readonly StyleathonChallenge[];

/* -------------------------------------------------------------------------- */
/* Competition Winners                                                        */
/* -------------------------------------------------------------------------- */

export interface CompetitionWinner {
  id: string;
  placement: string;
  competition: string;
  year: string;
  challenge: string;
  projectTitle: string;
  designer: string;
  designerSlug: string;
  mark: string;
  tone: string;
  description: string;
  prize: string;
  href: string;
}

export const COMPETITION_WINNERS: readonly CompetitionWinner[] = [
  {
    id: 'winner-mina-park',
    placement: 'Winner',
    competition: 'Styleathon',
    year: '2026',
    challenge: 'Future Craft Brief',
    projectTitle: 'Sculpted Resin Series',
    designer: 'Mina Park',
    designerSlug: 'mina-park',
    mark: 'MP',
    tone: 'from-[#7a5563] via-[#b78f9d] to-[#ead9df]',
    description:
      'A sculptural accessory series carved from recycled resin that brought material invention and a singular point of view to the brief.',
    prize: '€10,000 + editorial feature',
    href: '/designers/mina-park',
  },
  {
    id: 'winner-thabo-nkosi',
    placement: 'Winner',
    competition: 'Adorzia Spotlight',
    year: '2025',
    challenge: 'Circular Design Challenge',
    projectTitle: 'Indigo Lines',
    designer: 'Thabo Nkosi',
    designerSlug: 'thabo-nkosi',
    mark: 'TN',
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
    description:
      'Circular design and natural dyeing in indigo and undyed cotton, built for repair and made to be kept season after season.',
    prize: '€8,000 + material residency',
    href: '/designers/thabo-nkosi',
  },
  {
    id: 'winner-hana-kobayashi',
    placement: 'Winner',
    competition: 'Styleathon',
    year: '2025',
    challenge: 'The Unfinished Silhouette',
    projectTitle: 'City Studies Tailoring',
    designer: 'Hana Kobayashi',
    designerSlug: 'hana-kobayashi',
    mark: 'HK',
    tone: 'from-[#3f4652] via-[#7a8494] to-[#d3d5d2]',
    description:
      'Quiet silhouettes and precise construction, revealing the seams and process behind a collection shaped by the city at dawn.',
    prize: '€8,000 + showcase slot',
    href: '/designers/hana-kobayashi',
  },
  {
    id: 'winner-nia-adeyemi',
    placement: 'People’s Choice',
    competition: 'Styleathon',
    year: '2025',
    challenge: 'Heritage, Rewoven Challenge',
    projectTitle: 'Heritage Weave',
    designer: 'Nia Adeyemi',
    designerSlug: 'nia-adeyemi',
    mark: 'NA',
    tone: 'from-[#a8735a] via-[#d6a88d] to-[#ecd8c1]',
    description:
      'Handwoven textiles and natural dyes that carried living traditions into a modern wardrobe, chosen by the Adorzia community.',
    prize: '€3,000 + collection spotlight',
    href: '/designers/nia-adeyemi',
  },
] as const satisfies readonly CompetitionWinner[];

/* -------------------------------------------------------------------------- */
/* Upcoming Fashion Events                                                    */
/* -------------------------------------------------------------------------- */

export interface SpotlightEventItem {
  id: string;
  title: string;
  type: string;
  day: string;
  month: string;
  dateLabel: string;
  city: string;
  country: string;
  venue: string;
  description: string;
  status: string;
  href: string;
  ctaLabel: string;
}

export const UPCOMING_FASHION_EVENTS: readonly SpotlightEventItem[] = [
  {
    id: 'event-spotlight-showcase',
    title: 'Adorzia Spotlight Showcase 2026',
    type: 'Showcase',
    day: '18',
    month: 'Apr',
    dateLabel: '18 April 2026',
    city: 'Lagos',
    country: 'Nigeria',
    venue: 'Eko Convention Centre',
    description:
      'An evening of collections, conversation and recognition celebrating the Designer of the Month, Rising Stars and the season’s defining work.',
    status: 'Invitation only',
    href: '/editorial/spotlight-showcase-2026',
    ctaLabel: 'Read the showcase preview',
  },
  {
    id: 'event-heritage-rewoven-exhibition',
    title: 'Heritage, Rewoven: A Textile Exhibition',
    type: 'Exhibition',
    day: '02',
    month: 'May',
    dateLabel: '02 May 2026',
    city: 'Lagos',
    country: 'Nigeria',
    venue: 'Oja Collective Atelier',
    description:
      'An intimate exhibition of hand-loomed cloth, natural dyes and the maker stories behind the Heritage, Rewoven collection.',
    status: 'Open to public',
    href: '/collections/heritage-rewoven',
    ctaLabel: 'Explore the collection',
  },
  {
    id: 'event-atelier-open-studios',
    title: 'Atelier Open Studios · Paris',
    type: 'Open Studio',
    day: '16',
    month: 'May',
    dateLabel: '16 May 2026',
    city: 'Paris',
    country: 'France',
    venue: 'Maison Lumière, Le Marais',
    description:
      'Step inside the Maison Lumière atelier for a morning of couture demonstrations, fittings and conversations with the studio team.',
    status: 'Reserve a place',
    href: '/designers/maison-lumiere',
    ctaLabel: 'View atelier profile',
  },
  {
    id: 'event-styleathon-live-brief',
    title: 'Styleathon Live Brief Review',
    type: 'Live Brief',
    day: '30',
    month: 'May',
    dateLabel: '30 May 2026',
    city: 'Online',
    country: 'Worldwide',
    venue: 'Adorzia Live',
    description:
      'A live review of standout entries from the Future Craft Brief with the judging panel, followed by an open Q&A for entrants.',
    status: 'Open register',
    href: styleathonHref,
    ctaLabel: 'Explore Styleathon',
  },
] as const satisfies readonly SpotlightEventItem[];

/* -------------------------------------------------------------------------- */
/* Sponsors & Partners                                                        */
/* -------------------------------------------------------------------------- */

export interface SpotlightPartner {
  id: string;
  name: string;
  mark: string;
  tier: string;
  type: string;
  description: string;
  contribution: string;
  href: string;
  tone: string;
}

export const SPOTLIGHT_SPONSORS_PARTNERS: readonly SpotlightPartner[] = [
  {
    id: 'partner-vela-studio',
    name: 'Vela Studio',
    mark: 'VS',
    tier: 'Founding Partner',
    type: 'Fashion House',
    description:
      'Quiet luxury tailoring with an archival soul and a modern hand, supporting the next generation of creative voices.',
    contribution:
      'Backs the Designer of the Month programme and the annual Spotlight showcase.',
    href: '/brands/vela-studio',
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
  },
  {
    id: 'partner-oja-collective',
    name: 'Oja Collective',
    mark: 'OC',
    tier: 'Material Partner',
    type: 'Heritage Craft House',
    description:
      'Handwoven textiles, living traditions and contemporary silhouettes made with responsible making at the core.',
    contribution:
      'Provides hand-loomed cloth and natural-dye research for Styleathon briefs.',
    href: '/brands/oja-collective',
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
  },
  {
    id: 'partner-maison-lumiere',
    name: 'Maison Lumière',
    mark: 'ML',
    tier: 'Craft Partner',
    type: 'Couture Atelier',
    description:
      'Couture craft, precision and a study in light and movement, shaped by the atelier’s Parisian point of view.',
    contribution:
      'Hosts the Paris open-studio programme and atelier residencies for Spotlight honourees.',
    href: '/brands/maison-lumiere',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
  {
    id: 'partner-nord-atelier',
    name: 'Nord Atelier',
    mark: 'NA',
    tier: 'Showcase Partner',
    type: 'Tailoring House',
    description:
      'Evening tailoring in deep charcoals and textured wool for the modern city, with an easy Scandinavian line.',
    contribution:
      'Supports the Rising Stars editorial series and showcase production.',
    href: '/brands/nord-atelier',
    tone: 'from-[#4b4548] via-[#8b7d74] to-[#d8cbbd]',
  },
  {
    id: 'partner-fcwa',
    name: 'Fashion Council of West Africa',
    mark: 'FCWA',
    tier: 'Industry Partner',
    type: 'Fashion Council',
    description:
      'A regional council championing craft, education and responsible growth across the West African fashion industry.',
    contribution:
      'Advises on the judging panel and supports the Heritage Craft Fellowship.',
    href: '/partnerships',
    tone: 'from-[#59664f] via-[#8f9a74] to-[#d5c9a3]',
  },
  {
    id: 'partner-textile-futures-lab',
    name: 'Textile Futures Lab',
    mark: 'TFL',
    tier: 'Innovation Partner',
    type: 'Research Lab',
    description:
      'A material research collective exploring circular fibres, natural dyes and the future of responsible production.',
    contribution:
      'Co-develops the Future Craft Brief and circular material criteria for Styleathon.',
    href: '/partnerships',
    tone: 'from-[#4c5a52] via-[#88998c] to-[#d6d3bf]',
  },
] as const satisfies readonly SpotlightPartner[];
