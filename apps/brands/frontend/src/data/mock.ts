export interface BrandMetaField {
  label: string;
  value: string;
}

/** Drawer-ready projection of any Brands record (projects, talent, briefs, applications). */
export interface BrandDrawerRecord {
  title: string;
  subtitle?: string;
  description?: string;
  meta: readonly BrandMetaField[];
  tags?: readonly string[];
  footerHref?: string;
  footerLabel?: string;
}

export const PROJECT_STAGES = [
  'brief',
  'design',
  'sampling',
  'production',
  'launched',
] as const;

export type ProjectStage = (typeof PROJECT_STAGES)[number];

export const PROJECT_STAGE_LABELS: Record<ProjectStage, string> = {
  brief: 'Brief',
  design: 'Design',
  sampling: 'Sampling',
  production: 'Production',
  launched: 'Launched',
};

export type ProjectStatus = 'on-track' | 'at-risk' | 'in-review';

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  'on-track': 'On track',
  'at-risk': 'At risk',
  'in-review': 'In review',
};

export interface BrandProject {
  id: string;
  name: string;
  category: string;
  stage: ProjectStage;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  budget: string;
  lead: string;
  description: string;
}

export const BRAND_PROJECTS: readonly BrandProject[] = [
  {
    id: 'project-resort-capsule',
    name: 'Resort Capsule 27',
    category: 'Resortwear',
    stage: 'production',
    status: 'on-track',
    progress: 64,
    dueDate: '18 Jan',
    budget: '€42,000',
    lead: 'Amara Okafor',
    description:
      'Six-look resort capsule co-created with Maison Okafor for the SS27 wholesale window.',
  },
  {
    id: 'project-runway-edits',
    name: 'Atelier Noir Runway Edits',
    category: 'Eveningwear',
    stage: 'sampling',
    status: 'in-review',
    progress: 80,
    dueDate: '09 Jan',
    budget: '€28,000',
    lead: 'Amara Okafor',
    description:
      'Runway edit programme with final sampling review ahead of the showroom preview.',
  },
  {
    id: 'project-bridal-capsule',
    name: 'Kora Bridal Capsule',
    category: 'Bridal',
    stage: 'design',
    status: 'on-track',
    progress: 35,
    dueDate: '02 Feb',
    budget: '€35,000',
    lead: 'Tolu Adeyemi',
    description:
      'Hand-embroidered bridal separates exploring modular ceremony silhouettes.',
  },
  {
    id: 'project-tailoring-drop',
    name: 'Sculpted Tailoring Drop',
    category: 'Tailoring',
    stage: 'brief',
    status: 'on-track',
    progress: 12,
    dueDate: '15 Feb',
    budget: '€19,000',
    lead: 'Unassigned',
    description:
      'Direct-to-consumer tailoring capsule defined by sculpted shoulders.',
  },
  {
    id: 'project-knitwear',
    name: 'Studio Marchetti Knitwear',
    category: 'Knitwear',
    stage: 'launched',
    status: 'on-track',
    progress: 100,
    dueDate: 'Archived',
    budget: '€22,000',
    lead: 'Studio Marchetti',
    description:
      'Launched knitwear collaboration with confirmed reorder volume.',
  },
  {
    id: 'project-archive-edit',
    name: 'Archive Re-edition',
    category: 'Eveningwear',
    stage: 'brief',
    status: 'at-risk',
    progress: 8,
    dueDate: 'TBC',
    budget: '€14,000',
    lead: 'Unassigned',
    description:
      'Re-edition of archive silhouettes: awaiting licence and costing review.',
  },
];

export type TalentAvailability = 'available' | 'busy' | 'away';

export const TALENT_AVAILABILITY_LABELS: Record<TalentAvailability, string> = {
  available: 'Available',
  busy: 'Busy',
  away: 'Away',
};

export interface BrandTalentProfile {
  id: string;
  name: string;
  role: string;
  studio: string;
  location: string;
  initials: string;
  availability: TalentAvailability;
  availabilityLabel: string;
  dayRate: string;
  verified: boolean;
  rating: number;
  projectsCompleted: number;
  disciplines: readonly string[];
  bio: string;
}

