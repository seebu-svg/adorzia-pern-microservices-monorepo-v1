import {
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  Boxes,
  CalendarClock,
  Compass,
  Eye,
  Palette,
  Sparkles,
  Trophy,
  UserPlus,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  Link,
  MetricCard,
  ProgressIndicator,
  buttonVariants,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import {
  AreaChart,
  BarChart,
  DateRangeFilter,
  Heatmap,
  Sparkline,
} from '../../../components/charts';
import {
  IconMedallion,
  StudioPageBanner,
  SwatchRibbon,
  type MedallionTone,
} from '../../../components/editorial';
import { DESIGNER } from '../../../components/navigation/data';
import {
  STUDIO_CREATIVE_PERFORMANCE,
  STUDIO_DEADLINES,
  STUDIO_DESIGNER_RANK,
  STUDIO_FEATURED_STYLEBOX,
  STUDIO_OPPORTUNITIES_RECOMMENDED,
  STUDIO_OPPORTUNITY_TYPE_LABELS,
  STUDIO_RECENT_ACTIVITIES,
  STUDIO_RECOMMENDED_STYLEBOXES,
  STUDIO_STYLE_CREDIT_GROWTH,
  STUDIO_WELCOME,
  buildStudioDashboardMetrics,
  type StudioActivityKind,
  type StudioMetricId,
} from '../../../data/dashboard';
import { CURRENT_DESIGNER_RANKING } from '../../../data/rankings';
import {
  STYLEBOX_DIFFICULTY_BADGE,
  STYLEBOX_DIFFICULTY_ORDER,
  STYLEBOX_PASSING_SCORES,
} from '../../../data/styleBoxes';
import {
  STUDIO_COVERS,
  STUDIO_HEROES,
  getBrandImagery,
} from '../../../data/studioImagery';
import {
  DASHBOARD_SPARKLINES,
  ME_ACTIVITY_RANGES,
  getMeActivityColumns,
} from '../../../data/studioAnalytics';
import { DESIGNER_RANKS } from '../../rankings/model/ranking';
import { buildPortfolioInsights } from '../../portfolio/model/portfolioInsights';
import { usePortfolioStore } from '../../portfolio/store/usePortfolioStore';
import { useStudioDetailDrawer } from '../../../hooks/useStudioDetailDrawer';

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

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

const METRIC_ICONS: Record<StudioMetricId, LucideIcon> = {
  stylecredits: Sparkles,
  styleboxes: Boxes,
  portfolio: Palette,
  earnings: Wallet,
};

const ACTIVITY_ICONS: Record<StudioActivityKind, LucideIcon> = {
  review: CalendarClock,
  portfolio: Eye,
  collaboration: UserPlus,
  credit: BadgeCheck,
  payout: Wallet,
  opportunity: Compass,
};

const ACTIVITY_TONES: Record<DashboardTone, MedallionTone> = {
  primary: 'primary',
  accent: 'accent',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const RANK_MOVEMENT_LABEL: Record<'up' | 'down' | 'flat', string> = {
  up: 'Moving up',
  down: 'Moving down',
  flat: 'Holding steady',
};

const STAT_TILE_CLASS =
  'rounded-button border border-border bg-background/60 px-3 py-2';

/** Row 1 (left): compact editorial welcome banner with primary actions. */
export function StudioWelcomeBanner() {
  const { achieved, summary } = CURRENT_DESIGNER_RANKING;

  return (
    <StudioPageBanner
      className="sm:col-span-2 lg:col-span-8"
      height="compact"
      image={STUDIO_HEROES.dashboard.src}
      imageAlt={STUDIO_HEROES.dashboard.alt}
      eyebrow={STUDIO_WELCOME.eyebrow}
      title={STUDIO_WELCOME.title}
      description={`${DOMAIN.tagline} ${STUDIO_WELCOME.summary}`}
      meta={
        <>
          <Badge variant="gold">
            {`${achieved.title} · ${summary.totalSc} SC`}
          </Badge>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-sm">
            <BadgeCheck
              aria-hidden="true"
              className="size-3.5 text-[#c6a76d]"
            />
            {DESIGNER.verification.label}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-accent/40 bg-black/30 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-sm sm:inline-flex">
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c6a76d]">
              {STUDIO_WELCOME.focusLabel}
            </span>
            {STUDIO_WELCOME.focus}
          </span>
        </>
      }
      actions={STUDIO_WELCOME.quickLinks.map((link, index) => (
        <Link
          key={link.id}
          to={link.href}
          className={buttonVariants({
            variant: index === 0 ? 'primary' : 'secondary',
            size: 'sm',
          })}
        >
          {link.label}
        </Link>
      ))}
    />
  );
}

/** Row 1 (right): designer rank earned exclusively from evaluated StyleBoxes. */
export function DesignerRankPanel() {
  const ranking = CURRENT_DESIGNER_RANKING;
  const summaryRank = STUDIO_DESIGNER_RANK;
  const { achieved, next, scToNext, qualificationProgress, progressPercent } =
    ranking;
  const achievedIndex = Math.max(
    0,
    DESIGNER_RANKS.findIndex((item) => item.id === achieved.id),
  );

  return (
    <DashboardCard
      span={4}
      eyebrow="Recognition"
      title="Designer Rank"
      description="Where your creative work stands this season."
      bodyClassName="flex flex-col"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            Evaluated StyleBoxes only
          </span>
          <Link to="/rankings" className={LINK_ACTION_CLASS}>
            Open designer rankings
          </Link>
        </div>
      }
    >
      <div className="flex flex-1 flex-col gap-3.5">
        <div className="flex items-center gap-3 rounded-button border border-accent/30 bg-accent/10 p-3">
          <IconMedallion icon={Trophy} tone="accent" size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-lg font-semibold leading-none text-foreground">
                {achieved.title}
              </p>
              <Badge variant="gold">
                {`Level ${achievedIndex + 1} of ${DESIGNER_RANKS.length}`}
              </Badge>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
              #{summaryRank.rank} of {summaryRank.totalTracked} tracked
              designers · {RANK_MOVEMENT_LABEL[summaryRank.movement]}
            </p>
          </div>
        </div>

        <ol
          aria-label="Designer rank ladder"
          className="grid grid-cols-6 gap-1.5"
        >
          {DESIGNER_RANKS.map((item, index) => (
            <li key={item.id} className="flex flex-col items-center gap-1">
              <span
                aria-hidden="true"
                className={cn(
                  'h-1.5 w-full rounded-full',
                  index < achievedIndex
                    ? 'bg-accent/45'
                    : index === achievedIndex
                      ? 'bg-accent'
                      : 'bg-border',
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'text-[9px] font-semibold tabular-nums',
                  index === achievedIndex
                    ? 'text-foreground'
                    : 'text-muted-foreground',
                )}
              >
                {index + 1}
              </span>
              <span className="sr-only">
                {`${item.title}${
                  index === achievedIndex
                    ? ', current rank'
                    : index < achievedIndex
                      ? ', achieved'
                      : ', locked'
                }`}
              </span>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-2 gap-2">
          <div className={STAT_TILE_CLASS}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Style Credits
            </p>
            <p className="mt-0.5 font-sans text-base font-semibold text-foreground">
              {ranking.summary.totalSc.toLocaleString('en-US')} SC
            </p>
          </div>
          <div className={STAT_TILE_CLASS}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {next ? `To ${next.title}` : 'Top rank'}
            </p>
            <p className="mt-0.5 font-sans text-base font-semibold text-foreground">
              {next ? `${scToNext.toLocaleString('en-US')} SC` : 'Reached'}
            </p>
          </div>
        </div>

        <ProgressIndicator
          value={progressPercent}
          label={
            next ? `${achieved.title} · ${next.title} next` : achieved.title
          }
          valueLabel={
            next
              ? `${ranking.summary.totalSc.toLocaleString('en-US')} / ${next.minSc.toLocaleString('en-US')} SC`
              : `${ranking.summary.totalSc.toLocaleString('en-US')} SC`
          }
          description={
            qualificationProgress
              ? `${qualificationProgress.met ? 'Qualification met' : 'Qualification in progress'}: ${qualificationProgress.label}`
              : 'Highest rank reached'
          }
          tone="accent"
          size="md"
        />
      </div>
    </DashboardCard>
  );
}

/** Row 2: four compact KPI cards derived from live portfolio and ranking data. */
export function StudioMetricsRow() {
  const projects = usePortfolioStore((state) => state.projects);
  const metrics = useMemo(
    () => buildStudioDashboardMetrics(projects),
    [projects],
  );

  return (
    <>
      {metrics.map((metric) => {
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
              <div className="flex items-center justify-between gap-2">
                <Sparkline
                  values={DASHBOARD_SPARKLINES[metric.id] ?? []}
                  ariaLabel={`${metric.label} trend`}
                  tone={metric.tone}
                  className="h-5 w-20 min-w-0 flex-none"
                />
                <Link to={metric.href} className={LINK_ACTION_CLASS}>
                  {metric.footerLabel}
                </Link>
              </div>
            }
          />
        );
      })}
    </>
  );
}

/** Row 3 (left): featured StyleBox with compact editorial cover and sign-off. */
export function FeaturedStyleBoxPanel() {
  const openStudioDetail = useStudioDetailDrawer();
  const featured = STUDIO_FEATURED_STYLEBOX;
  const cover = STUDIO_COVERS.eveningwearVelvet;

  return (
    <DashboardCard
      span={7}
      eyebrow="Featured StyleBox"
      title={featured.drawer.title}
      description={`${featured.season} runway storyboard · ${featured.looks} looks`}
      actions={
        <Badge variant={BADGE_VARIANT[featured.statusTone]}>
          {featured.status}
        </Badge>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              openStudioDetail(featured.drawer, {
                href: '/creative/styleboxes',
                footerLabel: 'Open StyleBoxes',
                coverImage: cover,
                swatches: featured.swatches.map((swatch) => swatch.swatch),
              })
            }
          >
            Open StyleBox
          </Button>
          <span className="text-[11px] text-muted-foreground">
            Review window {featured.reviewWindow}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-button border border-border bg-muted sm:w-32">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className="img-zoom absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {featured.description}
          </p>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            <div className={STAT_TILE_CLASS}>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Looks
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                {featured.looks} total · {featured.signedOffLooks} signed off
              </dd>
            </div>
            <div className={STAT_TILE_CLASS}>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Review window
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                {featured.reviewWindow}
              </dd>
            </div>
            <div className={cn(STAT_TILE_CLASS, 'col-span-2')}>
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Collaborator
              </dt>
              <dd className="mt-0.5 truncate font-medium text-foreground">
                {featured.collaborator}
              </dd>
            </div>
          </dl>
          <div className="rounded-button border border-accent/20 bg-background/50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Fabric &amp; finish direction
              </span>
              <SwatchRibbon
                colors={featured.swatches.map((swatch) => swatch.swatch)}
                size="xs"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {featured.swatches.map((swatch) => (
                <span
                  key={swatch.name}
                  className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="size-3.5 rounded-full border border-border"
                    style={{ backgroundColor: swatch.swatch }}
                  />
                  {swatch.name}
                </span>
              ))}
            </div>
            <ProgressIndicator
              className="mt-3"
              value={featured.progress}
              label="Look sign-off"
              valueLabel={featured.progressLabel}
              tone="accent"
              size="md"
            />
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 3 (right): cumulative Style Credits earned from evaluated StyleBoxes. */
export function StyleCreditGrowthPanel() {
  const growth = STUDIO_STYLE_CREDIT_GROWTH;
  const { summary } = CURRENT_DESIGNER_RANKING;
  const averagePerApproval =
    summary.approvedStyleBoxes > 0
      ? Math.round(summary.totalSc / summary.approvedStyleBoxes)
      : 0;
  const stats = [
    {
      label: 'Approved StyleBoxes',
      value: String(summary.approvedStyleBoxes),
    },
    { label: 'Six-week gain', value: `+${growth.total} SC` },
    { label: 'Avg per approval', value: `${averagePerApproval} SC` },
  ];

  return (
    <DashboardCard
      span={5}
      eyebrow="Style Credits"
      title="Style credit growth"
      description="Cumulative Style Credits from evaluated StyleBoxes over the last six weeks."
      actions={<Badge variant="gold">{`${summary.totalSc} SC`}</Badge>}
      footer={
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Style Credits are awarded once per StyleBox, only after a passing
          evaluation.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className={STAT_TILE_CLASS}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <AreaChart
          labels={[...growth.labels]}
          series={[
            {
              id: 'style-credits',
              name: 'Style Credits',
              values: [...growth.values],
              tone: 'accent',
            },
          ]}
          ariaLabel="Cumulative Style Credits from evaluated StyleBoxes over the last six weeks"
          valueSuffix=" SC"
          heightClassName="h-36"
        />
      </div>
    </DashboardCard>
  );
}

/** Row 4 (left): evaluated StyleBox scores against passing thresholds. */
export function CreativePerformancePanel() {
  const performance = STUDIO_CREATIVE_PERFORMANCE;
  const passingSummary = STYLEBOX_DIFFICULTY_ORDER.map(
    (difficulty) => `${difficulty} ${STYLEBOX_PASSING_SCORES[difficulty]}%`,
  ).join(' · ');
  const stats = [
    { label: 'Average score', value: `${performance.averageScore}%` },
    {
      label: 'Passing rate',
      value: `${performance.passingRate}%`,
      hint: `${performance.approvedCount} of ${performance.totalAttempts} attempts`,
    },
    { label: 'Top score', value: `${performance.topScore}%` },
  ];

  return (
    <DashboardCard
      span={5}
      eyebrow="Creative performance"
      title="StyleBox evaluation scores"
      description="Evaluated StyleBox scores against each brief's passing score."
      footer={
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Passing thresholds: {passingSummary}. Failed attempts earn 0 SC and
          can be resubmitted.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className={STAT_TILE_CLASS}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-foreground">
                {stat.value}
              </p>
              {stat.hint ? (
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {stat.hint}
                </p>
              ) : null}
            </div>
          ))}
        </div>
        <BarChart
          labels={[...performance.labels]}
          series={[
            {
              id: 'stylebox-scores',
              name: 'Score',
              values: [...performance.scores],
              tone: 'accent',
            },
          ]}
          maxValue={100}
          valueSuffix="%"
          ariaLabel="Evaluated StyleBox scores against a 100% scale"
          heightClassName="h-36"
        />
      </div>
    </DashboardCard>
  );
}

/** Row 4 (right): daily creative activity heatmap with range control. */
export function ActivityHeatmapPanel() {
  const [range, setRange] = useState<string>('12w');
  const columns = getMeActivityColumns(range);
  const cells = columns.flatMap((column) => column.cells);
  const totalSessions = cells.reduce((sum, cell) => sum + cell.value, 0);
  const activeDays = cells.filter((cell) => cell.value > 0).length;
  const peak = cells.reduce(
    (best, cell) => (cell.value > best.value ? cell : best),
    cells[0] ?? { id: 'empty', label: 'No activity', value: 0 },
  );
  const stats = [
    { label: 'Creative sessions', value: totalSessions.toLocaleString() },
    { label: 'Active days', value: `${activeDays} of ${cells.length}` },
    { label: 'Peak day', value: `${peak.value}`, hint: peak.label },
  ];

  return (
    <DashboardCard
      span={7}
      eyebrow="Creative rhythm"
      title="Activity heatmap"
      description="Creative sessions logged day by day across your studio work."
      actions={
        <DateRangeFilter
          options={ME_ACTIVITY_RANGES}
          value={range}
          onChange={setRange}
          ariaLabel="Dashboard activity heatmap date range"
        />
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className={STAT_TILE_CLASS}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-foreground">
                {stat.value}
              </p>
              {stat.hint ? (
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                  {stat.hint}
                </p>
              ) : null}
            </div>
          ))}
        </div>
        <Heatmap
          columns={columns}
          ariaLabel="Creative sessions per day over the selected period"
          unitLabel="sessions"
        />
      </div>
    </DashboardCard>
  );
}

