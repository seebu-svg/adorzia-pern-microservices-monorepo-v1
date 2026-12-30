import type { DashboardTone } from '@adorzia/ui';

import type { StudioBadgeVariant } from './studioModules';

/* --------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------ */

export type PublicationKind =
  | 'Lookbook'
  | 'Editorial'
  | 'Campaign'
  | 'Collection';

export const PUBLICATION_KINDS: readonly PublicationKind[] = [
  'Lookbook',
  'Editorial',
  'Campaign',
  'Collection',
];

export type PublicationStatus =
  | 'Draft'
  | 'Submitted'
  | 'In review'
  | 'Changes requested'
  | 'Approved'
  | 'Rejected'
  | 'Published';

export type PublicationAdminApproval = 'Not requested' | 'Pending' | 'Approved';

export interface PublicationFeedbackEntry {
  id: string;
  reviewer: string;
  role: string;
  date: string;
  decision: string;
  note: string;
  variant: StudioBadgeVariant;
}

export interface PublicationHistoryEntry {
  id: string;
  date: string;
  event: string;
  actor: string;
  status: PublicationStatus;
}

export interface PublicationAttributionEntry {
  id: string;
  name: string;
  role: string;
  credit: string;
  publicCredit: boolean;
  tone: DashboardTone;
}

export interface StudioPublicationRecord {
  id: string;
  title: string;
  kind: PublicationKind;
  collection: string;
  status: PublicationStatus;
  stage: string;
  progress: number;
  submitted: string;
  reviewer: string;
  views: number;
  tags: readonly string[];
  description: string;
  note?: string;
  publishedDate?: string;
  publicUrl?: string;
  adminApproval: PublicationAdminApproval;
  feedback: readonly PublicationFeedbackEntry[];
  history: readonly PublicationHistoryEntry[];
  attribution: readonly PublicationAttributionEntry[];
}

export const PUBLICATION_STATUS_BADGE: Record<
  PublicationStatus,
  StudioBadgeVariant
> = {
  Draft: 'muted',
  Submitted: 'info',
  'In review': 'warning',
  'Changes requested': 'danger',
  Approved: 'gold',
  Rejected: 'danger',
  Published: 'success',
};

export const PUBLICATION_STATUS_TONE: Record<PublicationStatus, DashboardTone> =
  {
    Draft: 'muted',
    Submitted: 'info',
    'In review': 'warning',
    'Changes requested': 'danger',
    Approved: 'accent',
    Rejected: 'danger',
    Published: 'success',
  };

export const PUBLICATION_ADMIN_APPROVAL_BADGE: Record<
  PublicationAdminApproval,
  StudioBadgeVariant
> = {
  'Not requested': 'muted',
  Pending: 'warning',
  Approved: 'success',
};

/* --------------------------------------------------------------------------
 * My publications
 * ------------------------------------------------------------------------ */

