import type { DashboardTone } from '@adorzia/ui';

import { STUDIO_PROJECTS, type StudioCardItem } from './mock';
import { CURRENT_DESIGNER_RANKING } from './rankings';

export type MeAvailability = 'available' | 'busy' | 'away';

export interface MeAvailabilityOption {
  id: MeAvailability;
  label: string;
  description: string;
  availabilityLabel: string;
  detail: string;
  tone: DashboardTone;
}

export const ME_AVAILABILITY_OPTIONS: readonly MeAvailabilityOption[] = [
  {
    id: 'available',
    label: 'Available',
    description:
      'Open to new commissions, brand collaborations and editorial requests.',
    availabilityLabel: 'Available for commissions',
    detail: '2 open commission slots · Replies within 24h',
    tone: 'success',
  },
  {
    id: 'busy',
    label: 'Busy',
    description:
      'Focused on active StyleBoxes and reviews. New requests are queued.',
    availabilityLabel: 'Busy with active work',
    detail: 'Limited commission slots · Replies within 48h',
    tone: 'warning',
  },
  {
    id: 'away',
    label: 'Away',
    description:
      'Taking a studio pause. Commission requests are paused until you return.',
    availabilityLabel: 'Away from the studio',
    detail: 'Commission requests paused · Back 06 Jan',
    tone: 'muted',
  },
];

export const ME_WORKSPACE_SUMMARY = {
  eyebrow: 'Personal creative workspace',
  title: 'Welcome to your workspace',
  summary:
    'Your private designer space for daily tasks, calendar, project progress, drafts and notes. Only you can see what lives here.',
  focusLabel: 'Focus for today',
  focus:
    'Resolve 2 review notes on Atelier Noir · SS27 before the brand call at 14:00.',
} as const;

export type MeTaskPriority = 'high' | 'medium' | 'low';

export const ME_TASK_PRIORITY_LABEL: Record<MeTaskPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const ME_TASK_PRIORITY_TONE: Record<MeTaskPriority, DashboardTone> = {
  high: 'danger',
  medium: 'warning',
  low: 'muted',
};

export interface MeTask {
  id: string;
  title: string;
  project: string;
  due: string;
  priority: MeTaskPriority;
  done: boolean;
}

export const ME_TASKS: readonly MeTask[] = [
  {
    id: 'task-review-notes',
    title: 'Resolve 2 review notes on Atelier Noir',
    project: 'Atelier Noir · SS27',
    due: 'Today',
    priority: 'high',
    done: false,
  },
  {
    id: 'task-pattern-sheets',
    title: 'Upload pattern sheets for the resort capsule',
    project: 'Maison Lumière Resort Capsule',
    due: 'Tomorrow',
    priority: 'high',
    done: false,
  },
  {
    id: 'task-bridal-moodboard',
    title: 'Finalize bridal moodboard references',
    project: 'Kora Atelier Bridal Capsule',
    due: '05 Jan',
    priority: 'medium',
    done: false,
  },
  {
    id: 'task-publish-lookbook',
    title: 'Publish Velvet Noir lookbook images',
    project: 'Portfolio · All Designs',
    due: '07 Jan',
    priority: 'medium',
    done: false,
  },
  {
    id: 'task-credit-passport',
    title: 'Confirm passport details for The Imperial Edit',
    project: 'Profile · Recognition',
    due: 'Completed',
    priority: 'low',
    done: true,
  },
  {
    id: 'task-invoice',
    title: 'Send invoice for December brand work',
    project: 'Earnings',
    due: 'Completed',
    priority: 'low',
    done: true,
  },
];

export interface MeProject {
  id: string;
  title: string;
  client: string;
  stage: string;
  due: string;
  progress: number;
  status: 'On track' | 'In review' | 'Planning';
  statusTone: DashboardTone;
  drawer: StudioCardItem;
}

export const ME_PROJECTS: readonly MeProject[] = [
  {
    id: 'project-maison-lumiere',
    title: 'Maison Lumière Resort Capsule',
    client: 'Maison Lumière',
    stage: 'Pattern making',
    due: '18 Jan',
    progress: 64,
    status: 'On track',
    statusTone: 'success',
    drawer: STUDIO_PROJECTS[0]!,
  },
  {
    id: 'project-runway-edits',
    title: 'Atelier Noir Runway Edits',
    client: 'Maison Lumière',
    stage: 'Brand review',
    due: '09 Jan',
    progress: 80,
    status: 'In review',
    statusTone: 'warning',
    drawer: STUDIO_PROJECTS[1]!,
  },
  {
    id: 'project-kora-bridal',
    title: 'Kora Atelier Bridal Capsule',
    client: 'Kora Atelier',
    stage: 'Brief',
    due: '02 Feb',
    progress: 20,
    status: 'Planning',
    statusTone: 'info',
    drawer: STUDIO_PROJECTS[2]!,
  },
];

export type MeEventKind = 'meeting' | 'fitting' | 'review' | 'deadline';

