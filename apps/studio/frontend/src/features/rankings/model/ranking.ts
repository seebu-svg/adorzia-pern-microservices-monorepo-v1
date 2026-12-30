import type { DashboardTone } from '@adorzia/ui';

import {
  STYLEBOX_AVERAGE_SC,
  STYLEBOX_DIFFICULTY_ORDER,
  STYLEBOX_PASSING_SCORES,
  type StyleBoxDifficulty,
  type StyleBoxResult,
} from '../../../data/styleBoxes';

/* --------------------------------------------------------------------------
 * Rank definitions
 * ------------------------------------------------------------------------ */

export type DesignerRankId =
  | 'novice'
  | 'apprentice'
  | 'designer'
  | 'senior-designer'
  | 'lead-designer'
  | 'elite-designer';

export type RankQualification =
  | { kind: 'registration' }
  | { kind: 'approved-styleboxes'; count: number }
  | {
      kind: 'difficulty-completions';
      difficulties: readonly StyleBoxDifficulty[];
      count: number;
    };

export interface DesignerRank {
  id: DesignerRankId;
  title: string;
  minSc: number;
  qualification: RankQualification;
  prestige: string;
  tone: DashboardTone;
}

export const DESIGNER_RANKS: readonly DesignerRank[] = [
  {
    id: 'novice',
    title: 'Novice',
    minSc: 0,
    qualification: { kind: 'registration' },
    prestige: 'Entry into the creative ecosystem',
    tone: 'info',
  },
  {
    id: 'apprentice',
    title: 'Apprentice',
    minSc: 100,
    qualification: { kind: 'approved-styleboxes', count: 3 },
    prestige: 'Foundational creative ability',
    tone: 'success',
  },
  {
    id: 'designer',
    title: 'Designer',
    minSc: 500,
    qualification: {
      kind: 'difficulty-completions',
      difficulties: ['Hard', 'Insane'],
      count: 3,
    },
    prestige: 'Demonstrated creative competency',
    tone: 'info',
  },
  {
    id: 'senior-designer',
    title: 'Senior Designer',
    minSc: 1_500,
    qualification: {
      kind: 'difficulty-completions',
      difficulties: ['Insane'],
      count: 5,
    },
    prestige: 'Advanced creative mastery',
    tone: 'accent',
  },
  {
    id: 'lead-designer',
    title: 'Lead Designer',
    minSc: 3_500,
    qualification: {
      kind: 'difficulty-completions',
      difficulties: ['Insane'],
      count: 15,
    },
    prestige: 'Consistent exceptional performance',
    tone: 'warning',
  },
  {
    id: 'elite-designer',
    title: 'Elite Designer',
    minSc: 7_000,
    qualification: {
      kind: 'difficulty-completions',
      difficulties: ['Insane'],
      count: 30,
    },
    prestige: 'Extraordinary creative excellence',
    tone: 'danger',
  },
];

export const RANK_PRESTIGE_TAGLINE =
  'Easy to enter. Difficult to master. Exceptional to reach the top.';

export const RANKING_RULES_NOTICE =
  'Rank thresholds, mandatory qualifications and minimum passing scores are proposed rules. They will be tested against actual StyleBox completion times and designer performance before being finalized.';

/* --------------------------------------------------------------------------
 * Qualification and formatting helpers
 * ------------------------------------------------------------------------ */

function formatDifficultyList(
  difficulties: readonly StyleBoxDifficulty[],
): string {
  if (difficulties.length === 1) return difficulties[0]!;
  return difficulties.join(' or ');
}

function qualificationText(qualification: RankQualification): string {
  if (qualification.kind === 'registration') return 'Registration';
  if (qualification.kind === 'approved-styleboxes') {
    return `${qualification.count} approved StyleBoxes`;
  }
  return `${qualification.count} ${formatDifficultyList(qualification.difficulties)} completions`;
}