/** Row 5 (left): portfolio totals and top performing designs. */
export function PortfolioHighlightsPanel() {
  const projects = usePortfolioStore((state) => state.projects);
  const insights = useMemo(() => buildPortfolioInsights(projects), [projects]);
  const topDesigns = insights.topDesigns.slice(0, 3);
  const stats = [
    {
      label: 'Total Designs',
      value: insights.totalDesigns.toLocaleString(),
      hint: 'All uploaded designs',
    },
    {
      label: 'Published Designs',
      value: insights.publishedDesigns.toLocaleString(),
      hint: 'Approved & public',
    },
    {
      label: 'Portfolio Views',
      value: insights.views.toLocaleString(),
      hint: (
        <>
          <span className="font-medium text-success-text">
            {insights.viewsDelta}
          </span>{' '}
          last 30 days
        </>
      ),
    },
    {
      label: 'Design Appreciation',
      value: insights.loves.toLocaleString(),
      hint: `loves · ${insights.engagementRate}% engagement`,
    },
  ];

  return (
    <DashboardCard
      span={7}
      eyebrow="Portfolio insights"
      title="Portfolio highlights"
      description="Understand how your creative work is performing."
      actions={
        <Link to="/portfolio/insights" className={LINK_ACTION_CLASS}>
          View Portfolio Analytics
        </Link>
      }
    >
      <div className="flex flex-col gap-3.5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-button border border-border bg-background/60 p-3"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-1 font-sans text-lg font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {stat.hint}
              </p>
            </div>
          ))}
        </div>
        <section aria-labelledby="portfolio-highlights-top-title">
          <h3
            id="portfolio-highlights-top-title"
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            Top Performing Design
          </h3>
          {topDesigns.length === 0 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Publish a design to see your top performing work.
            </p>
          ) : (
            <ul className="mt-2 grid gap-2 sm:grid-cols-3">
              {topDesigns.map((design) => {
                const thumb = getBrandImagery(design.id);
                return (
                  <li key={design.id} className="min-w-0">
                    <Link
                      to={`/portfolio/designs/${design.id}`}
                      className="group flex h-full flex-col gap-1.5 rounded-button border border-border bg-background/60 p-2.5 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-button border border-border bg-muted">
                        <img
                          src={thumb.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="img-zoom absolute inset-0 size-full object-cover"
                        />
                      </span>
                      <span className="block truncate text-xs font-medium text-foreground">
                        {design.title}
                      </span>
                      <span className="block truncate text-[10px] text-muted-foreground">
                        {design.category}
                      </span>
                      <span className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted-foreground">
                        <span>
                          <span className="font-medium text-foreground">
                            {design.views.toLocaleString()}
                          </span>{' '}
                          views
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <span className="font-medium text-foreground">
                            {design.loves.toLocaleString()}
                          </span>{' '}
                          loves
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </DashboardCard>
  );
}

/** Row 5 (right): upcoming creative deadlines with drawer previews. */
export function UpcomingDeadlinesPanel() {
  const openStudioDetail = useStudioDetailDrawer();

  return (
    <DashboardCard
      span={5}
      eyebrow="Schedule"
      title="Upcoming deadlines"
      description="Reviews and milestones due next."
      actions={<Badge variant="warning">{STUDIO_DEADLINES.length} due</Badge>}
      bodyClassName="flex flex-col"
      footer={
        <Link to="/creative/projects" className={LINK_ACTION_CLASS}>
          View project timelines
        </Link>
      }
    >
      <ul className="flex flex-1 flex-col gap-2">
        {STUDIO_DEADLINES.map((deadline) => (
          <li key={deadline.id} className="flex-1">
            <button
              type="button"
              onClick={() =>
                openStudioDetail(deadline.drawer, {
                  href: '/creative/projects',
                  footerLabel: 'Open project',
                })
              }
              aria-label={`Open deadline ${deadline.title}`}
              className="flex h-full w-full items-start gap-3 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'flex w-14 shrink-0 flex-col items-center rounded-button px-2 py-1.5 text-center',
                  SOFT_TONE[deadline.tone],
                )}
              >
                <span className="text-xs font-semibold">{deadline.date}</span>
                <span className="text-[10px]">{deadline.relative}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">
                  {deadline.title}
                </span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">
                  {deadline.project}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {deadline.description}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Row 6 (left): recommended StyleBoxes with reward bands and passing scores. */
export function RecommendedStyleBoxesPanel() {
  const openStudioDetail = useStudioDetailDrawer();
  const boxes = STUDIO_RECOMMENDED_STYLEBOXES;

  return (
    <DashboardCard
      span={7}
      eyebrow="StyleBoxes"
      title="Recommended StyleBoxes"
      description="Briefs matched to your disciplines and current momentum."
      actions={
        <Link to="/creative/styleboxes" className={LINK_ACTION_CLASS}>
          Explore StyleBoxes
        </Link>
      }
    >
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {boxes.map((box) => (
          <li key={box.id} className="min-w-0">
            <button
              type="button"
              onClick={() =>
                openStudioDetail(box.drawer, {
                  href: '/creative/styleboxes',
                  footerLabel: 'Open StyleBoxes',
                })
              }
              aria-label={`Open details for ${box.title}`}
              className="flex h-full w-full flex-col gap-2 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-foreground">
                    {box.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">
                    {box.category} · Due {box.deadline}
                  </span>
                </span>
                <Badge variant={STYLEBOX_DIFFICULTY_BADGE[box.difficulty]}>
                  {box.difficulty}
                </Badge>
              </span>
              <span className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                {box.brief}
              </span>
              <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                <span>
                  <span className="font-medium text-foreground">
                    {box.credits}
                  </span>{' '}
                  reward band
                </span>
                <span>
                  Pass ≥{' '}
                  <span className="font-medium text-foreground">
                    {box.passingScore}%
                  </span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-link">
                Open brief
                <ArrowUpRight aria-hidden="true" className="size-3" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Row 6 (right): recent workspace activity. */
export function RecentActivityPanel() {
  const activities = STUDIO_RECENT_ACTIVITIES.slice(0, 4);

  return (
    <DashboardCard
      span={5}
      eyebrow="Activity"
      title="Recent activity"
      description="Latest updates across your workspace, portfolio and earnings."
      actions={
        <Link to="/notifications" className={LINK_ACTION_CLASS}>
          View notifications
        </Link>
      }
    >
      <ol className="flex flex-col">
        {activities.map((activity, index) => {
          const Icon = ACTIVITY_ICONS[activity.kind];
          const isLast = index === activities.length - 1;
          return (
            <li
              key={activity.id}
              className="relative flex gap-3 pb-3.5 last:pb-0"
            >
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-9 bottom-0 w-px -translate-x-1/2 bg-border"
                />
              ) : null}
              <IconMedallion
                icon={Icon}
                tone={ACTIVITY_TONES[activity.tone]}
                size="sm"
                className="size-8"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="min-w-0 text-sm font-medium text-foreground">
                    {activity.title}
                  </span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {activity.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {activity.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </DashboardCard>
  );
}

/** Row 7: professional opportunities matched to the designer profile. */
export function ProfessionalOpportunitiesPanel() {
  const [savedIds, setSavedIds] = useState<readonly string[]>([]);
  const openStudioDetail = useStudioDetailDrawer();

  const toggleSaved = (id: string) => {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <DashboardCard
      span={12}
      eyebrow="Career"
      title="Professional opportunities"
      description="Brand briefs matched to your disciplines, portfolio and availability."
      actions={
        <Link to="/opportunities" className={LINK_ACTION_CLASS}>
          Browse all
        </Link>
      }
    >
      <ul className="grid gap-3 md:grid-cols-3">
        {STUDIO_OPPORTUNITIES_RECOMMENDED.map((opportunity) => {
          const saved = savedIds.includes(opportunity.id);
          return (
            <li
              key={opportunity.id}
              className="flex h-full min-w-0 flex-col gap-2.5 rounded-button border border-border bg-background/60 p-4 transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">{opportunity.matchScore}% match</Badge>
                <Badge variant="muted">
                  {STUDIO_OPPORTUNITY_TYPE_LABELS[opportunity.type]}
                </Badge>
                <Button
                  type="button"
                  size="sm"
                  variant={saved ? 'secondary' : 'ghost'}
                  aria-pressed={saved}
                  aria-label={
                    saved
                      ? `Remove ${opportunity.title} from saved opportunities`
                      : `Save ${opportunity.title}`
                  }
                  onClick={() => toggleSaved(opportunity.id)}
                  className="ml-auto shrink-0"
                >
                  <Bookmark
                    aria-hidden="true"
                    className={cn(
                      'size-3.5',
                      saved && 'fill-current text-gold-text',
                    )}
                  />
                  {saved ? 'Saved' : 'Save'}
                </Button>
              </div>
              <div className="min-w-0">
                <h3 className="font-sans text-sm font-semibold text-foreground">
                  {opportunity.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {opportunity.brand} · {opportunity.location}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {opportunity.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {opportunity.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Wallet aria-hidden="true" className="size-3.5" />
                    {opportunity.budget}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarClock aria-hidden="true" className="size-3.5" />
                    Apply by {opportunity.deadline}
                  </span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  aria-label={`View brief for ${opportunity.title}`}
                  onClick={() =>
                    openStudioDetail(opportunity.drawer, {
                      href: '/opportunities',
                      footerLabel: 'Open Opportunities',
                    })
                  }
                >
                  View brief
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}
