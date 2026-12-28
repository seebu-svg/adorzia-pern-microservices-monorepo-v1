import { FolderKanban, RefreshCw } from 'lucide-react';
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

import { BRANDS_IDENTITY } from '../config/navigation';
import { BRAND_DASHBOARD_SKELETON_SPANS } from '../data/dashboard';
import {
  ActiveCreativeProjectsPanel,
  BrandMetricsRow,
  BrandWelcomePanel,
  CommercialStyleBoxesPanel,
  RecentActivityPanel,
  RecentApplicationsPanel,
  RecommendedDesignersPanel,
  UpcomingMilestonesPanel,
} from '../features/dashboard/components/BrandWorkspacePanels';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

/**
 * Brands overview: business and creative management workspace covering
 * projects, commercial StyleBoxes, talent discovery and recruitment.
 */
export function BrandOverviewPage() {
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  return (
    <PageShell
      title="Overview"
      description={`Business workspace summary for ${BRANDS_IDENTITY.workspaceName}.`}
      layout="wide"
      meta={<Badge variant="gold">{BRANDS_IDENTITY.workspaceLabel}</Badge>}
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
            to="/projects/board"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            Open project board
          </Link>
        </div>
      }
    >
      {dataState === 'loading' ? (
        <DashboardLoadingLayout
          spans={BRAND_DASHBOARD_SKELETON_SPANS}
          label="Loading Brands dashboard"
        />
      ) : dataState === 'empty' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <EmptyState
              title="No brand workspace activity yet"
              description="Active projects, commercial StyleBoxes and designer applications will appear here as the brand starts collaborating."
              icon={<FolderKanban className="size-4" />}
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
              title="Brands dashboard unavailable"
              description="We could not load the brand workspace. Retry to restore the sample view."
              onRetry={() => setDataState('ready')}
            />
          </DashboardCard>
        </DashboardGrid>
      ) : (
        <DashboardGrid>
          <BrandWelcomePanel />
          <BrandMetricsRow />
          <RecommendedDesignersPanel />
          <UpcomingMilestonesPanel />
          <ActiveCreativeProjectsPanel />
          <CommercialStyleBoxesPanel />
          <RecentApplicationsPanel />
          <RecentActivityPanel />
        </DashboardGrid>
      )}
    </PageShell>
  );
}