export function formatRankQualification(rank: DesignerRank): string {
  return qualificationText(rank.qualification);
}

export interface QualificationProgress {
  label: string;
  current: number;
  required: number;
  met: boolean;
}

export function formatQualificationProgress(
  progress: QualificationProgress,
): string {
  return progress.label;
}

export function isStyleBoxResultPassed(result: StyleBoxResult): boolean {
  return result.score >= STYLEBOX_PASSING_SCORES[result.difficulty];
}

/* --------------------------------------------------------------------------
 * StyleBox evaluation
 * ------------------------------------------------------------------------ */

export type StyleBoxDifficultyCounts = Record<StyleBoxDifficulty, number>;

export interface StyleBoxRankSummary {
  totalSc: number;
  approvedStyleBoxes: number;
  hardOrInsaneCompletions: number;
  insaneCompletions: number;
  approvedCounts: StyleBoxDifficultyCounts;
  creditsByDifficulty: StyleBoxDifficultyCounts;
  totalAttempts: number;
  failedAttempts: number;
}

export interface StyleBoxResultsEvaluation {
  approvedResults: StyleBoxResult[];
  failedResults: StyleBoxResult[];
  summary: StyleBoxRankSummary;
}

function emptyDifficultyCounts(): StyleBoxDifficultyCounts {
  return { Easy: 0, Medium: 0, Hard: 0, Insane: 0 };
}

/**
 * Evaluates StyleBox attempts for ranking. Only passing attempts count, each
 * StyleBox is credited once (highest-scoring passing attempt), and failed
 * attempts earn zero Style Credits.
 */
export function evaluateStyleBoxResults(
  results: readonly StyleBoxResult[],
): StyleBoxResultsEvaluation {
  const approvedByStyleBox = new Map<string, StyleBoxResult>();
  const failedResults: StyleBoxResult[] = [];
  let totalAttempts = 0;

  for (const result of results) {
    totalAttempts += 1;
    if (!isStyleBoxResultPassed(result)) {
      failedResults.push(result);
      continue;
    }
    const existing = approvedByStyleBox.get(result.styleBoxId);
    if (!existing || result.score > existing.score) {
      approvedByStyleBox.set(result.styleBoxId, result);
    }
  }

  const approvedResults = [...approvedByStyleBox.values()];
  const approvedCounts = emptyDifficultyCounts();
  const creditsByDifficulty = emptyDifficultyCounts();
  let totalSc = 0;

  for (const result of approvedResults) {
    approvedCounts[result.difficulty] += 1;
    creditsByDifficulty[result.difficulty] += result.creditsAwarded;
    totalSc += result.creditsAwarded;
  }

  const summary: StyleBoxRankSummary = {
    totalSc,
    approvedStyleBoxes: approvedResults.length,
    hardOrInsaneCompletions: approvedCounts.Hard + approvedCounts.Insane,
    insaneCompletions: approvedCounts.Insane,
    approvedCounts,
    creditsByDifficulty,
    totalAttempts,
    failedAttempts: failedResults.length,
  };

  return { approvedResults, failedResults, summary };
}

/* --------------------------------------------------------------------------
 * Rank resolution
 * ------------------------------------------------------------------------ */

function qualificationCurrent(
  rank: DesignerRank,
  summary: StyleBoxRankSummary,
): number {
  const { qualification } = rank;
  if (qualification.kind === 'registration') return 1;
  if (qualification.kind === 'approved-styleboxes') {
    return summary.approvedStyleBoxes;
  }
  return qualification.difficulties.reduce(
    (sum, difficulty) => sum + summary.approvedCounts[difficulty],
    0,
  );
}

function qualificationRequired(rank: DesignerRank): number {
  const { qualification } = rank;
  return qualification.kind === 'registration' ? 1 : qualification.count;
}

