import { PROFILE_SKILLS, PROFILE_SKILL_CATEGORIES } from './designerProfile';
import { ME_GOALS, ME_TASKS } from './meWorkspace';
import {
  DDP_PROFESSIONAL_TIMELINE,
  PORTFOLIO_COLLECTIONS,
} from './portfolioPassport';
import type {
  OpportunityApplicationStatus,
  StudioJobApplication,
  StudioOpportunityListing,
} from './studioModules';
import {
  DESIGNER_RANKS,
  formatRankQualification,
  formatRankRange,
} from '../features/rankings/model/ranking';
import {
  STUDIO_EARNINGS_MONTHLY,
  STUDIO_PAYOUT_HISTORY,
} from './studioModules';
import type { StudioPublicationRecord } from './publications';
import { STUDIO_ILLUSTRATIONS, stableHash } from './studioImagery';
import {
  STYLEBOX_COMPLETED_SUBMISSIONS,
  STYLEBOX_DIFFICULTY_ORDER,
  STUDIO_STYLEBOXES_LIBRARY,
  type StyleBoxDifficulty,
} from './styleBoxes';
import { TEAM_SHARED_PROJECTS, TEAM_TASK_ASSIGNMENTS } from './teamWorkspace';

export type AnalyticsTone =
  | 'primary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'muted';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/* --------------------------------------------------------------------------
 * Shared deterministic series
 * ------------------------------------------------------------------------ */

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const BASE_DAY_UTC = Date.UTC(2026, 11, 29);

function shortDateForDaysAgo(daysAgo: number) {
  const date = new Date(BASE_DAY_UTC - daysAgo * 86_400_000);
  return `${MONTH_SHORT[date.getUTCMonth()] ?? 'Jan'} ${date.getUTCDate()}`;
}

/* --------------------------------------------------------------------------
 * Dashboard
 * ------------------------------------------------------------------------ */

export const DASHBOARD_SPARKLINES: Record<string, readonly number[]> = {
  stylecredits: [0, 0, 0, 15, 89, 117],
  styleboxes: [1, 1, 2, 2, 3, 3, 3],
  portfolio: [17, 19, 20, 21, 22, 22, 24],
  earnings: [2400, 3100, 2900, 3600, 4250, 4100, 4250],
};

export const PORTFOLIO_RANGES = [
  { id: '7d', label: '7D', days: 7 },
  { id: '30d', label: '30D', days: 30 },
  { id: '90d', label: '90D', days: 90 },
] as const;

export type PortfolioRangeId = (typeof PORTFOLIO_RANGES)[number]['id'];

export const PORTFOLIO_ENGAGEMENT: readonly {
  label: string;
  views: number;
  saves: number;
}[] = Array.from({ length: 90 }, (_, index) => {
  const day = index;
  const views = Math.round(
    430 + day * 6.1 + 85 * Math.sin(day / 5.5) + 45 * Math.cos(day / 2.7),
  );
  const saves = Math.round(
    26 + day * 0.55 + 9 * Math.sin(day / 4.1) + 5 * Math.cos(day / 3.3),
  );
  return {
    label: shortDateForDaysAgo(89 - day),
    views: Math.max(120, views),
    saves: Math.max(8, saves),
  };
});

export function getPortfolioSeries(rangeId: string) {
  const option =
    PORTFOLIO_RANGES.find((range) => range.id === rangeId) ??
    PORTFOLIO_RANGES[1];
  const slice = PORTFOLIO_ENGAGEMENT.slice(-option.days);
  return {
    labels: slice.map((point) => point.label),
    views: slice.map((point) => point.views),
    saves: slice.map((point) => point.saves),
  };
}

/* --------------------------------------------------------------------------
 * Earnings
 * ------------------------------------------------------------------------ */

const EARNINGS_YEAR_START = [
  { label: 'Jan', value: 2400 },
  { label: 'Feb', value: 2900 },
  { label: 'Mar', value: 3300 },
  { label: 'Apr', value: 3050 },
  { label: 'May', value: 3600 },
  { label: 'Jun', value: 2950 },
] as const;

