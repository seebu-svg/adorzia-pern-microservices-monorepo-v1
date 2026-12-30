import {
  Award,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Star,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DataTable,
  Link,
  cn,
  type DashboardTone,
  type DataTableColumn,
} from '@adorzia/ui';

import {
  BarChart,
  MilestoneTimeline,
  RadialGauge,
} from '../../../components/charts';
import { IconMedallion } from '../../../components/editorial';
import {
  RANKING_LEADERBOARD,
  type RankingLeaderboardEntry,
  type RankingMovement,
} from '../../../data/rankings';
import {
  RANKINGS_MONTH_LABELS,
  RANKINGS_STACKED_SERIES,
  RANKING_MILESTONES,
} from '../../../data/studioAnalytics';
import { STUDIO_ILLUSTRATIONS } from '../../../data/studioImagery';
import { STUDIO_RECOGNITION_BADGES } from '../../../data/studioModules';
import {
  STYLEBOX_AVERAGE_SC,
  STYLEBOX_DIFFICULTY_BADGE,
  STYLEBOX_DIFFICULTY_LEVELS,
  STYLEBOX_DIFFICULTY_ORDER,
  type StyleBoxDifficulty,
} from '../../../data/styleBoxes';
import {
  DESIGNER_RANKS,
  RANK_ACTIVITY_FACTORS,
  RANK_PRESTIGE_TAGLINE,
  RANK_RECOGNITION_SYSTEMS,
  RANKING_RULES_NOTICE,
  buildProgressionComparison,
  formatQualificationProgress,
  formatRankMinSc,
  formatRankQualification,
  formatRankRange,
  simulateStyleBoxRanking,
  type DesignerRank,
  type DesignerRankId,
  type DesignerRanking,
  type ProgressionComparisonRow,
  type RankActivityFactor,
  type RankRecognitionSystem,
  type StyleBoxDifficultyCounts,
} from '../model/ranking';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const BADGE_VARIANT: Record<DashboardTone, BadgeVariant> = {
  primary: 'default',
  accent: 'gold',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const DASHBOARD_SPAN = {
  progression: 7,
  requirements: 5,
  passingScores: 4,
  comparison: 8,
  calculator: 5,
  chart: 7,
  leaderboard: 7,
  achievements: 5,
  prestige: 6,
  activityFactors: 6,
  recognitionSystems: 12,
  rulesNotice: 12,
} as const;

const MOVEMENT_ICON = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Star,
} as const;

const CALCULATOR_INPUT_CLASS =
  'h-8 w-14 rounded-button border border-border bg-background px-2 text-center text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const DEFAULT_SIMULATION_COUNTS: StyleBoxDifficultyCounts = {
  Easy: 3,
  Medium: 2,
  Hard: 4,
  Insane: 0,
};

const RESET_SIMULATION_COUNTS: StyleBoxDifficultyCounts = {
  Easy: 0,
  Medium: 0,
  Hard: 0,
  Insane: 0,
};

const REQUIREMENT_STATUS_BADGE: Record<
  'Achieved' | 'In progress' | 'Locked',
  BadgeVariant
> = {
  Achieved: 'success',
  'In progress': 'warning',
  Locked: 'muted',
};

function badgeVariantForRankId(rankId: DesignerRankId): BadgeVariant {
  const tone =
    DESIGNER_RANKS.find((rank) => rank.id === rankId)?.tone ?? 'muted';
  return BADGE_VARIANT[tone];
}

function entryInitials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

function sanitizeCount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

