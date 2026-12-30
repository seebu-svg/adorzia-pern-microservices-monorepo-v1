import type { DashboardTone } from '@adorzia/ui';

import {
  INITIAL_CREDITS,
  type DesignCredit,
} from '../features/design-credits/data/mockCredits';

export interface PortfolioCollection {
  id: string;
  name: string;
  description: string;
  season: string;
  projectIds: readonly string[];
  visibility: 'Public' | 'Private' | 'Mixed';
  updated: string;
  tone: DashboardTone;
}

export const PORTFOLIO_COLLECTIONS: readonly PortfolioCollection[] = [
  {
    id: 'collection-eveningwear-atelier',
    name: 'Eveningwear Atelier',
    description:
      'Sculpted occasionwear, outerwear and liquid satin pieces from the core evening line.',
    season: 'AW26 – SS27',
    projectIds: [
      'portfolio-velvet-noir',
      'portfolio-noir-opera-coat',
      'portfolio-liquid-satin-slip',
    ],
    visibility: 'Public',
    updated: 'Updated 28 Dec 2026',
    tone: 'accent',
  },
  {
    id: 'collection-bridal-capsule',
    name: 'Bridal Capsule',
    description:
      'Hand-finished bridal gowns, veils and ceremonial separates for private clients.',
    season: 'Bridal 26 – 27',
    projectIds: [
      'portfolio-ivory-silk-gown',
      'portfolio-bridal-lookbook-26',
      'portfolio-hand-embroidered-veil',
      'portfolio-kora-bridal-separates',
    ],
    visibility: 'Mixed',
    updated: 'Updated 22 Dec 2026',
    tone: 'info',
  },
  {
    id: 'collection-resort-tailoring',
    name: 'Resort Tailoring',
    description:
      'Lightweight tailoring and modular resort capsules built for warm-weather wardrobes.',
    season: 'Resort 27',
    projectIds: [
      'portfolio-sculpted-tailored-blazer',
      'portfolio-resort-tailoring-27',
    ],
    visibility: 'Public',
    updated: 'Updated 18 Dec 2026',
    tone: 'success',
  },
  {
    id: 'collection-atelier-noir',
    name: 'Atelier Noir · SS27',
    description:
      'Work-in-progress couture story exploring architectural volume and hand-finished texture.',
    season: 'SS27',
    projectIds: ['portfolio-atelier-noir-ss27'],
    visibility: 'Private',
    updated: 'Updated 12 Dec 2026',
    tone: 'primary',
  },
];

export interface ArchivedDesign {
  id: string;
  title: string;
  category: string;
  season: string;
  archivedAt: string;
  reason: string;
  tone: DashboardTone;
}

export const PORTFOLIO_ARCHIVED_DESIGNS: readonly ArchivedDesign[] = [
  {
    id: 'archive-botanical-print-capsule',
    title: 'Botanical Print Capsule',
    category: 'Textile capsule',
    season: 'SS25',
    archivedAt: '14 Aug 2026',
    reason: 'Print story superseded by Indigo Heritage.',
    tone: 'muted',
  },
  {
    id: 'archive-winter-cape-study',
    title: 'Winter Cape Study',
    category: 'Outerwear',
    season: 'AW25',
    archivedAt: '02 Jul 2026',
    reason: 'Silhouette folded into the Noir Opera Coat.',
    tone: 'warning',
  },
  {
    id: 'archive-holiday-atelier-edit',
    title: 'Holiday Atelier Edit',
    category: 'Eveningwear',
    season: 'Holiday 24',
    archivedAt: '19 Feb 2026',
    reason: 'Seasonal edit retired after final production run.',
    tone: 'info',
  },
];

export const DDP_PASSPORT = {
  id: 'DDP-AO-2026-0148',
  status: 'Verified passport',
  owner: 'Amara Okafor',
  studio: 'Maison Okafor',
  issued: 'Issued 12 Nov 2026',
  nextReview: 'Next review Nov 2027',
  summary:
    'A verified record of creative contributions, brand collaborations and recognition across Amara Okafor’s professional practice.',
} as const;

