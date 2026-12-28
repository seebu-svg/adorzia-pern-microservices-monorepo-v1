import { Palette, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  DashboardLoadingLayout,
  EmptyState,
  ErrorState,
  Link,
  PageShell,
  SelectField,
  buttonVariants,
  type DashboardDataState,
} from '@adorzia/ui';

import { DESIGNER } from '../components/navigation/data';
import { STUDIO_DASHBOARD_SKELETON_SPANS } from '../data/dashboard';
import {
  ContinueWorkingPanel,
  DesignerProgressPanel,
  FeaturedStyleBoxPanel,
  RecentPortfolioPanel,
  RecommendedOpportunitiesPanel,
  StudioMetricsRow,
  StudioWelcomePanel,
  UpcomingDeadlinesPanel,
} from '../features/dashboard/components/StudioWorkspacePanels';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

/**
 * Studio dashboard: modular creative workspace with StyleBox production,
 * designer identity, active projects, earnings and career opportunities.
 */
export function DashboardPage() {
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  return (
    <PageShell
      title="Dashboard"
      description={`Creative workspace overview for ${DESIGNER.studio}.`}
      layout="wide"
      meta={<Badge variant="gold">{DESIGNER.level.title}</Badge>}
      actions={
        <div className="flex flex-wrap items-end gap-2">
          <SelectField
            label="Dashboard state"
            hideLabel
            ariaLabel="Preview dashboard state"
            value={dataState}
            onChange={(value) => setDataState(value as DashboardDataState)}
            options={STATE_OPTIONS}
          />
          <Link
            to="/creative/styleboxes"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            Open StyleBoxes
          </Link>
        </div>
      }
    >
      {dataState === 'loading' ? (
        <DashboardLoadingLayout
          spans={STUDIO_DASHBOARD_SKELETON_SPANS}
          label="Loading Studio dashboard"
        />
      ) : dataState === 'empty' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <EmptyState
              title="No workspace activity yet"
              description="StyleBoxes, projects and portfolio updates will appear here as soon as the studio starts creating."
              icon={<Palette className="size-4" />}
              action={
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setDataState('ready')}
                >
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  Restore sample workspace
                </Button>
              }
            />
          </DashboardCard>
        </DashboardGrid>
      ) : dataState === 'error' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <ErrorState
              title="Studio dashboard unavailable"
              description="We could not load your creative workspace. Retry to restore the sample view."
              onRetry={() => setDataState('ready')}
            />
          </DashboardCard>
        </DashboardGrid>
      ) : (
        <DashboardGrid>
          <StudioWelcomePanel />
          <FeaturedStyleBoxPanel />
          <DesignerProgressPanel />
          <StudioMetricsRow />
          <ContinueWorkingPanel />
          <UpcomingDeadlinesPanel />
          <RecommendedOpportunitiesPanel />
          <RecentPortfolioPanel />
        </DashboardGrid>
      )}
    </PageShell>
  );
}
