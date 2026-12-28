import type { DashboardSpan, DashboardTone } from '@adorzia/ui';

import {
  COMPETITION_STAGE_LABELS,
  COMPETITION_STAGES,
  SPOTLIGHT_ENTRIES,
  SPOTLIGHT_EVENT,
  SPOTLIGHT_JUDGES,
  type CompetitionStage,
  type SpotlightEntry,
} from './mock';

export const SPOTLIGHT_DASHBOARD_SKELETON_SPANS: readonly DashboardSpan[] = [
  12, 12, 3, 3, 3, 3, 8, 4, 7, 5,
];

export const SPOTLIGHT_WELCOME = {
  eyebrow: 'Adorzia Spotlight · Local development',
  summary:
    'Judging is open for Season 05 with 15 of 24 evaluations scored. Review recent applications, close remaining scoring before 16 Feb and prepare the finalist showcase for 17 Feb.',
  focusLabel: "Today's focus",
  focus: 'Follow up with 2 active judges on 9 pending evaluations',
  quickLinks: [
    { id: 'event-profile', label: 'Event profile', href: '/event' },
    {
      id: 'judging',
      label: 'Open judging stage',
      href: '/stages/judging',
    },
  ],
  workspaceName: 'Spotlight Awards 2027',
} as const;

export interface SpotlightDashboardMetric {
  id: 'total-applications' | 'shortlisted' | 'finalists' | 'pending-evaluations';
  label: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down' | 'flat';
  context: string;
  footerLabel: string;
  href: string;
  tone: DashboardTone;
}

export const SPOTLIGHT_DASHBOARD_METRICS: readonly SpotlightDashboardMetric[] = [
  {
    id: 'total-applications',
    label: 'Total applications',
    value: String(SPOTLIGHT_ENTRIES.length),
    context: 'West Africa 5 · Europe 6 · East Asia 3',
    footerLabel: 'Open applications',
    href: '/stages/applications',
    tone: 'info',
  },
  {
    id: 'shortlisted',
    label: 'Shortlisted applicants',
    value: String(SPOTLIGHT_EVENT.shortlistedCount),
    delta: '5 finalist places',
    trend: 'flat',
    context: 'Screening and judging pipeline',
    footerLabel: 'Open shortlisting',
    href: '/stages/shortlisting',
    tone: 'accent',
  },
  {
    id: 'finalists',
    label: 'Finalists',
    value: String(SPOTLIGHT_EVENT.finalistCount),
    delta: 'Showcase 17 Feb',
    trend: 'up',
    context: 'Cohort preparing for showcase',
    footerLabel: 'Open finalists',
    href: '/stages/finalists',
    tone: 'success',
  },
  {
    id: 'pending-evaluations',
    label: 'Pending evaluations',
    value: String(
      SPOTLIGHT_JUDGES.reduce(
        (sum, judge) => sum + (judge.entriesAssigned - judge.entriesScored),
        0,
      ),
    ),
    context: `${SPOTLIGHT_JUDGES.filter((judge) => judge.status === 'active').length} of ${SPOTLIGHT_JUDGES.length} judges active`,
    footerLabel: 'Judging closes 16 Feb',
    href: '/stages/judging',
    tone: 'warning',
  },
];

export const SPOTLIGHT_JUDGING_SUMMARY = {
  totalAssigned: SPOTLIGHT_JUDGES.reduce(
    (sum, judge) => sum + judge.entriesAssigned,
    0,
  ),
  totalScored: SPOTLIGHT_JUDGES.reduce(
    (sum, judge) => sum + judge.entriesScored,
    0,
  ),
  activeJudges: SPOTLIGHT_JUDGES.filter((judge) => judge.status === 'active')
    .length,
  completedJudges: SPOTLIGHT_JUDGES.filter(
    (judge) => judge.status === 'completed',
  ).length,
};

export const SPOTLIGHT_JUDGING_PENDING =
  SPOTLIGHT_JUDGING_SUMMARY.totalAssigned -
  SPOTLIGHT_JUDGING_SUMMARY.totalScored;

export const SPOTLIGHT_JUDGING_PERCENT = Math.round(
  (SPOTLIGHT_JUDGING_SUMMARY.totalScored /
    SPOTLIGHT_JUDGING_SUMMARY.totalAssigned) *
    100,
);

function dayOf(dateLabel: string): number {
  const match = /(\d+)/.exec(dateLabel);
  return match ? Number(match[1]) : 0;
}