export const EARNINGS_MONTHLY_12: readonly { label: string; value: number }[] =
  [
    ...EARNINGS_YEAR_START,
    ...STUDIO_EARNINGS_MONTHLY.map((entry) => ({
      label: entry.label,
      value: entry.value,
    })),
  ];

export const EARNINGS_RANGES = [
  { id: '6m', label: '6M', months: 6 },
  { id: '12m', label: '12M', months: 12 },
] as const;

export function getEarningsSeries(rangeId: string) {
  const option =
    EARNINGS_RANGES.find((range) => range.id === rangeId) ?? EARNINGS_RANGES[0];
  const slice = EARNINGS_MONTHLY_12.slice(-option.months);
  return {
    labels: slice.map((entry) => entry.label),
    values: slice.map((entry) => entry.value),
  };
}

export const EARNINGS_WATERFALL: readonly {
  id: string;
  label: string;
  value: number;
  kind: 'start' | 'increase' | 'decrease' | 'total';
  tone?: AnalyticsTone;
}[] = [
  {
    id: 'opening',
    label: 'Opening balance',
    value: 1870,
    kind: 'start',
    tone: 'accent',
  },
  {
    id: 'december',
    label: 'December milestones',
    value: 6120,
    kind: 'increase',
    tone: 'success',
  },
  {
    id: 'fees',
    label: 'Platform & processing',
    value: 940,
    kind: 'decrease',
    tone: 'warning',
  },
  {
    id: 'pending',
    label: 'Pending approval',
    value: 2800,
    kind: 'decrease',
    tone: 'warning',
  },
  {
    id: 'available',
    label: 'Available to withdraw',
    value: 4250,
    kind: 'total',
    tone: 'primary',
  },
];

const parseEuro = (amount: string) =>
  Number(amount.replace(/[^0-9.]/g, '')) || 0;

const PAYOUT_STATUS_TONE: Record<string, AnalyticsTone> = {
  Paid: 'success',
  Processing: 'info',
  Pending: 'warning',
};

const PAYOUT_STATUS_ORDER = ['Paid', 'Processing', 'Pending'] as const;

export const EARNINGS_STATUS_SEGMENTS: readonly {
  id: string;
  label: string;
  value: number;
  tone: AnalyticsTone;
}[] = PAYOUT_STATUS_ORDER.map((status) => ({
  id: status.toLowerCase(),
  label: status,
  value: STUDIO_PAYOUT_HISTORY.filter(
    (record) => record.status === status,
  ).reduce((sum, record) => sum + parseEuro(record.amount), 0),
  tone: PAYOUT_STATUS_TONE[status] ?? 'muted',
})).filter((segment) => segment.value > 0);

/* --------------------------------------------------------------------------
 * Me workspace
 * ------------------------------------------------------------------------ */

export const ME_ACTIVITY_RANGES = [
  { id: '12w', label: '12W', weeks: 12 },
  { id: '26w', label: '26W', weeks: 26 },
] as const;

const WEEKDAY_LABELS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
] as const;

const ME_ACTIVITY_COLUMNS: readonly {
  id: string;
  label: string;
  cells: readonly {
    id: string;
    label: string;
    value: number;
    detail?: string;
  }[];
}[] = Array.from({ length: 26 }, (_, week) => {
  const weekStartDaysAgo = (25 - week) * 7;
  const cells = Array.from({ length: 7 }, (_, day) => {
    const weekend = day >= 5 ? 0.45 : 1;
    const wave = 0.5 + 0.5 * Math.sin(week / 3.1 + day * 0.85);
    const spike = (week * 7 + day) % 11 === 0 ? 2.5 : 0;
    const value = clamp(
      Math.round((2.5 + 8.5 * wave + spike) * weekend),
      0,
      12,
    );
    const weekLabel = shortDateForDaysAgo(weekStartDaysAgo - day + 6);
    return {
      id: `${week}-${day}`,
      label: `${WEEKDAY_LABELS[day] ?? 'Mon'}, ${weekLabel}`,
      value,
      detail:
        value === 0
          ? 'Rest day · no creative sessions'
          : `${value} creative session${value === 1 ? '' : 's'} logged`,
    };
  });
  return {
    id: `week-${week}`,
    label: shortDateForDaysAgo(weekStartDaysAgo + 6),
    cells,
  };
});