export const PUBLICATIONS_LIBRARY: readonly StudioPublicationRecord[] = [
  {
    id: 'publication-atelier-noir',
    title: 'Atelier Noir · SS27 Lookbook',
    kind: 'Lookbook',
    collection: 'Atelier Noir · SS27',
    status: 'In review',
    stage: 'Brand sign-off',
    progress: 72,
    submitted: '28 Dec',
    reviewer: 'Lena Fischer · Maison Lumière',
    views: 0,
    tags: ['Lookbook', 'Runway'],
    description:
      'Twelve-look eveningwear lookbook blending sculptural tailoring with fluid drape for the Maison Lumière runway season.',
    note: 'Three look captions need final fabric credits before approval.',
    adminApproval: 'Not requested',
    feedback: [
      {
        id: 'feedback-atelier-noir-1',
        reviewer: 'Lena Fischer',
        role: 'Creative Director, Maison Lumière',
        date: '29 Dec 2026',
        decision: 'In review',
        note: 'The silhouette story is strong. Tighten the fabric credits on looks 04, 08 and 11 before brand sign-off.',
        variant: 'warning',
      },
      {
        id: 'feedback-atelier-noir-2',
        reviewer: 'Adorzia Editorial',
        role: 'Editorial triage',
        date: '28 Dec 2026',
        decision: 'Accepted for review',
        note: 'Complete lookbook package received. Routed to brand review and editorial scheduling.',
        variant: 'info',
      },
    ],
    history: [
      {
        id: 'history-atelier-noir-3',
        date: '30 Dec 2026',
        event: 'Brand sign-off in progress',
        actor: 'Lena Fischer · Maison Lumière',
        status: 'In review',
      },
      {
        id: 'history-atelier-noir-2',
        date: '29 Dec 2026',
        event: 'Editorial triage completed',
        actor: 'Adorzia Editorial',
        status: 'In review',
      },
      {
        id: 'history-atelier-noir-1',
        date: '28 Dec 2026',
        event: 'Submitted for publication',
        actor: 'Amara Okafor',
        status: 'Submitted',
      },
    ],
    attribution: [
      {
        id: 'attribution-atelier-noir-1',
        name: 'Amara Okafor',
        role: 'Creative Director and Designer',
        credit: 'Lead design credit',
        publicCredit: true,
        tone: 'accent',
      },
      {
        id: 'attribution-atelier-noir-2',
        name: 'Mina Rahman',
        role: 'Technical Flats',
        credit: 'Design team credit',
        publicCredit: true,
        tone: 'primary',
      },
      {
        id: 'attribution-atelier-noir-3',
        name: 'Malik Johnson',
        role: 'Styling',
        credit: 'Editorial styling credit',
        publicCredit: true,
        tone: 'info',
      },
      {
        id: 'attribution-atelier-noir-4',
        name: 'Maison Okafor Atelier',
        role: 'Sampling and Production',
        credit: 'Atelier production credit',
        publicCredit: false,
        tone: 'muted',
      },
    ],
  },
  {
    id: 'publication-bridal-26',
    title: 'Bridal Lookbook 26',
    kind: 'Lookbook',
    collection: 'Bridal Lookbook 26',
    status: 'Published',
    stage: 'Live on Adorzia',
    progress: 100,
    submitted: '12 Dec',
    reviewer: 'Adorzia editorial',
    views: 12480,
    tags: ['Bridal', 'Published'],
    description:
      'Published bridal lookbook with campaign imagery, hand-finished veil studies and storefront links across eight looks.',
    publishedDate: '18 Dec 2026',
    publicUrl: 'adorzia.com/spotlight/bridal-lookbook-26',
    adminApproval: 'Approved',
    feedback: [
      {
        id: 'feedback-bridal-1',
        reviewer: 'Adorzia Editorial',
        role: 'Bridal jury panel',
        date: '16 Dec 2026',
        decision: 'Approved for publication',
        note: 'A complete bridal world. The veil study and hand-finished hem notes made the collection feel saleable and personal.',
        variant: 'success',
      },
      {
        id: 'feedback-bridal-2',
        reviewer: 'Lena Fischer',
        role: 'Brand Partnerships, Maison Lumière',
        date: '14 Dec 2026',
        decision: 'Approved with notes',
        note: 'Clear campaign captions. Add the fabric partner credit to look 06.',
        variant: 'info',
      },
    ],
    history: [
      {
        id: 'history-bridal-4',
        date: '18 Dec 2026',
        event: 'Published on Adorzia Spotlight',
        actor: 'Adorzia Editorial',
        status: 'Published',
      },
      {
        id: 'history-bridal-3',
        date: '17 Dec 2026',
        event: 'Administrative approval granted',
        actor: 'Adorzia Admin',
        status: 'Approved',
      },
      {
        id: 'history-bridal-2',
        date: '15 Dec 2026',
        event: 'Editorial review completed',
        actor: 'Adorzia Editorial',
        status: 'In review',
      },
      {
        id: 'history-bridal-1',
        date: '12 Dec 2026',
        event: 'Submitted for publication',
        actor: 'Amara Okafor',
        status: 'Submitted',
      },
    ],
    attribution: [
      {
        id: 'attribution-bridal-1',
        name: 'Amara Okafor',
        role: 'Designer and Creative Director',
        credit: 'Lead design credit',
        publicCredit: true,
        tone: 'accent',
      },
      {
        id: 'attribution-bridal-2',
        name: 'Sofia Rossi',
        role: 'Stylist',
        credit: 'Editorial styling credit',
        publicCredit: true,
        tone: 'info',
      },
      {
        id: 'attribution-bridal-3',
        name: 'Malik Johnson',
        role: 'Photography Direction',
        credit: 'Campaign credit',
        publicCredit: true,
        tone: 'primary',
      },
      {
        id: 'attribution-bridal-4',
        name: 'Ari Khan',
        role: 'Hand Embroidery',
        credit: 'Craft credit',
        publicCredit: true,
        tone: 'success',
      },
    ],
  },
  {
    id: 'publication-capsule-04',
    title: 'Atelier Capsule 04 · Preview',
    kind: 'Collection',
    collection: 'Atelier Capsule 04',
    status: 'Draft',
    stage: 'Media upload',
    progress: 35,
    submitted: 'Not submitted',
    reviewer: 'Unassigned',
    views: 0,
    tags: ['Resort', 'Capsule'],
    description:
      'Exploratory resort capsule of interchange pieces built around printed fabrics and zero-waste drape.',
    note: 'Add flat lay imagery and the textile story for all six looks.',
    adminApproval: 'Not requested',
    feedback: [],
    history: [
      {
        id: 'history-capsule-2',
        date: '27 Dec 2026',
        event: 'Draft media assembled',
        actor: 'Amara Okafor',
        status: 'Draft',
      },
      {
        id: 'history-capsule-1',
        date: '22 Dec 2026',
        event: 'Draft created',
        actor: 'Amara Okafor',
        status: 'Draft',
      },
    ],
    attribution: [
      {
        id: 'attribution-capsule-1',
        name: 'Amara Okafor',
        role: 'Designer',
        credit: 'Lead design credit',
        publicCredit: true,
        tone: 'accent',
      },
      {
        id: 'attribution-capsule-2',
        name: 'Ari Khan',
        role: 'Textile Design',
        credit: 'Print and weave credit',
        publicCredit: true,
        tone: 'info',
      },
    ],
  },
  {
    id: 'publication-quiet-luxury',
    title: 'Quiet Luxury: A Studio Essay',
    kind: 'Editorial',
    collection: 'Studio Journal',
    status: 'Changes requested',
    stage: 'Editorial revision',
    progress: 55,
    submitted: '20 Dec',
    reviewer: 'Adorzia editorial',
    views: 0,
    tags: ['Editorial', 'Journal'],
    description:
      'A studio essay on restraint, material honesty and the quiet codes of modern luxury tailoring.',
    note: 'Editor requested a shorter introduction and two additional references.',
    adminApproval: 'Not requested',
    feedback: [
      {
        id: 'feedback-quiet-1',
        reviewer: 'Adorzia Editorial',
        role: 'Features Editor',
        date: '23 Dec 2026',
        decision: 'Revision requested',
        note: 'Trim the introduction by two paragraphs and add two archive references that support the closing argument.',
        variant: 'warning',
      },
      {
        id: 'feedback-quiet-2',
        reviewer: 'Lena Fischer',
        role: 'Brand Partnerships, Maison Lumière',
        date: '22 Dec 2026',
        decision: 'Comment',
        note: 'The material honesty section could mention the mill partnership.',
        variant: 'info',
      },
    ],
    history: [
      {
        id: 'history-quiet-3',
        date: '23 Dec 2026',
        event: 'Revision requested by editor',
        actor: 'Adorzia Editorial',
        status: 'Changes requested',
      },
      {
        id: 'history-quiet-2',
        date: '21 Dec 2026',
        event: 'Editorial review started',
        actor: 'Adorzia Editorial',
        status: 'In review',
      },
      {
        id: 'history-quiet-1',
        date: '20 Dec 2026',
        event: 'Submitted for publication',
        actor: 'Amara Okafor',
        status: 'Submitted',
      },
    ],
    attribution: [
      {
        id: 'attribution-quiet-1',
        name: 'Amara Okafor',
        role: 'Author and Designer',
        credit: 'Writing and design credit',
        publicCredit: true,
        tone: 'accent',
      },
      {
        id: 'attribution-quiet-2',
        name: 'Maison Lumière Archive',
        role: 'Reference Archive',
        credit: 'Archive credit',
        publicCredit: true,
        tone: 'muted',
      },
    ],
  },
  {
    id: 'publication-resort-campaign',
    title: 'Resort Tailoring 27 Campaign',
    kind: 'Campaign',
    collection: 'Resort Tailoring 27',
    status: 'Approved',
    stage: 'Awaiting public website release',
    progress: 92,
    submitted: '22 Dec',
    reviewer: 'Lena Fischer · Maison Lumière',
    views: 0,
    tags: ['Campaign', 'Collaboration'],
    description:
      'Brand campaign pairing resort tailoring with atelier craft for the Maison Lumière spring release.',
    publishedDate: 'Scheduled 06 Jan 2027',
    adminApproval: 'Pending',
    feedback: [
      {
        id: 'feedback-resort-1',
        reviewer: 'Lena Fischer',
        role: 'Creative Director, Maison Lumière',
        date: '27 Dec 2026',
        decision: 'Approved with notes',
        note: 'Campaign is cleared. Keep the sailcloth credit visible in the hero caption.',
        variant: 'success',
      },
      {
        id: 'feedback-resort-2',
        reviewer: 'Adorzia Editorial',
        role: 'Editorial triage',
        date: '24 Dec 2026',
        decision: 'In review',
        note: 'Schedule to the Spotlight home slot once administrative approval is granted.',
        variant: 'warning',
      },
    ],
    history: [
      {
        id: 'history-resort-3',
        date: '27 Dec 2026',
        event: 'Brand approval granted',
        actor: 'Lena Fischer · Maison Lumière',
        status: 'Approved',
      },
      {
        id: 'history-resort-2',
        date: '25 Dec 2026',
        event: 'Editorial review completed',
        actor: 'Adorzia Editorial',
        status: 'In review',
      },
      {
        id: 'history-resort-1',
        date: '22 Dec 2026',
        event: 'Submitted for publication',
        actor: 'Amara Okafor',
        status: 'Submitted',
      },
    ],
    attribution: [
      {
        id: 'attribution-resort-1',
        name: 'Amara Okafor',
        role: 'Designer',
        credit: 'Lead design credit',
        publicCredit: true,
        tone: 'accent',
      },
      {
        id: 'attribution-resort-2',
        name: 'Marcus Chen',
        role: 'Pattern Maker',
        credit: 'Tailoring credit',
        publicCredit: true,
        tone: 'primary',
      },
      {
        id: 'attribution-resort-3',
        name: 'Sofia Rossi',
        role: 'Stylist',
        credit: 'Campaign styling credit',
        publicCredit: true,
        tone: 'info',
      },
    ],
  },
  {
    id: 'publication-neon-baroque',
    title: 'Neon Baroque Capsule',
    kind: 'Collection',
    collection: 'Atelier Capsule 04',
    status: 'Rejected',
    stage: 'Editorial review closed',
    progress: 100,
    submitted: '15 Dec',
    reviewer: 'Adorzia editorial',
    views: 0,
    tags: ['Resort', 'Capsule'],
    description:
      'A maximalist capsule mixing neon trims with baroque embroidered panels.',
    note: 'Rejected: the capsule needs a clearer textile story and new campaign imagery.',
    adminApproval: 'Not requested',
    feedback: [
      {
        id: 'feedback-neon-1',
        reviewer: 'Adorzia Editorial',
        role: 'Editorial triage',
        date: '19 Dec 2026',
        decision: 'Rejected',
        note: 'The concept is energetic, but the capsule lacks a coherent textile narrative and the imagery is not publication-ready.',
        variant: 'danger',
      },
      {
        id: 'feedback-neon-2',
        reviewer: 'Lena Fischer',
        role: 'Brand Partnerships, Maison Lumière',
        date: '18 Dec 2026',
        decision: 'Rejected',
        note: 'Revisit as a smaller print capsule with a focused story before resubmitting.',
        variant: 'danger',
      },
    ],
    history: [
      {
        id: 'history-neon-3',
        date: '19 Dec 2026',
        event: 'Submission rejected by editorial',
        actor: 'Adorzia Editorial',
        status: 'Rejected',
      },
      {
        id: 'history-neon-2',
        date: '17 Dec 2026',
        event: 'Editorial review started',
        actor: 'Adorzia Editorial',
        status: 'In review',
      },
      {
        id: 'history-neon-1',
        date: '15 Dec 2026',
        event: 'Submitted for publication',
        actor: 'Amara Okafor',
        status: 'Submitted',
      },
    ],
    attribution: [
      {
        id: 'attribution-neon-1',
        name: 'Amara Okafor',
        role: 'Designer',
        credit: 'Lead design credit',
        publicCredit: false,
        tone: 'accent',
      },
      {
        id: 'attribution-neon-2',
        name: 'Ari Khan',
        role: 'Textile Design',
        credit: 'Print credit',
        publicCredit: false,
        tone: 'info',
      },
    ],
  },
];

