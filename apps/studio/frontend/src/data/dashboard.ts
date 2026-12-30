import type { DashboardSpan, DashboardTone, DashboardTrend } from '@adorzia/ui';

import { DESIGNER } from '../components/navigation/data';
import { INITIAL_PORTFOLIO_PROJECTS } from '../features/portfolio/data/mockPortfolio';
import type { PortfolioProject } from '../features/portfolio/model/portfolio';
import {
  buildPortfolioInsights,
  type PortfolioInsights,
} from '../features/portfolio/model/portfolioInsights';
import {
  STUDIO_OPPORTUNITIES,
  STUDIO_PROJECTS,
  STUDIO_STYLEBOXES,
  type StudioCardItem,
} from './mock';
import { CURRENT_DESIGNER_RANKING, RANKING_LEADERBOARD } from './rankings';
import {
  STYLEBOX_ACTIVE_SUBMISSIONS,
  STYLEBOX_PASSING_SCORES,
  STUDIO_STYLEBOXES_LIBRARY,
  type StyleBoxDifficulty,
  type StyleBoxResult,
} from './styleBoxes';
import { STUDIO_EARNINGS_SUMMARY } from './studioModules';

export const STUDIO_DASHBOARD_SKELETON_SPANS: readonly DashboardSpan[] = [
  8, 4, 3, 3, 3, 3, 7, 5, 5, 7, 7, 5, 7, 5, 12,
];

export const STUDIO_WELCOME = {
  eyebrow: 'Adorzia Studio · Designer workspace',
  title: `Welcome back, ${DESIGNER.name.split(' ')[0]}`,
  summary:
    'Three StyleBoxes are in motion and the Atelier Noir SS27 review closes on 05 Jan. Resolve the remaining review notes before brand sign-off on 09 Jan.',
  focusLabel: "Today's focus",
  focus: 'Resolve 3 review notes on Atelier Noir · SS27',
  quickLinks: [
    {
      id: 'styleboxes',
      label: 'Open StyleBoxes',
      href: '/creative/styleboxes',
    },
    { id: 'portfolio', label: 'View portfolio', href: '/portfolio/designs' },
  ],
} as const;

export type StudioMetricId =
  | 'stylecredits'
  | 'styleboxes'
  | 'portfolio'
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

const RESULT_MONTHS: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function parseResultDate(value: string): number {
  const [day, month, year] = value.split(' ');
  return Date.UTC(
    Number(year),
    RESULT_MONTHS[month ?? 'Jan'] ?? 0,
    Number(day),
  );
}

export const STUDIO_DASHBOARD_METRICS: readonly StudioDashboardMetric[] =
  buildStudioDashboardMetrics(INITIAL_PORTFOLIO_PROJECTS);

function activeSubmissionSummary(): string {
  const counts = new Map<string, number>();
  for (const submission of STYLEBOX_ACTIVE_SUBMISSIONS) {
    counts.set(submission.status, (counts.get(submission.status) ?? 0) + 1);
  }
  const order = ['In progress', 'Draft', 'Under review', 'Submitted'] as const;
  return order
    .filter((status) => (counts.get(status) ?? 0) > 0)
    .map((status) => `${counts.get(status) ?? 0} ${status.toLowerCase()}`)
    .join(' · ');
}

