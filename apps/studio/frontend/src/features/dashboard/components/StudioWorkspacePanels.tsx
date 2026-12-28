import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  Boxes,
  CalendarClock,
  CircleCheck,
  CircleDashed,
  Clock,
  FolderKanban,
  Layers,
  MapPin,
  Palette,
  Shirt,
  Sparkles,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  EmptyState,
  Link,
  MetricCard,
  ProgressIndicator,
  Tabs,
  buttonVariants,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import { DESIGNER } from '../../../components/navigation/data';
import {
  STUDIO_DASHBOARD_METRICS,
  STUDIO_DEADLINES,
  STUDIO_FEATURED_STYLEBOX,
  STUDIO_OPPORTUNITIES_RECOMMENDED,
  STUDIO_OPPORTUNITY_TYPE_LABELS,
  STUDIO_RECENT_PORTFOLIO,
  STUDIO_WELCOME,
  STUDIO_WORK_ITEMS,
  STUDIO_WORK_KIND_LABELS,
  type StudioMetricId,
  type StudioOpportunityType,
  type StudioWorkKind,
} from '../../../data/dashboard';
import { ServiceStatusCard } from '../../health/components/ServiceStatusCard';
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

const METRIC_ICONS: Record<StudioMetricId, LucideIcon> = {
  styleboxes: Boxes,
  portfolio: Palette,
  projects: FolderKanban,
  earnings: Wallet,
};

const WORK_KIND_ICONS: Record<StudioWorkKind, LucideIcon> = {
  stylebox: Layers,
  design: Shirt,
  project: FolderKanban,
};

const WORK_KIND_TONES: Record<StudioWorkKind, DashboardTone> = {
  stylebox: 'accent',
  design: 'info',
  project: 'primary',
};

const WORK_TABS: readonly { id: 'all' | StudioWorkKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'stylebox', label: 'StyleBoxes' },
  { id: 'design', label: 'Designs' },
  { id: 'project', label: 'Projects' },
];

const OPPORTUNITY_TABS: readonly {
  id: 'all' | StudioOpportunityType | 'saved';
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'open-call', label: 'Open calls' },
  { id: 'collaboration', label: 'Collaborations' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'saved', label: 'Saved' },
];

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

