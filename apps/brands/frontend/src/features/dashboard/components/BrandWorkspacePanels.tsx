import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  ClipboardList,
  Clock,
  FolderKanban,
  Inbox,
  MapPin,
  Sparkles,
  Star,
  UserCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  ActivityFeed,
  Badge,
  Button,
  DashboardCard,
  DataTable,
  EmptyState,
  Link,
  MetricCard,
  ProgressIndicator,
  Tabs,
  buttonVariants,
  cn,
  type DashboardTone,
  type DataTableColumn,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import {
  ACTIVE_BRAND_PROJECTS,
  BRAND_APPLICATION_COUNTS,
  BRAND_COMMERCIAL_STYLEBOXES,
  BRAND_DASHBOARD_METRICS,
  BRAND_MILESTONES,
  BRAND_RECOMMENDED_DESIGNERS,
  BRAND_RECENT_ACTIVITY,
  BRAND_STYLEBOX_STATUS_LABELS,
  BRAND_STYLEBOX_STATUS_TONES,
  BRAND_WELCOME,
  brandStyleBoxDrawerRecord,
  milestoneDrawerRecord,
  type BrandActivityKind,
  type BrandMetricId,
} from '../../../data/dashboard';
import {
  APPLICATION_STAGE_LABELS,
  BRAND_APPLICATIONS,
  BRAND_TALENT,
  PROJECT_STAGE_LABELS,
  PROJECT_STATUS_LABELS,
  TALENT_AVAILABILITY_LABELS,
  applicationDrawerRecord,
  projectDrawerRecord,
  talentDrawerRecord,
  type ApplicationStage,
  type BrandApplication,
  type BrandProject,
  type ProjectStatus,
  type TalentAvailability,
} from '../../../data/mock';
import { useBrandDetailDrawer } from '../../../hooks/useBrandDetailDrawer';
import { ServiceStatusCard } from '../../health/components/ServiceStatusCard';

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

const METRIC_ICONS: Record<BrandMetricId, LucideIcon> = {
  'active-projects': FolderKanban,
  'open-opportunities': Briefcase,
  applications: Inbox,
  'active-designers': UsersRound,
};

const PROJECT_STATUS_BADGE: Record<
  ProjectStatus,
  'success' | 'danger' | 'warning'
> = {
  'on-track': 'success',
  'at-risk': 'danger',
  'in-review': 'warning',
};

const PROJECT_PROGRESS_TONE: Record<ProjectStatus, DashboardTone> = {
  'on-track': 'success',
  'at-risk': 'danger',
  'in-review': 'warning',
};

const TALENT_AVAILABILITY_BADGE: Record<
  TalentAvailability,
  'success' | 'warning' | 'muted'
> = {
  available: 'success',
  busy: 'warning',
  away: 'muted',
};

const APPLICATION_STAGE_BADGE: Record<
  ApplicationStage,
  'muted' | 'info' | 'gold' | 'warning' | 'success'
> = {
  applied: 'muted',
  screening: 'info',
  shortlisted: 'gold',
  interview: 'warning',
  offer: 'success',
};

const APPLICATION_STAGES: readonly ApplicationStage[] = [
  'applied',
  'screening',
  'shortlisted',
  'interview',
  'offer',
];

const ACTIVITY_ICONS: Record<BrandActivityKind, LucideIcon> = {
  application: Inbox,
  project: FolderKanban,
  brief: ClipboardList,
  talent: UserCheck,
};

type DesignerFilter = 'all' | 'available' | 'verified' | 'top-rated';
type ProjectFilter = 'all' | ProjectStatus;

const DESIGNER_TABS: readonly { id: DesignerFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'available', label: 'Available now' },
  { id: 'verified', label: 'Verified' },
  { id: 'top-rated', label: 'Top rated' },
];

const PROJECT_TABS: readonly { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'on-track', label: 'On track' },
  { id: 'in-review', label: 'In review' },
  { id: 'at-risk', label: 'At risk' },
];

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