export function getMeActivityColumns(rangeId: string) {
  const option =
    ME_ACTIVITY_RANGES.find((range) => range.id === rangeId) ??
    ME_ACTIVITY_RANGES[0];
  return ME_ACTIVITY_COLUMNS.slice(-option.weeks);
}

export const ME_TASK_SEGMENTS: readonly {
  id: string;
  label: string;
  value: number;
  tone: AnalyticsTone;
}[] = [
  {
    id: 'done',
    label: 'Completed',
    value: ME_TASKS.filter((task) => task.done).length,
    tone: 'success' as AnalyticsTone,
  },
  {
    id: 'high',
    label: 'High priority',
    value: ME_TASKS.filter((task) => !task.done && task.priority === 'high')
      .length,
    tone: 'danger' as AnalyticsTone,
  },
  {
    id: 'medium',
    label: 'Medium priority',
    value: ME_TASKS.filter((task) => !task.done && task.priority === 'medium')
      .length,
    tone: 'warning' as AnalyticsTone,
  },
  {
    id: 'low',
    label: 'Low priority',
    value: ME_TASKS.filter((task) => !task.done && task.priority === 'low')
      .length,
    tone: 'info' as AnalyticsTone,
  },
].filter((segment) => segment.value > 0);

export const ME_GOAL_COMPLETION = Math.round(
  (ME_GOALS.reduce(
    (sum, goal) => sum + clamp(goal.current / Math.max(1, goal.target), 0, 1),
    0,
  ) /
    Math.max(1, ME_GOALS.length)) *
    100,
);

export const ME_PRODUCTIVITY_SPARK = [4, 6, 5, 8, 7, 9, 8, 10];

/* --------------------------------------------------------------------------
 * Profile & portfolio passport
 * ------------------------------------------------------------------------ */

const SKILL_LEVEL_SCORE: Record<string, number> = {
  Expert: 95,
  Advanced: 78,
  Intermediate: 60,
};

const SKILL_CATEGORY_AXES = PROFILE_SKILL_CATEGORIES.filter(
  (category) => category.id !== 'all',
);

export const PROFILE_SKILL_RADAR = {
  axes: SKILL_CATEGORY_AXES.map((category) => ({
    label: category.label,
    max: 100,
  })),
  series: [
    {
      id: 'designer',
      name: 'Amara Okafor',
      values: SKILL_CATEGORY_AXES.map((category) => {
        const scores = PROFILE_SKILLS.filter(
          (skill) => skill.category === category.id,
        ).map((skill) => SKILL_LEVEL_SCORE[skill.level] ?? 60);
        if (scores.length === 0) return 0;
        return Math.round(
          scores.reduce((sum, score) => sum + score, 0) / scores.length,
        );
      }),
      tone: 'primary' as AnalyticsTone,
    },
    {
      id: 'benchmark',
      name: 'Atelier benchmark',
      values: SKILL_CATEGORY_AXES.map((category, index) =>
        clamp(74 + ((index * 7) % 11), 0, 100),
      ),
      tone: 'muted' as AnalyticsTone,
    },
  ],
};

export const PROFILE_CONTRIBUTION_TREEMAP: readonly {
  id: string;
  label: string;
  value: number;
  tone: AnalyticsTone;
  meta?: string;
}[] = PORTFOLIO_COLLECTIONS.map((collection) => ({
  id: collection.id,
  label: collection.name,
  value: collection.projectIds.length,
  tone: collection.tone as AnalyticsTone,
  meta: `${collection.season} · ${collection.visibility}`,
}));

export const PROFILE_TIMELINE_YEARS: readonly { id: string; label: string }[] =
  Array.from(new Set(DDP_PROFESSIONAL_TIMELINE.map((entry) => entry.year)))
    .sort((a, b) => b.localeCompare(a))
    .map((year) => ({ id: year, label: year }));

export const PROFILE_TIMELINE_DEFAULT_YEAR =
  PROFILE_TIMELINE_YEARS[0]?.id ?? '2026';

export function getProfileTimelineSeries(year: string) {
  const entries = DDP_PROFESSIONAL_TIMELINE.filter(
    (entry) => entry.year === year,
  );
  let running = 0;
  const values = MONTH_SHORT.map((month) => {
    const count = entries.filter((entry) =>
      entry.date.startsWith(month),
    ).length;
    running += count;
    return running;
  });
  const total = entries.length;
  return { labels: [...MONTH_SHORT], values, total };
}

