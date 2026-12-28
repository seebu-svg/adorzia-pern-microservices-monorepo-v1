import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Clock,
  Gavel,
  ListChecks,
  Sparkles,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  BarChart,
  Button,
  DashboardCard,
  DataTable,
  DonutChart,
  EmptyState,
  Link,
  MetricCard,
  ProgressIndicator,
  SelectField,
  Tabs,
  buttonVariants,
  cn,
  type DashboardTone,
  type DataTableColumn,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import { StageTracker } from '../../../components/stages/StageTracker';
import {
  SPOTLIGHT_DASHBOARD_METRICS,
  SPOTLIGHT_DISTRIBUTION_INSIGHTS,
  SPOTLIGHT_ENTRY_STAGE_COUNTS,
  SPOTLIGHT_JUDGING_PENDING,
  SPOTLIGHT_JUDGING_PERCENT,
  SPOTLIGHT_JUDGING_SUMMARY,
  SPOTLIGHT_MILESTONES,
  SPOTLIGHT_OPERATIONAL_TASKS,
  SPOTLIGHT_RECENT_ENTRIES,
  SPOTLIGHT_REGION_DISTRIBUTION,
  SPOTLIGHT_REGION_ORDER,
  SPOTLIGHT_STAGE_DISTRIBUTION,
  SPOTLIGHT_WELCOME,
  type SpotlightDashboardMetric,
} from '../../../data/dashboard';
import {
  COMPETITION_STAGE_LABELS,
  COMPETITION_STAGES,
  JUDGE_STATUS_LABELS,
  SPOTLIGHT_ENTRIES,
  SPOTLIGHT_EVENT,
  SPOTLIGHT_JUDGES,
  entryDrawerRecord,
  eventDrawerRecord,
  judgeDrawerRecord,
  type CompetitionStage,
  type JudgeStatus,
  type SpotlightEntry,
} from '../../../data/mock';
import { useSpotlightDetailDrawer } from '../../../hooks/useSpotlightDetailDrawer';
import { ServiceStatusCard } from '../../health/components/ServiceStatusCard';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const TONE_DOT: Record<DashboardTone, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-error',
  muted: 'bg-muted-foreground/40',
};

const STAGE_BADGE: Record<CompetitionStage, BadgeVariant> = {
  applications: 'info',
  shortlisting: 'gold',
  judging: 'warning',
  finalists: 'success',
  results: 'default',
};

const JUDGE_STATUS_BADGE: Record<
  JudgeStatus,
  'success' | 'gold' | 'warning' | 'muted'
> = {
  completed: 'success',
  active: 'warning',
  invited: 'muted',
};

const METRIC_ICONS: Record<SpotlightDashboardMetric['id'], LucideIcon> = {
  'total-applications': ClipboardList,
  shortlisted: ListChecks,
  finalists: Trophy,
  'pending-evaluations': Gavel,
};

const REGION_OPTIONS = [
  { value: 'all', label: 'All regions' },
  ...SPOTLIGHT_REGION_ORDER.map((region) => ({
    value: region,
    label: region,
  })),
];

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