/* --------------------------------------------------------------------------
 * Published designs
 * ------------------------------------------------------------------------ */

export type PublishedDesignStatus = 'Live' | 'Scheduled';

export interface PublishedDesign {
  id: string;
  title: string;
  publicationId: string;
  collection: string;
  category: string;
  publishedDate: string;
  views: number;
  saves: number;
  status: PublishedDesignStatus;
}

export const PUBLISHED_DESIGN_STATUS_BADGE: Record<
  PublishedDesignStatus,
  StudioBadgeVariant
> = {
  Live: 'success',
  Scheduled: 'warning',
};

export const PUBLISHED_DESIGNS: readonly PublishedDesign[] = [
  {
    id: 'design-velvet-noir-gown',
    title: 'Velvet Noir Gown',
    publicationId: 'publication-bridal-26',
    collection: 'Bridal Lookbook 26',
    category: 'Bridal',
    publishedDate: '18 Dec 2026',
    views: 4820,
    saves: 312,
    status: 'Live',
  },
  {
    id: 'design-ivory-veil',
    title: 'Ivory Cathedral Veil',
    publicationId: 'publication-bridal-26',
    collection: 'Bridal Lookbook 26',
    category: 'Bridal',
    publishedDate: '18 Dec 2026',
    views: 3210,
    saves: 205,
    status: 'Live',
  },
  {
    id: 'design-embroidered-bodice',
    title: 'Hand-Beaded Corset Bodice',
    publicationId: 'publication-bridal-26',
    collection: 'Bridal Lookbook 26',
    category: 'Bridal',
    publishedDate: '18 Dec 2026',
    views: 2730,
    saves: 164,
    status: 'Live',
  },
  {
    id: 'design-resort-blazer',
    title: 'Resort Tailored Blazer',
    publicationId: 'publication-resort-campaign',
    collection: 'Resort Tailoring 27',
    category: 'Tailoring',
    publishedDate: 'Scheduled 06 Jan 2027',
    views: 0,
    saves: 0,
    status: 'Scheduled',
  },
];