export interface PassportContribution {
  id: string;
  creditId: string;
  title: string;
  brand: string;
  role: string;
  category: string;
  season: string;
  year: string;
  passport: string;
  verifiedOn: string;
}

function toPassportContribution(credit: DesignCredit): PassportContribution {
  return {
    id: `contribution-${credit.id}`,
    creditId: credit.id,
    title: credit.title,
    brand: credit.brand,
    role: credit.role.join(', '),
    category: credit.category,
    season: credit.season,
    year: credit.year,
    passport: credit.passport,
    verifiedOn: credit.verificationDate ?? credit.releaseDate,
  };
}

export const DDP_VERIFIED_CONTRIBUTIONS: readonly PassportContribution[] =
  INITIAL_CREDITS.filter((credit) => credit.status === 'Verified').map(
    toPassportContribution,
  );

export const DDP_CREDIT_SUMMARY = {
  total: INITIAL_CREDITS.length,
  verified: INITIAL_CREDITS.filter((credit) => credit.status === 'Verified')
    .length,
  inReview: INITIAL_CREDITS.filter(
    (credit) =>
      credit.status === 'Under Review' ||
      credit.status === 'Awaiting Brand Confirmation',
  ).length,
  disputed: INITIAL_CREDITS.filter((credit) => credit.status === 'Disputed')
    .length,
  credits: INITIAL_CREDITS,
} as const;

export type CollaborationStatus = 'Active' | 'Completed' | 'Verified';

export interface PassportBrandCollaboration {
  id: string;
  brand: string;
  collection: string;
  role: string;
  season: string;
  status: CollaborationStatus;
  contribution: string;
  tone: DashboardTone;
}

export const DDP_BRAND_COLLABORATIONS: readonly PassportBrandCollaboration[] = [
  {
    id: 'collab-maison-lumiere',
    brand: 'Maison Lumière',
    collection: 'Atelier Noir · SS27',
    role: 'Creative Director',
    season: 'SS27',
    status: 'Active',
    contribution:
      'Leading seasonal eveningwear direction and a six-look collaborative capsule.',
    tone: 'accent',
  },
  {
    id: 'collab-maison-aurelle',
    brand: 'Maison Aurelle',
    collection: 'The Imperial Edit',
    role: 'Lead Fashion Designer',
    season: 'Spring 2025',
    status: 'Verified',
    contribution:
      'Directed silhouette language and delivered eight occasionwear looks.',
    tone: 'info',
  },
  {
    id: 'collab-studio-mehr',
    brand: 'Studio Mehr',
    collection: 'Indigo Heritage',
    role: 'Textile & Print Designer',
    season: 'Resort 2024',
    status: 'Verified',
    contribution:
      'Developed hand-drawn indigo prints and mill-ready repeat artwork.',
    tone: 'success',
  },
  {
    id: 'collab-atelier-serein',
    brand: 'Atelier Serein',
    collection: 'The New Heirloom',
    role: 'Designer',
    season: 'Spring 2023',
    status: 'Completed',
    contribution:
      'Authored eight womenswear looks across ready-to-wear and private client.',
    tone: 'primary',
  },
  {
    id: 'collab-maison-elara',
    brand: 'Maison Elara',
    collection: 'Sovereign Silhouettes',
    role: 'Contributing Designer',
    season: 'Spring 2025',
    status: 'Verified',
    contribution:
      'Contributed structured tailoring concepts and fitting refinements.',
    tone: 'accent',
  },
  {
    id: 'collab-n19-studio',
    brand: 'N° 19 Studio',
    collection: 'Botanical Narratives',
    role: 'Textile Designer',
    season: '2020 – 2021',
    status: 'Completed',
    contribution:
      'Created botanical print stories and coordinated screen-printing trials.',
    tone: 'muted',
  },
];

export type TimelineKind =
  | 'Education'
  | 'Role'
  | 'Collection'
  | 'Credit'
  | 'Recognition';

