import { useEffect, type ReactNode } from 'react';
import {
  Link,
  PageShell,
  buttonVariants,
  matchRoute,
  resolveAppPath,
  useAppPath,
  useNavigate,
  type ContentLayout,
} from '@adorzia/ui';

import { STUDIO_NAVIGATION } from '../components/navigation/sidebarNav';
import { StudioLayout } from '../layouts/StudioLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { DesignLibraryPage } from '../pages/DesignLibraryPage';
import { EarningsPage } from '../pages/EarningsPage';
import { HelpSupportPage } from '../pages/HelpSupportPage';
import { JobPortalPage } from '../pages/JobPortalPage';
import { LoginPage } from '../pages/LoginPage';
import { MeWorkspacePage } from '../pages/MeWorkspacePage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { OpportunitiesPage } from '../pages/OpportunitiesPage';
import { PortfolioCollectionsPage } from '../pages/PortfolioCollectionsPage';
import { PortfolioDetailPage } from '../pages/PortfolioDetailPage';
import { PortfolioEditorPage } from '../pages/PortfolioEditorPage';
import { PortfolioInsightsPage } from '../pages/PortfolioInsightsPage';
import { PortfolioManagementPage } from '../pages/PortfolioManagementPage';
import { ProfilePage } from '../pages/ProfilePage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { PublicationsPage } from '../pages/PublicationsPage';
import { RankingsPage } from '../pages/RankingsPage';
import { SettingsPage } from '../pages/SettingsPage';
import { StyleBoxesPage } from '../pages/StyleBoxesPage';
import { TeamPage } from '../pages/TeamPage';

interface StudioRoute {
  path: string;
  title: string;
  description: string;
  layout: ContentLayout;
  render: () => ReactNode;
}

/** Studio route table: the twelve main workspace modules plus supporting routes. */
export const STUDIO_ROUTES: readonly StudioRoute[] = [
  {
    path: '/dashboard',
    title: 'Dashboard',
    description: 'Personal workspace overview.',
    layout: 'wide',
    render: () => <DashboardPage />,
  },
  {
    path: '/profile',
    title: 'Profile',
    description: 'Public-facing professional identity.',
    layout: 'wide',
    render: () => <ProfilePage />,
  },
  {
    path: '/portfolio/designs',
    title: 'All Designs',
    description: 'Every design, sketch and draft in your portfolio.',
    layout: 'wide',
    render: () => <PortfolioManagementPage />,
  },
  {
    path: '/portfolio/collections',
    title: 'Collections',
    description: 'Grouped collections, moodboards and published work.',
    layout: 'wide',
    render: () => <PortfolioCollectionsPage />,
  },
  {
    path: '/portfolio/insights',
    title: 'Portfolio Insights',
    description: 'Performance, reach and creative breakdown.',
    layout: 'wide',
    render: () => <PortfolioInsightsPage />,
  },
  {
    path: '/team',
    title: 'Team',
    description: 'Creative teams and collaboration.',
    layout: 'wide',
    render: () => <TeamPage />,
  },
  {
    path: '/creative/styleboxes',
    title: 'StyleBoxes',
    description: 'Standardized design briefs.',
    layout: 'wide',
    render: () => <StyleBoxesPage />,
  },
  {
    path: '/creative/projects',
    title: 'Projects',
    description: 'Brand collaborations and production milestones in flight.',
    layout: 'wide',
    render: () => <ProjectsPage />,
  },
  {
    path: '/creative/design-library',
    title: 'Design Library',
    description: 'Sketches, fabric swatches and collection assets.',
    layout: 'wide',
    render: () => <DesignLibraryPage />,
  },
  {
    path: '/publications',
    title: 'Publications',
    description: 'Design publication and approval.',
    layout: 'wide',
    render: () => <PublicationsPage />,
  },
  {
    path: '/opportunities',
    title: 'Opportunities',
    description: 'Commercial creative opportunities.',
    layout: 'wide',
    render: () => <OpportunitiesPage />,
  },
  {
    path: '/jobs',
    title: 'Job Portal',
    description: 'Fashion industry employment.',
    layout: 'wide',
    render: () => <JobPortalPage />,
  },
  {
    path: '/earnings',
    title: 'Earnings',
    description: 'Financial performance.',
    layout: 'wide',
    render: () => <EarningsPage />,
  },
  {
    path: '/rankings',
    title: 'Rankings',
    description: 'Designer progression and recognition.',
    layout: 'wide',
    render: () => <RankingsPage />,
  },
  {
    path: '/notifications',
    title: 'Notifications',
    description: 'Platform and activity updates.',
    layout: 'wide',
    render: () => <NotificationsPage />,
  },
  {
    path: '/settings',
    title: 'Settings',
    description: 'Account and workspace management.',
    layout: 'centered',
    render: () => <SettingsPage />,
  },
  {
    path: '/help-support',
    title: 'Help & Support',
    description:
      'Guides, shortcuts and direct support for the Studio workspace.',
    layout: 'centered',
    render: () => <HelpSupportPage />,
  },
];