/** Row 1 — active event header, event dates and live API status. */
export function SpotlightEventHeaderPanel() {
  const openDetail = useSpotlightDetailDrawer();

  return (
    <DashboardCard span={12} className="overflow-hidden">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Adorzia Spotlight ·{' '}
              <span className="text-gold-text">Local development</span>
            </p>
            <Badge variant="muted">{DOMAIN.name} workspace</Badge>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">{SPOTLIGHT_EVENT.season}</Badge>
              <Badge variant="warning">{SPOTLIGHT_EVENT.statusLabel}</Badge>
              <Badge variant="muted">Theme · {SPOTLIGHT_EVENT.theme}</Badge>
            </div>
            <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {SPOTLIGHT_EVENT.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-foreground/80">
              {DOMAIN.tagline}
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {SPOTLIGHT_EVENT.description}
          </p>
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Applications
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {SPOTLIGHT_EVENT.opensOn} – {SPOTLIGHT_EVENT.closesOn}
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Judging window
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {SPOTLIGHT_EVENT.judgingWindow}
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Ceremony
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {SPOTLIGHT_EVENT.ceremonyDate}
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Prize
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {SPOTLIGHT_EVENT.prize}
              </dd>
            </div>
          </dl>
          <div className="flex items-start gap-2.5 rounded-button border border-accent/30 bg-accent/10 px-3.5 py-2.5">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-gold-text"
            />
            <p className="text-xs leading-relaxed text-foreground">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                {SPOTLIGHT_WELCOME.focusLabel}
              </span>
              {SPOTLIGHT_WELCOME.focus}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              type="button"
              size="sm"
              variant="primary"
              onClick={() => openDetail(eventDrawerRecord(SPOTLIGHT_EVENT))}
            >
              Open event details
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Button>
            {SPOTLIGHT_WELCOME.quickLinks.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'sm',
                })}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <ServiceStatusCard />
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 2 — competition timeline reusing the shared StageTracker. */
export function CompetitionTimelinePanel() {
  return (
    <DashboardCard
      span={12}
      eyebrow="Competition stages"
      title="Competition timeline and stage progression"
      description="Five linked stages from incoming applications to the awards ceremony."
      actions={
        <Badge variant="muted">{SPOTLIGHT_EVENT.stages.length} stages</Badge>
      }
    >
      <StageTracker />
    </DashboardCard>
  );
}

/** Row 3 — four event operations KPI cards. */
export function SpotlightMetricsRow() {
  return (
    <>
      {SPOTLIGHT_DASHBOARD_METRICS.map((metric) => {
        const Icon = METRIC_ICONS[metric.id];
        return (
          <MetricCard
            key={metric.id}
            className="sm:col-span-1 lg:col-span-3"
            label={metric.label}
            value={metric.value}
            delta={metric.delta}
            trend={metric.trend}
            context={metric.context}
            tone={metric.tone}
            icon={<Icon aria-hidden="true" className="size-4" />}
            footer={
              <Link to={metric.href} className={LINK_ACTION_CLASS}>
                {metric.footerLabel}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            }
          />
        );
      })}
    </>
  );
}

/** Row 4 (left) — filterable table of recent competition entries. */
export function RecentApplicationsPanel() {
  const [stageFilter, setStageFilter] = useState<'all' | CompetitionStage>(
    'all',
  );
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const openDetail = useSpotlightDetailDrawer();

  const filteredEntries = SPOTLIGHT_RECENT_ENTRIES.filter((entry) => {
    const matchesStage =
      stageFilter === 'all' || entry.stage === stageFilter;
    const matchesRegion =
      regionFilter === 'all' || entry.region === regionFilter;
    return matchesStage && matchesRegion;
  });
  const visibleEntries = filteredEntries.slice(0, 6);

  const tabs = [
    { id: 'all', label: 'All', badge: SPOTLIGHT_ENTRIES.length },
    ...COMPETITION_STAGES.map((stage) => ({
      id: stage,
      label: COMPETITION_STAGE_LABELS[stage],
      badge: SPOTLIGHT_ENTRY_STAGE_COUNTS[stage],
    })),
  ];

  const columns: readonly DataTableColumn<SpotlightEntry>[] = [
    {
      key: 'entry',
      header: 'Entry',
      render: (entry) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{entry.title}</p>
          <p className="truncate text-[11px] text-muted-foreground">
            {entry.designer} · {entry.studio}
          </p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (entry) => (
        <div>
          <p className="text-foreground">{entry.category}</p>
          <p className="text-[11px] text-muted-foreground">{entry.region}</p>
        </div>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      render: (entry) => (
        <Badge variant={STAGE_BADGE[entry.stage]}>
          {COMPETITION_STAGE_LABELS[entry.stage]}
        </Badge>
      ),
    },
    {
      key: 'submitted',
      header: 'Submitted',
      render: (entry) => (
        <span className="text-muted-foreground">{entry.submittedAt}</span>
      ),
    },
    {
      key: 'score',
      header: 'Score',
      render: (entry) =>
        entry.score !== undefined ? (
          <span className="font-medium text-foreground">{entry.score}</span>
        ) : (
          <Badge variant="muted">Pending</Badge>
        ),
    },
    {
      key: 'details',
      header: 'Details',
      align: 'right',
      render: (entry) => (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={`Inspect entry ${entry.title}`}
          onClick={() => openDetail(entryDrawerRecord(entry))}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <DashboardCard
      span={8}
      eyebrow="Applications"
      title="Recent applications"
      description="Latest submissions across competition stages and regions."
      actions={
        <Link to="/stages/applications" className={LINK_ACTION_CLASS}>
          All applications
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <p className="text-[11px] text-muted-foreground">
          Showing {visibleEntries.length} of {filteredEntries.length} matching
          entries, newest first.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <Tabs
            ariaLabel="Filter applications by stage"
            value={stageFilter}
            onChange={(value) =>
              setStageFilter(value as 'all' | CompetitionStage)
            }
            items={tabs}
          />
          <SelectField
            label="Region"
            value={regionFilter}
            onChange={setRegionFilter}
            options={REGION_OPTIONS}
          />
        </div>
        <DataTable
          columns={columns}
          rows={visibleEntries}
          getRowKey={(entry) => entry.id}
          ariaLabel="Recent competition applications"
          emptyState={
            <EmptyState
              compact
              title="No applications match these filters"
              description="Try another stage or region, or clear the filters to see recent entries."
              icon={<ClipboardList className="size-4" />}
            />
          }
        />
      </div>
    </DashboardCard>
  );
}

/** Row 4 (right) — judging scoring donut and panel progress. */
export function JudgingProgressPanel() {
  const openDetail = useSpotlightDetailDrawer();

  return (
    <DashboardCard
      span={4}
      eyebrow="Judging"
      title="Judging progress"
      description="Panel scoring across shortlisted entries."
      actions={
        <Badge variant="gold">{SPOTLIGHT_JUDGING_PERCENT}% complete</Badge>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            {SPOTLIGHT_JUDGING_SUMMARY.activeJudges} active ·{' '}
            {SPOTLIGHT_JUDGING_SUMMARY.completedJudges} completed judge
          </span>
          <Link to="/stages/judging" className={LINK_ACTION_CLASS}>
            Open judging
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <DonutChart
          ariaLabel={`Judging progress: ${SPOTLIGHT_JUDGING_SUMMARY.totalScored} of ${SPOTLIGHT_JUDGING_SUMMARY.totalAssigned} evaluations scored`}
          centerValue={`${SPOTLIGHT_JUDGING_PERCENT}%`}
          centerLabel="scored"
          segments={[
            {
              id: 'scored',
              label: 'Scored',
              value: SPOTLIGHT_JUDGING_SUMMARY.totalScored,
              tone: 'success',
            },
            {
              id: 'pending',
              label: 'Pending',
              value: SPOTLIGHT_JUDGING_PENDING,
              tone: 'warning',
            },
          ]}
        />
        <ul className="flex flex-col gap-2">
          {SPOTLIGHT_JUDGES.map((judge) => {
            const progress = Math.round(
              (judge.entriesScored / judge.entriesAssigned) * 100,
            );
            const tone: DashboardTone =
              judge.status === 'completed'
                ? 'success'
                : judge.status === 'active'
                  ? 'accent'
                  : 'muted';
            return (
              <li
                key={judge.id}
                className="rounded-button border border-border bg-background/60 p-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-button bg-primary text-[10px] font-semibold text-primary-foreground"
                    >
                      {judge.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {judge.name}
                      </p>
                      <p className="truncate text-[10px] text-muted-foreground">
                        {judge.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Badge variant={JUDGE_STATUS_BADGE[judge.status]}>
                      {JUDGE_STATUS_LABELS[judge.status]}
                    </Badge>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Open judge ${judge.name}`}
                      onClick={() => openDetail(judgeDrawerRecord(judge))}
                    >
                      Inspect
                    </Button>
                  </div>
                </div>
                <ProgressIndicator
                  className="mt-2"
                  value={progress}
                  ariaLabel={`${judge.name} scoring progress`}
                  label={`${judge.entriesScored} of ${judge.entriesAssigned} scored`}
                  valueLabel={`${judge.entriesScored}/${judge.entriesAssigned}`}
                  tone={tone}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </DashboardCard>
  );
}

/** Row 5 (left) — application distribution analytics by stage or region. */
export function ApplicationDistributionPanel() {
  const [view, setView] = useState<'stage' | 'region'>('stage');
  const data =
    view === 'stage'
      ? SPOTLIGHT_STAGE_DISTRIBUTION
      : SPOTLIGHT_REGION_DISTRIBUTION;
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const insight =
    view === 'stage'
      ? SPOTLIGHT_DISTRIBUTION_INSIGHTS.stage
      : SPOTLIGHT_DISTRIBUTION_INSIGHTS.region;

  return (
    <DashboardCard
      span={7}
      eyebrow="Analytics"
      title="Application distribution"
      description="Season 05 entries broken down by competition stage or region."
      actions={
        <Link to="/stages/applications" className={LINK_ACTION_CLASS}>
          All entries
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs
            ariaLabel="Choose distribution dimension"
            value={view}
            onChange={(value) => setView(value as 'stage' | 'region')}
            items={[
              { id: 'stage', label: 'By stage', badge: total },
              { id: 'region', label: 'By region', badge: total },
            ]}
          />
          <span className="text-[11px] text-muted-foreground">
            {view === 'stage'
              ? `${COMPETITION_STAGES.length} competition stages`
              : `${SPOTLIGHT_REGION_ORDER.length} active regions`}
          </span>
        </div>
        <BarChart
          data={data}
          ariaLabel={
            view === 'stage'
              ? 'Application distribution by competition stage'
              : 'Application distribution by region'
          }
        />
        <ul className="grid gap-2 sm:grid-cols-2">
          {data.map((item) => {
            const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2 text-xs"
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-foreground">
                  <span
                    aria-hidden="true"
                    className={cn('size-2.5 shrink-0 rounded-full', TONE_DOT[item.tone])}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="shrink-0 text-[11px] text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {item.value}
                  </span>{' '}
                  · {percent}%
                </span>
              </li>
            );
          })}
        </ul>
        <p className="flex items-start gap-2 rounded-button border border-border bg-background/60 p-3 text-xs leading-relaxed text-muted-foreground">
          <TrendingUp
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0 text-info-text"
          />
          {insight}
        </p>
      </div>
    </DashboardCard>
  );
}

/** Row 5 (right) — event milestones and interactive operational checklist. */
export function MilestonesAndTasksPanel() {
  const [doneIds, setDoneIds] = useState<readonly string[]>(() =>
    SPOTLIGHT_OPERATIONAL_TASKS.filter((task) => task.defaultDone).map(
      (task) => task.id,
    ),
  );

  const toggleTask = (id: string) => {
    setDoneIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const completedCount = SPOTLIGHT_OPERATIONAL_TASKS.filter((task) =>
    doneIds.includes(task.id),
  ).length;

  return (
    <DashboardCard
      span={5}
      eyebrow="Operations"
      title="Upcoming milestones and tasks"
      description="Key competition dates and the crew checklist before the ceremony."
      actions={
        <Badge variant="muted">
          {completedCount} / {SPOTLIGHT_OPERATIONAL_TASKS.length} tasks
        </Badge>
      }
    >
      <div className="flex flex-col gap-4">
        <section className="flex flex-col gap-2">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Milestones
          </h3>
          <ol className="flex flex-col gap-2">
            {SPOTLIGHT_MILESTONES.map((milestone) => (
              <li
                key={milestone.id}
                className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-2.5"
              >
                <span
                  className={cn(
                    'flex w-14 shrink-0 flex-col items-center rounded-button px-2 py-1 text-center',
                    SOFT_TONE[milestone.tone],
                  )}
                >
                  <span className="text-xs font-semibold">{milestone.date}</span>
                  <span className="text-[10px]">{milestone.relative}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-foreground">
                    {milestone.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                    {milestone.description}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Operational tasks
            </h3>
            <span className="text-[11px] text-muted-foreground">
              {completedCount} of {SPOTLIGHT_OPERATIONAL_TASKS.length} complete
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {SPOTLIGHT_OPERATIONAL_TASKS.map((task) => {
              const done = doneIds.includes(task.id);
              return (
                <li key={task.id}>
                  <label
                    className={cn(
                      'flex cursor-pointer items-start gap-2.5 rounded-button border p-2.5 transition-colors',
                      done
                        ? 'border-success/30 bg-success/5'
                        : 'border-border bg-background/60 hover:border-accent/40',
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleTask(task.id)}
                      className="mt-0.5 size-4 shrink-0 accent-[var(--color-primary)]"
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          'block text-xs font-medium',
                          done
                            ? 'text-muted-foreground line-through'
                            : 'text-foreground',
                        )}
                      >
                        {task.title}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock aria-hidden="true" className="size-3" />
                          Due {task.due}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <ClipboardList
                            aria-hidden="true"
                            className="size-3"
                          />
                          {task.owner}
                        </span>
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </DashboardCard>
  );
}
