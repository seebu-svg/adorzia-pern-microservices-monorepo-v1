import type { ReactNode } from 'react';
import {
  Link,
  PageShell,
  buttonVariants,
  matchRoute,
  resolveAppPath,
  useAppPath,
} from '@adorzia/ui';

import { SPOTLIGHT_NAVIGATION } from '../config/navigation';
import {
  COMPETITION_STAGE_LINKS,
  SPOTLIGHT_HELP,
  SPOTLIGHT_SETTINGS,
} from '../data/mock';
import { SpotlightLayout } from '../layouts/SpotlightLayout';
import { SpotlightEventPage } from '../pages/SpotlightEventPage';
import { SpotlightInfoPage } from '../pages/SpotlightInfoPage';
import { SpotlightOverviewPage } from '../pages/SpotlightOverviewPage';
import { SpotlightStagePage } from '../pages/SpotlightStagePage';

interface SpotlightRoute {
  path: string;
  render: () => ReactNode;
}

/** Spotlight route table — event overview, event profile and competition stages. */
const SPOTLIGHT_ROUTES: readonly SpotlightRoute[] = [
  {
    path: '/overview',
    render: () => <SpotlightOverviewPage />,
  },
  {
    path: '/event',
    render: () => <SpotlightEventPage />,
  },
  {
    path: COMPETITION_STAGE_LINKS.applications,
    render: () => <SpotlightStagePage stage="applications" />,
  },
  {
    path: COMPETITION_STAGE_LINKS.shortlisting,
    render: () => <SpotlightStagePage stage="shortlisting" />,
  },
  {
    path: COMPETITION_STAGE_LINKS.judging,
    render: () => <SpotlightStagePage stage="judging" />,
  },
  {
    path: COMPETITION_STAGE_LINKS.finalists,
    render: () => <SpotlightStagePage stage="finalists" />,
  },
  {
    path: COMPETITION_STAGE_LINKS.results,
    render: () => <SpotlightStagePage stage="results" />,
  },
  {
    path: '/settings',
    render: () => (
      <SpotlightInfoPage
        title="Settings"
        description="Event profile, workspace preferences, judging rubric and notifications."
        layout="centered"
        items={SPOTLIGHT_SETTINGS}
        actionLabel="Save changes"
      />
    ),
  },
  {
    path: '/help-support',
    render: () => (
      <SpotlightInfoPage
        title="Help & Support"
        description="Guides, judging walkthroughs and support for the Spotlight event team."
        layout="centered"
        items={SPOTLIGHT_HELP}
      />
    ),
  },
];

function SpotlightNotFoundPage() {
  return (
    <PageShell
      title="Page not found"
      description="This Spotlight route does not exist yet. Use the navigation to return to the event workspace."
      layout="centered"
    >
      <Link
        to={SPOTLIGHT_NAVIGATION.defaultPath}
        className={buttonVariants({ variant: 'primary', size: 'sm' })}
      >
        Back to Overview
      </Link>
    </PageShell>
  );
}

/** Route entry point for the Spotlight event workspace. */
export function AppRoutes() {
  const currentPath = resolveAppPath(
    useAppPath(),
    SPOTLIGHT_NAVIGATION.defaultPath,
  );
  const route = matchRoute(SPOTLIGHT_ROUTES, currentPath);

  return (
    <SpotlightLayout>
      {route ? route.render() : <SpotlightNotFoundPage />}
    </SpotlightLayout>
  );
}
