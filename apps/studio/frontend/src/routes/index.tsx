import type { ReactNode } from 'react';
import {
  Link,
  PageShell,
  buttonVariants,
  matchRoute,
  resolveAppPath,
  useAppPath,
  type ContentLayout,
} from '@adorzia/ui';

import { HELP_LINKS } from '../components/navigation/data';
import { STUDIO_NAVIGATION } from '../components/navigation/sidebarNav';
import {
  STUDIO_EARNINGS,
  STUDIO_INSIGHTS,
  STUDIO_LIBRARY_ASSETS,
  STUDIO_OPPORTUNITIES,
  STUDIO_PORTFOLIO,
  STUDIO_PROFILE,
  STUDIO_PROJECTS,
  STUDIO_SETTINGS,
  STUDIO_STYLEBOXES,
  STUDIO_TEAM,
  type StudioCardItem,
} from '../data/mock';
import { StudioLayout } from '../layouts/StudioLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { MePage } from '../pages/MePage';
import { PortfolioDetailPage } from '../pages/PortfolioDetailPage';
import { PortfolioEditorPage } from '../pages/PortfolioEditorPage';
import { PortfolioManagementPage } from '../pages/PortfolioManagementPage';
import { StudioSectionPage } from '../pages/StudioSectionPage';

const HELP_ITEMS: readonly StudioCardItem[] = HELP_LINKS.map((link) => ({
  id: link.id,
  title: link.label,
  subtitle: 'Support resource',
  description: link.description,
  meta: [
    { label: 'Destination', value: link.href },
    { label: 'Channel', value: 'Help & Support' },
  ],
  tags: ['Support'],
  span: 'sm',
}));

interface StudioRoute {
  path: string;
  title: string;
  description: string;
  layout: ContentLayout;
  items?: readonly StudioCardItem[];
  actionLabel?: string;
  drawerHref?: string;
  drawerFooterLabel?: string;
  render?: () => ReactNode;
}

/** Studio route table: each module renders a bento scaffold inside StudioLayout. */
const STUDIO_ROUTES: readonly StudioRoute[] = [
  {
    path: '/dashboard',
    title: 'Dashboard',
    description: 'Creative workspace overview.',
    layout: 'wide',
    render: () => <DashboardPage />,
  },
  {
    path: '/profile',
    title: 'Profile',
    description: 'Designer identity, verification, level and availability.',
    layout: 'centered',
    items: STUDIO_PROFILE,
    actionLabel: 'Edit profile',
  },
  {
    path: '/portfolio',
    title: 'Portfolio',
    description: 'Curated public portfolio pieces and collections.',
    layout: 'wide',
    items: STUDIO_PORTFOLIO,
    actionLabel: 'Add portfolio piece',
  },
  {
    path: '/team',
    title: 'Team',
    description: 'Collaborators and studio partners on active projects.',
    layout: 'wide',
    items: STUDIO_TEAM,
    actionLabel: 'Invite collaborator',
  },
  {
    path: '/creative/styleboxes',
    title: 'StyleBoxes',
    description:
      'Modular collection storyboards for looks, fabrics and reviews.',
    layout: 'wide',
    items: STUDIO_STYLEBOXES,
    actionLabel: 'New StyleBox',
  },
  {
    path: '/creative/design-library',
    title: 'Design Library',
    description: 'Sketches, fabric swatches and collection assets.',
    layout: 'wide',
    items: STUDIO_LIBRARY_ASSETS,
    actionLabel: 'Upload asset',
  },
  {
    path: '/creative/projects',
    title: 'Projects',
    description: 'Brand collaborations and production milestones in flight.',
    layout: 'wide',
    items: STUDIO_PROJECTS,
    actionLabel: 'New project',
  },
  {
    path: '/opportunities',
    title: 'Opportunities',
    description: 'Professional opportunities matched to studio disciplines.',
    layout: 'wide',
    items: STUDIO_OPPORTUNITIES,
    actionLabel: 'Browse briefs',
  },
  {
    path: '/earnings',
    title: 'Earnings',
    description: 'Available balance, pending payouts and payment history.',
    layout: 'centered',
    items: STUDIO_EARNINGS,
    actionLabel: 'Request payout',
  },
  {
    path: '/insights',
    title: 'Insights',
    description: 'Portfolio reach, saves and response performance.',
    layout: 'wide',
    items: STUDIO_INSIGHTS,
  },
  {
    path: '/settings',
    title: 'Settings',
    description: 'Account, workspace preferences, notifications and payouts.',
    layout: 'centered',
    items: STUDIO_SETTINGS,
    actionLabel: 'Save changes',
  },
  {
    path: '/help-support',
    title: 'Help & Support',
    description:
      'Guides, shortcuts and direct support for the Studio workspace.',
    layout: 'centered',
    items: HELP_ITEMS,
  },
];

function renderStudioRoute(route: StudioRoute): ReactNode {
  if (route.render) return route.render();
  return (
    <StudioSectionPage
      title={route.title}
      description={route.description}
      layout={route.layout}
      items={route.items ?? []}
      actionLabel={route.actionLabel}
      drawerHref={route.drawerHref}
      drawerFooterLabel={route.drawerFooterLabel}
    />
  );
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
 * Resolves the nested Me → Portfolio routes:
 * /me/portfolio, /me/portfolio/new, /me/portfolio/:id and /me/portfolio/:id/edit.
 */
function renderPortfolioRoute(path: string): ReactNode | null {
  if (path === '/me/portfolio') return <PortfolioManagementPage />;
  if (path === '/me/portfolio/new' || path === '/me/portfolio/create') {
    return <PortfolioEditorPage />;
  }
  if (!path.startsWith('/me/portfolio/')) return null;

  const segments = path
    .slice('/me/portfolio/'.length)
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
  const currentPath = resolveAppPath(
    useAppPath(),
    STUDIO_NAVIGATION.defaultPath,
  );
  const route = matchRoute(STUDIO_ROUTES, currentPath);

  if (
    currentPath === '/me/portfolio' ||
    currentPath.startsWith('/me/portfolio/')
  ) {
    return <StudioLayout>{renderPortfolioRoute(currentPath)}</StudioLayout>;
  }

  if (currentPath === '/me' || currentPath.startsWith('/me/')) {
    return (
      <StudioLayout>
        <MePage path={currentPath} />
      </StudioLayout>
    );
  }

  return (
    <StudioLayout>
      {route ? renderStudioRoute(route) : <StudioNotFoundPage />}
    </StudioLayout>
  );
}