export interface ProfessionalTimelineEntry {
  id: string;
  year: string;
  date: string;
  title: string;
  organization: string;
  description: string;
  kind: TimelineKind;
  tone: DashboardTone;
}

export const DDP_PROFESSIONAL_TIMELINE: readonly ProfessionalTimelineEntry[] = [
  {
    id: 'timeline-2026-passport',
    year: '2026',
    date: 'Nov 2026',
    title: 'Digital Design Passport verified',
    organization: 'Adorzia Studio',
    description:
      'Identity, studio, portfolio and contribution history reviewed and issued.',
    kind: 'Credit',
    tone: 'accent',
  },
  {
    id: 'timeline-2026-atelier-noir',
    year: '2026',
    date: 'Sep 2026',
    title: 'Atelier Noir · SS27 in development',
    organization: 'Maison Okafor',
    description:
      'Twelve-look couture collection directed from concept through fittings.',
    kind: 'Collection',
    tone: 'primary',
  },
  {
    id: 'timeline-2026-design-credits',
    year: '2026',
    date: 'Mar 2026',
    title: 'Verified contributions across three brands',
    organization: 'Adorzia Studio',
    description:
      'Recorded lead and contributing design roles for Maison Aurelle, Maison Elara and Studio Mehr.',
    kind: 'Credit',
    tone: 'success',
  },
  {
    id: 'timeline-2025-spotlight',
    year: '2025',
    date: 'Aug 2025',
    title: 'Studio Spotlight feature',
    organization: 'Adorzia Editorial',
    description:
      'Selected as an emerging designer shaping material-led eveningwear.',
    kind: 'Recognition',
    tone: 'warning',
  },
  {
    id: 'timeline-2025-maison-aurelle',
    year: '2025',
    date: 'Mar 2025',
    title: 'The Imperial Edit released',
    organization: 'Maison Aurelle',
    description:
      'Eight-look eveningwear collection delivered as Lead Fashion Designer.',
    kind: 'Collection',
    tone: 'info',
  },
  {
    id: 'timeline-2023-maison-okafor',
    year: '2023',
    date: 'Jun 2023',
    title: 'Founded Maison Okafor',
    organization: 'Maison Okafor · Lagos',
    description:
      'Opened a small artisan atelier focused on hand finishing and limited runs.',
    kind: 'Role',
    tone: 'accent',
  },
  {
    id: 'timeline-2021-atelier-serein',
    year: '2021',
    date: 'Apr 2021',
    title: 'Designer · Atelier Serein',
    organization: 'Atelier Serein · Lagos',
    description:
      'Led occasionwear lines and fittings across ready-to-wear collections.',
    kind: 'Role',
    tone: 'muted',
  },
  {
    id: 'timeline-2019-education',
    year: '2019',
    date: 'Sep 2019',
    title: 'B.Des. Fashion Design',
    organization: 'National Institute of Fashion Technology',
    description:
      'Graduated with distinction in draping, pattern cutting and textile development.',
    kind: 'Education',
    tone: 'info',
  },
];

export type AchievementKind =
  | 'tier'
  | 'curator'
  | 'finalist'
  | 'spotlight'
  | 'certification'
  | 'credit';

export interface PassportAchievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
  kind: AchievementKind;
  tone: DashboardTone;
}

