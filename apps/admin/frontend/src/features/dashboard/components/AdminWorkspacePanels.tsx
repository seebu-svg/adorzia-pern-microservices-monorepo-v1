import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CircleAlert,
  Clock,
  Inbox,
  Layers,
  Server,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DataTable,
  EmptyState,
  Link,
  LineChart,
  MetricCard,
  Tabs,
  buttonVariants,
  cn,
  type DashboardTone,
  type DataTableColumn,
} from '@adorzia/ui';

import { DOMAIN } from '../../../app/domain';
import {
  ADMIN_ACTIVE_REPORT_COUNT,
  ADMIN_ALERT_SEVERITY_LABELS,
  ADMIN_ASSET_KIND_LABELS,
  ADMIN_ASSET_STATUS_LABELS,
  ADMIN_DASHBOARD_METRICS,
  ADMIN_GROWTH_MONTHS,
  ADMIN_GROWTH_TRENDS,
  ADMIN_MANAGED_ASSETS,
  ADMIN_PENDING_APPROVAL_COUNT,
  ADMIN_PRIORITY_ALERTS,
  ADMIN_SERVICE_SUMMARY,
  ADMIN_WELCOME,
  alertDrawerRecord,
  managedAssetDrawerRecord,
  type AdminAlertSeverity,
  type AdminAssetKind,
  type AdminAssetStatus,
  type AdminDashboardMetric,
  type AdminGrowthDimension,
} from '../../../data/dashboard';
import {
  ADMIN_AUDIT_LOG,
  ADMIN_GROWTH_SIGNALS,
  ADMIN_REPORTS,
  ADMIN_SERVICES,
  ADMIN_VERIFICATION_QUEUE,
  AUDIT_OUTCOME_LABELS,
  REPORT_SEVERITY_LABELS,
  REPORT_STATUS_LABELS,
  REPORT_TYPE_LABELS,
  RISK_LEVEL_LABELS,
  SERVICE_HEALTH_LABELS,
  VERIFICATION_KIND_LABELS,
  VERIFICATION_STATUS_LABELS,
  auditDrawerRecord,
  growthDrawerRecord,
  reportDrawerRecord,
  serviceDrawerRecord,
  verificationDrawerRecord,
  type AdminAuditEntry,
  type AdminReport,
  type AdminVerificationRecord,
  type AuditOutcome,
  type ReportSeverity,
  type ReportStatus,
  type RiskLevel,
  type ServiceHealthStatus,
  type VerificationStatus,
} from '../../../data/mock';
import { useAdminInspectorDrawer } from '../../../hooks/useAdminInspectorDrawer';
import { ServiceStatusCard } from '../../health/components/ServiceStatusCard';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const VERIFICATION_STATUS_BADGE: Record<VerificationStatus, BadgeVariant> = {
  pending: 'muted',
  'in-review': 'warning',
  verified: 'success',
  rejected: 'danger',
};

const RISK_BADGE: Record<RiskLevel, BadgeVariant> = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
};

const REPORT_SEVERITY_BADGE: Record<ReportSeverity, BadgeVariant> = {
  high: 'danger',
  medium: 'warning',
  low: 'muted',
};

const REPORT_STATUS_BADGE: Record<ReportStatus, BadgeVariant> = {
  open: 'warning',
  triage: 'info',
  resolved: 'success',
};

const ASSET_STATUS_BADGE: Record<AdminAssetStatus, BadgeVariant> = {
  live: 'success',
  'in-review': 'warning',
  draft: 'muted',
  verified: 'success',
  flagged: 'danger',
};

const ALERT_SEVERITY_BADGE: Record<AdminAlertSeverity, BadgeVariant> = {
  critical: 'danger',
  high: 'warning',
  medium: 'info',
};

const ALERT_SEVERITY_TONE: Record<AdminAlertSeverity, DashboardTone> = {
  critical: 'danger',
  high: 'warning',
  medium: 'info',
};

const AUDIT_OUTCOME_BADGE: Record<AuditOutcome, BadgeVariant> = {
  success: 'success',
  denied: 'danger',
  warning: 'warning',
};

