/**
 * Typed mock data for the Studio workspace modules: Team, StyleBoxes,
 * Publications, Opportunities, Job Portal, Earnings and Rankings. The Studio
 * API will replace these records in a later milestone.
 */

export type StudioBadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

/* --------------------------------------------------------------------------
 * Team
 * ------------------------------------------------------------------------ */

export type TeamMemberStatus = 'Active' | 'Invited' | 'Pending';

export interface StudioTeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  affiliation: string;
  discipline: string;
  location: string;
  email: string;
  status: TeamMemberStatus;
  access: string;
  sharedProjects: readonly string[];
}

export const STUDIO_TEAM_MEMBERS: readonly StudioTeamMember[] = [
  {
    id: 'team-lena-fischer',
    name: 'Lena Fischer',
    initials: 'LF',
    role: 'Brand Director',
    affiliation: 'Maison Lumière',
    discipline: 'Brand partnerships',
    location: 'Paris, France',
    email: 'lena.fischer@maisonlumiere.fr',
    status: 'Active',
    access: 'Project reviews',
    sharedProjects: ['Resort Tailoring 27', 'Atelier Noir · SS27'],
  },
  {
    id: 'team-marcus-chen',
    name: 'Marcus Chen',
    initials: 'MC',
    role: 'Production Lead',
    affiliation: 'Atelier Nord',
    discipline: 'Sampling and sourcing',
    location: 'Copenhagen, Denmark',
    email: 'marcus.chen@ateliernord.dk',
    status: 'Active',
    access: 'Sampling',
    sharedProjects: ['Atelier Noir · SS27'],
  },
  {
    id: 'team-malik-johnson',
    name: 'Malik Johnson',
    initials: 'MJ',
    role: 'Editorial Photographer',
    affiliation: 'Independent',
    discipline: 'Campaign and lookbook',
    location: 'London, United Kingdom',
    email: 'malik.johnson@studio.mj',
    status: 'Active',
    access: 'Lookbook assets',
    sharedProjects: ['Atelier Noir · SS27', 'Bridal Lookbook 26'],
  },
  {
    id: 'team-mina-rahman',
    name: 'Mina Rahman',
    initials: 'MR',
    role: 'Pattern Maker',
    affiliation: 'Maison Okafor',
    discipline: 'Tailoring and drape',
    location: 'Lagos, Nigeria',
    email: 'mina.rahman@maisonokafor.com',
    status: 'Active',
    access: 'Pattern room',
    sharedProjects: ['Atelier Capsule 04', 'Resort Tailoring 27'],
  },
  {
    id: 'team-ari-khan',
    name: 'Ari Khan',
    initials: 'AK',
    role: 'Textile Designer',
    affiliation: 'Indus Print Studio',
    discipline: 'Print and surface',
    location: 'Karachi, Pakistan',
    email: 'ari.khan@indusprint.studio',
    status: 'Pending',
    access: 'Textile briefs',
    sharedProjects: ['Atelier Capsule 04'],
  },
  {
    id: 'team-sofia-rossi',
    name: 'Sofia Rossi',
    initials: 'SR',
    role: 'Stylist',
    affiliation: 'Studio Marchetti',
    discipline: 'Editorial styling',
    location: 'Milan, Italy',
    email: 'sofia.rossi@studiomarchetti.it',
    status: 'Invited',
    access: 'Lookbook reviews',
    sharedProjects: [],
  },
];

export const TEAM_STATUS_BADGE: Record<TeamMemberStatus, StudioBadgeVariant> = {
  Active: 'success',
  Pending: 'warning',
  Invited: 'info',
};

/* --------------------------------------------------------------------------
 * StyleBoxes
 * ------------------------------------------------------------------------ */

export type StyleBoxStatus = 'Draft' | 'In review' | 'Approved' | 'Published';

export interface StudioStyleBoxBoard {
  id: string;
  title: string;
  season: string;
  status: StyleBoxStatus;
  client: string;
  category: string;
  looks: number;
  signedOffLooks: number;
  dueDate: string;
  updated: string;
  summary: string;
  tags: readonly string[];
}