/** Legacy paths that resolve to canonical Studio modules. */
export const STUDIO_LEGACY_ALIASES: Readonly<Record<string, string>> = {
  '/profile-portfolio': '/profile',
  '/portfolio': '/portfolio/designs',
  '/me/profile': '/profile',
  '/me/profile/edit': '/profile/edit',
  '/me/achievements': '/profile',
  '/me/design-credits': '/profile/credits',
  '/me/portfolio': '/portfolio/designs',
  '/insights': '/rankings',
};

const STUDIO_PREFIX_ALIASES: readonly { from: string; to: string }[] = [
  { from: '/me/design-credits', to: '/profile/credits' },
  { from: '/me/portfolio', to: '/portfolio/designs' },
  { from: '/me/profile', to: '/profile' },
  { from: '/profile-portfolio', to: '/profile' },
];

const PORTFOLIO_CANONICAL_SECTIONS = new Set([
  'designs',
  'collections',
  'insights',
]);

/** Maps legacy alias paths onto their canonical Studio route. */
export function canonicalizeStudioPath(path: string): string {
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const exact = STUDIO_LEGACY_ALIASES[normalized];
  if (exact) return exact;

  for (const { from, to } of STUDIO_PREFIX_ALIASES) {
    if (normalized === from) return to;
    if (normalized.startsWith(`${from}/`)) {
      return `${to}${normalized.slice(from.length)}`;
    }
  }

  if (normalized.startsWith('/portfolio/')) {
    const section = normalized.slice('/portfolio/'.length).split('/')[0];
    if (section && !PORTFOLIO_CANONICAL_SECTIONS.has(section)) {
      return `/portfolio/designs${normalized.slice('/portfolio'.length)}`;
    }
  }

  return normalized;
}

function StudioNotFoundPage() {
  return (
    <PageShell
      title="Page not found"
      description="This Studio route does not exist yet. Use the navigation to return to the workspace."
      layout="centered"
    >
      <Link
        to={STUDIO_NAVIGATION.defaultPath}
        className={buttonVariants({ variant: 'primary', size: 'sm' })}
      >
        Back to Dashboard
      </Link>
    </PageShell>
  );
}

function decodePathSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/**
 * Resolves the Portfolio → All Designs routes:
 * /portfolio/designs, /portfolio/designs/new, /portfolio/designs/:id and
 * /portfolio/designs/:id/edit.
 */
function renderPortfolioRoute(path: string): ReactNode | null {
  if (path === '/portfolio/designs') return <PortfolioManagementPage />;
  if (
    path === '/portfolio/designs/new' ||
    path === '/portfolio/designs/create'
  ) {
    return <PortfolioEditorPage />;
  }
  if (!path.startsWith('/portfolio/designs/')) return null;

  const segments = path
    .slice('/portfolio/designs/'.length)
    .split('/')
    .filter(Boolean);
  const [first, second] = segments;
  if (!first) return <PortfolioManagementPage />;
  const projectId = decodePathSegment(first);
  if (segments.length === 2 && second === 'edit') {
    return <PortfolioEditorPage projectId={projectId} />;
  }
  return <PortfolioDetailPage projectId={projectId} />;
}

/** Route entry point for the Studio workspace. */
export function AppRoutes() {
  const rawPath = resolveAppPath(useAppPath(), STUDIO_NAVIGATION.defaultPath);
  const currentPath = canonicalizeStudioPath(rawPath);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (rawPath !== currentPath) {
      navigate(currentPath, { replace: true });
    }
  }, [currentPath, navigate, rawPath]);

  const route = matchRoute(STUDIO_ROUTES, currentPath);

  if (currentPath === '/login') {
    return <LoginPage />;
  }

  if (
    currentPath === '/portfolio/designs' ||
    currentPath.startsWith('/portfolio/designs/')
  ) {
    return (
      <StudioLayout>
        {renderPortfolioRoute(currentPath) ?? <StudioNotFoundPage />}
      </StudioLayout>
    );
  }

  if (currentPath === '/portfolio/collections') {
    return (
      <StudioLayout>
        <PortfolioCollectionsPage />
      </StudioLayout>
    );
  }

  if (currentPath === '/portfolio/insights') {
    return (
      <StudioLayout>
        <PortfolioInsightsPage />
      </StudioLayout>
    );
  }

  if (currentPath === '/profile' || currentPath.startsWith('/profile/')) {
    return (
      <StudioLayout>
        <ProfilePage path={currentPath} />
      </StudioLayout>
    );
  }

  if (currentPath === '/me') {
    return (
      <StudioLayout>
        <MeWorkspacePage />
      </StudioLayout>
    );
  }

  return (
    <StudioLayout>
      {route ? route.render() : <StudioNotFoundPage />}
    </StudioLayout>
  );
}
