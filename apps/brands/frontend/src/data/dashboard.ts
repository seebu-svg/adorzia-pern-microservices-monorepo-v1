import type { DashboardSpan, DashboardTone, DashboardTrend } from '@adorzia/ui';

import { BRANDS_IDENTITY } from '../config/navigation';
import {
  APPLICATION_STAGE_LABELS,
  BRAND_APPLICATIONS,
  BRAND_BRIEFS,
  BRAND_PROJECTS,
  BRAND_TALENT,
  BRIEF_STATUS_LABELS,
  PROJECT_STAGE_LABELS,
  PROJECT_STATUS_LABELS,
  applicationDrawerRecord,
  briefDrawerRecord,
  projectDrawerRecord,
  type ApplicationStage,
  type BrandApplication,
  type BrandDrawerRecord,
  type BrandProject,
  type BrandTalentProfile,
  type ProjectStatus,
  type TalentAvailability,
} from './mock';

export const BRAND_DASHBOARD_SKELETON_SPANS: readonly DashboardSpan[] = [
  12, 3, 3, 3, 3, 8, 4, 7, 5, 8, 4,
];

const brandLead =
  BRAND_TALENT.find((profile) => profile.name === 'Lena Fischer') ??
  BRAND_TALENT[0]!;

export const BRAND_WELCOME = {
  eyebrow: 'Adorzia Brands · Local development',
  title: `Welcome back, ${brandLead.name.split(' ')[0]}`,
  summary:
    'Five creative projects are in flight and the Resort capsule 2027 brief closes on 12 Jan with 18 applicants. Review recommended designers and keep the runway sampling review on track for 09 Jan.',
  focusLabel: "Today's focus",
  focus:
    'Review 3 recommended designers and confirm the 09 Jan runway sampling review',
  quickLinks: [
    {
      id: 'project-board',
      label: 'Open project board',
      href: '/projects/board',
    },
    {
      id: 'briefs',
      label: 'View recruitment briefs',
      href: '/recruitment/briefs',
    },
  ],
  workspaceName: BRANDS_IDENTITY.workspaceName,
  leadName: brandLead.name,
  leadRole: brandLead.role,
  leadStudio: brandLead.studio,
  leadInitials: brandLead.initials,
} as const;

export type BrandMetricId =
  | 'active-projects'
  | 'open-opportunities'
  | 'applications'
  | 'active-designers';

export interface BrandDashboardMetric {
  id: BrandMetricId;
  label: string;
  value: string;
  delta?: string;
  trend?: DashboardTrend;
  context: string;
  footerLabel: string;
  href: string;
  tone: DashboardTone;
}

export const BRAND_DASHBOARD_METRICS: readonly BrandDashboardMetric[] = [
  {
    id: 'active-projects',
    label: 'Active projects',
    value: '5',
    context: '3 on track · 1 in review · 1 at risk',
    footerLabel: 'Next due 09 Jan',
    href: '/projects',
    tone: 'primary',
  },
  {
    id: 'open-opportunities',
    label: 'Open opportunities',
    value: '2',
    delta: '25 applicants',
    trend: 'flat',
    context: '1 brief reviewing',
    footerLabel: 'Next closes 12 Jan',
    href: '/recruitment/briefs',
    tone: 'accent',
  },
  {
    id: 'applications',
    label: 'Applications',
    value: '5',
    delta: '+2 this week',
    trend: 'up',
    context: '1 shortlisted · 1 interview · 1 offer',
    footerLabel: 'Latest 2 days ago',
    href: '/recruitment/applications',
    tone: 'info',
  },
  {
    id: 'active-designers',
    label: 'Active designers',
    value: '6',
    context: '3 available now · 2 busy · 1 away',
    footerLabel: '5 verified profiles',
    href: '/talent',
    tone: 'success',
  },
];

export interface BrandRecommendedDesigner {
  profile: BrandTalentProfile;
  matchScore: number;
  matchReason: string;
}