const SERVICE_HEALTH_BADGE: Record<ServiceHealthStatus, BadgeVariant> = {
  operational: 'success',
  degraded: 'warning',
  down: 'danger',
};

const SERVICE_HEALTH_DOT: Record<ServiceHealthStatus, string> = {
  operational: 'bg-success',
  degraded: 'bg-warning',
  down: 'bg-error',
};

const METRIC_ICONS: Record<AdminDashboardMetric['id'], LucideIcon> = {
  'total-designers': UsersRound,
  'total-brands': Building2,
  'active-users': Activity,
  'pending-approvals': Inbox,
};

const ASSET_KIND_ICONS: Record<AdminAssetKind, LucideIcon> = {
  stylebox: Layers,
  passport: BadgeCheck,
};

const GROWTH_DIMENSIONS: readonly AdminGrowthDimension[] = [
  'designers',
  'brands',
  'projects',
];

const VERIFICATION_COUNTS: Record<
  'all' | 'pending' | 'in-review' | 'closed',
  number
> = {
  all: ADMIN_VERIFICATION_QUEUE.length,
  pending: ADMIN_VERIFICATION_QUEUE.filter(
    (record) => record.status === 'pending',
  ).length,
  'in-review': ADMIN_VERIFICATION_QUEUE.filter(
    (record) => record.status === 'in-review',
  ).length,
  closed: ADMIN_VERIFICATION_QUEUE.filter(
    (record) => record.status === 'verified' || record.status === 'rejected',
  ).length,
};

const REPORT_COUNTS: Record<'all' | ReportStatus, number> = {
  all: ADMIN_REPORTS.length,
  open: ADMIN_REPORTS.filter((report) => report.status === 'open').length,
  triage: ADMIN_REPORTS.filter((report) => report.status === 'triage').length,
  resolved: ADMIN_REPORTS.filter((report) => report.status === 'resolved')
    .length,
};