export const BRAND_TALENT: readonly BrandTalentProfile[] = [
  {
    id: 'talent-amara-okafor',
    name: 'Amara Okafor',
    role: 'Senior Fashion Designer',
    studio: 'Maison Okafor',
    location: 'Lagos, Nigeria',
    initials: 'AO',
    availability: 'available',
    availabilityLabel: 'Available for commissions',
    dayRate: '€650 / day',
    verified: true,
    rating: 4.9,
    projectsCompleted: 24,
    disciplines: ['Eveningwear', 'Tailoring'],
    bio: 'Award-winning eveningwear designer with runway and capsule experience.',
  },
  {
    id: 'talent-tolu-adeyemi',
    name: 'Tolu Adeyemi',
    role: 'Bridal Designer',
    studio: 'Kora Atelier',
    location: 'Accra, Ghana',
    initials: 'TA',
    availability: 'busy',
    availabilityLabel: 'Booking from February',
    dayRate: '€520 / day',
    verified: true,
    rating: 4.8,
    projectsCompleted: 16,
    disciplines: ['Bridal', 'Embroidery'],
    bio: 'Bridal specialist focused on hand embroidery and modular ceremony looks.',
  },
  {
    id: 'talent-sofia-marchetti',
    name: 'Sofia Marchetti',
    role: 'Knitwear Designer',
    studio: 'Studio Marchetti',
    location: 'Milan, Italy',
    initials: 'SM',
    availability: 'available',
    availabilityLabel: 'Available for commissions',
    dayRate: '€580 / day',
    verified: true,
    rating: 4.7,
    projectsCompleted: 19,
    disciplines: ['Knitwear', 'Resort'],
    bio: 'Knitwear designer with a strong record in European capsule launches.',
  },
  {
    id: 'talent-noah-bennett',
    name: 'Noah Bennett',
    role: 'Menswear Tailor',
    studio: 'Bennett & Co',
    location: 'London, UK',
    initials: 'NB',
    availability: 'away',
    availabilityLabel: 'On a project until 20 Jan',
    dayRate: '€600 / day',
    verified: false,
    rating: 4.5,
    projectsCompleted: 11,
    disciplines: ['Tailoring', 'Menswear'],
    bio: 'Savile Row trained tailor specialising in sculpted shoulders and suiting.',
  },
  {
    id: 'talent-mei-tanaka',
    name: 'Mei Tanaka',
    role: 'Textile Designer',
    studio: 'Tanaka Textiles',
    location: 'Kyoto, Japan',
    initials: 'MT',
    availability: 'available',
    availabilityLabel: 'Available for commissions',
    dayRate: '€480 / day',
    verified: true,
    rating: 4.8,
    projectsCompleted: 14,
    disciplines: ['Textiles', 'Print'],
    bio: 'Textile designer developing custom weaves and seasonal print direction.',
  },
  {
    id: 'talent-lena-fischer',
    name: 'Lena Fischer',
    role: 'Creative Director',
    studio: 'Maison Lumière',
    location: 'Paris, France',
    initials: 'LF',
    availability: 'busy',
    availabilityLabel: 'Limited availability',
    dayRate: '€820 / day',
    verified: true,
    rating: 4.9,
    projectsCompleted: 28,
    disciplines: ['Direction', 'Editorial'],
    bio: 'Creative director guiding brand campaigns and capsule narratives.',
  },
];

export type BriefStatus = 'open' | 'reviewing' | 'awarded';

export const BRIEF_STATUS_LABELS: Record<BriefStatus, string> = {
  open: 'Open',
  reviewing: 'Reviewing',
  awarded: 'Awarded',
};

export interface BrandBrief {
  id: string;
  title: string;
  discipline: string;
  budget: string;
  deadline: string;
  status: BriefStatus;
  applicants: number;
  description: string;
}

export const BRAND_BRIEFS: readonly BrandBrief[] = [
  {
    id: 'brief-resort-27',
    title: 'Resort capsule 2027',
    discipline: 'Resortwear',
    budget: '€42,000',
    deadline: '12 Jan',
    status: 'open',
    applicants: 18,
    description:
      'Seeking a designer for a six-look resort capsule with pattern support.',
  },
  {
    id: 'brief-bridal-26',
    title: 'Bridal lookbook 26',
    discipline: 'Bridal',
    budget: '€25,000',
    deadline: '20 Jan',
    status: 'reviewing',
    applicants: 11,
    description:
      'Shortlisting designers for a bridal lookbook and campaign edit.',
  },
  {
    id: 'brief-knitwear',
    title: 'Knitwear drop',
    discipline: 'Knitwear',
    budget: '€22,000',
    deadline: '02 Feb',
    status: 'open',
    applicants: 7,
    description:
      'Exploring hand-finished knitwear designers for a winter drop.',
  },
  {
    id: 'brief-eveningwear',
    title: 'Eveningwear re-edition',
    discipline: 'Eveningwear',
    budget: '€14,000',
    deadline: 'Closed',
    status: 'awarded',
    applicants: 23,
    description: 'Awarded to Maison Okafor for a limited archive re-edition.',
  },
];