/* --------------------------------------------------------------------------
 * Editorial features
 * ------------------------------------------------------------------------ */

export type EditorialFeatureStatus = 'Live' | 'Scheduled' | 'In review';

export interface EditorialFeature {
  id: string;
  title: string;
  outlet: string;
  publicationId: string;
  kind: 'Editorial' | 'Spotlight' | 'Interview' | 'Campaign';
  status: EditorialFeatureStatus;
  date: string;
  summary: string;
  views: number;
}

export const EDITORIAL_FEATURE_STATUS_BADGE: Record<
  EditorialFeatureStatus,
  StudioBadgeVariant
> = {
  Live: 'success',
  Scheduled: 'warning',
  'In review': 'info',
};

export const EDITORIAL_FEATURES: readonly EditorialFeature[] = [
  {
    id: 'feature-return-of-the-veil',
    title: 'The Return of the Atelier Veil',
    outlet: 'Adorzia Spotlight',
    publicationId: 'publication-bridal-26',
    kind: 'Editorial',
    status: 'Live',
    date: '20 Dec 2026',
    summary:
      'A visual essay tracing the cathedral veil from Bridal Lookbook 26 through hand embroidery and modern bridal styling.',
    views: 8640,
  },
  {
    id: 'feature-inside-maison-okafor',
    title: 'Inside Maison Okafor: Bridal Lookbook 26',
    outlet: 'Adorzia Journal',
    publicationId: 'publication-bridal-26',
    kind: 'Interview',
    status: 'Live',
    date: '15 Dec 2026',
    summary:
      'Studio conversation on hand finishing, restraint and building a bridal collection that photographs like couture.',
    views: 5120,
  },
  {
    id: 'feature-resort-tailoring-spotlight',
    title: 'Resort Tailoring 27 Campaign Feature',
    outlet: 'Adorzia Spotlight',
    publicationId: 'publication-resort-campaign',
    kind: 'Campaign',
    status: 'Scheduled',
    date: 'Scheduled 06 Jan 2027',
    summary:
      'Homepage campaign placement celebrating the Resort Tailoring 27 capsule and Maison Lumière craft partnership.',
    views: 0,
  },
  {
    id: 'feature-atelier-noir-runway-story',
    title: 'Atelier Noir Runway Story',
    outlet: 'Adorzia Editorial',
    publicationId: 'publication-atelier-noir',
    kind: 'Editorial',
    status: 'In review',
    date: 'Pending approval',
    summary:
      'Runway story preview covering the twelve-look eveningwear collection and its corsetry-seam tailoring.',
    views: 0,
  },
];

/* --------------------------------------------------------------------------
 * Filters
 * ------------------------------------------------------------------------ */

export type PublicationStatusFilter =
  | 'all'
  | 'Draft'
  | 'In review'
  | 'Changes requested'
  | 'Approved'
  | 'Published'
  | 'Rejected';

export const PUBLICATION_FILTERS: readonly Exclude<
  PublicationStatusFilter,
  'all'
>[] = [
  'Draft',
  'In review',
  'Changes requested',
  'Approved',
  'Published',
  'Rejected',
];