/** Derives dashboard KPI values from the live portfolio store and ranking. */
export function buildStudioDashboardMetrics(
  projects: readonly PortfolioProject[],
): readonly StudioDashboardMetric[] {
  const insights = buildPortfolioInsights(projects);
  const ranking = CURRENT_DESIGNER_RANKING;
  const latestApproved = [...ranking.approvedResults].sort(
    (a, b) => parseResultDate(b.date) - parseResultDate(a.date),
  )[0];
  const activeCount = STYLEBOX_ACTIVE_SUBMISSIONS.length;
  const available = STUDIO_EARNINGS_SUMMARY.available.replace(/\.00$/, '');
  const pending = STUDIO_EARNINGS_SUMMARY.pending.replace(/\.00$/, '');
  return [
    {
      id: 'stylecredits',
      label: 'Style Credits',
      value: `${ranking.summary.totalSc} SC`,
      delta: latestApproved
        ? `+${latestApproved.creditsAwarded} SC latest`
        : undefined,
      trend: 'up',
      context: `${ranking.summary.approvedStyleBoxes} approved StyleBoxes · ${ranking.summary.hardOrInsaneCompletions} Hard or Insane`,
      footerLabel: 'View ranking',
      href: '/rankings',
      tone: 'accent',
    },
    {
      id: 'styleboxes',
      label: 'Active StyleBoxes',
      value: String(activeCount),
      delta: '+1 this month',
      trend: 'up',
      context: activeSubmissionSummary(),
      footerLabel: 'Manage StyleBoxes',
      href: '/creative/styleboxes',
      tone: 'primary',
    },
    {
      id: 'portfolio',
      label: 'Portfolio designs',
      value: String(insights.totalDesigns),
      context: `${insights.publishedDesigns} public · ${insights.draftDesigns} drafts · ${insights.privateDesigns} private`,
      footerLabel: 'Browse portfolio',
      href: '/portfolio/designs',
      tone: 'info',
    },
    {
      id: 'earnings',
      label: 'Earnings',
      value: available,
      delta: '+€1,200 this month',
      trend: 'up',
      context: `available · ${pending} pending`,
      footerLabel: 'View earnings & payouts',
      href: '/earnings',
      tone: 'success',
    },
  ];
}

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

/* --------------------------------------------------------------------------
 * Style Credit growth (evaluated StyleBoxes only)
 * ------------------------------------------------------------------------ */

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const GROWTH_WEEKS = [
  { label: '09 Nov', start: Date.UTC(2026, 10, 9) },
  { label: '16 Nov', start: Date.UTC(2026, 10, 16) },
  { label: '23 Nov', start: Date.UTC(2026, 10, 23) },
  { label: '30 Nov', start: Date.UTC(2026, 10, 30) },
  { label: '07 Dec', start: Date.UTC(2026, 11, 7) },
  { label: '14 Dec', start: Date.UTC(2026, 11, 14) },
] as const;

export interface StudioStyleCreditGrowth {
  labels: readonly string[];
  weeklyEarned: readonly number[];
  values: readonly number[];
  total: number;
}

/** Buckets approved StyleBox results into weekly cumulative Style Credits. */
export function buildStyleCreditGrowth(
  results: readonly StyleBoxResult[],
): StudioStyleCreditGrowth {
  const weeklyEarned = GROWTH_WEEKS.map(() => 0);
  for (const result of results) {
    const time = parseResultDate(result.date);
    const index = GROWTH_WEEKS.findIndex(
      (week) => time >= week.start && time < week.start + WEEK_MS,
    );
    if (index >= 0) {
      weeklyEarned[index] = (weeklyEarned[index] ?? 0) + result.creditsAwarded;
    }
  }
  let running = 0;
  const values = weeklyEarned.map((earned) => {
    running += earned;
    return running;
  });
  return {
    labels: GROWTH_WEEKS.map((week) => week.label),
    weeklyEarned,
    values,
    total: running,
  };
}

export const STUDIO_STYLE_CREDIT_GROWTH = buildStyleCreditGrowth(
  CURRENT_DESIGNER_RANKING.approvedResults,
);

/* --------------------------------------------------------------------------
 * Creative performance (evaluated StyleBox scores)
 * ------------------------------------------------------------------------ */

export interface StudioCreativePerformanceEntry {
  id: string;
  styleBoxId: string;
  title: string;
  shortTitle: string;
  difficulty: StyleBoxDifficulty;
  placement: StyleBoxResult['placement'];
  score: number;
  passingScore: number;
  creditsAwarded: number;
}

export interface StudioCreativePerformance {
  entries: readonly StudioCreativePerformanceEntry[];
  labels: readonly string[];
  scores: readonly number[];
  averageScore: number;
  passingRate: number;
  approvedCount: number;
  totalAttempts: number;
  failedAttempts: number;
  topScore: number;
}

const PERFORMANCE_SHORT_TITLES: Record<string, string> = {
  'stylebox-bridal-26': 'Bridal',
  'stylebox-monochrome-textile': 'Monochrome',
  'stylebox-heirloom-brooch': 'Heirloom',
  'stylebox-opera-coat': 'Opera Coat',
};