const AUDIT_COUNTS: Record<'all' | AuditOutcome, number> = {
  all: ADMIN_AUDIT_LOG.length,
  success: ADMIN_AUDIT_LOG.filter((entry) => entry.outcome === 'success')
    .length,
  denied: ADMIN_AUDIT_LOG.filter((entry) => entry.outcome === 'denied').length,
  warning: ADMIN_AUDIT_LOG.filter((entry) => entry.outcome === 'warning')
    .length,
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

/** Row 1 — ecosystem overview header with governance quick links and API status. */
export function AdminOverviewHeaderPanel() {
  return (
    <DashboardCard span={12} className="overflow-hidden">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Adorzia Admin ·{' '}
              <span className="text-gold-text">Local development</span>
            </p>
            <Badge variant="muted">{DOMAIN.name} workspace</Badge>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">{ADMIN_WELCOME.workspaceLabel}</Badge>
              <Badge variant="muted">{ADMIN_WELCOME.workspaceName}</Badge>
            </div>
            <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {ADMIN_WELCOME.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-foreground/80">
              {DOMAIN.name} · {DOMAIN.tagline}
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {ADMIN_WELCOME.summary}
          </p>
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Services healthy
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {ADMIN_SERVICE_SUMMARY.operational} / {ADMIN_SERVICE_SUMMARY.total}
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Pending approvals
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {ADMIN_PENDING_APPROVAL_COUNT} in verification queue
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Open moderation
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                {ADMIN_ACTIVE_REPORT_COUNT} reports awaiting review
              </dd>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                Verification SLA
              </dt>
              <dd className="mt-0.5 text-xs font-medium text-foreground">
                96% resolved in 24h
              </dd>
            </div>
          </dl>
          <div className="flex items-start gap-2.5 rounded-button border border-accent/30 bg-accent/10 px-3.5 py-2.5">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-gold-text"
            />
            <p className="text-xs leading-relaxed text-foreground">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
                {ADMIN_WELCOME.focusLabel}
              </span>
              {ADMIN_WELCOME.focus}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {ADMIN_WELCOME.quickLinks.map((link, index) => (
              <Link
                key={link.id}
                to={link.href}
                className={buttonVariants({
                  variant: index === 0 ? 'primary' : 'secondary',
                  size: 'sm',
                })}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <ServiceStatusCard />
        </div>
      </div>
    </DashboardCard>
  );
}

/** Row 2 — four ecosystem KPI cards. */
export function AdminMetricsRow() {
  return (
    <>
      {ADMIN_DASHBOARD_METRICS.map((metric) => {
        const Icon = METRIC_ICONS[metric.id];
        return (
          <MetricCard
            key={metric.id}
            className="sm:col-span-1 lg:col-span-3"
            label={metric.label}
            value={metric.value}
            delta={metric.delta}
            trend={metric.trend}
            context={metric.context}
            tone={metric.tone}
            icon={<Icon aria-hidden="true" className="size-4" />}
            footer={
              <Link to={metric.href} className={LINK_ACTION_CLASS}>
                {metric.footerLabel}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            }
          />
        );
      })}
    </>
  );
}

/** Row 3 (left) — platform growth trend chart and growth signals. */
export function PlatformGrowthAnalyticsPanel() {
  const [dimension, setDimension] =
    useState<AdminGrowthDimension>('designers');
  const openInspector = useAdminInspectorDrawer();
  const trend = ADMIN_GROWTH_TRENDS[dimension];

  return (
    <DashboardCard
      span={8}
      eyebrow="Analytics · Growth"
      title="Platform growth analytics"
      description="Six-month adoption trends across designers, brands and active projects."
      actions={<Badge variant="muted">Last 6 months</Badge>}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            {trend.summary}
          </span>
          <Link to="/ecosystem/monitoring/growth" className={LINK_ACTION_CLASS}>
            Open growth signals
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs
            ariaLabel="Choose growth analytics dimension"
            value={dimension}
            onChange={(value) => setDimension(value as AdminGrowthDimension)}
            items={GROWTH_DIMENSIONS.map((id) => ({
              id,
              label: ADMIN_GROWTH_TRENDS[id].label,
            }))}
          />
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <TrendingUp aria-hidden="true" className="size-3.5 text-success-text" />
            Jul – Dec 2026
          </span>
        </div>
        <LineChart
          ariaLabel={`${trend.label} growth from July to December 2026`}
          labels={ADMIN_GROWTH_MONTHS}
          series={[
            {
              id: trend.id,
              name: trend.label,
              values: trend.values,
              tone: trend.tone,
            },
          ]}
        />
        <section className="flex flex-col gap-2">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Growth signals
          </h3>
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {ADMIN_GROWTH_SIGNALS.map((signal) => (
              <li key={signal.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => openInspector(growthDrawerRecord(signal))}
                  aria-label={`Inspect growth signal ${signal.label}`}
                  className="flex h-full w-full flex-col gap-1 rounded-button border border-border bg-background/60 p-2.5 text-left transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex w-full items-start justify-between gap-2">
                    <span className="truncate text-[11px] text-muted-foreground">
                      {signal.label}
                    </span>
                    <Badge variant="success">{signal.change}</Badge>
                  </span>
                  <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
                    {signal.value}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {signal.period}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DashboardCard>
  );
}

/** Row 3 (right) — platform service health summary. */
export function ServiceHealthPanel() {
  const openInspector = useAdminInspectorDrawer();

  return (
    <DashboardCard
      span={4}
      eyebrow="Monitoring"
      title="Service health"
      description="Live status, latency and uptime across the platform estate."
      actions={
        <Badge
          variant={ADMIN_SERVICE_SUMMARY.degraded > 0 ? 'warning' : 'success'}
        >
          {ADMIN_SERVICE_SUMMARY.operational} operational ·{' '}
          {ADMIN_SERVICE_SUMMARY.degraded} degraded
        </Badge>
      }
      footer={
        <Link to="/ecosystem/monitoring/platform" className={LINK_ACTION_CLASS}>
          Open platform health
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
    >
      <ul className="flex flex-col gap-2">
        {ADMIN_SERVICES.map((service) => (
          <li key={service.id}>
            <button
              type="button"
              onClick={() => openInspector(serviceDrawerRecord(service))}
              aria-label={`Inspect service ${service.name}`}
              className="flex w-full items-center justify-between gap-3 rounded-button border border-border bg-background/60 px-3 py-2.5 text-left transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex size-7 shrink-0 items-center justify-center rounded-button',
                    SOFT_TONE[
                      service.status === 'operational'
                        ? 'success'
                        : service.status === 'degraded'
                          ? 'warning'
                          : 'danger'
                    ],
                  )}
                >
                  <Server className="size-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium text-foreground">
                    {service.name}
                  </span>
                  <span className="block truncate text-[10px] text-muted-foreground">
                    {service.owner} · {service.latencyMs} ms
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-2 rounded-full',
                    SERVICE_HEALTH_DOT[service.status],
                  )}
                />
                <Badge variant={SERVICE_HEALTH_BADGE[service.status]}>
                  {SERVICE_HEALTH_LABELS[service.status]}
                </Badge>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

type VerificationFilter = 'all' | 'pending' | 'in-review' | 'closed';

/** Row 4 (left) — filterable verification request queue. */
export function VerificationQueuePanel() {
  const [filter, setFilter] = useState<VerificationFilter>('all');
  const openInspector = useAdminInspectorDrawer();

  const rows = ADMIN_VERIFICATION_QUEUE.filter((record) => {
    if (filter === 'all') {
      return true;
    }
    if (filter === 'closed') {
      return record.status === 'verified' || record.status === 'rejected';
    }
    return record.status === filter;
  });

  const columns: readonly DataTableColumn<AdminVerificationRecord>[] = [
    {
      key: 'request',
      header: 'Request',
      render: (record) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{record.name}</p>
          <p className="truncate text-[11px] text-muted-foreground">
            {VERIFICATION_KIND_LABELS[record.kind]} · {record.entity}
          </p>
        </div>
      ),
    },
    {
      key: 'submitted',
      header: 'Submitted',
      render: (record) => (
        <span className="whitespace-nowrap text-muted-foreground">
          {record.submittedAt}
        </span>
      ),
    },
    {
      key: 'risk',
      header: 'Risk',
      render: (record) => (
        <Badge variant={RISK_BADGE[record.risk]}>
          {RISK_LEVEL_LABELS[record.risk]}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (record) => (
        <Badge variant={VERIFICATION_STATUS_BADGE[record.status]}>
          {VERIFICATION_STATUS_LABELS[record.status]}
        </Badge>
      ),
    },
    {
      key: 'details',
      header: 'Details',
      align: 'right',
      render: (record) => (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={`Inspect verification request ${record.name}`}
          onClick={() => openInspector(verificationDrawerRecord(record))}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <DashboardCard
      span={6}
      eyebrow="Governance · Verification"
      title="Verification queue"
      description="Designer and brand verification requests awaiting a decision."
      actions={
        <Link
          to="/governance/verification/queue"
          className={LINK_ACTION_CLASS}
        >
          Open queue
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <p className="text-[11px] text-muted-foreground">
          Showing {rows.length} of {ADMIN_VERIFICATION_QUEUE.length} requests.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter verification queue by status"
          value={filter}
          onChange={(value) => setFilter(value as VerificationFilter)}
          items={[
            { id: 'all', label: 'All', badge: VERIFICATION_COUNTS.all },
            {
              id: 'pending',
              label: 'Pending',
              badge: VERIFICATION_COUNTS.pending,
            },
            {
              id: 'in-review',
              label: 'In review',
              badge: VERIFICATION_COUNTS['in-review'],
            },
            { id: 'closed', label: 'Closed', badge: VERIFICATION_COUNTS.closed },
          ]}
        />
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(record) => record.id}
          ariaLabel="Verification queue"
          emptyState={
            <EmptyState
              compact
              title="No verification requests match this filter"
              description="Choose another queue filter to review pending or closed requests."
              icon={<BadgeCheck className="size-4" />}
            />
          }
        />
      </div>
    </DashboardCard>
  );
}

type ModerationFilter = 'all' | ReportStatus;

/** Row 4 (right) — filterable moderation report queue. */
export function ModerationQueuePanel() {
  const [filter, setFilter] = useState<ModerationFilter>('all');
  const openInspector = useAdminInspectorDrawer();

  const rows = ADMIN_REPORTS.filter(
    (report) => filter === 'all' || report.status === filter,
  );

  const columns: readonly DataTableColumn<AdminReport>[] = [
    {
      key: 'report',
      header: 'Report',
      render: (report) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">
            {report.subject}
          </p>
          <p className="truncate text-[11px] text-muted-foreground">
            {report.reportedEntity} · Reported by {report.reporter}
          </p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (report) => (
        <Badge variant="muted">{REPORT_TYPE_LABELS[report.type]}</Badge>
      ),
    },
    {
      key: 'severity',
      header: 'Severity',
      render: (report) => (
        <Badge variant={REPORT_SEVERITY_BADGE[report.severity]}>
          {REPORT_SEVERITY_LABELS[report.severity]}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (report) => (
        <Badge variant={REPORT_STATUS_BADGE[report.status]}>
          {REPORT_STATUS_LABELS[report.status]}
        </Badge>
      ),
    },
    {
      key: 'details',
      header: 'Details',
      align: 'right',
      render: (report) => (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={`Inspect report ${report.subject}`}
          onClick={() => openInspector(reportDrawerRecord(report))}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <DashboardCard
      span={6}
      eyebrow="Governance · Moderation"
      title="Moderation queue"
      description="Reports triaged by trust and safety across the ecosystem."
      actions={
        <Link
          to="/governance/moderation/reports"
          className={LINK_ACTION_CLASS}
        >
          Open reports
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <p className="text-[11px] text-muted-foreground">
          Showing {rows.length} of {ADMIN_REPORTS.length} reports.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter moderation queue by status"
          value={filter}
          onChange={(value) => setFilter(value as ModerationFilter)}
          items={[
            { id: 'all', label: 'All', badge: REPORT_COUNTS.all },
            { id: 'open', label: 'Open', badge: REPORT_COUNTS.open },
            { id: 'triage', label: 'Triaging', badge: REPORT_COUNTS.triage },
            {
              id: 'resolved',
              label: 'Resolved',
              badge: REPORT_COUNTS.resolved,
            },
          ]}
        />
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(report) => report.id}
          ariaLabel="Moderation queue"
          emptyState={
            <EmptyState
              compact
              title="No reports match this filter"
              description="Choose another status to inspect open, triaged or resolved reports."
              icon={<ShieldAlert className="size-4" />}
            />
          }
        />
      </div>
    </DashboardCard>
  );
}

type AssetFilter = 'all' | AdminAssetKind;

/** Row 5 (left) — StyleBox and Digital Design Passport management. */
export function ManagedAssetsPanel() {
  const [filter, setFilter] = useState<AssetFilter>('all');
  const openInspector = useAdminInspectorDrawer();

  const assets = ADMIN_MANAGED_ASSETS.filter(
    (asset) => filter === 'all' || asset.kind === filter,
  );
  const styleboxCount = ADMIN_MANAGED_ASSETS.filter(
    (asset) => asset.kind === 'stylebox',
  ).length;
  const passportCount = ADMIN_MANAGED_ASSETS.filter(
    (asset) => asset.kind === 'passport',
  ).length;

  return (
    <DashboardCard
      span={7}
      eyebrow="Ecosystem · Assets"
      title="StyleBox and Digital Design Passport management"
      description="Oversight of creative StyleBoxes and verified designer passports."
      actions={
        <Badge variant="muted">{ADMIN_MANAGED_ASSETS.length} assets</Badge>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            {styleboxCount} StyleBoxes · {passportCount} Design Passports
          </span>
          <span className="text-[11px] text-muted-foreground">
            Select an asset to inspect its governance record.
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter managed assets by kind"
          value={filter}
          onChange={(value) => setFilter(value as AssetFilter)}
          items={[
            {
              id: 'all',
              label: 'All',
              badge: ADMIN_MANAGED_ASSETS.length,
            },
            { id: 'stylebox', label: 'StyleBoxes', badge: styleboxCount },
            { id: 'passport', label: 'Design Passports', badge: passportCount },
          ]}
        />
        {assets.length === 0 ? (
          <EmptyState
            compact
            title="No managed assets match this filter"
            description="Choose another asset type to review StyleBoxes or Digital Design Passports."
            icon={<Layers className="size-4" />}
          />
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {assets.map((asset) => {
              const Icon = ASSET_KIND_ICONS[asset.kind];
              return (
                <li key={asset.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      openInspector(managedAssetDrawerRecord(asset))
                    }
                    aria-label={`Inspect ${ADMIN_ASSET_KIND_LABELS[asset.kind]} ${asset.name}`}
                    className="flex h-full w-full flex-col gap-2 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex w-full items-start justify-between gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'inline-flex size-8 shrink-0 items-center justify-center rounded-button',
                          SOFT_TONE[
                            asset.status === 'flagged' ||
                            asset.status === 'draft'
                              ? 'warning'
                              : asset.status === 'in-review'
                                ? 'info'
                                : 'success'
                          ],
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <Badge variant={ASSET_STATUS_BADGE[asset.status]}>
                        {ADMIN_ASSET_STATUS_LABELS[asset.status]}
                      </Badge>
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-medium text-foreground">
                        {asset.name}
                      </span>
                      <span className="block truncate text-[10px] text-muted-foreground">
                        {ADMIN_ASSET_KIND_LABELS[asset.kind]} · {asset.owner}
                      </span>
                    </span>
                    <span className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                      {asset.summary}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock aria-hidden="true" className="size-3" />
                      Updated {asset.updatedAt}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Row 5 (right) — priority operational alerts with simulated acknowledgement. */
export function PriorityAlertsPanel() {
  const [acknowledgedIds, setAcknowledgedIds] = useState<readonly string[]>(
    () =>
      ADMIN_PRIORITY_ALERTS.filter((alert) => alert.initiallyAcknowledged).map(
        (alert) => alert.id,
      ),
  );
  const openInspector = useAdminInspectorDrawer();

  const toggleAcknowledged = (id: string) => {
    setAcknowledgedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const openCount = ADMIN_PRIORITY_ALERTS.filter(
    (alert) => !acknowledgedIds.includes(alert.id),
  ).length;

  return (
    <DashboardCard
      span={5}
      eyebrow="Operations"
      title="Priority alerts"
      description="Time-sensitive items requiring administrator attention."
      actions={
        <Badge variant={openCount > 0 ? 'warning' : 'success'}>
          {openCount} open
        </Badge>
      }
      footer={
        <p className="text-[11px] text-muted-foreground">
          Alert acknowledgement is simulated locally for this workspace preview.
        </p>
      }
    >
      {ADMIN_PRIORITY_ALERTS.length === 0 ? (
        <EmptyState
          compact
          title="No priority alerts"
          description="Governance queues and platform monitoring are clear."
          icon={<ShieldAlert className="size-4" />}
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {ADMIN_PRIORITY_ALERTS.map((alert) => {
            const acknowledged = acknowledgedIds.includes(alert.id);
            return (
              <li
                key={alert.id}
                className={cn(
                  'flex flex-col gap-2 rounded-button border p-3',
                  acknowledged
                    ? 'border-success/30 bg-success/5'
                    : 'border-border bg-background/60',
                )}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-flex size-7 shrink-0 items-center justify-center rounded-button',
                      SOFT_TONE[ALERT_SEVERITY_TONE[alert.severity]],
                    )}
                  >
                    <CircleAlert className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant={ALERT_SEVERITY_BADGE[alert.severity]}>
                        {ADMIN_ALERT_SEVERITY_LABELS[alert.severity]}
                      </Badge>
                      <Badge variant={acknowledged ? 'success' : 'muted'}>
                        {acknowledged ? 'Acknowledged' : 'Open'}
                      </Badge>
                      <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock aria-hidden="true" className="size-3" />
                        {alert.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-foreground">
                      {alert.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                      {alert.description}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {alert.source} · {alert.relatedEntity}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={`Inspect alert ${alert.title}`}
                    onClick={() => openInspector(alertDrawerRecord(alert))}
                  >
                    Inspect
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={acknowledged ? 'secondary' : 'primary'}
                    aria-pressed={acknowledged}
                    aria-label={`Acknowledge alert ${alert.title}`}
                    onClick={() => toggleAcknowledged(alert.id)}
                  >
                    <Check aria-hidden="true" className="size-3.5" />
                    {acknowledged ? 'Acknowledged' : 'Acknowledge'}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}

type AuditFilter = 'all' | AuditOutcome;

/** Row 6 — full-width recent administrative activity log. */
export function RecentAdministrativeActivityPanel() {
  const [filter, setFilter] = useState<AuditFilter>('all');
  const openInspector = useAdminInspectorDrawer();

  const rows = ADMIN_AUDIT_LOG.filter(
    (entry) => filter === 'all' || entry.outcome === filter,
  );

  const columns: readonly DataTableColumn<AdminAuditEntry>[] = [
    {
      key: 'action',
      header: 'Action',
      className: 'max-w-xs',
      render: (entry) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{entry.action}</p>
          <p className="line-clamp-2 text-[11px] text-muted-foreground">
            {entry.notes}
          </p>
        </div>
      ),
    },
    {
      key: 'actor',
      header: 'Actor',
      render: (entry) => (
        <div className="min-w-0">
          <p className="truncate text-foreground">{entry.actor}</p>
          <p className="truncate text-[11px] text-muted-foreground">
            {entry.role}
          </p>
        </div>
      ),
    },
    {
      key: 'entity',
      header: 'Entity',
      render: (entry) => (
        <span className="text-muted-foreground">{entry.entity}</span>
      ),
    },
    {
      key: 'outcome',
      header: 'Outcome',
      render: (entry) => (
        <Badge variant={AUDIT_OUTCOME_BADGE[entry.outcome]}>
          {AUDIT_OUTCOME_LABELS[entry.outcome]}
        </Badge>
      ),
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      render: (entry) => (
        <div className="min-w-0">
          <p className="whitespace-nowrap text-muted-foreground">
            {entry.timestamp}
          </p>
          <p className="whitespace-nowrap text-[11px] text-muted-foreground">
            {entry.ip}
          </p>
        </div>
      ),
    },
    {
      key: 'details',
      header: 'Details',
      align: 'right',
      render: (entry) => (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-label={`Inspect audit entry ${entry.action}`}
          onClick={() => openInspector(auditDrawerRecord(entry))}
        >
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <DashboardCard
      span={12}
      eyebrow="Administration"
      title="Recent administrative activity"
      description="Privileged actions across verification, moderation and platform settings."
      actions={
        <Link to="/audit-logs" className={LINK_ACTION_CLASS}>
          Open audit logs
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      }
      footer={
        <p className="text-[11px] text-muted-foreground">
          Showing {rows.length} of {ADMIN_AUDIT_LOG.length} audit entries, newest
          first.
        </p>
      }
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter administrative activity by outcome"
          value={filter}
          onChange={(value) => setFilter(value as AuditFilter)}
          items={[
            { id: 'all', label: 'All', badge: AUDIT_COUNTS.all },
            { id: 'success', label: 'Success', badge: AUDIT_COUNTS.success },
            { id: 'denied', label: 'Denied', badge: AUDIT_COUNTS.denied },
            { id: 'warning', label: 'Warning', badge: AUDIT_COUNTS.warning },
          ]}
        />
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(entry) => entry.id}
          ariaLabel="Recent administrative activity"
          emptyState={
            <EmptyState
              compact
              title="No administrative activity matches this filter"
              description="Choose another outcome to inspect privileged actions."
              icon={<Activity className="size-4" />}
            />
          }
        />
      </div>
    </DashboardCard>
  );
}
