import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import {
  DashboardCard,
  DashboardGrid,
  DashboardLoadingLayout,
  DataStateBoundary,
  PageShell,
  SelectField,
  buttonVariants,
  type DashboardDataState,
} from '@adorzia/ui';

import { EditorialEmpty } from '../components/editorial';
import { DESIGNER } from '../components/navigation/data';
import { STUDIO_DASHBOARD_SKELETON_SPANS } from '../data/dashboard';
import { STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import {
  ActivityHeatmapPanel,
  CreativePerformancePanel,
  DesignerRankPanel,
  FeaturedStyleBoxPanel,
  PortfolioHighlightsPanel,
  ProfessionalOpportunitiesPanel,
  RecentActivityPanel,
  RecommendedStyleBoxesPanel,
  StudioMetricsRow,
  StudioWelcomeBanner,
  StyleCreditGrowthPanel,
  UpcomingDeadlinesPanel,
} from '../features/dashboard/components/StudioWorkspacePanels';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

/**
 * Studio dashboard: premium Bento Grid workspace unifying designer rank,
 * StyleBox progression, portfolio performance and career opportunities.
 */
export function DashboardPage() {
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  return (
    <PageShell title="Dashboard" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            {DESIGNER.studio} · {DESIGNER.level.title}
          </p>
          <SelectField
            label="Dashboard state"
            hideLabel
            ariaLabel="Preview dashboard state"
            value={dataState}
            onChange={(value) => setDataState(value as DashboardDataState)}
            options={STATE_OPTIONS}
          />
        </div>
        <DataStateBoundary
          state={dataState}
          loading={
            <DashboardLoadingLayout
              spans={STUDIO_DASHBOARD_SKELETON_SPANS}
              label="Loading Studio dashboard"
            />
          }
          empty={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
                  title="No workspace activity yet"
                  description="StyleBoxes, projects and portfolio updates will appear here as soon as the studio starts creating."
                  action={
                    <button
                      type="button"
                      className={buttonVariants({
                        variant: 'secondary',
                        size: 'sm',
                      })}
                      onClick={() => setDataState('ready')}
                    >
                      <RefreshCw aria-hidden="true" className="size-3.5" />
                      Restore sample workspace
                    </button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
          error={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  illustration={STUDIO_ILLUSTRATIONS.errorThread}
                  title="Studio dashboard unavailable"
                  description="We could not load your creative workspace. Retry to restore the sample view."
                  tone="error"
                  action={
                    <button
                      type="button"
                      className={buttonVariants({
                        variant: 'secondary',
                        size: 'sm',
                      })}
                      onClick={() => setDataState('ready')}
                    >
                      <RefreshCw aria-hidden="true" className="size-3.5" />
                      Retry
                    </button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
        >
          <DashboardGrid>
            <StudioWelcomeBanner />
            <DesignerRankPanel />
            <StudioMetricsRow />
            <FeaturedStyleBoxPanel />
            <StyleCreditGrowthPanel />
            <CreativePerformancePanel />
            <ActivityHeatmapPanel />
            <PortfolioHighlightsPanel />
            <UpcomingDeadlinesPanel />
            <RecommendedStyleBoxesPanel />
            <RecentActivityPanel />
            <ProfessionalOpportunitiesPanel />
          </DashboardGrid>
        </DataStateBoundary>
      </div>
    </PageShell>
  );
}
