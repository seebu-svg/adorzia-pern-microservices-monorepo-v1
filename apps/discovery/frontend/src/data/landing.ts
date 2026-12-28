import { appUrls, env } from '../utils/env';

const studioUrl = appUrls.studio;
const brandsUrl = appUrls.brands;

export const styleathonHref = env.VITE_STYLEATHON_URL || '/styleathon';
export const styleathonChallengesHref = env.VITE_STYLEATHON_URL
  ? `${env.VITE_STYLEATHON_URL}/challenges`
  : '/styleathon/challenges';

/* -------------------------------------------------------------------------- */
/* 02 — Hero Banner                                                           */
/* -------------------------------------------------------------------------- */

export interface HeroSlide {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  note: string;
}

export const HERO_SLIDES = [
  {
    eyebrow: 'The Future of Fashion',
    title: 'Behind Every Creation, There Is a Creator.',
    description:
      'Discover the creative minds shaping fashion. A world where designers are recognised, creativity is celebrated, and every fashion creation carries its rightful identity.',
    primaryLabel: 'Discover Designers',
    primaryHref: '/designers',
    secondaryLabel: 'Explore Adorzia',
    secondaryHref: '/about',
    note: 'Creativity · Identity · Recognition',
  },
  {
    eyebrow: 'Beyond the Label',
    title: 'Discover the Vision Behind the Design.',
    description:
      'Explore extraordinary collections, distinctive creative identities and the stories behind the fashion you admire.',
    primaryLabel: 'Explore Collections',
    primaryHref: '/collections',
    secondaryLabel: 'Discover Creative Talent',
    secondaryHref: '/designers',
    note: 'Collections · Vision · Craft',
  },
  {
    eyebrow: 'Where Visionaries Rise',
    title: 'Your Creativity Deserves Recognition.',
    description:
      'Build your professional identity, connect with fashion brands and turn your creative potential into meaningful opportunities.',
    primaryLabel: 'Join as Designer',
    primaryHref: `${studioUrl}/join`,
    secondaryLabel: 'Partner with Adorzia',
    secondaryHref: '/partnerships',
    note: 'Opportunity · Growth · Recognition',
  },
] as const satisfies readonly HeroSlide[];

/* -------------------------------------------------------------------------- */
/* 03 — Featured Fashion Designers                                            */
/* -------------------------------------------------------------------------- */

export interface DesignerProfile {
  name: string;
  slug: string;
  place: string;
  discipline: string;
  mark: string;
  tone: string;
}