/* --------------------------------------------------------------------------
 * Team workspace
 * ------------------------------------------------------------------------ */

const GANTT_PHASES: readonly {
  id: string;
  label: string;
  tone: AnalyticsTone;
  from: number;
  to: number;
}[] = [
  { id: 'brief', label: 'Brief', tone: 'info', from: 0, to: 0.16 },
  { id: 'sketching', label: 'Sketching', tone: 'accent', from: 0.12, to: 0.4 },
  { id: 'sampling', label: 'Sampling', tone: 'primary', from: 0.36, to: 0.68 },
  { id: 'review', label: 'Review', tone: 'warning', from: 0.64, to: 0.9 },
  { id: 'delivery', label: 'Delivery', tone: 'success', from: 0.86, to: 1 },
];

const GANTT_SCHEDULE: readonly { start: number; end: number }[] = [
  { start: 46, end: 84 },
  { start: 34, end: 70 },
  { start: 2, end: 40 },
  { start: 56, end: 84 },
];

export const TEAM_GANTT_TODAY = 60;

export const TEAM_GANTT_LANES = TEAM_SHARED_PROJECTS.map((project, index) => {
  const schedule = GANTT_SCHEDULE[index] ?? { start: 10, end: 60 };
  const span = schedule.end - schedule.start;
  return {
    id: project.id,
    label: project.title,
    sublabel: `${project.client} · ${project.status}`,
    bars: GANTT_PHASES.map((phase) => {
      const barStart = Math.round(schedule.start + span * phase.from);
      const barEnd = Math.min(
        schedule.end,
        Math.round(schedule.start + span * phase.to),
      );
      const phaseProgress = clamp(
        (project.progress / 100 - phase.from) / (phase.to - phase.from),
        0,
        1,
      );
      return {
        id: `${project.id}-${phase.id}`,
        label: phase.label,
        start: barStart,
        end: Math.max(barStart + 2, barEnd),
        progress: Math.round(phaseProgress * 100),
        tone: phase.tone,
        detail: `${project.status} · ${project.progress}% overall · due ${project.due}`,
      };
    }),
  };
});

export const TEAM_GANTT_WINDOWS = [
  {
    id: '4w',
    label: '4W',
    start: 56,
    end: 84,
    ticks: [
      { value: 56, label: 'W9' },
      { value: 63, label: 'W10' },
      { value: 70, label: 'W11' },
      { value: 77, label: 'W12' },
      { value: 84, label: 'W13' },
    ],
  },
  {
    id: '8w',
    label: '8W',
    start: 28,
    end: 84,
    ticks: [
      { value: 28, label: 'W5' },
      { value: 42, label: 'W7' },
      { value: 56, label: 'W9' },
      { value: 70, label: 'W11' },
      { value: 84, label: 'W13' },
    ],
  },
  {
    id: 'quarter',
    label: 'Quarter',
    start: 0,
    end: 84,
    ticks: [
      { value: 0, label: 'W1' },
      { value: 21, label: 'W4' },
      { value: 42, label: 'W7' },
      { value: 63, label: 'W10' },
      { value: 84, label: 'W12' },
    ],
  },
] as const;

export const TEAM_WORKLOAD_STATUSES = [
  { id: 'todo', label: 'To do', tone: 'muted' as AnalyticsTone },
  { id: 'progress', label: 'In progress', tone: 'primary' as AnalyticsTone },
  { id: 'review', label: 'In review', tone: 'warning' as AnalyticsTone },
  { id: 'done', label: 'Done', tone: 'success' as AnalyticsTone },
] as const;

const WORKLOAD_STATUS_INDEX: Record<string, number> = {
  'To do': 0,
  'In progress': 1,
  'In review': 2,
  Done: 3,
};