export type ApplicationStage =
  | 'applied'
  | 'screening'
  | 'shortlisted'
  | 'interview'
  | 'offer';

export const APPLICATION_STAGE_LABELS: Record<ApplicationStage, string> = {
  applied: 'Applied',
  screening: 'Screening',
  shortlisted: 'Shortlisted',
  interview: 'Interview',
  offer: 'Offer',
};

export interface BrandApplication {
  id: string;
  candidate: string;
  designerProfileId: string;
  brief: string;
  stage: ApplicationStage;
  appliedAt: string;
  fit: number;
  notes: string;
}

export const BRAND_APPLICATIONS: readonly BrandApplication[] = [
  {
    id: 'app-amara-resort',
    candidate: 'Amara Okafor',
    designerProfileId: 'talent-amara-okafor',
    brief: 'Resort capsule 2027',
    stage: 'shortlisted',
    appliedAt: '2 days ago',
    fit: 94,
    notes: 'Strong resort capsule and runway experience.',
  },
  {
    id: 'app-sofia-knit',
    candidate: 'Sofia Marchetti',
    designerProfileId: 'talent-sofia-marchetti',
    brief: 'Knitwear drop',
    stage: 'interview',
    appliedAt: '4 days ago',
    fit: 91,
    notes: 'Confirmed availability for the winter drop window.',
  },
  {
    id: 'app-tolu-bridal',
    candidate: 'Tolu Adeyemi',
    designerProfileId: 'talent-tolu-adeyemi',
    brief: 'Bridal lookbook 26',
    stage: 'screening',
    appliedAt: '1 week ago',
    fit: 88,
    notes: 'Bridal embroidery portfolio under review.',
  },
  {
    id: 'app-noah-evening',
    candidate: 'Noah Bennett',
    designerProfileId: 'talent-noah-bennett',
    brief: 'Eveningwear re-edition',
    stage: 'applied',
    appliedAt: 'Yesterday',
    fit: 72,
    notes: 'Awaiting identity verification before review.',
  },
  {
    id: 'app-mei-knit',
    candidate: 'Mei Tanaka',
    designerProfileId: 'talent-mei-tanaka',
    brief: 'Knitwear drop',
    stage: 'offer',
    appliedAt: '2 weeks ago',
    fit: 96,
    notes: 'Offer extended pending budget sign-off.',
  },
];

export interface BrandInfoCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  meta: readonly BrandMetaField[];
  tags?: readonly string[];
}

export const BRAND_SETTINGS: readonly BrandInfoCard[] = [
  {
    id: 'settings-brand',
    title: 'Brand profile',
    subtitle: 'Maison Lumière · Paris',
    description:
      'Brand identity, contacts and verified business documentation.',
    meta: [
      { label: 'Status', value: 'Verified' },
      { label: 'Team seats', value: '8' },
    ],
    tags: ['Profile'],
  },
  {
    id: 'settings-workspace',
    title: 'Workspace preferences',
    subtitle: 'Navigation, density and appearance',
    description:
      'Sidebar preference persists per app in browser storage. Appearance follows the shared theme provider.',
    meta: [
      { label: 'Sidebar', value: 'Persisted' },
      { label: 'Theme', value: 'Light / dark / system' },
    ],
    tags: ['Layout'],
  },
  {
    id: 'settings-notifications',
    title: 'Notifications',
    subtitle: 'Applications, reviews and project updates',
    description:
      'Choose which recruitment and project activity triggers in-app and email alerts.',
    meta: [
      { label: 'Channels', value: 'In-app, email' },
      { label: 'Digest', value: 'Daily' },
    ],
    tags: ['Alerts'],
  },
  {
    id: 'settings-billing',
    title: 'Billing & contracts',
    subtitle: 'Invoices, commission terms and payment methods',
    description:
      'Project budgets, designer contracts and payout schedules for the brand workspace.',
    meta: [
      { label: 'Currency', value: 'EUR' },
      { label: 'Terms', value: 'Net 30' },
    ],
    tags: ['Finance'],
  },
];