export const STUDIO_STYLEBOX_BOARDS: readonly StudioStyleBoxBoard[] = [
  {
    id: 'stylebox-atelier-noir',
    title: 'Atelier Noir · SS27',
    season: 'SS27',
    status: 'In review',
    client: 'Maison Lumière',
    category: 'Eveningwear',
    looks: 12,
    signedOffLooks: 9,
    dueDate: '09 Jan',
    updated: '2 hours ago',
    summary:
      'Runway collection storyboard with fabric direction, silhouettes and open review notes.',
    tags: ['Eveningwear', 'Runway'],
  },
  {
    id: 'stylebox-capsule-04',
    title: 'Atelier Capsule 04',
    season: 'Resort 27',
    status: 'Draft',
    client: 'Internal',
    category: 'Resort',
    looks: 6,
    signedOffLooks: 2,
    dueDate: '22 Jan',
    updated: 'Yesterday',
    summary:
      'Exploratory capsule of interchange pieces built around printed resort fabrics.',
    tags: ['Resort', 'Capsule'],
  },
  {
    id: 'stylebox-resort-tailoring-27',
    title: 'Resort Tailoring 27',
    season: 'Resort 27',
    status: 'Approved',
    client: 'Maison Lumière',
    category: 'Tailoring',
    looks: 9,
    signedOffLooks: 9,
    dueDate: '14 Feb',
    updated: '3 days ago',
    summary:
      'Approved tailoring storyboard prepared for the Maison Lumière capsule production.',
    tags: ['Tailoring', 'Collaboration'],
  },
  {
    id: 'stylebox-bridal-26',
    title: 'Bridal Lookbook 26',
    season: 'Bridal 26',
    status: 'Published',
    client: 'Adorzia Spotlight',
    category: 'Bridal',
    looks: 8,
    signedOffLooks: 8,
    dueDate: 'Completed',
    updated: '2 weeks ago',
    summary:
      'Published bridal lookbook with campaign imagery, credits and storefront links.',
    tags: ['Bridal', 'Published'],
  },
];

export const STYLEBOX_STATUS_BADGE: Record<StyleBoxStatus, StudioBadgeVariant> =
  {
    Draft: 'muted',
    'In review': 'warning',
    Approved: 'info',
    Published: 'success',
  };

/* --------------------------------------------------------------------------
 * Publications
 * ------------------------------------------------------------------------ */

export type PublicationStatus =
  | 'Draft'
  | 'Submitted'
  | 'In review'
  | 'Changes requested'
  | 'Approved'
  | 'Published';

export interface StudioPublication {
  id: string;
  title: string;
  kind: 'Lookbook' | 'Editorial' | 'Campaign' | 'Collection';
  collection: string;
  status: PublicationStatus;
  stage: string;
  progress: number;
  submitted: string;
  reviewer: string;
  views: number;
  tags: readonly string[];
  note?: string;
}

export const STUDIO_PUBLICATIONS: readonly StudioPublication[] = [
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
    note: 'Three look captions need final fabric credits before approval.',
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
    note: 'Add flat lay imagery and the textile story for all six looks.',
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
    note: 'Editor requested a shorter introduction and two additional references.',
  },
  {
    id: 'publication-resort-campaign',
    title: 'Resort Tailoring 27 Campaign',
    kind: 'Campaign',
    collection: 'Resort Tailoring 27',
    status: 'Approved',
    stage: 'Scheduled release',
    progress: 92,
    submitted: '22 Dec',
    reviewer: 'Lena Fischer · Maison Lumière',
    views: 0,
    tags: ['Campaign', 'Collaboration'],
  },
];

export const PUBLICATION_STATUS_BADGE: Record<
  PublicationStatus,
  StudioBadgeVariant
> = {
  Draft: 'muted',
  Submitted: 'info',
  'In review': 'warning',
  'Changes requested': 'danger',
  Approved: 'gold',
  Published: 'success',
};

/* --------------------------------------------------------------------------
 * Opportunities
 * ------------------------------------------------------------------------ */

export type OpportunityType =
  | 'Open call'
  | 'Collaboration'
  | 'Editorial'
  | 'Commission';

export type OpportunityApplicationStatus =
  | 'Not applied'
  | 'Saved'
  | 'Applied'
  | 'Shortlisted';

export interface StudioOpportunityListing {
  id: string;
  title: string;
  brand: string;
  location: string;
  type: OpportunityType;
  budget: string;
  deadline: string;
  summary: string;
  deliverables: readonly string[];
  tags: readonly string[];
  saved: boolean;
  applicationStatus: OpportunityApplicationStatus;
}