export const TEAM_WORKLOAD_ROWS = Array.from(
  TEAM_TASK_ASSIGNMENTS.reduce((map, task) => {
    const existing = map.get(task.assignee) ?? {
      id: task.assignee.toLowerCase().replace(/\s+/g, '-'),
      label: task.assignee,
      sublabel: task.assigneeInitials,
      values: [0, 0, 0, 0],
    };
    const statusIndex = WORKLOAD_STATUS_INDEX[task.status] ?? 0;
    existing.values[statusIndex] = (existing.values[statusIndex] ?? 0) + 1;
    map.set(task.assignee, existing);
    return map;
  }, new Map<string, { id: string; label: string; sublabel: string; values: number[] }>()),
).map(([, row]) => row);

/* --------------------------------------------------------------------------
 * StyleBoxes
 * ------------------------------------------------------------------------ */

function hashNumber(value: string) {
  return Math.abs(stableHash(value));
}

export function getStyleBoxEvaluation(styleBoxId: string) {
  const box =
    STUDIO_STYLEBOXES_LIBRARY.find((item) => item.id === styleBoxId) ??
    STUDIO_STYLEBOXES_LIBRARY[0];
  const criteria = box?.evaluationCriteria ?? [];
  const axes = criteria.map((criterion) => ({
    label: criterion.label,
    max: 100,
  }));
  const designerValues = criteria.map((criterion, index) =>
    clamp(
      76 + (hashNumber(`${styleBoxId}-${criterion.label}`) % 18) + index,
      0,
      100,
    ),
  );
  const benchmarkValues = criteria.map((criterion) =>
    clamp(68 + (hashNumber(`cohort-${criterion.label}`) % 14), 0, 100),
  );
  return {
    title: box?.title ?? 'StyleBox',
    axes,
    series: [
      {
        id: 'designer',
        name: 'Your estimates',
        values: designerValues,
        tone: 'primary' as AnalyticsTone,
      },
      {
        id: 'benchmark',
        name: 'Cohort average',
        values: benchmarkValues,
        tone: 'muted' as AnalyticsTone,
      },
    ],
  };
}

const WEIGHT_TONES: readonly AnalyticsTone[] = [
  'accent',
  'primary',
  'info',
  'success',
  'warning',
];

export function getStyleBoxWeightBreakdown(styleBoxId: string) {
  const box =
    STUDIO_STYLEBOXES_LIBRARY.find((item) => item.id === styleBoxId) ??
    STUDIO_STYLEBOXES_LIBRARY[0];
  return (box?.evaluationCriteria ?? []).map((criterion, index) => ({
    id: `weight-${index}`,
    label: criterion.label,
    value: Number.parseInt(criterion.weight, 10) || 0,
    tone: WEIGHT_TONES[index % WEIGHT_TONES.length] ?? 'primary',
  }));
}

export const STYLEBOX_PERFORMANCE_FILTERS: readonly {
  id: string;
  label: string;
}[] = [
  { id: 'all', label: 'All categories' },
  ...Array.from(
    new Set(STYLEBOX_COMPLETED_SUBMISSIONS.map((result) => result.category)),
  ).map((category) => ({ id: category, label: category })),
];

export function getStyleBoxPerformance(filterId: string) {
  const results =
    filterId === 'all'
      ? STYLEBOX_COMPLETED_SUBMISSIONS
      : STYLEBOX_COMPLETED_SUBMISSIONS.filter(
          (result) => result.category === filterId,
        );
  return {
    labels: results.map((result) => result.title),
    values: results.map((result) => result.score),
    placements: results.map((result) => result.placement),
  };
}

export const STYLEBOX_AVERAGE_SCORE = Math.round(
  STYLEBOX_COMPLETED_SUBMISSIONS.reduce(
    (sum, result) => sum + result.score,
    0,
  ) / Math.max(1, STYLEBOX_COMPLETED_SUBMISSIONS.length),
);

/* --------------------------------------------------------------------------
 * Publications
 * ------------------------------------------------------------------------ */

export const PUBLICATION_TREND_RANGES = [
  { id: '6w', label: '6W' },
  { id: '6m', label: '6M' },
] as const;

export function getPublicationTrend(rangeId: string) {
  if (rangeId === '6w') {
    return {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      submitted: [1, 2, 1, 3, 2, 4],
      approved: [0, 1, 1, 2, 1, 3],
    };
  }
  return {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    submitted: [4, 5, 6, 5, 7, 8],
    approved: [2, 3, 4, 3, 5, 6],
  };
}