/** Rank ladder position, qualification progress and Style Credit milestones. */
export function RankProgressionPanel({
  ranking,
}: {
  ranking: DesignerRanking;
}) {
  const { achieved, next, scToNext, qualificationProgress, progressPercent } =
    ranking;
  const { summary } = ranking;

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.progression}
      eyebrow="Progression"
      title={achieved.title}
      description={
        next
          ? `${summary.totalSc.toLocaleString('en-US')} SC earned · ${scToNext.toLocaleString('en-US')} SC to ${next.title}.`
          : 'Highest rank reached through evaluated StyleBoxes.'
      }
      actions={<Badge variant="gold">{achieved.title}</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          {summary.approvedStyleBoxes} approved StyleBoxes ·{' '}
          {summary.totalAttempts} total attempts
        </span>
      }
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <img
          src={STUDIO_ILLUSTRATIONS.achievementLaurel}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="mx-auto h-24 w-auto shrink-0 opacity-90 sm:mx-0 sm:h-28"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <RadialGauge
              value={progressPercent}
              valueLabel={`${progressPercent}%`}
              label={next ? `To ${next.title}` : 'Top rank'}
              tone="accent"
              size="md"
              ariaLabel={
                next
                  ? `Progress to ${next.title}: ${progressPercent}%`
                  : 'Top rank reached'
              }
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground">
                {next ? `Progress to ${next.title}` : 'Top rank reached'}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {next
                  ? `${scToNext.toLocaleString('en-US')} SC remaining`
                  : 'All rank thresholds and qualifications met'}
              </p>
            </div>
          </div>
          <MilestoneTimeline
            milestones={RANKING_MILESTONES}
            currentValue={summary.totalSc}
            ariaLabel="Designer rank milestones by Style Credits"
            currentLabel="You are here"
            valueSuffix=" SC"
          />
          {next && qualificationProgress ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Qualification for {next.title}
                </p>
                <p className="mt-0.5 text-xs font-medium text-foreground">
                  {formatQualificationProgress(qualificationProgress)}
                </p>
              </div>
              <Badge
                variant={qualificationProgress.met ? 'success' : 'warning'}
              >
                {qualificationProgress.met ? 'Met' : 'Pending'}
              </Badge>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-accent/30 bg-accent/10 px-3 py-2.5">
              <p className="text-xs font-medium text-foreground">
                No higher rank remains on the Style Credits ladder.
              </p>
              <Badge variant="success">Highest rank reached</Badge>
            </div>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}

type RequirementStatus = 'Achieved' | 'In progress' | 'Locked';

interface RankRequirementRow {
  rank: DesignerRank;
  status: RequirementStatus;
}

/** Requirements table: thresholds and mandatory qualifications for every rank. */
export function RankRequirementsPanel({
  ranking,
}: {
  ranking: DesignerRanking;
}) {
  const achievedIndex = DESIGNER_RANKS.findIndex(
    (rank) => rank.id === ranking.achieved.id,
  );
  const rows: RankRequirementRow[] = DESIGNER_RANKS.map((rank, index) => {
    const status: RequirementStatus =
      index <= achievedIndex
        ? 'Achieved'
        : ranking.next && rank.id === ranking.next.id
          ? 'In progress'
          : 'Locked';
    return { rank, status };
  });

  const columns: readonly DataTableColumn<RankRequirementRow>[] = [
    {
      key: 'rank',
      header: 'Rank',
      render: (row) => (
        <span className="font-medium text-foreground">{row.rank.title}</span>
      ),
    },
    {
      key: 'min-sc',
      header: 'Minimum SC',
      align: 'right',
      render: (row) => (
        <span className="font-medium text-foreground">
          {formatRankMinSc(row.rank)}
        </span>
      ),
    },
    {
      key: 'requirement',
      header: 'Additional requirement',
      render: (row) => (
        <span className="text-muted-foreground">
          {formatRankQualification(row.rank)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge variant={REQUIREMENT_STATUS_BADGE[row.status]}>
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.requirements}
      eyebrow="Requirements"
      title="Rank requirements"
      description="Minimum Style Credits and mandatory qualifications for every rank."
      actions={<Badge variant="muted">6 ranks</Badge>}
    >
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.rank.id}
        ariaLabel="Designer rank requirements"
        tableClassName="min-w-[520px]"
      />
    </DashboardCard>
  );
}

interface PassingScoreRow {
  difficulty: StyleBoxDifficulty;
  rewardBand: string;
  passingScore: number;
  averageSc: number;
}

/** Passing scores and reward bands by StyleBox difficulty. */
export function StyleBoxPassingScoresPanel() {
  const rows: PassingScoreRow[] = STYLEBOX_DIFFICULTY_LEVELS.map((level) => ({
    difficulty: level.level,
    rewardBand: level.credits,
    passingScore: level.passingScore,
    averageSc: STYLEBOX_AVERAGE_SC[level.level],
  }));

  const columns: readonly DataTableColumn<PassingScoreRow>[] = [
    {
      key: 'difficulty',
      header: 'Difficulty',
      render: (row) => (
        <Badge variant={STYLEBOX_DIFFICULTY_BADGE[row.difficulty]}>
          {row.difficulty}
        </Badge>
      ),
    },
    {
      key: 'reward',
      header: 'Reward band',
      render: (row) => (
        <span className="text-muted-foreground">{row.rewardBand}</span>
      ),
    },
    {
      key: 'passing',
      header: 'Min. passing score',
      align: 'right',
      render: (row) => (
        <span className="font-medium text-foreground">
          ≥ {row.passingScore}%
        </span>
      ),
    },
    {
      key: 'average',
      header: 'Avg. SC used',
      align: 'right',
      render: (row) => (
        <span className="text-muted-foreground">{row.averageSc} SC</span>
      ),
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.passingScores}
      eyebrow="Passing scores"
      title="StyleBox passing scores"
      description="Minimum score to earn Style Credits from an evaluated StyleBox."
      footer={
        <span className="text-[11px] leading-relaxed text-muted-foreground">
          Failed submissions earn 0 SC and can be resubmitted. Credits are
          awarded once per StyleBox, and all difficulties are accessible from
          day one.
        </span>
      }
    >
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.difficulty}
        ariaLabel="StyleBox passing scores and reward bands"
        tableClassName="min-w-[460px]"
      />
    </DashboardCard>
  );
}