export const SPOTLIGHT_RECENT_ENTRIES: readonly SpotlightEntry[] = [
  ...SPOTLIGHT_ENTRIES,
].sort((a, b) => dayOf(b.submittedAt) - dayOf(a.submittedAt));

export interface SpotlightDistributionDatum {
  id: string;
  label: string;
  value: number;
  tone: DashboardTone;
}

const STAGE_DISTRIBUTION_TONES: Record<CompetitionStage, DashboardTone> = {
  applications: 'info',
  shortlisting: 'accent',
  judging: 'warning',
  finalists: 'success',
  results: 'primary',
};

export const SPOTLIGHT_STAGE_DISTRIBUTION: readonly SpotlightDistributionDatum[] =
  COMPETITION_STAGES.map((stage) => ({
    id: stage,
    label: COMPETITION_STAGE_LABELS[stage],
    value: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === stage).length,
    tone: STAGE_DISTRIBUTION_TONES[stage],
  }));

const REGION_TONES: Record<string, DashboardTone> = {
  'West Africa': 'accent',
  Europe: 'info',
  'East Asia': 'success',
};

export const SPOTLIGHT_REGION_ORDER = [
  'West Africa',
  'Europe',
  'East Asia',
] as const;

export const SPOTLIGHT_REGION_DISTRIBUTION: readonly SpotlightDistributionDatum[] =
  SPOTLIGHT_REGION_ORDER.map((region) => ({
    id: region,
    label: region,
    value: SPOTLIGHT_ENTRIES.filter((entry) => entry.region === region).length,
    tone: REGION_TONES[region] ?? 'muted',
  }));

export const SPOTLIGHT_DISTRIBUTION_INSIGHTS = {
  stage: 'Applications and judging together hold half of all Season 05 entries while finalist results are still being finalized.',
  region: 'Europe leads with 43% of entries; North America outreach has not converted into submissions yet.',
} as const;

export interface SpotlightMilestone {
  id: string;
  title: string;
  date: string;
  relative: string;
  tone: DashboardTone;
  description: string;
}

export const SPOTLIGHT_MILESTONES: readonly SpotlightMilestone[] = [
  {
    id: 'milestone-judging-closes',
    title: 'Judging closes',
    date: '16 Feb',
    relative: 'In 50 days',
    tone: 'warning',
    description: 'All panel scores due for the 10 shortlisted entries.',
  },
  {
    id: 'milestone-finalist-announcement',
    title: 'Finalist announcements',
    date: '17 Feb',
    relative: 'In 51 days',
    tone: 'accent',
    description: 'Publish the five finalist collections and open the showcase preview.',
  },
  {
    id: 'milestone-showcase',
    title: 'Finalist showcase',
    date: '28 Feb',
    relative: 'In 62 days',
    tone: 'info',
    description: 'Finalist work displayed in the digital showcase and judging gallery.',
  },
  {
    id: 'milestone-ceremony',
    title: 'Awards ceremony',
    date: '12 Mar',
    relative: 'In 74 days',
    tone: 'primary',
    description: 'Winner and runner-up announced at the Adorzia Spotlight ceremony.',
  },
];

export interface SpotlightOperationalTask {
  id: string;
  title: string;
  due: string;
  owner: string;
  defaultDone: boolean;
}

export const SPOTLIGHT_OPERATIONAL_TASKS: readonly SpotlightOperationalTask[] = [
  {
    id: 'task-venue',
    title: 'Confirm finalist showcase venue',
    due: '10 Feb',
    owner: 'Operations',
    defaultDone: true,
  },
  {
    id: 'task-calibration',
    title: 'Brief judging panel on calibration',
    due: '09 Feb',
    owner: 'Judging coordinators',
    defaultDone: true,
  },
  {
    id: 'task-eligibility',
    title: 'Review eligibility for 4 new applications',
    due: '04 Feb',
    owner: 'Applications team',
    defaultDone: false,
  },
  {
    id: 'task-run-of-show',
    title: 'Lock ceremony run-of-show',
    due: '26 Feb',
    owner: 'Event lead',
    defaultDone: false,
  },
];

export const SPOTLIGHT_ENTRY_STAGE_COUNTS: Record<CompetitionStage, number> = {
  applications: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === 'applications')
    .length,
  shortlisting: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === 'shortlisting')
    .length,
  judging: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === 'judging').length,
  finalists: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === 'finalists')
    .length,
  results: SPOTLIGHT_ENTRIES.filter((entry) => entry.stage === 'results').length,
};
