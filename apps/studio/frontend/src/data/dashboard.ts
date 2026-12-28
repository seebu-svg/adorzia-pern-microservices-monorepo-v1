import type {
  DashboardSpan,
  DashboardTone,
  DashboardTrend,
} from '@adorzia/ui';

import { DESIGNER } from '../components/navigation/data';
import {
  STUDIO_OPPORTUNITIES,
  STUDIO_PORTFOLIO,
  STUDIO_PROJECTS,
  STUDIO_STYLEBOXES,
  type StudioCardItem,
} from './mock';

export const STUDIO_DASHBOARD_SKELETON_SPANS: readonly DashboardSpan[] = [
  12, 8, 4, 3, 3, 3, 3, 8, 4, 8, 4,
];

export const STUDIO_WELCOME = {
  eyebrow: 'Adorzia Studio · Local development',
  title: `Welcome back, ${DESIGNER.name.split(' ')[0]}`,
  summary:
    'Three StyleBoxes are in motion and the Atelier Noir SS27 review closes on 05 Jan. Keep runway edits moving before the brand sign-off on 09 Jan.',
  focusLabel: "Today's focus",
  focus: 'Resolve 3 review notes on Atelier Noir — SS27',
  quickLinks: [
    {
      id: 'styleboxes',
      label: 'Open StyleBoxes',
      href: '/creative/styleboxes',
    },
    { id: 'portfolio', label: 'View portfolio', href: '/me/portfolio' },
  ],
} as const;

export type StudioMetricId =
  | 'styleboxes'
  | 'portfolio'
  | 'projects'
  | 'earnings';

export interface StudioDashboardMetric {
  id: StudioMetricId;
  label: string;
  value: string;
  delta?: string;
  trend?: DashboardTrend;
  context: string;
  footerLabel: string;
  href: string;
  tone: DashboardTone;
}

export const STUDIO_DASHBOARD_METRICS: readonly StudioDashboardMetric[] = [
  {
    id: 'styleboxes',
    label: 'Active StyleBoxes',
    value: '3',
    delta: '+1 this month',
    trend: 'up',
    context: '1 in review · 1 draft · 1 approved',
    footerLabel: 'Manage StyleBoxes',
    href: '/creative/styleboxes',
    tone: 'accent',
  },
  {
    id: 'portfolio',
    label: 'Portfolio designs',
    value: '24',
    delta: '+3 this month',
    trend: 'up',
    context: '18 public · 6 drafts',
    footerLabel: 'Browse portfolio',
    href: '/me/portfolio',
    tone: 'info',
  },
  {
    id: 'projects',
    label: 'Active projects',
    value: '3',
    context: '2 on track · 1 in review',
    footerLabel: 'Next due 09 Jan',
    href: '/creative/projects',
    tone: 'primary',
  },
  {
    id: 'earnings',
    label: 'Earnings',
    value: '€4,250',
    delta: '+€1,200 this month',
    trend: 'up',
    context: 'available · €2,800 pending',
    footerLabel: 'View earnings & payouts',
    href: '/earnings',
    tone: 'success',
  },
];

export interface StudioFabricSwatch {
  name: string;
  swatch: string;
}

export interface StudioFeaturedStyleBox {
  id: string;
  drawer: StudioCardItem;
  season: string;
  status: string;
  statusTone: DashboardTone;
  looks: number;
  signedOffLooks: number;
  progress: number;
  progressLabel: string;
  reviewWindow: string;
  collaborator: string;
  description: string;
  swatches: readonly StudioFabricSwatch[];
}

const atelierNoir = STUDIO_STYLEBOXES[0]!;

export const STUDIO_FEATURED_STYLEBOX: StudioFeaturedStyleBox = {
  id: atelierNoir.id,
  drawer: {
    ...atelierNoir,
    meta: [
      { label: 'Season', value: 'SS27' },
      { label: 'Status', value: 'In review' },
      { label: 'Looks', value: '12 (9 signed off)' },
      { label: 'Review window', value: '05 Jan – 09 Jan' },
      { label: 'Collaborator', value: 'Maison Lumière · Lena Fischer' },
    ],
    tags: ['Eveningwear', 'Runway', 'SS27'],
  },
  season: 'SS27',
  status: 'In review',
  statusTone: 'warning',
  looks: 12,
  signedOffLooks: 9,
  progress: 72,
  progressLabel: '9 of 12 looks signed off',
  reviewWindow: '05 Jan – 09 Jan',
  collaborator: 'Maison Lumière · Lena Fischer',
  description:
    'Runway collection storyboard shaping 12 eveningwear looks with sculpted velvet, liquid satin and antique brass finishing.',
  swatches: [
    { name: 'Obsidian velvet', swatch: '#201c27' },
    { name: 'Liquid satin', swatch: '#5d5568' },
    { name: 'Antique brass', swatch: '#b08d57' },
  ],
};

export type StudioWorkKind = 'stylebox' | 'design' | 'project';

export interface StudioWorkItem {
  id: string;
  kind: StudioWorkKind;
  title: string;
  subtitle: string;
  progress: number;
  progressLabel: string;
  lastEdited: string;
  nextAction: string;
  href: string;
  drawer: StudioCardItem;
}