export interface PublicationFunnelStageData {
  id: string;
  label: string;
  value: number;
  tone: AnalyticsTone;
  hint?: string;
}

export function buildPublicationFunnel(
  records: readonly StudioPublicationRecord[],
): PublicationFunnelStageData[] {
  const drafts = records.length;
  const submitted = records.filter(
    (record) => record.status !== 'Draft',
  ).length;
  const inReview = records.filter((record) =>
    [
      'In review',
      'Changes requested',
      'Approved',
      'Rejected',
      'Published',
    ].includes(record.status),
  ).length;
  const approved = records.filter(
    (record) => record.status === 'Approved' || record.status === 'Published',
  ).length;
  const published = records.filter(
    (record) => record.status === 'Published',
  ).length;
  return [
    {
      id: 'drafts',
      label: 'Drafts started',
      value: drafts,
      tone: 'info',
      hint: 'All publication records in the workspace',
    },
    {
      id: 'submitted',
      label: 'Submitted',
      value: submitted,
      tone: 'primary',
      hint: 'Sent for editorial or brand review',
    },
    {
      id: 'review',
      label: 'In editorial review',
      value: inReview,
      tone: 'accent',
      hint: 'Reviewed, revised or approved for release',
    },
    {
      id: 'approved',
      label: 'Approved',
      value: approved,
      tone: 'success',
      hint: 'Cleared for publication',
    },
    {
      id: 'published',
      label: 'Published',
      value: published,
      tone: 'success',
      hint: 'Live in the public portfolio',
    },
  ];
}

/* --------------------------------------------------------------------------
 * Opportunities & job portal
 * ------------------------------------------------------------------------ */

export interface PipelineStageData {
  id: string;
  label: string;
  value: number;
  tone: AnalyticsTone;
  hint?: string;
}

export const OPPORTUNITY_STATUS_META: Record<
  OpportunityApplicationStatus,
  { tone: AnalyticsTone; label: string }
> = {
  'Not applied': { tone: 'muted', label: 'Not applied' },
  Saved: { tone: 'info', label: 'Saved' },
  Applied: { tone: 'primary', label: 'Applied' },
  Shortlisted: { tone: 'success', label: 'Shortlisted' },
};

export function buildOpportunityFunnel(
  listings: readonly StudioOpportunityListing[],
): PipelineStageData[] {
  const total = listings.length;
  const saved = listings.filter(
    (listing) => listing.saved || listing.applicationStatus !== 'Not applied',
  ).length;
  const applied = listings.filter((listing) =>
    ['Applied', 'Shortlisted'].includes(listing.applicationStatus),
  ).length;
  const shortlisted = listings.filter(
    (listing) => listing.applicationStatus === 'Shortlisted',
  ).length;
  return [
    {
      id: 'reviewed',
      label: 'Opportunities reviewed',
      value: total,
      tone: 'info',
      hint: 'All live briefs in your feed',
    },
    {
      id: 'saved',
      label: 'Saved for later',
      value: saved,
      tone: 'primary',
      hint: 'Shortlisted by you or application started',
    },
    {
      id: 'applied',
      label: 'Applications sent',
      value: applied,
      tone: 'accent',
      hint: 'Submitted to the brand',
    },
    {
      id: 'shortlisted',
      label: 'Shortlisted',
      value: shortlisted,
      tone: 'success',
      hint: 'Invited to the next round',
    },
  ];
}

export function buildOpportunityStatusSegments(
  listings: readonly StudioOpportunityListing[],
): { id: string; label: string; value: number; tone: AnalyticsTone }[] {
  const order: OpportunityApplicationStatus[] = [
    'Not applied',
    'Saved',
    'Applied',
    'Shortlisted',
  ];
  return order
    .map((status) => ({
      id: status.toLowerCase().replace(/\s+/g, '-'),
      label: OPPORTUNITY_STATUS_META[status].label,
      value: listings.filter((listing) => listing.applicationStatus === status)
        .length,
      tone: OPPORTUNITY_STATUS_META[status].tone,
    }))
    .filter((segment) => segment.value > 0);
}

export const JOB_STAGE_META: Record<
  StudioJobApplication['stage'],
  { tone: AnalyticsTone; label: string }