function buildQualificationProgress(
  rank: DesignerRank,
  summary: StyleBoxRankSummary,
): QualificationProgress {
  const current = qualificationCurrent(rank, summary);
  const required = qualificationRequired(rank);
  const met = current >= required;
  if (rank.qualification.kind === 'registration') {
    return { label: 'Registration', current, required, met };
  }
  const progress: QualificationProgress = {
    label: `${Math.min(current, required)} of ${required} ${
      rank.qualification.kind === 'approved-styleboxes'
        ? 'approved StyleBoxes'
        : `${formatDifficultyList(rank.qualification.difficulties)} completions`
    }`,
    current,
    required,
    met,
  };
  return progress;
}

export interface DesignerRankingSnapshot {
  achieved: DesignerRank;
  next: DesignerRank | null;
  scToNext: number;
  qualificationProgress: QualificationProgress | null;
  progressPercent: number;
}

export function resolveRanking(
  summary: StyleBoxRankSummary,
): DesignerRankingSnapshot {
  let achievedIndex = 0;
  for (let index = DESIGNER_RANKS.length - 1; index >= 0; index -= 1) {
    const rank = DESIGNER_RANKS[index]!;
    const qualified =
      qualificationCurrent(rank, summary) >= qualificationRequired(rank);
    if (summary.totalSc >= rank.minSc && qualified) {
      achievedIndex = index;
      break;
    }
  }

  const achieved = DESIGNER_RANKS[achievedIndex]!;
  const next = DESIGNER_RANKS[achievedIndex + 1] ?? null;
  const scToNext = next ? Math.max(0, next.minSc - summary.totalSc) : 0;
  const qualificationProgress = next
    ? buildQualificationProgress(next, summary)
    : null;
  const progressPercent = next
    ? Math.min(100, Math.round((summary.totalSc / next.minSc) * 100))
    : 100;

  return {
    achieved,
    next,
    scToNext,
    qualificationProgress,
    progressPercent,
  };
}

export interface DesignerRanking extends DesignerRankingSnapshot {
  summary: StyleBoxRankSummary;
  approvedResults: StyleBoxResult[];
  failedResults: StyleBoxResult[];
}

export function evaluateDesignerRanking(
  results: readonly StyleBoxResult[],
): DesignerRanking {
  const evaluation = evaluateStyleBoxResults(results);
  return {
    ...evaluation,
    ...resolveRanking(evaluation.summary),
  };
}

/* --------------------------------------------------------------------------
 * Ranking calculator simulation
 * ------------------------------------------------------------------------ */

export interface StyleBoxSimulationInput {
  easy: number;
  medium: number;
  hard: number;
  insane: number;
}

export interface StyleBoxRankingSimulation extends DesignerRankingSnapshot {
  counts: StyleBoxDifficultyCounts;
  summary: StyleBoxRankSummary;
}

function sanitizeCount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

export function simulateStyleBoxRanking(
  input: StyleBoxSimulationInput,
): StyleBoxRankingSimulation {
  const counts: StyleBoxDifficultyCounts = {
    Easy: sanitizeCount(input.easy),
    Medium: sanitizeCount(input.medium),
    Hard: sanitizeCount(input.hard),
    Insane: sanitizeCount(input.insane),
  };
  const creditsByDifficulty = emptyDifficultyCounts();
  let totalSc = 0;
  let approvedStyleBoxes = 0;
  for (const difficulty of STYLEBOX_DIFFICULTY_ORDER) {
    const count = counts[difficulty];
    approvedStyleBoxes += count;
    const credits = count * STYLEBOX_AVERAGE_SC[difficulty];
    creditsByDifficulty[difficulty] = credits;
    totalSc += credits;
  }
  const summary: StyleBoxRankSummary = {
    totalSc,
    approvedStyleBoxes,
    hardOrInsaneCompletions: counts.Hard + counts.Insane,
    insaneCompletions: counts.Insane,
    approvedCounts: { ...counts },
    creditsByDifficulty,
    totalAttempts: approvedStyleBoxes,
    failedAttempts: 0,
  };
  return { counts, summary, ...resolveRanking(summary) };
}

