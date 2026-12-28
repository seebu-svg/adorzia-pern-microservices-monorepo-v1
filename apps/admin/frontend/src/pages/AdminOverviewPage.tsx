import { RefreshCw, ShieldAlert } from 'lucide-react';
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

import {
  ADMIN_DASHBOARD_SKELETON_SPANS,
  ADMIN_WELCOME,
} from '../data/dashboard';
import {
  AdminMetricsRow,
  AdminOverviewHeaderPanel,
  ManagedAssetsPanel,
  ModerationQueuePanel,
  PlatformGrowthAnalyticsPanel,
  PriorityAlertsPanel,
  RecentAdministrativeActivityPanel,
  ServiceHealthPanel,
  VerificationQueuePanel,
} from '../features/dashboard/components/AdminWorkspacePanels';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

/**
 * Admin overview: ecosystem control center covering verification, moderation,
 * platform health and administrative oversight.
 */
export function AdminOverviewPage() {
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  return (
    <PageShell
      title="Overview"
      description={`Ecosystem control center overview for ${ADMIN_WELCOME.workspaceName}.`}
      layout="wide"
      meta={<Badge variant="gold">{ADMIN_WELCOME.workspaceLabel}</Badge>}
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
            to="/governance/verification/queue"
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            Review queue
          </Link>
        </div>
      }
    >
      {dataState === 'loading' ? (
        <DashboardLoadingLayout
          spans={ADMIN_DASHBOARD_SKELETON_SPANS}
          label="Loading Admin dashboard"
        />
      ) : dataState === 'empty' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <EmptyState
              title="No ecosystem activity yet"
              description="Verification requests, moderation reports and platform services will appear here once the ecosystem is connected."
              icon={<ShieldAlert className="size-4" />}
              action={
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setDataState('ready')}
                >
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  Restore sample ecosystem
                </Button>
              }
            />
          </DashboardCard>
        </DashboardGrid>
      ) : dataState === 'error' ? (
        <DashboardGrid>
          <DashboardCard span={12}>
            <ErrorState
              title="Admin dashboard unavailable"
              description="We could not load the ecosystem control center. Retry to restore the sample view."
              onRetry={() => setDataState('ready')}
            />
          </DashboardCard>
        </DashboardGrid>
      ) : (
        <DashboardGrid>
          <AdminOverviewHeaderPanel />
          <AdminMetricsRow />
          <PlatformGrowthAnalyticsPanel />
          <ServiceHealthPanel />
          <VerificationQueuePanel />
          <ModerationQueuePanel />
          <ManagedAssetsPanel />
          <PriorityAlertsPanel />
          <RecentAdministrativeActivityPanel />
        </DashboardGrid>
      )}
    </PageShell>
  );
}
