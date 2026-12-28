import type { ReactNode } from 'react';
import {
  Badge,
  Link,
  PageShell,
  buttonVariants,
  matchRoute,
  resolveAppPath,
  useAppPath,
} from '@adorzia/ui';

import { BRANDS_NAVIGATION } from '../config/navigation';
import {
  APPLICATION_STAGE_LABELS,
  BRAND_APPLICATIONS,
  BRAND_BRIEFS,
  BRAND_HELP,
  BRAND_PROJECTS,
  BRAND_SETTINGS,
  BRAND_TALENT,
  BRIEF_STATUS_LABELS,
  PROJECT_STAGE_LABELS,
  PROJECT_STATUS_LABELS,
  TALENT_AVAILABILITY_LABELS,
  applicationDrawerRecord,
  briefDrawerRecord,
  projectDrawerRecord,
  talentDrawerRecord,
  type ApplicationStage,
  type BrandApplication,
  type BrandBrief,
  type BrandProject,
  type BrandTalentProfile,
  type BriefStatus,
  type ProjectStatus,
  type TalentAvailability,
} from '../data/mock';
import { BrandsLayout } from '../layouts/BrandsLayout';
import { BrandBoardPage } from '../pages/BrandBoardPage';
import { BrandInfoPage } from '../pages/BrandInfoPage';
import { BrandOverviewPage } from '../pages/BrandOverviewPage';
import { BrandProfilesPage } from '../pages/BrandProfilesPage';
import {
  BrandTablePage,
  type BrandTableColumn,
} from '../pages/BrandTablePage';

const PROJECT_STATUS_BADGE: Record<
  ProjectStatus,
  'success' | 'danger' | 'warning'
> = {
  'on-track': 'success',
  'at-risk': 'danger',
  'in-review': 'warning',
};

const BRIEF_STATUS_BADGE: Record<BriefStatus, 'info' | 'warning' | 'success'> =
  {
    open: 'info',
    reviewing: 'warning',
    awarded: 'success',
  };

const AVAILABILITY_BADGE: Record<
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