/** Illustrative StyleBox counts needed to reach each rank threshold. */
export function ProgressionComparisonPanel() {
  const rows = buildProgressionComparison();
  const columns: readonly DataTableColumn<ProgressionComparisonRow>[] = [
    {
      key: 'rank',
      header: 'Rank',
      render: (row) => (
        <span className="font-medium text-foreground">{row.title}</span>
      ),
    },
    {
      key: 'threshold',
      header: 'SC threshold',
      align: 'right',
      render: (row) => (
        <span className="font-medium text-foreground">
          {row.minSc.toLocaleString('en-US')} SC
        </span>
      ),
    },
    {
      key: 'easy-count',
      header: 'Easy StyleBoxes at 15 SC',
      align: 'right',
      render: (row) => row.easyCount.toLocaleString('en-US'),
    },
    {
      key: 'insane-count',
      header: 'Insane StyleBoxes at 85 SC',
      align: 'right',
      render: (row) => row.insaneCount.toLocaleString('en-US'),
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.comparison}
      eyebrow="Progression comparison"
      title="How long each rank could take"
      description="Illustrative StyleBox counts needed from Style Credits alone."
      footer={
        <span className="text-[11px] text-muted-foreground">
          Illustrative counts based on SC thresholds alone; mandatory
          difficulty requirements still apply.
        </span>
      }
    >
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        ariaLabel="Progression comparison across designer ranks"
        tableClassName="min-w-[560px]"
      />
    </DashboardCard>
  );
}

