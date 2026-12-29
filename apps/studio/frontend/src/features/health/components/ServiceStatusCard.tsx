import { RefreshCw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import { apiClient } from '../../../services/api';
import { formatDateTime, formatUptime } from '../../../utils/format';
import { useServiceHealth } from '../hooks/useServiceHealth';

/** Landing-page card showing live backend health for this domain. */
export function ServiceStatusCard() {
  const { data, isPending, isFetching, refetch } = useServiceHealth();
  const isOnline = data?.status === 'online';

  const badgeVariant = isPending ? 'warning' : isOnline ? 'success' : 'danger';
  const badgeLabel = isPending ? 'Checking…' : isOnline ? 'Online' : 'Offline';

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <CardTitle className="font-sans text-lg">
            {DOMAIN.title} API status
          </CardTitle>
          <CardDescription>
            Live liveness probe against {apiClient.baseUrl}
          </CardDescription>
        </div>
        <Badge variant={badgeVariant}>{badgeLabel}</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-muted-foreground">Service</dt>
            <dd className="font-medium text-foreground">{DOMAIN.service}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Environment</dt>
            <dd className="font-medium text-foreground">
              {data?.info?.environment ?? 'Not available'}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Uptime</dt>
            <dd className="font-medium text-foreground">
              {data?.health
                ? formatUptime(data.health.uptimeSeconds)
                : 'Not available'}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Checked</dt>
            <dd className="font-medium text-foreground">
              {data ? formatDateTime(data.checkedAt) : 'Not available'}
            </dd>
          </div>
        </dl>
        {data?.error ? (
          <p className="text-sm text-error-text" role="status">
            {data.error}
          </p>
        ) : null}
        {data && !data.error ? (
          <p className="text-sm text-muted-foreground" role="status">
            Backend responded successfully.
          </p>
        ) : null}
        <div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              aria-hidden="true"
              className={cn('size-3.5', isFetching && 'animate-spin')}
            />
            {isFetching ? 'Refreshing…' : 'Refresh status'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