export const STUDIO_OPPORTUNITY_LISTINGS: readonly StudioOpportunityListing[] =
  [
    {
      id: 'opportunity-resort-capsules',
      title: 'Resort capsules 2027',
      brand: 'Maison Lumière',
      location: 'Paris, France',
      type: 'Open call',
      budget: '€6,000–€9,000',
      deadline: '12 Jan',
      summary:
        'Open call for a six-look resort capsule with pattern and sampling support.',
      deliverables: ['6 looks', 'Technical flats', 'Fabric proposal'],
      tags: ['Open call', 'Resort'],
      saved: true,
      applicationStatus: 'Applied',
    },
    {
      id: 'opportunity-editorial',
      title: 'Emerging designer editorial',
      brand: 'Vogue Italia',
      location: 'Milan, Italy',
      type: 'Editorial',
      budget: '€2,500',
      deadline: '20 Jan',
      summary:
        'Editorial feature for an emerging designer with two looks published.',
      deliverables: ['2 looks', 'Pull sheet', 'Credit list'],
      tags: ['Editorial', 'Milan'],
      saved: false,
      applicationStatus: 'Not applied',
    },
    {
      id: 'opportunity-embroidery',
      title: 'Couture embroidery collaboration',
      brand: 'Studio Marchetti',
      location: 'Milan, Italy',
      type: 'Collaboration',
      budget: '€4,000',
      deadline: '28 Jan',
      summary:
        'Paid collaboration exploring hand-embroidered eveningwear finishes.',
      deliverables: ['1 capsule look', 'Embroidery samples'],
      tags: ['Couture', 'Collaboration'],
      saved: true,
      applicationStatus: 'Shortlisted',
    },
    {
      id: 'opportunity-bridal-capsule',
      title: 'Bridal capsule commission',
      brand: 'Maison Élan',
      location: 'Remote',
      type: 'Commission',
      budget: '€5,500',
      deadline: '03 Feb',
      summary:
        'Commission for a four-look bridal capsule with contemporary silhouettes.',
      deliverables: ['4 looks', 'Sketches', 'Measurement specs'],
      tags: ['Bridal', 'Commission'],
      saved: false,
      applicationStatus: 'Not applied',
    },
  ];

export const OPPORTUNITY_STATUS_BADGE: Record<
  OpportunityApplicationStatus,
  StudioBadgeVariant
> = {
  'Not applied': 'muted',
  Saved: 'gold',
  Applied: 'info',
  Shortlisted: 'success',
};

/* --------------------------------------------------------------------------
 * Job Portal
 * ------------------------------------------------------------------------ */

export type JobWorkplace = 'Remote' | 'Hybrid' | 'On-site';

export type JobEmploymentType =
  | 'Full-time'
  | 'Part-time'
  | 'Contract'
  | 'Freelance';

export interface StudioJobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  workplace: JobWorkplace;
  type: JobEmploymentType;
  salary: string;
  posted: string;
  summary: string;
  skills: readonly string[];
  applied: boolean;
}

export const STUDIO_JOB_LISTINGS: readonly StudioJobListing[] = [
  {
    id: 'job-senior-womenswear',
    title: 'Senior Womenswear Designer',
    company: 'Maison Lumière',
    location: 'Paris, France',
    workplace: 'Hybrid',
    type: 'Full-time',
    salary: '€68k–€82k',
    posted: '2 days ago',
    summary:
      'Lead ready-to-wear development from sketch to first fitting for the resort and spring lines.',
    skills: ['RTW', 'Tailoring', 'CLO 3D', 'French'],
    applied: true,
  },
  {
    id: 'job-contour-designer',
    title: 'Contour Designer',
    company: 'Atelier Nord',
    location: 'Copenhagen, Denmark',
    workplace: 'On-site',
    type: 'Contract',
    salary: '€4,800 / month',
    posted: '4 days ago',
    summary:
      'Twelve-month contract shaping technical contours and fit standards across the core collection.',
    skills: ['Pattern making', 'Fit', 'Gerber'],
    applied: false,
  },
  {
    id: 'job-textile-print-lead',
    title: 'Textile Print Lead',
    company: 'Indus Print Studio',
    location: 'Remote',
    workplace: 'Remote',
    type: 'Freelance',
    salary: '€45 / hour',
    posted: '1 week ago',
    summary:
      'Develop seasonal print stories and hand-dyed surface experiments for luxury clients.',
    skills: ['Screen print', 'Natural dyes', 'Illustrator'],
    applied: false,
  },
  {
    id: 'job-bridal-stylist',
    title: 'Bridal Stylist',
    company: 'Maison Élan',
    location: 'London, United Kingdom',
    workplace: 'On-site',
    type: 'Full-time',
    salary: '£42k–£50k',
    posted: '1 week ago',
    summary:
      'Style bridal appointments, editorial shoots and seasonal lookbooks for the flagship salon.',
    skills: ['Styling', 'Bridal', 'Client fitting'],
    applied: false,
  },
  {
    id: 'job-accessories-designer',
    title: 'Accessories Designer',
    company: 'Studio Marchetti',
    location: 'Milan, Italy',
    workplace: 'Hybrid',
    type: 'Part-time',
    salary: '€2,900 / month',
    posted: '2 weeks ago',
    summary:
      'Design leather goods and statement accessories aligned with the couture eveningwear line.',
    skills: ['Accessories', 'Leather goods', 'CAD'],
    applied: true,
  },
];