export const STUDIO_WORK_KIND_LABELS: Record<StudioWorkKind, string> = {
  stylebox: 'StyleBox',
  design: 'Design',
  project: 'Project',
};

export const STUDIO_WORK_ITEMS: readonly StudioWorkItem[] = [
  {
    id: 'work-atelier-noir',
    kind: 'stylebox',
    title: atelierNoir.title,
    subtitle: `${atelierNoir.subtitle} · ${STUDIO_FEATURED_STYLEBOX.progressLabel}`,
    progress: STUDIO_FEATURED_STYLEBOX.progress,
    progressLabel: STUDIO_FEATURED_STYLEBOX.progressLabel,
    lastEdited: '12 min ago',
    nextAction: 'Resolve 3 review notes',
    href: '/creative/styleboxes',
    drawer: STUDIO_FEATURED_STYLEBOX.drawer,
  },
  {
    id: 'work-velvet-noir',
    kind: 'design',
    title: 'Velvet Noir — Look 04',
    subtitle: 'Evening gown · Hem refinement',
    progress: 85,
    progressLabel: 'Sketch & drape complete',
    lastEdited: '2 hours ago',
    nextAction: 'Refine silk hem before Friday',
    href: '/me/portfolio',
    drawer: {
      ...STUDIO_PORTFOLIO[0]!,
      title: 'Velvet Noir — Look 04',
      subtitle: 'Evening gown · Sketch',
      meta: [
        { label: 'Collection', value: 'Velvet Noir' },
        { label: 'Stage', value: 'Hem refinement' },
        { label: 'Edited', value: '2 hours ago' },
      ],
    },
  },
  {
    id: 'work-resort-capsule',
    kind: 'project',
    title: STUDIO_PROJECTS[0]!.title,
    subtitle: STUDIO_PROJECTS[0]!.subtitle,
    progress: 64,
    progressLabel: '4 of 6 looks cut',
    lastEdited: 'Yesterday',
    nextAction: 'Upload pattern sheets for sampling',
    href: '/creative/projects',
    drawer: STUDIO_PROJECTS[0]!,
  },
  {
    id: 'work-capsule-04',
    kind: 'stylebox',
    title: STUDIO_STYLEBOXES[1]!.title,
    subtitle: STUDIO_STYLEBOXES[1]!.subtitle,
    progress: 40,
    progressLabel: '2 of 6 looks defined',
    lastEdited: '2 days ago',
    nextAction: 'Add resort fabric swatches',
    href: '/creative/styleboxes',
    drawer: STUDIO_STYLEBOXES[1]!,
  },
  {
    id: 'work-runway-edits',
    kind: 'project',
    title: STUDIO_PROJECTS[1]!.title,
    subtitle: STUDIO_PROJECTS[1]!.subtitle,
    progress: 80,
    progressLabel: 'Final edits in brand review',
    lastEdited: '3 days ago',
    nextAction: 'Share final runway edits',
    href: '/creative/projects',
    drawer: STUDIO_PROJECTS[1]!,
  },
  {
    id: 'work-ivory-silk',
    kind: 'design',
    title: STUDIO_PORTFOLIO[1]!.title,
    subtitle: 'Bridal capsule · Public',
    progress: 92,
    progressLabel: 'Final flats approved',
    lastEdited: 'Yesterday',
    nextAction: 'Prepare lookbook credit sheet',
    href: '/me/portfolio',
    drawer: STUDIO_PORTFOLIO[1]!,
  },
];

export interface StudioDeadline {
  id: string;
  title: string;
  project: string;
  date: string;
  relative: string;
  tone: DashboardTone;
  description: string;
  drawer: StudioCardItem;
}

export const STUDIO_DEADLINES: readonly StudioDeadline[] = [
  {
    id: 'deadline-runway-review',
    title: 'Runway edits brand review',
    project: 'Atelier Noir Runway Edits',
    date: '09 Jan',
    relative: 'In 12 days',
    tone: 'warning',
    description:
      'Final review sign-off with Maison Lumière before runway looks are locked.',
    drawer: STUDIO_PROJECTS[1]!,
  },
  {
    id: 'deadline-capsule-pattern',
    title: 'Resort capsule pattern sign-off',
    project: 'Maison Lumière Resort Capsule',
    date: '18 Jan',
    relative: 'In 21 days',
    tone: 'info',
    description:
      'Pattern sheets and toile approvals due before sampling begins with Atelier Nord.',
    drawer: STUDIO_PROJECTS[0]!,
  },
  {
    id: 'deadline-editorial-response',
    title: 'Emerging designer editorial response',
    project: 'Vogue Italia · Milan',
    date: '20 Jan',
    relative: 'In 23 days',
    tone: 'accent',
    description:
      'Confirm availability and submit two published looks for the editorial feature.',
    drawer: {
      ...STUDIO_OPPORTUNITIES[1]!,
      meta: [
        { label: 'Fee', value: '€2,500' },
        { label: 'Response due', value: '20 Jan' },
      ],
    },
  },
  {
    id: 'deadline-bridal-brief',
    title: 'Bridal brief discovery close',
    project: 'Kora Atelier Bridal Capsule',
    date: '02 Feb',
    relative: 'In 36 days',
    tone: 'muted',
    description:
      'Agree hand-embroidery scope and silhouette direction before sampling starts.',
    drawer: STUDIO_PROJECTS[2]!,
  },
];