/** Summarises approved StyleBox evaluations, ordered by evaluation date. */
export function buildCreativePerformance(
  approvedResults: readonly StyleBoxResult[],
  summary: {
    approvedStyleBoxes: number;
    totalAttempts: number;
    failedAttempts: number;
  },
): StudioCreativePerformance {
  const ordered = [...approvedResults].sort(
    (a, b) => parseResultDate(a.date) - parseResultDate(b.date),
  );
  const entries = ordered.map((result) => ({
    id: result.id,
    styleBoxId: result.styleBoxId,
    title: result.title,
    shortTitle: PERFORMANCE_SHORT_TITLES[result.styleBoxId] ?? result.title,
    difficulty: result.difficulty,
    placement: result.placement,
    score: result.score,
    passingScore: STYLEBOX_PASSING_SCORES[result.difficulty],
    creditsAwarded: result.creditsAwarded,
  }));
  const scores = entries.map((entry) => entry.score);
  const averageScore =
    scores.length > 0
      ? Math.round(
          scores.reduce((sum, score) => sum + score, 0) / scores.length,
        )
      : 0;
  const passingRate =
    summary.totalAttempts > 0
      ? Math.round((summary.approvedStyleBoxes / summary.totalAttempts) * 100)
      : 0;
  return {
    entries,
    labels: entries.map((entry) => entry.shortTitle),
    scores,
    averageScore,
    passingRate,
    approvedCount: summary.approvedStyleBoxes,
    totalAttempts: summary.totalAttempts,
    failedAttempts: summary.failedAttempts,
    topScore: scores.length > 0 ? Math.max(...scores) : 0,
  };
}

export const STUDIO_CREATIVE_PERFORMANCE = buildCreativePerformance(
  CURRENT_DESIGNER_RANKING.approvedResults,
  CURRENT_DESIGNER_RANKING.summary,
);

/* --------------------------------------------------------------------------
 * Recommended StyleBoxes
 * ------------------------------------------------------------------------ */

export interface StudioRecommendedStyleBox {
  id: string;
  title: string;
  category: string;
  difficulty: StyleBoxDifficulty;
  credits: string;
  deadline: string;
  passingScore: number;
  brief: string;
  drawer: StudioCardItem;
}

export const STUDIO_RECOMMENDED_STYLEBOXES: readonly StudioRecommendedStyleBox[] =
  STUDIO_STYLEBOXES_LIBRARY.filter((box) => box.isRecommended && !box.isMine)
    .slice(0, 4)
    .map((box) => ({
      id: box.id,
      title: box.title,
      category: box.category,
      difficulty: box.difficulty,
      credits: box.credits,
      deadline: box.deadline,
      passingScore: STYLEBOX_PASSING_SCORES[box.difficulty],
      brief: box.brief,
      drawer: {
        id: box.id,
        title: box.title,
        subtitle: `${box.category} · ${box.difficulty}`,
        description: box.brief,
        meta: [
          { label: 'Difficulty', value: box.difficulty },
          { label: 'Reward band', value: box.credits },
          { label: 'Deadline', value: box.deadline },
          {
            label: 'Passing score',
            value: `${STYLEBOX_PASSING_SCORES[box.difficulty]}%`,
          },
        ],
        tags: box.tags,
      },
    }));

/* --------------------------------------------------------------------------
 * Deadlines
 * ------------------------------------------------------------------------ */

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

/* --------------------------------------------------------------------------
 * Professional opportunities
 * ------------------------------------------------------------------------ */

export type StudioOpportunityType = 'open-call' | 'collaboration' | 'editorial';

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

/* --------------------------------------------------------------------------
 * Portfolio insights
 * ------------------------------------------------------------------------ */

export type StudioPortfolioInsights = PortfolioInsights;
export type StudioPortfolioInsightCategoryId =
  PortfolioInsights['disciplines'][number]['id'];
export type StudioPortfolioInsightCategory =
  PortfolioInsights['disciplines'][number];
export type StudioPortfolioTopDesign = PortfolioInsights['topDesigns'][number];