const DESIGNER_MATCH: Record<string, { score: number; reason: string }> = {
  'talent-amara-okafor': {
    score: 98,
    reason: 'Resort capsule and runway experience',
  },
  'talent-tolu-adeyemi': {
    score: 94,
    reason: 'Hand-embroidery bridal specialist',
  },
  'talent-sofia-marchetti': {
    score: 92,
    reason: 'European knitwear launch record',
  },
  'talent-mei-tanaka': {
    score: 90,
    reason: 'Custom weave and print direction',
  },
  'talent-lena-fischer': {
    score: 88,
    reason: 'Capsule narrative and art direction',
  },
  'talent-noah-bennett': {
    score: 86,
    reason: 'Sculpted tailoring and suiting',
  },
};

export const BRAND_RECOMMENDED_DESIGNERS: readonly BrandRecommendedDesigner[] =
  BRAND_TALENT.map((profile) => ({
    profile,
    matchScore: DESIGNER_MATCH[profile.id]?.score ?? 80,
    matchReason:
      DESIGNER_MATCH[profile.id]?.reason ?? 'Relevant studio experience',
  }));

export type BrandMilestoneType = 'review' | 'delivery' | 'brief' | 'launch';

export interface BrandMilestone {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  date: string;
  relative: string;
  type: BrandMilestoneType;
  tone: DashboardTone;
  description: string;
}

export const BRAND_MILESTONE_TYPE_LABELS: Record<BrandMilestoneType, string> = {
  review: 'Review',
  delivery: 'Delivery',
  brief: 'Brief',
  launch: 'Launch',
};

export const BRAND_MILESTONES: readonly BrandMilestone[] = [
  {
    id: 'milestone-runway-review',
    title: 'Runway edits sampling review',
    projectId: 'project-runway-edits',
    projectName: 'Atelier Noir Runway Edits',
    date: '09 Jan',
    relative: 'In 12 days',
    type: 'review',
    tone: 'warning',
    description: 'Approve final sampling edits before the showroom preview.',
  },
  {
    id: 'milestone-resort-pattern',
    title: 'Resort capsule pattern sign-off',
    projectId: 'project-resort-capsule',
    projectName: 'Resort Capsule 27',
    date: '18 Jan',
    relative: 'In 21 days',
    type: 'delivery',
    tone: 'info',
    description: 'Sign off pattern sheets ahead of the production handoff.',
  },
  {
    id: 'milestone-bridal-concept',
    title: 'Kora bridal concept review',
    projectId: 'project-bridal-capsule',
    projectName: 'Kora Bridal Capsule',
    date: '22 Jan',
    relative: 'In 25 days',
    type: 'review',
    tone: 'accent',
    description:
      'Review hand-embroidery concepts for modular ceremony silhouettes.',
  },
  {
    id: 'milestone-tailoring-selection',
    title: 'Tailoring drop designer selection',
    projectId: 'project-tailoring-drop',
    projectName: 'Sculpted Tailoring Drop',
    date: '29 Jan',
    relative: 'In 32 days',
    type: 'brief',
    tone: 'muted',
    description: 'Confirm a designer lead for the sculpted shoulder capsule.',
  },
];

export function milestoneDrawerRecord(
  milestone: BrandMilestone,
): BrandDrawerRecord {
  const project = BRAND_PROJECTS.find(
    (item) => item.id === milestone.projectId,
  );
  const base = project
    ? projectDrawerRecord(project)
    : {
        title: milestone.projectName,
        meta: [],
        tags: ['Milestone'],
      };
  return {
    ...base,
    title: milestone.title,
    subtitle: `${milestone.projectName} · ${milestone.date}`,
    description: milestone.description,
    meta: [
      { label: 'Project', value: milestone.projectName },
      {
        label: 'Milestone',
        value: BRAND_MILESTONE_TYPE_LABELS[milestone.type],
      },
      { label: 'Date', value: milestone.date },
      {
        label: 'Stage',
        value: project ? PROJECT_STAGE_LABELS[project.stage] : 'Not available',
      },
    ],
    tags: project ? [project.category, 'Milestone'] : ['Milestone'],
    footerHref: '/projects/board',
    footerLabel: 'Open project board',
  };
}

