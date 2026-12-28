import { RefreshCw, Trophy } from 'lucide-react';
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

import { SPOTLIGHT_DASHBOARD_SKELETON_SPANS } from '../data/dashboard';
import { SPOTLIGHT_EVENT } from '../data/mock';
import {
  ApplicationDistributionPanel,
  CompetitionTimelinePanel,
  JudgingProgressPanel,
  MilestonesAndTasksPanel,
  RecentApplicationsPanel,
  SpotlightEventHeaderPanel,
  SpotlightMetricsRow,
} from '../features/dashboard/components/SpotlightWorkspacePanels';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

/**
 * Spotlight overview: event and competition management workspace covering
 * stage progression, applications, judging and ceremony operations.
 */
export function SpotlightOverviewPage() {
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  return (
    <PageShell
      title="Overview"
      description={`Event command centre for ${SPOTLIGHT_EVENT.name}.`}
      layout="wide"
      meta={<Badge variant="gold">{SPOTLIGHT_EVENT.season}</Badge>}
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
            to="/event"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            Event profile
          </Link>
        </div>
      }
    >
      {dataState === 'loading' ? (
        <DashboardLoadingLayout
          spans={SPOTLIGHT_DASHBOARD_SKELETON_SPANS}
          label="Loading Spotlight dashboard"
        />
      ) : dataState === 'empty' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <EmptyState
              title="No competition activity yet"
              description="Applications, judging scores and stage progression will appear here once the event opens for submissions."
              icon={<Trophy className="size-4" />}
              action={
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setDataState('ready')}
                >
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  Restore sample event
                </Button>
              }
            />
          </DashboardCard>
        </DashboardGrid>
      ) : dataState === 'error' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <ErrorState
              title="Spotlight dashboard unavailable"
              description="We could not load the event command centre. Retry to restore the sample view."
              onRetry={() => setDataState('ready')}
            />
          </DashboardCard>
        </DashboardGrid>
      ) : (
        <DashboardGrid>
          <SpotlightEventHeaderPanel />
          <CompetitionTimelinePanel />
          <SpotlightMetricsRow />
          <RecentApplicationsPanel />
          <JudgingProgressPanel />
          <ApplicationDistributionPanel />
          <MilestonesAndTasksPanel />
        </DashboardGrid>
      )}
    </PageShell>
  );
}