/**
 * Frontend preview metrics derived from the seeded portfolio store so the
 * dashboard, portfolio manager and insights page agree. Public engagement
 * tracking is not wired to a backend yet, so loves and engagement are
 * deterministic mock values per project id.
 */
export const STUDIO_PORTFOLIO_INSIGHTS: StudioPortfolioInsights =
  buildPortfolioInsights(INITIAL_PORTFOLIO_PROJECTS);

/* --------------------------------------------------------------------------
 * Designer rank summary
 * ------------------------------------------------------------------------ */

export interface StudioDesignerRankSummary {
  rank: number;
  totalTracked: number;
  styleCredits: number;
  rankTitle: string;
  nextRankTitle: string;
  scToNext: number;
  qualificationLabel: string;
  qualificationMet: boolean;
  gapToLeader: number;
  movement: 'up' | 'down' | 'flat';
  progress: number;
}

const currentRankEntry = RANKING_LEADERBOARD.find(
  (entry) => entry.isCurrentDesigner,
);
const leaderEntry = RANKING_LEADERBOARD[0];
const currentStyleCredits = CURRENT_DESIGNER_RANKING.summary.totalSc;
const nextQualification = CURRENT_DESIGNER_RANKING.qualificationProgress;

export const STUDIO_DESIGNER_RANK: StudioDesignerRankSummary = {
  rank: currentRankEntry?.rank ?? 0,
  totalTracked: RANKING_LEADERBOARD.length,
  styleCredits: currentStyleCredits,
  rankTitle: CURRENT_DESIGNER_RANKING.achieved.title,
  nextRankTitle: CURRENT_DESIGNER_RANKING.next?.title ?? 'Top rank',
  scToNext: CURRENT_DESIGNER_RANKING.scToNext,
  qualificationLabel: nextQualification?.label ?? 'Qualification complete',
  qualificationMet: nextQualification?.met ?? true,
  gapToLeader: leaderEntry
    ? Math.max(0, leaderEntry.styleCredits - currentStyleCredits)
    : 0,
  movement: currentRankEntry?.movement ?? 'flat',
  progress: CURRENT_DESIGNER_RANKING.progressPercent,
};

/* --------------------------------------------------------------------------
 * Recent activity
 * ------------------------------------------------------------------------ */

export type StudioActivityKind =
  | 'review'
  | 'portfolio'
  | 'collaboration'
  | 'payout'
  | 'credit'
  | 'opportunity';

export interface StudioActivityRecord {
  id: string;
  kind: StudioActivityKind;
  title: string;
  description: string;
  timestamp: string;
  tone: DashboardTone;
}

export const STUDIO_RECENT_ACTIVITIES: readonly StudioActivityRecord[] = [
  {
    id: 'activity-review-notes',
    kind: 'review',
    title: 'Review notes added on Atelier Noir · SS27',
    description:
      'Lena Fischer requested fabric credit updates on three runway looks.',
    timestamp: '2h ago',
    tone: 'warning',
  },
  {
    id: 'activity-portfolio-published',
    kind: 'portfolio',
    title: 'Portfolio piece published',
    description: 'Velvet Noir is now public on your designer profile.',
    timestamp: '5h ago',
    tone: 'success',
  },
  {
    id: 'activity-collaboration-request',
    kind: 'collaboration',
    title: 'New brand collaboration request',
    description: 'Maison Lumière invited you to co-create the resort capsule.',
    timestamp: 'Yesterday',
    tone: 'accent',
  },
  {
    id: 'activity-style-credit',
    kind: 'credit',
    title: 'Design Credit verified',
    description: 'The Imperial Edit credit was verified by Maison Aurelle.',
    timestamp: '2d ago',
    tone: 'accent',
  },
  {
    id: 'activity-payout-processed',
    kind: 'payout',
    title: 'Payout processed',
    description: '€4,250.00 transferred to your studio account.',
    timestamp: '2d ago',
    tone: 'info',
  },
  {
    id: 'activity-opportunity-shortlisted',
    kind: 'opportunity',
    title: 'Opportunity shortlisted',
    description: 'Couture embroidery collaboration moved to the shortlist.',
    timestamp: '3d ago',
    tone: 'primary',
  },
];