export const FEATURED_DESIGNERS = [
  {
    name: 'Amara Okafor',
    slug: 'amara-okafor',
    place: 'Lagos, Nigeria',
    discipline: 'Contemporary craft',
    mark: 'AO',
    tone: 'from-[#987367] via-[#d6b7a2] to-[#e6d6c7]',
  },
  {
    name: 'Kofi Mensah',
    slug: 'kofi-mensah',
    place: 'Accra, Ghana',
    discipline: 'Modern menswear',
    mark: 'KM',
    tone: 'from-[#3b514c] via-[#769187] to-[#d2d3bd]',
  },
  {
    name: 'Maison Lumière',
    slug: 'maison-lumiere',
    place: 'Paris, France',
    discipline: 'Couture & textile',
    mark: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
] as const satisfies readonly DesignerProfile[];

/* -------------------------------------------------------------------------- */
/* 04 — Latest Fashion Collections                                            */
/* -------------------------------------------------------------------------- */

export const COLLECTION_CATEGORIES = [
  'Couture',
  'Bridal',
  'Luxury Pret',
  'Ready-to-Wear',
  'Menswear',
  'Textile',
] as const;

export type CollectionCategory = (typeof COLLECTION_CATEGORIES)[number];

export interface CollectionItem {
  name: string;
  slug: string;
  label: string;
  season: string;
  category: CollectionCategory;
  tone: string;
}

export const LATEST_COLLECTIONS: readonly CollectionItem[] = [
  {
    name: 'Atelier No. 9',
    slug: 'atelier-no-9',
    label: 'Maison Lumière',
    season: 'Couture 2026',
    category: 'Couture',
    tone: 'from-[#7a6a72] via-[#c8aeb1] to-[#efe3d9]',
  },
  {
    name: 'Lumière Bridal',
    slug: 'lumiere-bridal',
    label: 'Maison Lumière',
    season: 'Bridal 2026',
    category: 'Bridal',
    tone: 'from-[#b7a58d] via-[#eadfce] to-[#faf5ec]',
  },
  {
    name: 'Silk Route',
    slug: 'silk-route',
    label: 'Zari House',
    season: 'Festive 2026',
    category: 'Luxury Pret',
    tone: 'from-[#8f5b5f] via-[#c9958a] to-[#ecd6bd]',
  },
  {
    name: 'The Quiet Form',
    slug: 'the-quiet-form',
    label: 'Vela Studio',
    season: 'Spring / Summer 2026',
    category: 'Ready-to-Wear',
    tone: 'from-[#b8a18a] to-[#e6d9ca]',
  },
  {
    name: 'After Hours',
    slug: 'after-hours',
    label: 'Nord Atelier',
    season: 'Autumn / Winter 2025',
    category: 'Menswear',
    tone: 'from-[#4b4548] to-[#a48a78]',
  },
  {
    name: 'Heritage, Rewoven',
    slug: 'heritage-rewoven',
    label: 'Oja Collective',
    season: 'Resort 2026',
    category: 'Textile',
    tone: 'from-[#68746a] to-[#c5b790]',
  },
];

/* -------------------------------------------------------------------------- */
/* 06 — Emerging Fashion Talent                                               */
/* -------------------------------------------------------------------------- */

export interface EmergingDesigner {
  name: string;
  location: string;
  focus: string;
  initials: string;
}

export const EMERGING_DESIGNERS = [
  {
    name: 'Nia Adeyemi',
    location: 'Lagos, Nigeria',
    focus: 'Responsible textiles',
    initials: 'NA',
  },
  {
    name: 'Elias Laurent',
    location: 'Brussels, Belgium',
    focus: 'Experimental tailoring',
    initials: 'EL',
  },
  {
    name: 'Mina Park',
    location: 'Seoul, South Korea',
    focus: 'Modern craft',
    initials: 'MP',
  },
] as const satisfies readonly EmergingDesigner[];

/* -------------------------------------------------------------------------- */
/* 07 — Featured Fashion Brands                                               */
/* -------------------------------------------------------------------------- */

export interface BrandProfile {
  name: string;
  slug: string;
  location: string;
  category: string;
  identity: string;
  designer: string;
  initials: string;
  tone: string;
}

export const FEATURED_BRANDS = [
  {
    name: 'Vela Studio',
    slug: 'vela-studio',
    location: 'Milan, Italy',
    category: 'Ready-to-Wear',
    identity: 'Quiet luxury tailoring with an archival soul and a modern hand.',
    designer: 'Amara Okafor',
    initials: 'VS',
    tone: 'from-[#4d443e] via-[#8c7a6b] to-[#d9cbb8]',
  },
  {
    name: 'Oja Collective',
    slug: 'oja-collective',
    location: 'Lagos, Nigeria',
    category: 'Heritage Craft',
    identity:
      'Handwoven textiles, living traditions and contemporary silhouettes.',
    designer: 'Nia Adeyemi',
    initials: 'OC',
    tone: 'from-[#3d4a41] via-[#71806d] to-[#c9bb93]',
  },
  {
    name: 'Maison Lumière',
    slug: 'maison-lumiere',
    location: 'Paris, France',
    category: 'Couture & Bridal',
    identity: 'Couture craft, precision and a study in light and movement.',
    designer: 'Maison Lumière',
    initials: 'ML',
    tone: 'from-[#6e5d69] via-[#ad98a1] to-[#e5d9d0]',
  },
] as const satisfies readonly BrandProfile[];

/* -------------------------------------------------------------------------- */
/* 09 — Designer Stories & Interviews                                         */
/* -------------------------------------------------------------------------- */

export interface StoryItem {
  type: string;
  title: string;
  description: string;
  slug: string;
}

export const DESIGNER_STORIES = [
  {
    type: 'Designer story',
    title: 'A softer kind of statement',
    description:
      'Amara Okafor on memory, making and the meaning held in material.',
    slug: 'a-softer-kind-of-statement',
  },
  {
    type: 'Interview',
    title: 'The hands behind the weave',
    description:
      'Nia Adeyemi shares how heritage craft shapes her creative philosophy.',
    slug: 'the-hands-behind-the-weave',
  },
  {
    type: 'Studio visit',
    title: 'Light, form and feeling',
    description:
      "Inside Maison Lumière's Paris atelier, where couture meets quiet precision.",
    slug: 'light-form-and-feeling',
  },
] as const satisfies readonly StoryItem[];

/* -------------------------------------------------------------------------- */
/* 10 — Open Collaboration Opportunities                                      */
/* -------------------------------------------------------------------------- */

export interface OpportunityType {
  title: string;
  description: string;
}

export const OPPORTUNITY_TYPES = [
  {
    title: 'Paid Design Projects',
    description:
      'Commission-ready briefs with clear scope, timelines and budget.',
  },
  {
    title: 'Freelance Collaborations',
    description:
      'Flexible creative partnerships with brands and independent studios.',
  },
  {
    title: 'Design Commissions',
    description:
      'One-off pieces and capsule collections created to a distinctive brief.',
  },
  {
    title: 'Career Opportunities',
    description: 'Full-time design roles with forward-thinking fashion houses.',
  },
  {
    title: 'Fashion Internships',
    description:
      'Learn alongside established designers, ateliers and creative teams.',
  },
] as const satisfies readonly OpportunityType[];

/* -------------------------------------------------------------------------- */
/* 12 — Adorzia Styleathon                                                    */
/* -------------------------------------------------------------------------- */

export interface StyleathonStep {
  number: string;
  title: string;
  description: string;
}

export const STYLEATHON_STEPS = [
  {
    number: '01',
    title: 'Curated challenges',
    description:
      'Fresh creative briefs designed to stretch your imagination and craft.',
  },
  {
    number: '02',
    title: 'Creative arena',
    description:
      'Develop and present original work alongside fellow fashion designers.',
  },
  {
    number: '03',
    title: 'Industry recognition',
    description:
      'Earn visibility, feedback and recognition for standout creative thinking.',
  },
] as const satisfies readonly StyleathonStep[];

/* -------------------------------------------------------------------------- */
/* 13 — Fashion Films & Behind the Scenes                                     */
/* -------------------------------------------------------------------------- */

export interface FilmItem {
  title: string;
  category: string;
  duration: string;
  description: string;
}

export const FASHION_FILMS = [
  {
    title: 'Inside the Atelier',
    category: 'Behind the scenes',
    duration: '06:24',
    description:
      'A quiet look at the rituals, sketches and hands behind a Vela Studio collection.',
  },
  {
    title: 'The Making of The Quiet Form',
    category: 'Craft film',
    duration: '08:12',
    description:
      'From first toile to final look — the patience and precision of independent craft.',
  },
  {
    title: 'A Day with Nia Adeyemi',
    category: 'Designer portrait',
    duration: '05:40',
    description:
      'Follow a rising designer through inspiration, material and making in Lagos.',
  },
] as const satisfies readonly FilmItem[];

/* -------------------------------------------------------------------------- */
/* 14 — Editorial & Fashion News                                              */
/* -------------------------------------------------------------------------- */

export interface EditorialItem {
  category: string;
  title: string;
  description: string;
  slug: string;
}

export const EDITORIAL_ARTICLES = [
  {
    category: 'Industry perspective',
    title: 'Who gets named in the story?',
    description:
      'Why clear creative attribution matters to the future of fashion.',
    slug: 'who-gets-named-in-the-story',
  },
  {
    category: 'Designer interview',
    title: 'A conversation with Maison Lumière',
    description:
      'On craft, restraint and designing pieces that carry a signature.',
    slug: 'conversation-with-maison-lumiere',
  },
  {
    category: 'Craft & heritage',
    title: 'The future of handwoven textiles',
    description:
      'How a new generation is carrying living traditions into modern wardrobes.',
    slug: 'future-of-handwoven-textiles',
  },
] as const satisfies readonly EditorialItem[];

/* -------------------------------------------------------------------------- */
/* 15 — The Adorzia Ecosystem                                                 */
/* -------------------------------------------------------------------------- */

export type EcosystemKey =
  | 'discovery'
  | 'studio'
  | 'brand'
  | 'styleathon'
  | 'spotlight';

export interface EcosystemItem {
  key: EcosystemKey;
  name: string;
  description: string;
  href: string;
}

export const ECOSYSTEM_ITEMS = [
  {
    key: 'discovery',
    name: 'Adorzia Discovery',
    description:
      'Discover designers, fashion brands, collections and the creative identities behind fashion.',
    href: '/',
  },
  {
    key: 'studio',
    name: 'Adorzia Studio',
    description:
      'Build your professional identity, develop your portfolio, explore StyleBoxes and access creative opportunities.',
    href: studioUrl,
  },
  {
    key: 'brand',
    name: 'Adorzia Brand',
    description:
      'Discover exceptional talent, commission creative work and manage meaningful designer collaborations.',
    href: brandsUrl,
  },
  {
    key: 'styleathon',
    name: 'Adorzia Styleathon',
    description:
      'Challenge your creativity, compete with fellow designers and earn professional recognition.',
    href: styleathonHref,
  },
  {
    key: 'spotlight',
    name: 'Adorzia Spotlight',
    description:
      'Discover and celebrate outstanding fashion talent and creative achievements.',
    href: '/spotlight',
  },
] as const satisfies readonly EcosystemItem[];

/* -------------------------------------------------------------------------- */
/* 16 — Join the Adorzia Community                                            */
/* -------------------------------------------------------------------------- */

export interface CommunityPath {
  audience: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  tone: 'designer' | 'brand';
}

export const COMMUNITY_PATHS = [
  {
    audience: 'For Designers',
    tagline: 'Your talent. Your identity. Your future.',
    description:
      'Build a professional presence, showcase your creativity, discover opportunities and receive recognition for your work.',
    ctaLabel: 'Join as Designer',
    ctaHref: `${studioUrl}/join`,
    tone: 'designer',
  },
  {
    audience: 'For Brands',
    tagline: 'Exceptional talent. Meaningful collaborations.',
    description:
      'Discover creative professionals, build stronger design teams and celebrate the talent behind your collections.',
    ctaLabel: 'Join as Brand',
    ctaHref: `${brandsUrl}/join`,
    tone: 'brand',
  },
] as const satisfies readonly CommunityPath[];