export const ME_EVENT_KIND_LABEL: Record<MeEventKind, string> = {
  meeting: 'Meeting',
  fitting: 'Fitting',
  review: 'Review',
  deadline: 'Deadline',
};

export interface MeCalendarEvent {
  id: string;
  title: string;
  project: string;
  date: string;
  day: string;
  month: string;
  time: string;
  kind: MeEventKind;
  tone: DashboardTone;
}

export const ME_CALENDAR_EVENTS: readonly MeCalendarEvent[] = [
  {
    id: 'event-brand-call',
    title: 'Brand call · Atelier Noir review',
    project: 'Maison Lumière',
    date: 'Today',
    day: '30',
    month: 'Dec',
    time: '14:00 – 14:45',
    kind: 'meeting',
    tone: 'accent',
  },
  {
    id: 'event-fit-session',
    title: 'Resort capsule fit session',
    project: 'Maison Lumière Resort Capsule',
    date: 'Tomorrow',
    day: '31',
    month: 'Dec',
    time: '10:00 – 12:00',
    kind: 'fitting',
    tone: 'info',
  },
  {
    id: 'event-runway-review',
    title: 'Runway edits brand review',
    project: 'Atelier Noir Runway Edits',
    date: '09 Jan',
    day: '09',
    month: 'Jan',
    time: 'All day',
    kind: 'review',
    tone: 'warning',
  },
  {
    id: 'event-pattern-signoff',
    title: 'Pattern sheets sign-off',
    project: 'Maison Lumière Resort Capsule',
    date: '18 Jan',
    day: '18',
    month: 'Jan',
    time: '16:00',
    kind: 'deadline',
    tone: 'primary',
  },
  {
    id: 'event-bridal-brief',
    title: 'Bridal brief discovery close',
    project: 'Kora Atelier Bridal Capsule',
    date: '02 Feb',
    day: '02',
    month: 'Feb',
    time: '15:00',
    kind: 'deadline',
    tone: 'muted',
  },
];

export interface MeGoal {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  unit: 'pieces' | 'credits' | 'SC' | '€' | 'briefs';
  due: string;
  tone: DashboardTone;
}

export const ME_GOALS: readonly MeGoal[] = [
  {
    id: 'goal-portfolio',
    title: 'Publish 12 portfolio pieces',
    description: 'Grow your public portfolio with finished, documented work.',
    current: 8,
    target: 12,
    unit: 'pieces',
    due: '31 Mar',
    tone: 'primary',
  },
  {
    id: 'goal-style-credits',
    title: 'Reach 500 Style Credits',
    description: 'Earn Style Credits through passing StyleBox evaluations.',
    current: CURRENT_DESIGNER_RANKING.summary.totalSc,
    target: 500,
    unit: 'SC',
    due: '30 Jun',
    tone: 'accent',
  },
  {
    id: 'goal-earnings',
    title: 'Earn €25,000 through Studio',
    description: 'Track commercial commissions and brand collaborations.',
    current: 18400,
    target: 25000,
    unit: '€',
    due: '31 Dec',
    tone: 'success',
  },
  {
    id: 'goal-styleboxes',
    title: 'Complete 8 StyleBoxes',
    description:
      'Ship standardized design briefs on time with positive reviews.',
    current: 5,
    target: 8,
    unit: 'briefs',
    due: '31 Mar',
    tone: 'info',
  },
];

export function goalProgressPercent(goal: MeGoal): number {
  if (goal.target <= 0) return 0;
  return Math.min(100, Math.round((goal.current / goal.target) * 100));
}

export function formatGoalValue(goal: MeGoal): string {
  if (goal.unit === '€') {
    return `€${goal.current.toLocaleString()} of €${goal.target.toLocaleString()}`;
  }
  if (goal.unit === 'SC') {
    return `${goal.current.toLocaleString()} of ${goal.target.toLocaleString()} SC`;
  }
  return `${goal.current} of ${goal.target} ${goal.unit}`;
}

export type MeResourceKind = 'Report' | 'Template' | 'Guide' | 'Library';

export interface MeResource {
  id: string;
  title: string;
  source: string;
  category: string;
  kind: MeResourceKind;
  savedAt: string;
  description: string;
  href: string;
}

export const ME_SAVED_RESOURCES: readonly MeResource[] = [
  {
    id: 'resource-fabric-report',
    title: 'SS27 runway fabric direction report',
    source: 'Adorzia Editorial',
    category: 'Trend research',
    kind: 'Report',
    savedAt: 'Saved 2 days ago',
    description:
      'Fabric, colour and silhouette shifts shaping the upcoming season.',
    href: '/opportunities',
  },
  {
    id: 'resource-flat-templates',
    title: 'Technical flat template pack',
    source: 'Studio Library',
    category: 'Production',
    kind: 'Template',
    savedAt: 'Saved 4 days ago',
    description: 'Editable flat templates for wovens, knitwear and outerwear.',
    href: '/creative/design-library',
  },
  {
    id: 'resource-pricing-guide',
    title: 'Brand collaboration pricing guide',
    source: 'Adorzia Academy',
    category: 'Business',
    kind: 'Guide',
    savedAt: 'Saved last week',
    description:
      'Benchmark fees for capsules, editorial features and consultancy work.',
    href: '/help-support',
  },
  {
    id: 'resource-supplier-library',
    title: 'Sustainable supplier shortlist',
    source: 'Studio Library',
    category: 'Sourcing',
    kind: 'Library',
    savedAt: 'Saved last week',
    description:
      'Vetted mills and trim suppliers across Europe and West Africa.',
    href: '/creative/design-library',
  },
];