> = {
  Applied: { tone: 'info', label: 'Applied' },
  Screening: { tone: 'primary', label: 'Screening' },
  Interview: { tone: 'accent', label: 'Interview' },
  Offer: { tone: 'success', label: 'Offer' },
  Closed: { tone: 'muted', label: 'Closed' },
};

export function buildJobApplicationFunnel(
  applications: readonly StudioJobApplication[],
): PipelineStageData[] {
  const total = applications.length;
  const screening = applications.filter((application) =>
    ['Screening', 'Interview', 'Offer'].includes(application.stage),
  ).length;
  const interview = applications.filter((application) =>
    ['Interview', 'Offer'].includes(application.stage),
  ).length;
  const offer = applications.filter(
    (application) => application.stage === 'Offer',
  ).length;
  return [
    {
      id: 'applied',
      label: 'Applications submitted',
      value: total,
      tone: 'info',
      hint: 'Roles you have applied to',
    },
    {
      id: 'screening',
      label: 'In screening',
      value: screening,
      tone: 'primary',
      hint: 'Recruiter or portfolio review',
    },
    {
      id: 'interview',
      label: 'Interview stage',
      value: interview,
      tone: 'accent',
      hint: 'Portfolio calls scheduled or completed',
    },
    {
      id: 'offer',
      label: 'Offers',
      value: offer,
      tone: 'success',
      hint: 'Final offers received',
    },
  ];
}

export function buildJobStatusSegments(
  applications: readonly StudioJobApplication[],
): { id: string; label: string; value: number; tone: AnalyticsTone }[] {
  return ['Applied', 'Screening', 'Interview', 'Offer', 'Closed']
    .map((stage) => ({
      id: stage.toLowerCase(),
      label: JOB_STAGE_META[stage as StudioJobApplication['stage']].label,
      value: applications.filter((application) => application.stage === stage)
        .length,
      tone: JOB_STAGE_META[stage as StudioJobApplication['stage']].tone,
    }))
    .filter((segment) => segment.value > 0);
}

/* --------------------------------------------------------------------------
 * Rankings
 * ------------------------------------------------------------------------ */

export const RANKINGS_MONTH_LABELS = [
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const STYLEBOX_CREDIT_MONTHS: Record<StyleBoxDifficulty, readonly number[]> = {
  Easy: [15, 30, 15, 30, 45, 45],
  Medium: [25, 50, 25, 50, 50, 75],
  Hard: [40, 40, 80, 40, 80, 80],
  Insane: [85, 85, 85, 85, 170, 170],
};

const STYLEBOX_DIFFICULTY_TONES: Record<StyleBoxDifficulty, AnalyticsTone> = {
  Easy: 'success',
  Medium: 'info',
  Hard: 'warning',
  Insane: 'danger',
};

export const RANKINGS_STACKED_SERIES = STYLEBOX_DIFFICULTY_ORDER.map(
  (difficulty) => ({
    id: difficulty.toLowerCase(),
    name: difficulty,
    tone: STYLEBOX_DIFFICULTY_TONES[difficulty],
    values: STYLEBOX_CREDIT_MONTHS[difficulty],
  }),
);

export const RANKING_MILESTONES = DESIGNER_RANKS.map((rank) => ({
  id: rank.id,
  label: rank.title,
  value: rank.minSc,
  description: `${formatRankRange(rank)} · ${formatRankQualification(rank)}`,
  tone: rank.tone as AnalyticsTone,
}));

/* --------------------------------------------------------------------------
 * Shared empty-state illustrations re-exported for pages
 * ------------------------------------------------------------------------ */

export const ANALYTICS_ILLUSTRATIONS = {
  emptyPortfolio: STUDIO_ILLUSTRATIONS.emptyPortfolio,
  emptyLibrary: STUDIO_ILLUSTRATIONS.emptyLibrary,
  emptyStylebox: STUDIO_ILLUSTRATIONS.emptyStylebox,
  teamEmblem: STUDIO_ILLUSTRATIONS.teamEmblem,
  achievementLaurel: STUDIO_ILLUSTRATIONS.achievementLaurel,
  emptyNotifications: STUDIO_ILLUSTRATIONS.emptyNotifications,
} as const;