/** Interactive StyleBox simulation that mirrors the rank resolution rules. */
export function RankingCalculatorPanel() {
  const [counts, setCounts] = useState<StyleBoxDifficultyCounts>(
    DEFAULT_SIMULATION_COUNTS,
  );
  const simulation = simulateStyleBoxRanking({
    easy: counts.Easy,
    medium: counts.Medium,
    hard: counts.Hard,
    insane: counts.Insane,
  });

  function setCount(difficulty: StyleBoxDifficulty, value: number) {
    setCounts((current) => ({
      ...current,
      [difficulty]: sanitizeCount(value),
    }));
  }

  return (
    <DashboardCard
      id="ranking-calculator"
      span={DASHBOARD_SPAN.calculator}
      eyebrow="Ranking calculator"
      title="Plan your progression"
      description="Estimate Style Credits and rank from planned StyleBox completions."
      actions={<Badge variant="muted">Simulation</Badge>}
      footer={
        <span className="text-[11px] leading-relaxed text-muted-foreground">
          Averages per difficulty are assumptions; mandatory qualifications are
          enforced exactly as on the rank ladder.
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        <ul className="flex flex-col gap-2">
          {STYLEBOX_DIFFICULTY_ORDER.map((difficulty) => {
            const average = STYLEBOX_AVERAGE_SC[difficulty];
            const count = counts[difficulty];
            return (
              <li
                key={difficulty}
                className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground">
                    {difficulty}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Avg {average} SC each
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="size-8 px-0"
                    aria-label={`Remove ${difficulty} completion`}
                    disabled={count <= 0}
                    onClick={() => setCount(difficulty, count - 1)}
                  >
                    <Minus aria-hidden="true" className="size-3.5" />
                  </Button>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    inputMode="numeric"
                    value={count}
                    aria-label={`${difficulty} StyleBox completions`}
                    onChange={(event) =>
                      setCount(difficulty, Number(event.target.value))
                    }
                    className={CALCULATOR_INPUT_CLASS}
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="size-8 px-0"
                    aria-label={`Add ${difficulty} completion`}
                    onClick={() => setCount(difficulty, count + 1)}
                  >
                    <Plus aria-hidden="true" className="size-3.5" />
                  </Button>
                </div>
                <span className="w-16 text-right text-xs font-medium text-foreground">
                  {(count * average).toLocaleString('en-US')} SC
                </span>
              </li>
            );
          })}
        </ul>

        <div
          aria-live="polite"
          className="flex flex-col gap-2.5 rounded-button border border-accent/30 bg-accent/10 p-3.5"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Total Style Credits
            </span>
            <span className="font-sans text-xl font-semibold text-foreground">
              {simulation.summary.totalSc.toLocaleString('en-US')} SC
            </span>
          </div>
          <dl className="flex flex-col gap-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Achieved rank</dt>
              <dd>
                <Badge variant={BADGE_VARIANT[simulation.achieved.tone]}>
                  {simulation.achieved.title}
                </Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Next rank</dt>
              <dd className="text-right font-medium text-foreground">
                {simulation.next
                  ? `${simulation.next.title} — ${simulation.scToNext.toLocaleString('en-US')} SC remaining`
                  : 'Highest rank reached'}
              </dd>
            </div>
            {simulation.next && simulation.qualificationProgress ? (
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">
                  {simulation.qualificationProgress.met
                    ? 'Qualification'
                    : 'Missing qualification'}
                </dt>
                <dd
                  className={cn(
                    'text-right',
                    simulation.qualificationProgress.met
                      ? 'text-success-text'
                      : 'text-warning-text',
                  )}
                >
                  {simulation.qualificationProgress.met ? 'Met · ' : ''}
                  {formatQualificationProgress(
                    simulation.qualificationProgress,
                  )}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="self-start"
          onClick={() => setCounts(RESET_SIMULATION_COUNTS)}
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Reset simulation
        </Button>
      </div>
    </DashboardCard>
  );
}

/** Style Credits earned through evaluated StyleBoxes by difficulty. */
export function StyleBoxCreditsChartPanel() {
  return (
    <DashboardCard
      span={DASHBOARD_SPAN.chart}
      eyebrow="Style Credits"
      title="Style Credits earned"
      description="Evaluated StyleBox results by difficulty over the last six months."
    >
      <BarChart
        labels={[...RANKINGS_MONTH_LABELS]}
        series={RANKINGS_STACKED_SERIES}
        stacked
        ariaLabel="Style Credits earned through evaluated StyleBoxes by difficulty over the last six months"
        valueSuffix=" SC"
      />
    </DashboardCard>
  );
}

/** Designer leaderboard ordered by Style Credits earned from StyleBoxes. */
export function RankingLeaderboardPanel() {
  const columns: readonly DataTableColumn<RankingLeaderboardEntry>[] = [
    {
      key: 'rank',
      header: 'Rank',
      render: (entry) => (
        <span
          className={cn(
            'inline-flex size-7 items-center justify-center rounded-full border text-xs font-semibold',
            entry.rank === 1
              ? 'border-accent/50 bg-accent/15 text-gold-text'
              : 'border-border bg-background text-muted-foreground',
          )}
        >
          {entry.rank}
        </span>
      ),
    },
    {
      key: 'designer',
      header: 'Designer',
      render: (entry) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold ring-2 ring-accent/15',
              entry.isCurrentDesigner
                ? 'border-primary/50 bg-primary/10 text-primary'
                : 'border-accent/40 bg-accent/10 text-gold-text',
            )}
          >
            {entryInitials(entry.name)}
          </span>
          <div className="min-w-0">
            <p
              className={cn(
                'font-medium',
                entry.isCurrentDesigner ? 'text-primary' : 'text-foreground',
              )}
            >
              {entry.name}
              {entry.isCurrentDesigner ? (
                <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                  You
                </span>
              ) : null}
            </p>
            <p className="text-[11px] text-muted-foreground">{entry.studio}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'rank-title',
      header: 'Designer rank',
      render: (entry) => (
        <Badge variant={badgeVariantForRankId(entry.rankId)}>
          {entry.rankTitle}
        </Badge>
      ),
    },
    {
      key: 'style-credits',
      header: 'Style Credits',
      align: 'right',
      render: (entry) => (
        <span className="font-medium text-foreground">
          {entry.styleCredits.toLocaleString('en-US')} SC
        </span>
      ),
    },
    {
      key: 'trend',
      header: 'Trend',
      align: 'center',
      render: (entry) => {
        const Icon = MOVEMENT_ICON[entry.movement as RankingMovement];
        return (
          <Icon
            aria-hidden="true"
            className={cn(
              'mx-auto size-4',
              entry.movement === 'up'
                ? 'text-success-text'
                : entry.movement === 'down'
                  ? 'text-error-text'
                  : 'text-muted-foreground',
            )}
          />
        );
      },
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.leaderboard}
      eyebrow="Leaderboard"
      title="Top designers"
      description="Ranked by Style Credits earned through evaluated StyleBoxes."
    >
      <DataTable
        columns={columns}
        rows={RANKING_LEADERBOARD}
        getRowKey={(entry) => entry.name}
        ariaLabel="Designer rankings leaderboard"
        tableClassName="min-w-[620px]"
      />
    </DashboardCard>
  );
}

/** Recognition badges, kept separate from Designer Rank progression. */
export function RankAchievementsPanel() {
  return (
    <DashboardCard
      span={DASHBOARD_SPAN.achievements}
      eyebrow="Achievements"
      title="Recognition badges"
      description="Awards and professional milestones across Studio."
      footer={
        <span className="text-[11px] leading-relaxed text-muted-foreground">
          Achievements are a separate recognition system and do not affect
          Designer Rank.
        </span>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {STUDIO_RECOGNITION_BADGES.map((badge) => (
          <li
            key={badge.id}
            className={cn(
              'flex items-start gap-3 rounded-button border px-3 py-2.5',
              badge.earned
                ? 'border-accent/40 bg-accent/10'
                : 'border-border bg-background/60',
            )}
          >
            <IconMedallion
              icon={Award}
              tone={badge.earned ? 'accent' : 'muted'}
              size="md"
            />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {badge.title}
                </span>
                <Badge variant={badge.earned ? 'gold' : 'muted'}>
                  {badge.earned ? 'Earned' : 'Locked'}
                </Badge>
              </span>
              <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                {badge.description}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Prestige of each rank and the accessibility philosophy of the ladder. */
export function RankPrestigePanel() {
  const columns: readonly DataTableColumn<DesignerRank>[] = [
    {
      key: 'rank',
      header: 'Rank',
      render: (rank) => (
        <div className="min-w-0">
          <p className="font-medium text-foreground">{rank.title}</p>
          <p className="text-[11px] text-muted-foreground">
            {formatRankRange(rank)}
          </p>
        </div>
      ),
    },
    {
      key: 'represents',
      header: 'Represents',
      render: (rank) => (
        <span className="text-muted-foreground">{rank.prestige}</span>
      ),
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.prestige}
      eyebrow="Prestige"
      title="Rank prestige"
      description="What each rank represents on the Style Credits ladder."
    >
      <div className="flex flex-col gap-3">
        <DataTable
          columns={columns}
          rows={DESIGNER_RANKS}
          getRowKey={(rank) => rank.id}
          ariaLabel="Designer rank prestige"
          tableClassName="min-w-[420px]"
        />
        <p className="rounded-button border border-accent/30 bg-accent/10 px-3 py-2.5 font-sans text-xs font-medium text-foreground">
          {RANK_PRESTIGE_TAGLINE}
        </p>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Everyone starts as Novice; every difficulty remains accessible from
          day one.
        </p>
      </div>
    </DashboardCard>
  );
}

/** Exclusivity table: which activities affect Designer Rank. */
export function RankActivityFactorsPanel() {
  const columns: readonly DataTableColumn<RankActivityFactor>[] = [
    {
      key: 'activity',
      header: 'Activity',
      render: (factor) => (
        <span className="text-foreground">{factor.label}</span>
      ),
    },
    {
      key: 'affects-rank',
      header: 'Affects rank',
      align: 'right',
      render: (factor) => (
        <Badge variant={factor.affectsRank ? 'success' : 'muted'}>
          {factor.affectsRank ? 'Yes' : 'No'}
        </Badge>
      ),
    },
  ];

  return (
    <DashboardCard
      span={DASHBOARD_SPAN.activityFactors}
      eyebrow="Exclusivity"
      title="What counts toward rank"
      description="Only evaluated StyleBoxes contribute to Designer Rank."
      footer={
        <span className="text-[11px] leading-relaxed text-muted-foreground">
          Rank represents creative mastery, not popularity, commercial success
          or seniority.
        </span>
      }
    >
      <DataTable
        columns={columns}
        rows={RANK_ACTIVITY_FACTORS}
        getRowKey={(factor) => factor.id}
        ariaLabel="Activities that affect Designer Rank"
        tableClassName="min-w-[360px]"
      />
    </DashboardCard>
  );
}

/** The independent recognition systems alongside Designer Rank. */
export function RankRecognitionSystemsPanel() {
  return (
    <DashboardCard
      span={DASHBOARD_SPAN.recognitionSystems}
      eyebrow="Recognition"
      title="Separate recognition systems"
      description="Designer Rank is one of several independent ways Studio recognises designers."
    >
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {RANK_RECOGNITION_SYSTEMS.map((system: RankRecognitionSystem) => (
          <li
            key={system.id}
            className="flex flex-col gap-1.5 rounded-button border border-border bg-background/60 p-3.5"
          >
            <p className="text-xs font-semibold text-foreground">
              {system.title}
            </p>
            <p className="flex-1 text-[11px] leading-relaxed text-muted-foreground">
              {system.description}
            </p>
            {system.href ? (
              <Link
                to={system.href}
                className="text-[11px] font-medium text-link underline-offset-4 hover:underline"
              >
                Open {system.title}
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Proposed-rules notice shown at the bottom of the Rankings page. */
export function RankingRulesNotice() {
  return (
    <DashboardCard
      id="ranking-rules"
      span={DASHBOARD_SPAN.rulesNotice}
      eyebrow="Proposed rules"
      title="Pending validation"
      actions={
        <Badge variant="warning">
          <Info aria-hidden="true" className="size-3.5" />
          Proposed
        </Badge>
      }
    >
      <p className="text-xs leading-relaxed text-muted-foreground">
        {RANKING_RULES_NOTICE}
      </p>
    </DashboardCard>
  );
}