export const BRAND_HELP: readonly BrandInfoCard[] = [
  {
    id: 'help-briefs',
    title: 'Writing a design brief',
    subtitle: 'Recruitment guide',
    description:
      'How to scope deliverables, budgets and review milestones for a brief.',
    meta: [
      { label: 'Audience', value: 'Brand team' },
      { label: 'Format', value: 'Guide' },
    ],
    tags: ['Guide'],
  },
  {
    id: 'help-talent',
    title: 'Finding and shortlisting talent',
    subtitle: 'Talent discovery guide',
    description:
      'Search the talent pool, shortlist designers and manage applications.',
    meta: [
      { label: 'Audience', value: 'Recruiters' },
      { label: 'Format', value: 'Walkthrough' },
    ],
    tags: ['Talent'],
  },
  {
    id: 'help-projects',
    title: 'Running a project board',
    subtitle: 'Project management guide',
    description:
      'Move projects from brief to launched and track sampling reviews.',
    meta: [
      { label: 'Audience', value: 'Project leads' },
      { label: 'Format', value: 'Walkthrough' },
    ],
    tags: ['Projects'],
  },
  {
    id: 'help-support',
    title: 'Contact brand support',
    subtitle: 'Adorzia brand success team',
    description: 'Reach the Adorzia brand success team for account assistance.',
    meta: [
      { label: 'Response', value: 'Within 1 business day' },
      { label: 'Channel', value: 'Email, in-app' },
    ],
    tags: ['Support'],
  },
];

export function projectDrawerRecord(project: BrandProject): BrandDrawerRecord {
  return {
    title: project.name,
    subtitle: `${project.category} · ${PROJECT_STATUS_LABELS[project.status]}`,
    description: project.description,
    meta: [
      { label: 'Stage', value: PROJECT_STAGE_LABELS[project.stage] },
      { label: 'Progress', value: `${project.progress}%` },
      { label: 'Talent lead', value: project.lead },
      { label: 'Due', value: project.dueDate },
      { label: 'Budget', value: project.budget },
      { label: 'Category', value: project.category },
    ],
    tags: [project.category, PROJECT_STAGE_LABELS[project.stage]],
    footerHref: '/projects/board',
    footerLabel: 'Open project board',
  };
}

export function talentDrawerRecord(
  profile: BrandTalentProfile,
): BrandDrawerRecord {
  return {
    title: profile.name,
    subtitle: `${profile.role} · ${profile.studio}`,
    description: profile.bio,
    meta: [
      { label: 'Location', value: profile.location },
      { label: 'Availability', value: profile.availabilityLabel },
      { label: 'Day rate', value: profile.dayRate },
      { label: 'Rating', value: `${profile.rating} / 5` },
      { label: 'Projects', value: String(profile.projectsCompleted) },
      {
        label: 'Verification',
        value: profile.verified ? 'Verified' : 'Pending',
      },
    ],
    tags: profile.disciplines,
    footerHref: '/talent/profiles',
    footerLabel: 'Open designer profiles',
  };
}

export function briefDrawerRecord(brief: BrandBrief): BrandDrawerRecord {
  return {
    title: brief.title,
    subtitle: `${brief.discipline} · ${BRIEF_STATUS_LABELS[brief.status]}`,
    description: brief.description,
    meta: [
      { label: 'Budget', value: brief.budget },
      { label: 'Deadline', value: brief.deadline },
      { label: 'Applicants', value: String(brief.applicants) },
      { label: 'Discipline', value: brief.discipline },
    ],
    tags: [brief.discipline, BRIEF_STATUS_LABELS[brief.status]],
    footerHref: '/recruitment/briefs',
    footerLabel: 'Open briefs',
  };
}

export function applicationDrawerRecord(
  application: BrandApplication,
): BrandDrawerRecord {
  return {
    title: application.candidate,
    subtitle: `${application.brief} · ${APPLICATION_STAGE_LABELS[application.stage]}`,
    description: application.notes,
    meta: [
      { label: 'Brief', value: application.brief },
      { label: 'Stage', value: APPLICATION_STAGE_LABELS[application.stage] },
      { label: 'Fit score', value: `${application.fit}%` },
      { label: 'Applied', value: application.appliedAt },
    ],
    tags: [APPLICATION_STAGE_LABELS[application.stage]],
    footerHref: '/recruitment/applications',
    footerLabel: 'Open applications',
  };
}