export const ACTIVE_BRAND_PROJECTS: readonly BrandProject[] =
  BRAND_PROJECTS.filter((project) => project.stage !== 'launched');

export type BrandStyleBoxStatus =
  | 'in-production'
  | 'in-review'
  | 'draft'
  | 'published';

export const BRAND_STYLEBOX_STATUS_LABELS: Record<BrandStyleBoxStatus, string> =
  {
    'in-production': 'In production',
    'in-review': 'In review',
    draft: 'Draft',
    published: 'Published',
  };

export const BRAND_STYLEBOX_STATUS_TONES: Record<
  BrandStyleBoxStatus,
  DashboardTone
> = {
  'in-production': 'info',
  'in-review': 'warning',
  draft: 'muted',
  published: 'success',
};

export interface BrandStyleBox {
  id: string;
  title: string;
  category: string;
  season: string;
  looks: number;
  status: BrandStyleBoxStatus;
  license: string;
  description: string;
  updated: string;
  tags: readonly string[];
}

export const BRAND_COMMERCIAL_STYLEBOXES: readonly BrandStyleBox[] = [
  {
    id: 'stylebox-resort-27',
    title: 'Maison Lumière Resort 27',
    category: 'Resortwear capsule',
    season: 'Resort 27',
    looks: 9,
    status: 'in-production',
    license: 'Commercial · 12-month licence',
    description:
      'Commercial capsule storyboard with nine interchangeable resort looks and licensed fabric direction.',
    updated: '2 days ago',
    tags: ['Resortwear', 'Commercial'],
  },
  {
    id: 'stylebox-atelier-noir',
    title: 'Atelier Noir Evening Edit',
    category: 'Eveningwear',
    season: 'SS27',
    looks: 12,
    status: 'in-review',
    license: 'Commercial · Runway licence',
    description:
      'Eveningwear edit licensed for runway and wholesale presentation through SS27.',
    updated: '5 hours ago',
    tags: ['Eveningwear', 'Runway'],
  },
  {
    id: 'stylebox-sculpted-tailoring',
    title: 'Sculpted Tailoring Storyboard',
    category: 'Tailoring',
    season: 'AW27',
    looks: 10,
    status: 'in-review',
    license: 'Commercial · Multi-market',
    description:
      'Tailoring storyboard defining structured shoulders and interchangeable suiting layers.',
    updated: 'Yesterday',
    tags: ['Tailoring', 'Menswear'],
  },
  {
    id: 'stylebox-kora-bridal',
    title: 'Kora Bridal Capsule',
    category: 'Bridal',
    season: 'Bridal 27',
    looks: 8,
    status: 'draft',
    license: 'Commercial · Awaiting sign-off',
    description:
      'Bridal storyboard exploring hand-embroidered separates and modular ceremony silhouettes.',
    updated: '3 days ago',
    tags: ['Bridal', 'Embroidery'],
  },
  {
    id: 'stylebox-marchetti-knitwear',
    title: 'Studio Marchetti Knitwear',
    category: 'Knitwear',
    season: 'AW26',
    looks: 7,
    status: 'published',
    license: 'Commercial · Launched',
    description:
      'Launched knitwear collaboration now reordered for the winter drop.',
    updated: '1 week ago',
    tags: ['Knitwear', 'Launched'],
  },
];