function initialsFor(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Row 1 — full-width brand welcome header with live API status. */
export function BrandWelcomePanel() {
  return (
    <DashboardCard span={12} className="overflow-hidden">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Adorzia Brands ·{' '}
              <span className="text-gold-text">Local development</span>
            </p>
            <Badge variant="muted">{DOMAIN.name} workspace</Badge>
            <Badge variant="gold">{BRAND_WELCOME.workspaceName}</Badge>
          </div>
          <div>
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {BRAND_WELCOME.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-foreground/80">
              {DOMAIN.tagline}
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {BRAND_WELCOME.summary}
          </p>
          <div className="flex items-start gap-2.5 rounded-button border border-accent/30 bg-accent/10 px-3.5 py-2.5">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-gold-text"
            />
            <p className="text-xs leading-relaxed text-foreground">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                {BRAND_WELCOME.focusLabel}
              </span>
              {BRAND_WELCOME.focus}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {BRAND_WELCOME.quickLinks.map((link, index) => (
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
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="inline-flex size-7 items-center justify-center rounded-full bg-accent/15 text-[10px] font-semibold text-gold-text"
              >
                {BRAND_WELCOME.leadInitials}
              </span>
              {BRAND_WELCOME.leadName} · {BRAND_WELCOME.leadRole}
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

/** Row 2 — four business workspace KPI cards. */
export function BrandMetricsRow() {
  return (
    <>
      {BRAND_DASHBOARD_METRICS.map((metric) => {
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

/** Row 3 (left) — filterable designer recommendations with shortlist state. */
export function RecommendedDesignersPanel() {
  const [filter, setFilter] = useState<DesignerFilter>('all');
  const [shortlistedIds, setShortlistedIds] = useState<readonly string[]>([]);
  const openDetail = useBrandDetailDrawer();

  const toggleShortlist = (id: string) => {
    setShortlistedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const visibleDesigners = BRAND_RECOMMENDED_DESIGNERS.filter(
    ({ profile }) => {
      if (filter === 'all') return true;
      if (filter === 'available') return profile.availability === 'available';
      if (filter === 'verified') return profile.verified;
      return profile.rating >= 4.8;
    },
  );

  const tabs = DESIGNER_TABS.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? BRAND_RECOMMENDED_DESIGNERS.length
        : BRAND_RECOMMENDED_DESIGNERS.filter(({ profile }) => {
            if (tab.id === 'available') {
              return profile.availability === 'available';
            }
            if (tab.id === 'verified') return profile.verified;
            return profile.rating >= 4.8;
          }).length,
  }));

  return (
    <DashboardCard
      span={8}
      eyebrow="Talent discovery"
      title="Recommended designers"
      description="Designers matched to active briefs and capsule direction."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="muted">{shortlistedIds.length} shortlisted</Badge>
          <Link to="/talent/profiles" className={LINK_ACTION_CLASS}>
            All designers
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter recommended designers"
          value={filter}
          onChange={(value) => setFilter(value as DesignerFilter)}
          items={tabs}
        />
        {visibleDesigners.length === 0 ? (
          <EmptyState
            compact
            title="No designers match this view"
            description="Try another talent filter or browse the full designer directory."
            icon={<UsersRound className="size-4" />}
          />
        ) : (
          <ul className="grid gap-2.5 xl:grid-cols-2">
            {visibleDesigners.map(({ profile, matchScore, matchReason }) => {
              const shortlisted = shortlistedIds.includes(profile.id);
              return (
                <li
                  key={profile.id}
                  className="flex flex-col gap-3 rounded-button border border-border bg-background/60 p-3 transition-colors hover:border-accent/40"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
                    >
                      {profile.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {profile.name}
                        </p>
                        {profile.verified ? (
                          <BadgeCheck
                            aria-label="Verified designer"
                            className="size-3.5 shrink-0 text-gold-text"
                          />
                        ) : null}
                      </div>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {profile.role} · {profile.studio}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <MapPin aria-hidden="true" className="size-3" />
                        {profile.location}
                      </p>
                    </div>
                    <Badge
                      variant={TALENT_AVAILABILITY_BADGE[profile.availability]}
                    >
                      {TALENT_AVAILABILITY_LABELS[profile.availability]}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {profile.bio}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1 text-gold-text">
                      <Star
                        aria-hidden="true"
                        className="size-3 fill-current"
                      />
                      {profile.rating.toFixed(1)}
                    </span>
                    <span>{profile.projectsCompleted} projects</span>
                    <span>{profile.dayRate}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {profile.disciplines.map((discipline) => (
                      <Badge key={discipline} variant="muted">
                        {discipline}
                      </Badge>
                    ))}
                    <Badge variant="gold">{matchScore}% match</Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {matchReason}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      aria-label={`Open designer profile for ${profile.name}`}
                      onClick={() => openDetail(talentDrawerRecord(profile))}
                    >
                      View profile
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={shortlisted ? 'primary' : 'ghost'}
                      aria-pressed={shortlisted}
                      aria-label={
                        shortlisted
                          ? `Remove ${profile.name} from shortlist`
                          : `Shortlist ${profile.name}`
                      }
                      onClick={() => toggleShortlist(profile.id)}
                    >
                      {shortlisted ? 'Shortlisted' : 'Shortlist'}
                    </Button>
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

/** Row 3 (right) — upcoming project milestones. */
export function UpcomingMilestonesPanel() {
  const openDetail = useBrandDetailDrawer();

  return (
    <DashboardCard
      span={4}
      eyebrow="Schedule"
      title="Upcoming milestones"
      description="Project reviews and handoffs due next."
      actions={<Badge variant="warning">{BRAND_MILESTONES.length} due</Badge>}
      footer={
        <Link to="/projects/board" className={LINK_ACTION_CLASS}>
          Open project board
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <ol className="flex flex-col gap-2">
        {BRAND_MILESTONES.map((milestone) => (
          <li key={milestone.id}>
            <button
              type="button"
              onClick={() => openDetail(milestoneDrawerRecord(milestone))}
              aria-label={`Open milestone ${milestone.title}`}
              className="flex w-full items-start gap-3 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  'flex w-14 shrink-0 flex-col items-center rounded-button px-2 py-1.5 text-center',
                  SOFT_TONE[milestone.tone],
                )}
              >
                <span className="text-xs font-semibold">{milestone.date}</span>
                <span className="text-[10px]">{milestone.relative}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">
                  {milestone.title}
                </span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">
                  {milestone.projectName}
                </span>
                <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
                  {milestone.description}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </DashboardCard>
  );
}

/** Row 4 (left) — filterable list of non-launched brand projects. */
export function ActiveCreativeProjectsPanel() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const openDetail = useBrandDetailDrawer();

  const visibleProjects =
    filter === 'all'
      ? ACTIVE_BRAND_PROJECTS
      : ACTIVE_BRAND_PROJECTS.filter((project) => project.status === filter);

  const tabs = PROJECT_TABS.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? ACTIVE_BRAND_PROJECTS.length
        : ACTIVE_BRAND_PROJECTS.filter(
            (project) => project.status === tab.id,
          ).length,
  }));

  return (
    <DashboardCard
      span={7}
      eyebrow="Projects"
      title="Active creative projects"
      description="Brief-to-production workstreams across the brand."
      actions={
        <Link to="/projects/board" className={LINK_ACTION_CLASS}>
          Project board
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter active projects by status"
          value={filter}
          onChange={(value) => setFilter(value as ProjectFilter)}
          items={tabs}
        />
        {visibleProjects.length === 0 ? (
          <EmptyState
            compact
            title="No projects in this view"
            description="Switch status filters or open the project board to review all workstreams."
            icon={<FolderKanban className="size-4" />}
          />
        ) : (
          <ul className="flex flex-col gap-2">
            {visibleProjects.map((project) => (
              <ActiveProjectRow
                key={project.id}
                project={project}
                onInspect={() => openDetail(projectDrawerRecord(project))}
              />
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

function ActiveProjectRow({
  project,
  onInspect,
}: {
  project: BrandProject;
  onInspect: () => void;
}) {
  return (
    <li className="rounded-button border border-border bg-background/60 p-3.5 transition-colors hover:border-accent/40">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-sans text-sm font-semibold text-foreground">
              {project.name}
            </h3>
            <Badge variant={PROJECT_STATUS_BADGE[project.status]}>
              {PROJECT_STATUS_LABELS[project.status]}
            </Badge>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {project.category} · {PROJECT_STAGE_LABELS[project.stage]} · Lead{' '}
            {project.lead}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          <Clock aria-hidden="true" className="size-3" />
          Due {project.dueDate}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <ProgressIndicator
          className="min-w-0 flex-1"
          value={project.progress}
          label={`${PROJECT_STAGE_LABELS[project.stage]} progress`}
          valueLabel={`${project.progress}%`}
          tone={PROJECT_PROGRESS_TONE[project.status]}
        />
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-[11px] text-muted-foreground">
            {project.budget}
          </span>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            aria-label={`Inspect project ${project.name}`}
            onClick={onInspect}
          >
            Inspect
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Button>
        </div>
      </div>
    </li>
  );
}

/** Row 4 (right) — commercial StyleBox storyboards. */
export function CommercialStyleBoxesPanel() {
  const openDetail = useBrandDetailDrawer();

  return (
    <DashboardCard
      span={5}
      eyebrow="Commercial StyleBoxes"
      title="Licensed collection storyboards"
      description="Commercial StyleBoxes tied to active brand projects."
      actions={
        <Link to="/projects" className={LINK_ACTION_CLASS}>
          View projects
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      {BRAND_COMMERCIAL_STYLEBOXES.length === 0 ? (
        <EmptyState
          compact
          title="No commercial StyleBoxes yet"
          description="Licensed collection storyboards will appear here once shared by a studio."
          icon={<Briefcase className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {BRAND_COMMERCIAL_STYLEBOXES.map((styleBox) => (
            <li
              key={styleBox.id}
              className="rounded-button border border-border bg-background/60 p-3 transition-colors hover:border-accent/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {styleBox.title}
                    </p>
                    <Badge
                      variant={
                        BADGE_VARIANT[
                          BRAND_STYLEBOX_STATUS_TONES[styleBox.status]
                        ]
                      }
                    >
                      {BRAND_STYLEBOX_STATUS_LABELS[styleBox.status]}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {styleBox.season} · {styleBox.looks} looks ·{' '}
                    {styleBox.category}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Inspect StyleBox ${styleBox.title}`}
                  onClick={() =>
                    openDetail(brandStyleBoxDrawerRecord(styleBox))
                  }
                >
                  Inspect
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {styleBox.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Briefcase aria-hidden="true" className="size-3" />
                  {styleBox.license}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock aria-hidden="true" className="size-3" />
                  Updated {styleBox.updated}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {styleBox.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Row 5 (left) — filterable recent applications table. */
export function RecentApplicationsPanel() {
  const [stageFilter, setStageFilter] = useState<'all' | ApplicationStage>(
    'all',
  );
  const openDetail = useBrandDetailDrawer();

  const visibleApplications =
    stageFilter === 'all'
      ? BRAND_APPLICATIONS
      : BRAND_APPLICATIONS.filter(
          (application) => application.stage === stageFilter,
        );

  const tabs = [
    { id: 'all', label: 'All', badge: BRAND_APPLICATIONS.length },
    ...APPLICATION_STAGES.map((stage) => ({
      id: stage,
      label: APPLICATION_STAGE_LABELS[stage],
      badge: BRAND_APPLICATION_COUNTS[stage],
    })),
  ];

  const columns: readonly DataTableColumn<BrandApplication>[] = [
    {
      key: 'candidate',
      header: 'Candidate',
      render: (application) => {
        const profile = BRAND_TALENT.find(
          (talent) => talent.id === application.designerProfileId,
        );
        return (
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
            >
              {initialsFor(application.candidate)}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">
                {application.candidate}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {profile?.studio ?? 'Independent studio'}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'brief',
      header: 'Brief',
      render: (application) => (
        <span className="text-foreground">{application.brief}</span>
      ),
    },
    {
      key: 'stage',
      header: 'Stage',
      render: (application) => (
        <Badge variant={APPLICATION_STAGE_BADGE[application.stage]}>
          {APPLICATION_STAGE_LABELS[application.stage]}
        </Badge>
      ),
    },
    {
      key: 'fit',
      header: 'Fit',
      render: (application) => (
        <span className="font-medium text-foreground">{application.fit}%</span>
      ),
    },
    {
      key: 'applied',
      header: 'Applied',
      render: (application) => (
        <span className="text-muted-foreground">
          {application.appliedAt}
        </span>
      ),
    },
    {
      key: 'details',
      header: 'Details',
      align: 'right',
      render: (application) => (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={`Inspect application from ${application.candidate}`}
          onClick={() => openDetail(applicationDrawerRecord(application))}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <DashboardCard
      span={8}
      eyebrow="Recruitment"
      title="Recent applications"
      description="Incoming designer applications across open briefs."
      actions={
        <Link to="/recruitment/applications" className={LINK_ACTION_CLASS}>
          All applications
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter applications by stage"
          value={stageFilter}
          onChange={(value) => setStageFilter(value as 'all' | ApplicationStage)}
          items={tabs}
        />
        <DataTable
          columns={columns}
          rows={visibleApplications}
          getRowKey={(application) => application.id}
          ariaLabel="Recent brand applications"
          emptyState={
            <EmptyState
              compact
              title="No applications in this stage"
              description="Try another recruitment stage or check back for new applicants."
              icon={<Inbox className="size-4" />}
            />
          }
        />
      </div>
    </DashboardCard>
  );
}

/** Row 5 (right) — recent recruitment and project activity feed. */
export function RecentActivityPanel() {
  const openDetail = useBrandDetailDrawer();

  const items = BRAND_RECENT_ACTIVITY.map((entry) => {
    const Icon = ACTIVITY_ICONS[entry.kind];
    return {
      id: entry.id,
      title: entry.title,
      description: entry.description,
      actor: entry.actor,
      timestamp: entry.timestamp,
      tone: entry.tone,
      icon: <Icon aria-hidden="true" className="size-3.5" />,
      onSelect: () => openDetail(entry.drawer),
      ariaLabel: `Open activity ${entry.title}`,
    };
  });

  return (
    <DashboardCard
      span={4}
      eyebrow="Activity"
      title="Recent activity"
      description="Latest recruitment and project updates."
      actions={
        <Link to="/recruitment/applications" className={LINK_ACTION_CLASS}>
          Recruitment
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <ActivityFeed items={items} />
    </DashboardCard>
  );
}