export const DDP_AWARDS_ACHIEVEMENTS: readonly PassportAchievement[] = [
  {
    id: 'award-designer-rank-apprentice',
    title: 'Designer Rank: Apprentice',
    issuer: 'Adorzia Studio',
    date: '2026',
    detail: 'Reached Apprentice Designer through evaluated StyleBoxes.',
    kind: 'tier',
    tone: 'accent',
  },
  {
    id: 'award-stylebox-curator',
    title: 'StyleBox Curator',
    issuer: 'Adorzia StyleBoxes',
    date: '2025',
    detail: 'Published 10 thoughtful style stories for the Studio community.',
    kind: 'curator',
    tone: 'info',
  },
  {
    id: 'award-styleathon-finalist',
    title: 'Styleathon Finalist',
    issuer: 'Future Heritage Challenge',
    date: '2025',
    detail:
      'Selected among the top 12 finalists for a heritage-inspired capsule.',
    kind: 'finalist',
    tone: 'warning',
  },
  {
    id: 'award-studio-spotlight',
    title: 'Studio Spotlight',
    issuer: 'Adorzia Editorial',
    date: '2025',
    detail: 'Featured emerging designer across the Studio discovery edit.',
    kind: 'spotlight',
    tone: 'success',
  },
  {
    id: 'award-clo3d',
    title: 'CLO 3D Certified',
    issuer: 'CLO Virtual Fashion',
    date: '2024',
    detail: 'Level 1 certification for digital garment prototyping and fit.',
    kind: 'certification',
    tone: 'primary',
  },
  {
    id: 'award-first-credit',
    title: 'First Verified Contribution',
    issuer: 'Adorzia Digital Design Passport',
    date: '2024',
    detail: 'First verified creative contribution recorded in the passport.',
    kind: 'credit',
    tone: 'muted',
  },
];

export interface PublishedCollectionRecord {
  id: string;
  title: string;
  brand: string;
  season: string;
  year: string;
  looks: number;
  status: 'Verified' | 'Published';
  creditId: string;
  tone: DashboardTone;
}

export const DDP_PUBLISHED_COLLECTIONS: readonly PublishedCollectionRecord[] = [
  {
    id: 'published-imperial-edit',
    title: 'The Imperial Edit',
    brand: 'Maison Aurelle',
    season: 'Spring',
    year: '2025',
    looks: 8,
    status: 'Verified',
    creditId: 'ADC-2025-0184',
    tone: 'accent',
  },
  {
    id: 'published-sovereign-silhouettes',
    title: 'Sovereign Silhouettes',
    brand: 'Maison Elara',
    season: 'Spring',
    year: '2025',
    looks: 6,
    status: 'Verified',
    creditId: 'ADC-2025-0116',
    tone: 'info',
  },
  {
    id: 'published-indigo-heritage',
    title: 'Indigo Heritage',
    brand: 'Studio Mehr',
    season: 'Resort',
    year: '2024',
    looks: 10,
    status: 'Verified',
    creditId: 'ADC-2024-0902',
    tone: 'success',
  },
  {
    id: 'published-new-heirloom',
    title: 'The New Heirloom',
    brand: 'Atelier Serein',
    season: 'Spring',
    year: '2023',
    looks: 8,
    status: 'Published',
    creditId: 'Portfolio collection',
    tone: 'primary',
  },
];

export interface CreativeRecognition {
  id: string;
  title: string;
  source: string;
  year: string;
  quote: string;
  tone: DashboardTone;
}

export const DDP_CREATIVE_RECOGNITION: readonly CreativeRecognition[] = [
  {
    id: 'recognition-designer-to-watch',
    title: 'Designer to Watch',
    source: 'The Lagos Review',
    year: '2026',
    quote:
      'Amara Okafor builds eveningwear with a sculptor’s restraint and a textile archivist’s eye.',
    tone: 'accent',
  },
  {
    id: 'recognition-material-innovator',
    title: 'Material Innovator',
    source: 'Vogue Africa Voices',
    year: '2025',
    quote:
      'Her indigo and silk experiments feel rooted in craft yet entirely modern.',
    tone: 'info',
  },
  {
    id: 'recognition-emerging-talent',
    title: 'Emerging Talent Showcase',
    source: 'Adorzia Editorial',
    year: '2025',
    quote:
      'A designer whose slow-made approach produces quietly confident silhouettes.',
    tone: 'success',
  },
  {
    id: 'recognition-circular-craft',
    title: 'Circular Craft Panelist',
    source: 'Fashion Futures Forum',
    year: '2025',
    quote:
      'Invited contributor on repair-friendly construction and limited-run production.',
    tone: 'warning',
  },
];