export function brandStyleBoxDrawerRecord(
  styleBox: BrandStyleBox,
): BrandDrawerRecord {
  return {
    title: styleBox.title,
    subtitle: `${styleBox.season} · ${BRAND_STYLEBOX_STATUS_LABELS[styleBox.status]}`,
    description: styleBox.description,
    meta: [
      { label: 'Season', value: styleBox.season },
      { label: 'Category', value: styleBox.category },
      { label: 'Looks', value: String(styleBox.looks) },
      {
        label: 'Status',
        value: BRAND_STYLEBOX_STATUS_LABELS[styleBox.status],
      },
      { label: 'Licence', value: styleBox.license },
      { label: 'Updated', value: styleBox.updated },
    ],
    tags: styleBox.tags,
    footerHref: '/projects/board',
    footerLabel: 'Open project board',
  };
}

export type BrandActivityKind = 'application' | 'project' | 'brief' | 'talent';

export interface BrandActivityEntry {
  id: string;
  kind: BrandActivityKind;
  title: string;
  description: string;
  actor: string;
  timestamp: string;
  tone: DashboardTone;
  drawer: BrandDrawerRecord;
}

export const BRAND_RECENT_ACTIVITY: readonly BrandActivityEntry[] = [
  {
    id: 'activity-amara-shortlisted',
    kind: 'application',
    title: 'Amara Okafor shortlisted',
    description: 'Shortlisted for Resort capsule 2027 with a 94% fit score.',
    actor: 'Recruitment workspace',
    timestamp: '2h ago',
    tone: 'accent',
    drawer: applicationDrawerRecord(BRAND_APPLICATIONS[0]!),
  },
  {
    id: 'activity-runway-review',
    kind: 'project',
    title: 'Runway edits entered sampling review',
    description:
      'Final samples uploaded for Atelier Noir Runway Edits ahead of the 09 Jan review.',
    actor: 'Project board',
    timestamp: '5h ago',
    tone: 'warning',
    drawer: projectDrawerRecord(BRAND_PROJECTS[1]!),
  },
  {
    id: 'activity-bridal-reviewing',
    kind: 'brief',
    title: 'Bridal lookbook brief now reviewing',
    description:
      'Shortlisting 11 applicants for the Bridal lookbook 26 campaign edit.',
    actor: 'Recruitment workspace',
    timestamp: 'Yesterday',
    tone: 'info',
    drawer: briefDrawerRecord(BRAND_BRIEFS[1]!),
  },
  {
    id: 'activity-mei-offer',
    kind: 'talent',
    title: 'Offer extended to Mei Tanaka',
    description: 'Knitwear drop offer extended pending budget sign-off.',
    actor: brandLead.name,
    timestamp: '2 days ago',
    tone: 'success',
    drawer: applicationDrawerRecord(BRAND_APPLICATIONS[4]!),
  },
];

export const BRAND_APPLICATION_COUNTS: Record<ApplicationStage, number> = {
  applied: BRAND_APPLICATIONS.filter((item) => item.stage === 'applied').length,
  screening: BRAND_APPLICATIONS.filter((item) => item.stage === 'screening')
    .length,
  shortlisted: BRAND_APPLICATIONS.filter((item) => item.stage === 'shortlisted')
    .length,
  interview: BRAND_APPLICATIONS.filter((item) => item.stage === 'interview')
    .length,
  offer: BRAND_APPLICATIONS.filter((item) => item.stage === 'offer').length,
};

export const BRAND_APPLICATION_STAGE_LABELS = APPLICATION_STAGE_LABELS;
export const BRAND_BRIEF_STATUS_LABELS = BRIEF_STATUS_LABELS;
export const BRAND_PROJECT_STATUS_LABELS = PROJECT_STATUS_LABELS;
export const BRAND_TALENT_AVAILABILITY_LABELS = {
  available: 'Available',
  busy: 'Busy',
  away: 'Away',
} as const satisfies Record<TalentAvailability, string>;

export type {
  ApplicationStage,
  BrandApplication,
  BrandProject,
  BrandTalentProfile,
  ProjectStatus,
  TalentAvailability,
};