export interface StudioJobApplication {
  id: string;
  role: string;
  company: string;
  stage: 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Closed';
  appliedOn: string;
  nextStep: string;
}

export const STUDIO_JOB_APPLICATIONS: readonly StudioJobApplication[] = [
  {
    id: 'application-senior-womenswear',
    role: 'Senior Womenswear Designer',
    company: 'Maison Lumière',
    stage: 'Interview',
    appliedOn: '18 Dec',
    nextStep: 'Portfolio call · 04 Jan, 14:00 CET',
  },
  {
    id: 'application-accessories-designer',
    role: 'Accessories Designer',
    company: 'Studio Marchetti',
    stage: 'Screening',
    appliedOn: '12 Dec',
    nextStep: 'Recruiter review in progress',
  },
];

export const JOB_APPLICATION_BADGE: Record<
  StudioJobApplication['stage'],
  StudioBadgeVariant
> = {
  Applied: 'info',
  Screening: 'warning',
  Interview: 'gold',
  Offer: 'success',
  Closed: 'muted',
};

/* --------------------------------------------------------------------------
 * Earnings
 * ------------------------------------------------------------------------ */

export interface StudioPayoutRecord {
  id: string;
  reference: string;
  milestone: string;
  client: string;
  amount: string;
  method: string;
  date: string;
  status: 'Paid' | 'Processing' | 'Pending';
}

export const STUDIO_PAYOUT_HISTORY: readonly StudioPayoutRecord[] = [
  {
    id: 'payout-2048',
    reference: 'PAY-2048',
    milestone: 'Atelier Noir runway edits',
    client: 'Maison Lumière',
    amount: '€4,250.00',
    method: 'Bank transfer',
    date: '28 Dec',
    status: 'Paid',
  },
  {
    id: 'payout-2047',
    reference: 'PAY-2047',
    milestone: 'Resort tailoring sampling',
    client: 'Maison Lumière',
    amount: '€2,800.00',
    method: 'Bank transfer',
    date: 'Pending approval',
    status: 'Pending',
  },
  {
    id: 'payout-2046',
    reference: 'PAY-2046',
    milestone: 'Bridal lookbook licensing',
    client: 'Adorzia Spotlight',
    amount: '€1,900.00',
    method: 'Wallet',
    date: '14 Dec',
    status: 'Paid',
  },
  {
    id: 'payout-2045',
    reference: 'PAY-2045',
    milestone: 'Couture embroidery consultation',
    client: 'Studio Marchetti',
    amount: '€1,200.00',
    method: 'Bank transfer',
    date: '02 Dec',
    status: 'Processing',
  },
];

export const PAYOUT_STATUS_BADGE: Record<
  StudioPayoutRecord['status'],
  StudioBadgeVariant
> = {
  Paid: 'success',
  Processing: 'info',
  Pending: 'warning',
};

export const STUDIO_EARNINGS_SUMMARY = {
  available: '€4,250.00',
  pending: '€2,800.00',
  thisMonth: '€6,120.00',
  lifetime: '€38,900.00',
  nextPayout: '05 Jan',
} as const;

export const STUDIO_EARNINGS_MONTHLY: readonly {
  label: string;
  value: number;
}[] = [
  { label: 'Jul', value: 3200 },
  { label: 'Aug', value: 4100 },
  { label: 'Sep', value: 2800 },
  { label: 'Oct', value: 5200 },
  { label: 'Nov', value: 4650 },
  { label: 'Dec', value: 6120 },
];

/* --------------------------------------------------------------------------
 * Recognition badges (separate from Designer Rank)
 * ------------------------------------------------------------------------ */

export interface StudioRecognitionBadge {
  id: string;
  title: string;
  description: string;
  earned: boolean;
}

export const STUDIO_RECOGNITION_BADGES: readonly StudioRecognitionBadge[] = [
  {
    id: 'badge-runway-ready',
    title: 'Runway Ready',
    description: 'Delivered three approved runway StyleBoxes.',
    earned: true,
  },
  {
    id: 'badge-mentor',
    title: 'Studio Mentor',
    description: 'Completed five mentoring sessions with emerging designers.',
    earned: true,
  },
  {
    id: 'badge-elite',
    title: 'Elite Atelier',
    description:
      'Reach 7,000 Style Credits to earn the Elite Designer rank.',
    earned: false,
  },
];