/* --------------------------------------------------------------------------
 * Progression comparison and display helpers
 * ------------------------------------------------------------------------ */

export interface ProgressionComparisonRow {
  id: DesignerRankId;
  title: string;
  minSc: number;
  easyCount: number;
  insaneCount: number;
}

/** Illustrative StyleBox counts needed from SC thresholds alone. */
export function buildProgressionComparison(): readonly ProgressionComparisonRow[] {
  return DESIGNER_RANKS.filter((rank) => rank.minSc > 0).map((rank) => ({
    id: rank.id,
    title: rank.title,
    minSc: rank.minSc,
    easyCount: Math.ceil(rank.minSc / STYLEBOX_AVERAGE_SC.Easy),
    insaneCount: Math.ceil(rank.minSc / STYLEBOX_AVERAGE_SC.Insane),
  }));
}

function formatSc(value: number): string {
  return value.toLocaleString('en-US');
}

export function formatRankRange(rank: DesignerRank): string {
  const index = DESIGNER_RANKS.findIndex((item) => item.id === rank.id);
  const next = DESIGNER_RANKS[index + 1];
  if (!next) return `${formatSc(rank.minSc)}+ SC`;
  return `${formatSc(rank.minSc)}–${formatSc(next.minSc - 1)} SC`;
}

export function formatRankMinSc(rank: DesignerRank): string {
  return rank.minSc === 0 ? '0 SC' : `${formatSc(rank.minSc)} SC`;
}

/* --------------------------------------------------------------------------
 * Recognition scope content
 * ------------------------------------------------------------------------ */

export interface RankActivityFactor {
  id: string;
  label: string;
  affectsRank: boolean;
}

export const RANK_ACTIVITY_FACTORS: readonly RankActivityFactor[] = [
  { id: 'stylebox-completion', label: 'StyleBox completion', affectsRank: true },
  {
    id: 'stylebox-score',
    label: 'StyleBox evaluation score',
    affectsRank: true,
  },
  { id: 'stylebox-difficulty', label: 'StyleBox difficulty', affectsRank: true },
  {
    id: 'professional-experience',
    label: 'Professional experience',
    affectsRank: false,
  },
  {
    id: 'educational-qualifications',
    label: 'Educational qualifications',
    affectsRank: false,
  },
  {
    id: 'portfolio-uploads',
    label: 'Portfolio uploads',
    affectsRank: false,
  },
  {
    id: 'portfolio-engagement',
    label: 'Portfolio views and loves',
    affectsRank: false,
  },
  { id: 'collection-sales', label: 'Collection sales', affectsRank: false },
  {
    id: 'brand-collaborations',
    label: 'Brand collaborations',
    affectsRank: false,
  },
  { id: 'platform-activity', label: 'Platform activity', affectsRank: false },
];

export interface RankRecognitionSystem {
  id: string;
  title: string;
  description: string;
  href?: string;
}

export const RANK_RECOGNITION_SYSTEMS: readonly RankRecognitionSystem[] = [
  {
    id: 'designer-rank',
    title: 'Designer Rank',
    description: 'Demonstrated creative ability.',
    href: '/rankings',
  },
  {
    id: 'digital-design-passport',
    title: 'Digital Design Passport',
    description: 'Verified professional contributions.',
    href: '/profile#passport',
  },
  {
    id: 'portfolio-insights',
    title: 'Portfolio Insights',
    description: 'Creative work performance.',
    href: '/portfolio/insights',
  },
  {
    id: 'achievements',
    title: 'Achievements',
    description: 'Awards and professional milestones.',
    href: '/profile#achievements',
  },
  {
    id: 'earnings',
    title: 'Earnings',
    description: 'Commercial success.',
    href: '/earnings',
  },
];