const PROJECT_COLUMNS: readonly BrandTableColumn<BrandProject>[] = [
  {
    key: 'name',
    header: 'Project',
    render: (project) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{project.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {project.category} · {project.lead}
        </p>
      </div>
    ),
  },
  {
    key: 'stage',
    header: 'Stage',
    render: (project) => (
      <Badge variant="muted">{PROJECT_STAGE_LABELS[project.stage]}</Badge>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (project) => (
      <Badge variant={PROJECT_STATUS_BADGE[project.status]}>
        {PROJECT_STATUS_LABELS[project.status]}
      </Badge>
    ),
  },
  {
    key: 'progress',
    header: 'Progress',
    render: (project) => (
      <span className="inline-flex items-center gap-2">
        <span
          className="h-1.5 w-20 overflow-hidden rounded-full bg-border"
          aria-hidden="true"
        >
          <span
            className="block h-full rounded-full bg-accent"
            style={{ width: `${project.progress}%` }}
          />
        </span>
        <span className="text-xs text-muted-foreground">
          {project.progress}%
        </span>
      </span>
    ),
  },
  {
    key: 'budget',
    header: 'Budget',
    render: (project) => (
      <span className="text-sm text-muted-foreground">{project.budget}</span>
    ),
  },
  {
    key: 'due',
    header: 'Due',
    render: (project) => (
      <span className="text-sm text-muted-foreground">{project.dueDate}</span>
    ),
  },
];

const TALENT_COLUMNS: readonly BrandTableColumn<BrandTalentProfile>[] = [
  {
    key: 'designer',
    header: 'Designer',
    render: (profile) => (
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-button bg-primary text-xs font-semibold text-primary-foreground"
        >
          {profile.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{profile.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {profile.role} · {profile.studio}
          </p>
        </div>
      </div>
    ),
  },
  {
    key: 'disciplines',
    header: 'Disciplines',
    render: (profile) => (
      <div className="flex flex-wrap gap-1.5">
        {profile.disciplines.map((discipline) => (
          <Badge key={discipline} variant="muted">
            {discipline}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    key: 'availability',
    header: 'Availability',
    render: (profile) => (
      <Badge variant={AVAILABILITY_BADGE[profile.availability]}>
        {TALENT_AVAILABILITY_LABELS[profile.availability]}
      </Badge>
    ),
  },
  {
    key: 'day-rate',
    header: 'Day rate',
    render: (profile) => (
      <span className="text-sm text-muted-foreground">{profile.dayRate}</span>
    ),
  },
  {
    key: 'rating',
    header: 'Rating',
    render: (profile) => (
      <span className="text-sm text-foreground">
        ★ {profile.rating}{' '}
        <span className="text-xs text-muted-foreground">
          · {profile.projectsCompleted} projects
        </span>
      </span>
    ),
  },
];

const BRIEF_COLUMNS: readonly BrandTableColumn<BrandBrief>[] = [
  {
    key: 'title',
    header: 'Brief',
    render: (brief) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{brief.title}</p>
        <p className="truncate text-xs text-muted-foreground">
          {brief.discipline}
        </p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (brief) => (
      <Badge variant={BRIEF_STATUS_BADGE[brief.status]}>
        {BRIEF_STATUS_LABELS[brief.status]}
      </Badge>
    ),
  },
  {
    key: 'budget',
    header: 'Budget',
    render: (brief) => (
      <span className="text-sm text-muted-foreground">{brief.budget}</span>
    ),
  },
  {
    key: 'applicants',
    header: 'Applicants',
    render: (brief) => (
      <span className="text-sm text-foreground">{brief.applicants}</span>
    ),
  },
  {
    key: 'deadline',
    header: 'Deadline',
    render: (brief) => (
      <span className="text-sm text-muted-foreground">{brief.deadline}</span>
    ),
  },
];

const APPLICATION_COLUMNS: readonly BrandTableColumn<BrandApplication>[] = [
  {
    key: 'candidate',
    header: 'Candidate',
    render: (application) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">
          {application.candidate}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          Applied {application.appliedAt}
        </p>
      </div>
    ),
  },
  {
    key: 'brief',
    header: 'Brief',
    render: (application) => (
      <span className="text-sm text-muted-foreground">
        {application.brief}
      </span>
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
    header: 'Fit score',
    render: (application) => (
      <span className="text-sm text-foreground">{application.fit}%</span>
    ),
  },
];

interface BrandsRoute {
  path: string;
  render: () => ReactNode;
}

/** Brands route table — each module renders a table, board or card scaffold. */
const BRAND_ROUTES: readonly BrandsRoute[] = [
  {
    path: '/overview',
    render: () => <BrandOverviewPage />,
  },
  {
    path: '/projects',
    render: () => (
      <BrandTablePage<BrandProject>
        title="All projects"
        description="Brand projects across every production stage."
        columns={PROJECT_COLUMNS}
        rows={BRAND_PROJECTS}
        drawerFor={projectDrawerRecord}
        inspectLabel={(project) => `Inspect project ${project.name}`}
        actionLabel="New project"
      />
    ),
  },
  {
    path: '/projects/board',
    render: () => <BrandBoardPage />,
  },
  {
    path: '/talent',
    render: () => (
      <BrandTablePage<BrandTalentProfile>
        title="Talent pool"
        description="Searchable designer roster with disciplines, rates and availability."
        columns={TALENT_COLUMNS}
        rows={BRAND_TALENT}
        drawerFor={talentDrawerRecord}
        inspectLabel={(profile) => `Inspect designer ${profile.name}`}
        actionLabel="Invite designer"
      />
    ),
  },
  {
    path: '/talent/profiles',
    render: () => <BrandProfilesPage />,
  },
  {
    path: '/recruitment/briefs',
    render: () => (
      <BrandTablePage<BrandBrief>
        title="Briefs"
        description="Open recruitment briefs and their shortlisting status."
        columns={BRIEF_COLUMNS}
        rows={BRAND_BRIEFS}
        drawerFor={briefDrawerRecord}
        inspectLabel={(brief) => `Inspect brief ${brief.title}`}
        actionLabel="New brief"
      />
    ),
  },
  {
    path: '/recruitment/applications',
    render: () => (
      <BrandTablePage<BrandApplication>
        title="Applications"
        description="Incoming designer applications moving through recruitment stages."
        columns={APPLICATION_COLUMNS}
        rows={BRAND_APPLICATIONS}
        drawerFor={applicationDrawerRecord}
        inspectLabel={(application) =>
          `Inspect application from ${application.candidate}`
        }
        actionLabel="Review pipeline"
      />
    ),
  },
  {
    path: '/settings',
    render: () => (
      <BrandInfoPage
        title="Settings"
        description="Brand identity, workspace preferences, notifications and billing."
        layout="centered"
        items={BRAND_SETTINGS}
        actionLabel="Save changes"
      />
    ),
  },
  {
    path: '/help-support',
    render: () => (
      <BrandInfoPage
        title="Help & Support"
        description="Guides, walkthroughs and direct support for the Brands workspace."
        layout="centered"
        items={BRAND_HELP}
      />
    ),
  },
];

function BrandNotFoundPage() {
  return (
    <PageShell
      title="Page not found"
      description="This Brands route does not exist yet. Use the navigation to return to the workspace."
      layout="centered"
    >
      <Link
        to={BRANDS_NAVIGATION.defaultPath}
        className={buttonVariants({ variant: 'primary', size: 'sm' })}
      >
        Back to Overview
      </Link>
    </PageShell>
  );
}

/** Route entry point for the Brands workspace. */
export function AppRoutes() {
  const currentPath = resolveAppPath(
    useAppPath(),
    BRANDS_NAVIGATION.defaultPath,
  );
  const route = matchRoute(BRAND_ROUTES, currentPath);

  return (
    <BrandsLayout>
      {route ? route.render() : <BrandNotFoundPage />}
    </BrandsLayout>
  );
}