export type StudioOpportunityType =
  | 'open-call'
  | 'collaboration'
  | 'editorial';

export const STUDIO_OPPORTUNITY_TYPE_LABELS: Record<
  StudioOpportunityType,
  string
> = {
  'open-call': 'Open call',
  collaboration: 'Collaboration',
  editorial: 'Editorial',
};

export interface StudioOpportunity {
  id: string;
  type: StudioOpportunityType;
  title: string;
  brand: string;
  location: string;
  budget: string;
  deadline: string;
  matchScore: number;
  description: string;
  tags: readonly string[];
  drawer: StudioCardItem;
}

export const STUDIO_OPPORTUNITIES_RECOMMENDED: readonly StudioOpportunity[] = [
  {
    id: STUDIO_OPPORTUNITIES[0]!.id,
    type: 'open-call',
    title: STUDIO_OPPORTUNITIES[0]!.title,
    brand: 'Maison Lumière',
    location: 'Paris',
    budget: '€6,000–€9,000',
    deadline: '12 Jan',
    matchScore: 96,
    description: STUDIO_OPPORTUNITIES[0]!.description,
    tags: ['Open call', 'Resort'],
    drawer: STUDIO_OPPORTUNITIES[0]!,
  },
  {
    id: STUDIO_OPPORTUNITIES[1]!.id,
    type: 'editorial',
    title: STUDIO_OPPORTUNITIES[1]!.title,
    brand: 'Vogue Italia',
    location: 'Milan',
    budget: '€2,500',
    deadline: '20 Jan',
    matchScore: 88,
    description: STUDIO_OPPORTUNITIES[1]!.description,
    tags: ['Editorial', 'Publication'],
    drawer: STUDIO_OPPORTUNITIES[1]!,
  },
  {
    id: STUDIO_OPPORTUNITIES[2]!.id,
    type: 'collaboration',
    title: STUDIO_OPPORTUNITIES[2]!.title,
    brand: 'Studio Marchetti',
    location: 'Milan',
    budget: '€4,000',
    deadline: '28 Jan',
    matchScore: 91,
    description: STUDIO_OPPORTUNITIES[2]!.description,
    tags: ['Couture', 'Embroidery'],
    drawer: STUDIO_OPPORTUNITIES[2]!,
  },
];

export interface StudioPortfolioHighlight {
  id: string;
  title: string;
  category: string;
  status: 'Public' | 'Draft';
  description: string;
  views: number;
  saves: number;
  updated: string;
  tone: DashboardTone;
  drawer: StudioCardItem;
}

const operaCoat: StudioCardItem = {
  id: 'portfolio-opera-coat',
  title: 'Noir Opera Coat',
  subtitle: 'Eveningwear outerwear',
  description:
    'Floor-sweeping opera coat in bonded wool crepe with a satin-lined hood.',
  meta: [
    { label: 'Visibility', value: 'Public' },
    { label: 'Updated', value: '4 days ago' },
  ],
  tags: ['Eveningwear', 'Outerwear'],
};

export const STUDIO_RECENT_PORTFOLIO: readonly StudioPortfolioHighlight[] = [
  {
    id: STUDIO_PORTFOLIO[0]!.id,
    title: STUDIO_PORTFOLIO[0]!.title,
    category: 'Eveningwear capsule',
    status: 'Public',
    description: STUDIO_PORTFOLIO[0]!.description,
    views: 1240,
    saves: 312,
    updated: '2 hours ago',
    tone: 'accent',
    drawer: STUDIO_PORTFOLIO[0]!,
  },
  {
    id: STUDIO_PORTFOLIO[1]!.id,
    title: STUDIO_PORTFOLIO[1]!.title,
    category: 'Bridal capsule',
    status: 'Public',
    description: STUDIO_PORTFOLIO[1]!.description,
    views: 860,
    saves: 198,
    updated: 'Yesterday',
    tone: 'info',
    drawer: STUDIO_PORTFOLIO[1]!,
  },
  {
    id: STUDIO_PORTFOLIO[2]!.id,
    title: STUDIO_PORTFOLIO[2]!.title,
    category: 'Resort tailoring',
    status: 'Public',
    description: STUDIO_PORTFOLIO[2]!.description,
    views: 642,
    saves: 141,
    updated: '3 days ago',
    tone: 'success',
    drawer: STUDIO_PORTFOLIO[2]!,
  },
  {
    id: operaCoat.id,
    title: operaCoat.title,
    category: 'Eveningwear outerwear',
    status: 'Public',
    description: operaCoat.description,
    views: 318,
    saves: 64,
    updated: '4 days ago',
    tone: 'primary',
    drawer: operaCoat,
  },
];