/** Row 1 — full-width welcome header with live API status. */
export function StudioWelcomePanel() {
  return (
    <DashboardCard span={12} className="overflow-hidden">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Adorzia Studio ·{' '}
              <span className="text-gold-text">Local development</span>
            </p>
            <Badge variant="muted">{DOMAIN.name} workspace</Badge>
          </div>
          <div>
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {STUDIO_WELCOME.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-foreground/80">
              {DOMAIN.tagline}
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {STUDIO_WELCOME.summary}
          </p>
          <div className="flex items-start gap-2.5 rounded-button border border-accent/30 bg-accent/10 px-3.5 py-2.5">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-gold-text"
            />
            <p className="text-xs leading-relaxed text-foreground">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                {STUDIO_WELCOME.focusLabel}
              </span>
              {STUDIO_WELCOME.focus}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {STUDIO_WELCOME.quickLinks.map((link, index) => (
              <Link
                key={link.id}
                to={link.href}
                className={buttonVariants({
                  variant: index === 0 ? 'primary' : 'secondary',
                  size: 'sm',
                })}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <BadgeCheck
                aria-hidden="true"
                className="size-3.5 text-gold-text"
              />
              {DESIGNER.verification.label}
            </span>
          </div>
        </div>
        <div className="min-w-0">
          <ServiceStatusCard />
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 2 (left) — featured StyleBox with fabric direction and progress. */
export function FeaturedStyleBoxPanel() {
  const openStudioDetail = useStudioDetailDrawer();
  const featured = STUDIO_FEATURED_STYLEBOX;

  return (
    <DashboardCard
      span={8}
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
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarClock aria-hidden="true" className="size-3.5" />
            Review window {featured.reviewWindow}
          </span>
          <Link to="/creative/styleboxes" className={LINK_ACTION_CLASS}>
            All StyleBoxes
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {featured.description}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <dl className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Looks
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                {featured.looks} total · {featured.signedOffLooks} signed off
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Collaborator
              </dt>
              <dd className="mt-0.5 font-medium text-foreground">
                {featured.collaborator}
              </dd>
            </div>
          </dl>
          <div className="flex flex-col gap-3 rounded-button border border-border bg-background/60 p-3.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Fabric &amp; finish direction
            </span>
            <div className="flex flex-wrap gap-3">
              {featured.swatches.map((swatch) => (
                <span
                  key={swatch.name}
                  className="inline-flex items-center gap-2 text-[11px] text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="size-5 rounded-full border border-border"
                    style={{ backgroundColor: swatch.swatch }}
                  />
                  {swatch.name}
                </span>
              ))}
            </div>
            <ProgressIndicator
              value={featured.progress}
              label="Look sign-off"
              valueLabel={featured.progressLabel}
              tone="accent"
              size="md"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              openStudioDetail(featured.drawer, {
                href: '/creative/styleboxes',
                footerLabel: 'Open StyleBoxes',
              })
            }
          >
            Open StyleBox
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Button>
          <span className="text-xs text-muted-foreground">
            Next review starts 05 Jan with {featured.collaborator}
          </span>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 2 (right) — designer level progress and availability control. */
export function DesignerProgressPanel() {
  const [available, setAvailable] = useState(
    DESIGNER.availability === 'available',
  );
  const remainingPoints =
    DESIGNER.level.nextLevelPoints - DESIGNER.level.points;

  return (
    <DashboardCard
      span={4}
      eyebrow="Designer progress"
      title="Professional identity"
      actions={<Badge variant="gold">{DESIGNER.level.title}</Badge>}
      footer={
        <Link to="/me" className={LINK_ACTION_CLASS}>
          View designer profile
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 font-sans text-sm font-semibold text-gold-text"
          >
            {DESIGNER.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {DESIGNER.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {DESIGNER.role} · {DESIGNER.studio}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="success">
            <BadgeCheck aria-hidden="true" className="size-3.5" />
            {DESIGNER.verification.label}
          </Badge>
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3.5" />
            {DESIGNER.location}
          </span>
        </div>
        <ProgressIndicator
          value={DESIGNER.level.progress}
          label={`${DESIGNER.level.tier} · ${DESIGNER.level.title}`}
          valueLabel={`${DESIGNER.level.points.toLocaleString()} / ${DESIGNER.level.nextLevelPoints.toLocaleString()} pts`}
          description={`${remainingPoints.toLocaleString()} points to ${DESIGNER.level.nextLevel}`}
          tone="accent"
          size="md"
        />
        <div className="rounded-button border border-border bg-background/60 p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground">
                {available ? DESIGNER.availabilityLabel : 'Booking only'}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {available
                  ? `${DESIGNER.openSlots} open commission slots`
                  : 'New commission requests paused'}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant={available ? 'secondary' : 'ghost'}
              aria-pressed={available}
              onClick={() => setAvailable((current) => !current)}
              className="shrink-0"
            >
              {available ? (
                <CircleCheck aria-hidden="true" className="size-3.5" />
              ) : (
                <CircleDashed aria-hidden="true" className="size-3.5" />
              )}
              {available ? 'Available' : 'Paused'}
            </Button>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 3 — four workspace KPI cards. */
export function StudioMetricsRow() {
  return (
    <>
      {STUDIO_DASHBOARD_METRICS.map((metric) => {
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

/** Row 4 (left) — filterable list of in-flight work. */
export function ContinueWorkingPanel() {
  const [filter, setFilter] = useState<'all' | StudioWorkKind>('all');
  const openStudioDetail = useStudioDetailDrawer();

  const visibleItems =
    filter === 'all'
      ? STUDIO_WORK_ITEMS
      : STUDIO_WORK_ITEMS.filter((item) => item.kind === filter);

  const tabs = WORK_TABS.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? STUDIO_WORK_ITEMS.length
        : STUDIO_WORK_ITEMS.filter((item) => item.kind === tab.id).length,
  }));

  return (
    <DashboardCard
      span={8}
      eyebrow="Workspace"
      title="Continue working"
      description="Pick up recent StyleBoxes, designs and brand projects."
      actions={
        <Link to="/creative/styleboxes" className={LINK_ACTION_CLASS}>
          Open workspace
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter work by type"
          value={filter}
          onChange={(value) => setFilter(value as 'all' | StudioWorkKind)}
          items={tabs}
        />
        {visibleItems.length === 0 ? (
          <EmptyState
            compact
            title="No work items in this view"
            description="Switch filters or start a new StyleBox to see active work here."
            icon={<Layers className="size-4" />}
          />
        ) : (
          <ul className="flex flex-col gap-2">
            {visibleItems.map((item) => {
              const Icon = WORK_KIND_ICONS[item.kind];
              const tone = WORK_KIND_TONES[item.kind];
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-3 rounded-button border border-border bg-background/60 p-3 transition-colors hover:border-accent/40 sm:flex-row sm:items-center"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-flex size-10 shrink-0 items-center justify-center rounded-button',
                      SOFT_TONE[tone],
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {STUDIO_WORK_KIND_LABELS[item.kind]}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {item.subtitle}
                    </p>
                    <ProgressIndicator
                      className="mt-2 max-w-md"
                      value={item.progress}
                      ariaLabel={`${item.title} progress`}
                      valueLabel={item.progressLabel}
                      tone={tone}
                    />
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock aria-hidden="true" className="size-3" />
                        {item.lastEdited}
                      </span>
                      <span className="font-medium text-foreground/80">
                        {item.nextAction}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      aria-label={`Continue working on ${item.title}`}
                      onClick={() =>
                        openStudioDetail(item.drawer, {
                          href: item.href,
                          footerLabel: 'Continue in workspace',
                        })
                      }
                    >
                      Continue
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Button>
                    <Link
                      to={item.href}
                      className="text-[11px] text-muted-foreground hover:text-link"
                    >
                      {STUDIO_WORK_KIND_LABELS[item.kind]} workspace
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Row 4 (right) — upcoming creative deadlines. */
export function UpcomingDeadlinesPanel() {
  const openStudioDetail = useStudioDetailDrawer();

  return (
    <DashboardCard
      span={4}
      eyebrow="Schedule"
      title="Upcoming deadlines"
      description="Reviews and milestones due next."
      actions={<Badge variant="warning">{STUDIO_DEADLINES.length} due</Badge>}
      footer={
        <Link to="/creative/projects" className={LINK_ACTION_CLASS}>
          View project timelines
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <ul className="flex flex-col gap-2">
        {STUDIO_DEADLINES.map((deadline) => (
          <li key={deadline.id}>
            <button
              type="button"
              onClick={() =>
                openStudioDetail(deadline.drawer, {
                  href: '/creative/projects',
                  footerLabel: 'Open project',
                })
              }
              aria-label={`Open deadline ${deadline.title}`}
              className="flex w-full items-start gap-3 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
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

/** Row 5 (left) — filterable recommendations with simulated save state. */
export function RecommendedOpportunitiesPanel() {
  const [filter, setFilter] = useState<
    'all' | StudioOpportunityType | 'saved'
  >('all');
  const [savedIds, setSavedIds] = useState<readonly string[]>([]);
  const openStudioDetail = useStudioDetailDrawer();

  const toggleSaved = (id: string) => {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const visibleItems = STUDIO_OPPORTUNITIES_RECOMMENDED.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'saved') return savedIds.includes(item.id);
    return item.type === filter;
  });

  const tabs = OPPORTUNITY_TABS.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? STUDIO_OPPORTUNITIES_RECOMMENDED.length
        : tab.id === 'saved'
          ? savedIds.length
          : STUDIO_OPPORTUNITIES_RECOMMENDED.filter(
              (item) => item.type === tab.id,
            ).length,
  }));

  return (
    <DashboardCard
      span={8}
      eyebrow="Career"
      title="Recommended opportunities"
      description="Briefs matched to your disciplines, portfolio and availability."
      actions={
        <Link to="/opportunities" className={LINK_ACTION_CLASS}>
          Browse all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter recommended opportunities"
          value={filter}
          onChange={(value) =>
            setFilter(value as 'all' | StudioOpportunityType | 'saved')
          }
          items={tabs}
        />
        {visibleItems.length === 0 ? (
          <EmptyState
            compact
            title={
              filter === 'saved'
                ? 'No saved opportunities'
                : 'No opportunities in this view'
            }
            description={
              filter === 'saved'
                ? 'Save standout briefs with the bookmark action to keep them here.'
                : 'Try another category or check back for new brand briefs.'
            }
            icon={<Bookmark className="size-4" />}
          />
        ) : (
          <ul className="flex flex-col gap-2.5">
            {visibleItems.map((opportunity) => {
              const saved = savedIds.includes(opportunity.id);
              return (
                <li
                  key={opportunity.id}
                  className="rounded-button border border-border bg-background/60 p-3.5 transition-colors hover:border-accent/40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">
                          {opportunity.matchScore}% match
                        </Badge>
                        <Badge variant="muted">
                          {STUDIO_OPPORTUNITY_TYPE_LABELS[opportunity.type]}
                        </Badge>
                        <span className="text-[11px] text-muted-foreground">
                          Closes {opportunity.deadline}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-sans text-sm font-semibold text-foreground">
                        {opportunity.title}
                      </h3>
                      <p className="text-[11px] text-muted-foreground">
                        {opportunity.brand} · {opportunity.location}
                      </p>
                    </div>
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
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {opportunity.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Wallet aria-hidden="true" className="size-3.5" />
                        {opportunity.budget}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin aria-hidden="true" className="size-3.5" />
                        {opportunity.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarClock
                          aria-hidden="true"
                          className="size-3.5"
                        />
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
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {opportunity.tags.map((tag) => (
                      <Badge key={tag} variant="muted">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Row 5 (right) — recent portfolio pieces and engagement. */
export function RecentPortfolioPanel() {
  const openStudioDetail = useStudioDetailDrawer();

  return (
    <DashboardCard
      span={4}
      eyebrow="Portfolio"
      title="Recent portfolio"
      description="Latest public pieces and engagement."
      actions={
        <Link to="/me/portfolio" className={LINK_ACTION_CLASS}>
          View all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <Link to="/insights" className={LINK_ACTION_CLASS}>
          Open portfolio insights
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {STUDIO_RECENT_PORTFOLIO.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() =>
                openStudioDetail(item.drawer, {
                  href: '/me/portfolio',
                  footerLabel: 'Open Portfolio',
                })
              }
              aria-label={`Open portfolio piece ${item.title}`}
              className="flex w-full items-center gap-3 rounded-button border border-border bg-background/60 p-2.5 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex size-12 shrink-0 items-center justify-center rounded-button border border-border',
                  SOFT_TONE[item.tone],
                )}
              >
                <Shirt className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-foreground">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[10px] text-muted-foreground">
                    {item.updated}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                  {item.category} · {item.status}
                </span>
                <span className="mt-1 block text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {item.views.toLocaleString()}
                  </span>{' '}
                  views ·{' '}
                  <span className="font-medium text-foreground">
                    {item.saves}
                  </span>{' '}
                  saves
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}