export interface MeDraftDesign {
  id: string;
  title: string;
  category: string;
  season: string;
  updated: string;
  progress: number;
  progressLabel: string;
  href: string;
}

export const ME_DRAFT_DESIGNS: readonly MeDraftDesign[] = [
  {
    id: 'draft-velvet-noir',
    title: 'Velvet Noir · Look 04',
    category: 'Eveningwear',
    season: 'SS27',
    updated: 'Edited 2 hours ago',
    progress: 80,
    progressLabel: '4 of 5 sections complete',
    href: '/portfolio/designs/new',
  },
  {
    id: 'draft-linen-trench',
    title: 'Linen trench study',
    category: 'Resort tailoring',
    season: 'Resort 27',
    updated: 'Edited yesterday',
    progress: 60,
    progressLabel: '3 of 5 sections complete',
    href: '/portfolio/designs/new',
  },
  {
    id: 'draft-bridal-bodice',
    title: 'Bridal bodice toile',
    category: 'Bridal couture',
    season: 'AW27',
    updated: 'Edited 3 days ago',
    progress: 35,
    progressLabel: '2 of 5 sections complete',
    href: '/portfolio/designs/new',
  },
  {
    id: 'draft-print-repeats',
    title: 'Resort print repeats',
    category: 'Textile design',
    season: 'Resort 27',
    updated: 'Edited 5 days ago',
    progress: 20,
    progressLabel: '1 of 5 sections complete',
    href: '/portfolio/designs/new',
  },
];

export type MeActivityKind =
  | 'task'
  | 'draft'
  | 'goal'
  | 'resource'
  | 'calendar'
  | 'availability';

export interface MeActivityRecord {
  id: string;
  kind: MeActivityKind;
  title: string;
  description: string;
  timestamp: string;
  tone: DashboardTone;
}

export const ME_RECENT_ACTIVITY: readonly MeActivityRecord[] = [
  {
    id: 'me-activity-task',
    kind: 'task',
    title: 'Task completed',
    description: 'Confirmed passport details for The Imperial Edit.',
    timestamp: '1h ago',
    tone: 'success',
  },
  {
    id: 'me-activity-draft',
    kind: 'draft',
    title: 'Draft design saved',
    description: 'Velvet Noir · Look 04 updated with new drape notes.',
    timestamp: '2h ago',
    tone: 'accent',
  },
  {
    id: 'me-activity-calendar',
    kind: 'calendar',
    title: 'Calendar event added',
    description: 'Brand call for Atelier Noir review scheduled at 14:00.',
    timestamp: 'Yesterday',
    tone: 'info',
  },
  {
    id: 'me-activity-goal',
    kind: 'goal',
    title: 'Goal progress updated',
    description: 'Portfolio goal moved to 8 of 12 published pieces.',
    timestamp: '2d ago',
    tone: 'primary',
  },
  {
    id: 'me-activity-resource',
    kind: 'resource',
    title: 'Resource saved',
    description:
      'SS27 runway fabric direction report added to saved resources.',
    timestamp: '2d ago',
    tone: 'muted',
  },
  {
    id: 'me-activity-note',
    kind: 'draft',
    title: 'Note added',
    description: 'Fitting reminders added for the Atelier Noir review call.',
    timestamp: '3d ago',
    tone: 'muted',
  },
];

export interface MeNote {
  id: string;
  title: string;
  body: string;
  tag: string;
  updated: string;
}

export const ME_NOTES: readonly MeNote[] = [
  {
    id: 'note-atelier-review',
    title: 'Atelier Noir review notes',
    body: 'Refine the shoulder drape on Look 04 and confirm the velvet weight with the mill before the brand call.',
    tag: 'Atelier Noir · SS27',
    updated: '2 hours ago',
  },
  {
    id: 'note-fabric-sourcing',
    title: 'Fabric mill shortlist',
    body: 'Compare the two organic silk suppliers on hand-feel, MOQ and lead time for the resort capsule.',
    tag: 'Maison Lumière Resort Capsule',
    updated: 'Yesterday',
  },
  {
    id: 'note-bridal-fitting',
    title: 'Bridal fitting checklist',
    body: 'Confirm toile adjustments, veil length and lining finish with the Kora Atelier team.',
    tag: 'Kora Atelier Bridal Capsule',
    updated: '3 days ago',
  },
];
