import type { ReactNode } from 'react';
import {
  Badge,
  Link,
  PageShell,
  buttonVariants,
  matchRoute,
  resolveAppPath,
  useAppPath,
} from '@adorzia/ui';

import { ADMIN_NAVIGATION } from '../config/navigation';
import {
  ADMIN_AUDIT_LOG,
  ADMIN_BRANDS,
  ADMIN_DESIGNERS,
  ADMIN_FLAGS,
  ADMIN_GROWTH_SIGNALS,
  ADMIN_REPORTS,
  ADMIN_SERVICES,
  ADMIN_SETTINGS,
  ADMIN_VERIFICATION_QUEUE,
  AUDIT_OUTCOME_LABELS,
  FLAG_KIND_LABELS,
  FLAG_STATUS_LABELS,
  REPORT_SEVERITY_LABELS,
  REPORT_STATUS_LABELS,
  REPORT_TYPE_LABELS,
  SERVICE_HEALTH_LABELS,
  VERIFICATION_KIND_LABELS,
  VERIFICATION_STATUS_LABELS,
  RISK_LEVEL_LABELS,
  ADMIN_ACCOUNT_STATUS_LABELS,
  auditDrawerRecord,
  brandDrawerRecord,
  designerDrawerRecord,
  flagDrawerRecord,
  growthDrawerRecord,
  reportDrawerRecord,
  serviceDrawerRecord,
  verificationDrawerRecord,
  type AdminAccountStatus,
  type AdminAuditEntry,
  type AdminBrandRecord,
  type AdminDesignerRecord,
  type AdminFlag,
  type AdminGrowthSignal,
  type AdminInfoCard,
  type AdminReport,
  type AdminServiceHealth,
  type AdminVerificationRecord,
  type AuditOutcome,
  type FlagStatus,
  type ReportSeverity,
  type ReportStatus,
  type RiskLevel,
  type ServiceHealthStatus,
  type VerificationStatus,
} from '../data/mock';
import { AdminLayout } from '../layouts/AdminLayout';
import { AdminGroupPage } from '../pages/AdminGroupPage';
import { AdminInfoPage } from '../pages/AdminInfoPage';
import { AdminOverviewPage } from '../pages/AdminOverviewPage';
import {
  AdminTablePage,
  type AdminTableColumn,
} from '../pages/AdminTablePage';

const VERIFICATION_STATUS_BADGE: Record<
  VerificationStatus,
  'muted' | 'warning' | 'success' | 'danger'
> = {
  pending: 'muted',
  'in-review': 'warning',
  verified: 'success',
  rejected: 'danger',
};

const RISK_BADGE: Record<RiskLevel, 'success' | 'warning' | 'danger'> = {
  low: 'success',
  medium: 'warning',
  high: 'danger',
};

const ACCOUNT_STATUS_BADGE: Record<
  AdminAccountStatus,
  'success' | 'muted' | 'danger' | 'warning'
> = {
  active: 'success',
  pending: 'muted',
  suspended: 'danger',
  review: 'warning',
};

const REPORT_SEVERITY_BADGE: Record<
  ReportSeverity,
  'danger' | 'warning' | 'muted'
> = {
  high: 'danger',
  medium: 'warning',
  low: 'muted',
};

const REPORT_STATUS_BADGE: Record<ReportStatus, 'info' | 'warning' | 'success'> =
  {
    open: 'warning',
    triage: 'info',
    resolved: 'success',
  };

const FLAG_STATUS_BADGE: Record<
  FlagStatus,
  'warning' | 'success' | 'danger'
> = {
  flagged: 'warning',
  cleared: 'success',
  escalated: 'danger',
};

const AUDIT_OUTCOME_BADGE: Record<
  AuditOutcome,
  'success' | 'danger' | 'warning'
> = {
  success: 'success',
  denied: 'danger',
  warning: 'warning',
};

const SERVICE_HEALTH_BADGE: Record<
  ServiceHealthStatus,
  'success' | 'warning' | 'danger'
> = {
  operational: 'success',
  degraded: 'warning',
  down: 'danger',
};

const VERIFICATION_COLUMNS: readonly AdminTableColumn<AdminVerificationRecord>[] =
  [
    {
      key: 'name',
      header: 'Request',
      render: (record) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{record.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {record.entity} · {record.region}
          </p>
        </div>
      ),
    },
    {
      key: 'kind',
      header: 'Kind',
      render: (record) => (
        <Badge variant="muted">{VERIFICATION_KIND_LABELS[record.kind]}</Badge>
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
      key: 'risk',
      header: 'Risk',
      render: (record) => (
        <Badge variant={RISK_BADGE[record.risk]}>
          {RISK_LEVEL_LABELS[record.risk]}
        </Badge>
      ),
    },
    {
      key: 'documents',
      header: 'Docs',
      render: (record) => (
        <span className="text-muted-foreground">{record.documents}</span>
      ),
    },
    {
      key: 'reviewer',
      header: 'Reviewer',
      render: (record) => (
        <span className="text-muted-foreground">{record.reviewer}</span>
      ),
    },
    {
      key: 'submitted',
      header: 'Submitted',
      render: (record) => (
        <span className="text-muted-foreground">{record.submittedAt}</span>
      ),
    },
  ];

const DESIGNER_COLUMNS: readonly AdminTableColumn<AdminDesignerRecord>[] = [
  {
    key: 'designer',
    header: 'Designer',
    render: (record) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{record.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {record.studio} · {record.region}
        </p>
      </div>
    ),
  },
  {
    key: 'discipline',
    header: 'Discipline',
    render: (record) => (
      <Badge variant="muted">{record.discipline}</Badge>
    ),
  },
  {
    key: 'level',
    header: 'Level',
    render: (record) => (
      <span className="text-muted-foreground">{record.level}</span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (record) => (
      <Badge variant={ACCOUNT_STATUS_BADGE[record.status]}>
        {ADMIN_ACCOUNT_STATUS_LABELS[record.status]}
      </Badge>
    ),
  },
  {
    key: 'portfolio',
    header: 'Portfolio',
    render: (record) => (
      <span className="text-muted-foreground">
        {record.portfolioCount} pieces
      </span>
    ),
  },
  {
    key: 'joined',
    header: 'Joined',
    render: (record) => (
      <span className="text-muted-foreground">{record.joinedAt}</span>
    ),
  },
  {
    key: 'verification',
    header: 'Verification',
    render: (record) => (
      <Badge variant={record.verified ? 'success' : 'warning'}>
        {record.verified ? 'Verified' : 'Pending'}
      </Badge>
    ),
  },
];

const DIRECTORY_DESIGNER_COLUMNS: readonly AdminTableColumn<AdminDesignerRecord>[] =
  [
    {
      key: 'name',
      header: 'Designer',
      render: (record) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{record.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {record.studio}
          </p>
        </div>
      ),
    },
    {
      key: 'discipline',
      header: 'Discipline',
      render: (record) => <Badge variant="muted">{record.discipline}</Badge>,
    },
    {
      key: 'region',
      header: 'Region',
      render: (record) => (
        <span className="text-muted-foreground">{record.region}</span>
      ),
    },
    {
      key: 'portfolio',
      header: 'Portfolio',
      render: (record) => (
        <span className="text-muted-foreground">
          {record.portfolioCount} pieces
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (record) => (
        <Badge variant={ACCOUNT_STATUS_BADGE[record.status]}>
          {ADMIN_ACCOUNT_STATUS_LABELS[record.status]}
        </Badge>
      ),
    },
    {
      key: 'joined',
      header: 'Joined',
      render: (record) => (
        <span className="text-muted-foreground">{record.joinedAt}</span>
      ),
    },
  ];

const BRAND_COLUMNS: readonly AdminTableColumn<AdminBrandRecord>[] = [
  {
    key: 'brand',
    header: 'Brand',
    render: (record) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{record.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {record.industry} · {record.location}
        </p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (record) => (
      <Badge variant={ACCOUNT_STATUS_BADGE[record.status]}>
        {ADMIN_ACCOUNT_STATUS_LABELS[record.status]}
      </Badge>
    ),
  },
  {
    key: 'team',
    header: 'Team',
    render: (record) => (
      <span className="text-muted-foreground">{record.teamSize} seats</span>
    ),
  },
  {
    key: 'projects',
    header: 'Projects',
    render: (record) => (
      <span className="text-muted-foreground">{record.projects}</span>
    ),
  },
  {
    key: 'joined',
    header: 'Joined',
    render: (record) => (
      <span className="text-muted-foreground">{record.joinedAt}</span>
    ),
  },
  {
    key: 'verification',
    header: 'Verification',
    render: (record) => (
      <Badge variant={record.verified ? 'success' : 'warning'}>
        {record.verified ? 'Verified' : 'Pending'}
      </Badge>
    ),
  },
];

const REPORT_COLUMNS: readonly AdminTableColumn<AdminReport>[] = [
  {
    key: 'subject',
    header: 'Report',
    render: (report) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{report.subject}</p>
        <p className="truncate text-xs text-muted-foreground">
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
    key: 'created',
    header: 'Created',
    render: (report) => (
      <span className="text-muted-foreground">{report.createdAt}</span>
    ),
  },
];

const FLAG_COLUMNS: readonly AdminTableColumn<AdminFlag>[] = [
  {
    key: 'target',
    header: 'Target',
    render: (flag) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{flag.target}</p>
        <p className="truncate text-xs text-muted-foreground">
          {flag.entity}
        </p>
      </div>
    ),
  },
  {
    key: 'kind',
    header: 'Kind',
    render: (flag) => (
      <Badge variant="muted">{FLAG_KIND_LABELS[flag.kind]}</Badge>
    ),
  },
  {
    key: 'reason',
    header: 'Reason',
    render: (flag) => (
      <span className="text-muted-foreground">{flag.reason}</span>
    ),
  },
  {
    key: 'confidence',
    header: 'Confidence',
    render: (flag) => (
      <span className="text-foreground">{flag.confidence}%</span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (flag) => (
      <Badge variant={FLAG_STATUS_BADGE[flag.status]}>
        {FLAG_STATUS_LABELS[flag.status]}
      </Badge>
    ),
  },
  {
    key: 'detected',
    header: 'Detected',
    render: (flag) => (
      <span className="text-muted-foreground">{flag.detectedAt}</span>
    ),
  },
];

const AUDIT_COLUMNS: readonly AdminTableColumn<AdminAuditEntry>[] = [
  {
    key: 'timestamp',
    header: 'Timestamp',
    render: (entry) => (
      <span className="whitespace-nowrap text-muted-foreground">
        {entry.timestamp}
      </span>
    ),
  },
  {
    key: 'actor',
    header: 'Actor',
    render: (entry) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{entry.actor}</p>
        <p className="truncate text-xs text-muted-foreground">{entry.role}</p>
      </div>
    ),
  },
  {
    key: 'action',
    header: 'Action',
    render: (entry) => (
      <span className="text-foreground">{entry.action}</span>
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
    key: 'ip',
    header: 'IP',
    render: (entry) => (
      <span className="text-muted-foreground">{entry.ip}</span>
    ),
  },
];

const SERVICE_COLUMNS: readonly AdminTableColumn<AdminServiceHealth>[] = [
  {
    key: 'name',
    header: 'Service',
    render: (service) => (
      <div className="min-w-0">
        <p className="truncate font-medium text-foreground">{service.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {service.owner}
        </p>
      </div>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (service) => (
      <Badge variant={SERVICE_HEALTH_BADGE[service.status]}>
        {SERVICE_HEALTH_LABELS[service.status]}
      </Badge>
    ),
  },
  {
    key: 'latency',
    header: 'Latency',
    render: (service) => (
      <span className="text-muted-foreground">{service.latencyMs} ms</span>
    ),
  },
  {
    key: 'uptime',
    header: 'Uptime',
    render: (service) => (
      <span className="text-muted-foreground">{service.uptime}</span>
    ),
  },
  {
    key: 'notes',
    header: 'Notes',
    className: 'max-w-xs',
    render: (service) => (
      <span className="line-clamp-2 text-muted-foreground">
        {service.notes}
      </span>
    ),
  },
];

const GROWTH_COLUMNS: readonly AdminTableColumn<AdminGrowthSignal>[] = [
  {
    key: 'label',
    header: 'Signal',
    render: (signal) => (
      <span className="font-medium text-foreground">{signal.label}</span>
    ),
  },
  {
    key: 'value',
    header: 'Value',
    render: (signal) => <span className="text-foreground">{signal.value}</span>,
  },
  {
    key: 'change',
    header: 'Change',
    render: (signal) => (
      <Badge variant="success">{signal.change}</Badge>
    ),
  },
  {
    key: 'period',
    header: 'Period',
    render: (signal) => (
      <span className="text-muted-foreground">{signal.period}</span>
    ),
  },
  {
    key: 'notes',
    header: 'Context',
    className: 'max-w-xs',
    render: (signal) => (
      <span className="line-clamp-2 text-muted-foreground">
        {signal.notes}
      </span>
    ),
  },
];

const SPOTLIGHT_DIRECTORY_ITEMS: readonly AdminInfoCard[] = [
  {
    id: 'spotlight-2027',
    title: 'Spotlight Awards 2027',
    subtitle: 'Season 05 · Judging open',
    description:
      'Active competition with applications, shortlisting and judging under way.',
    meta: [
      { label: 'Entries', value: '412' },
      { label: 'Stage', value: 'Judging' },
    ],
    tags: ['Active'],
  },
  {
    id: 'spotlight-2026',
    title: 'Spotlight Awards 2026',
    subtitle: 'Season 04 · Complete',
    description:
      'Completed season with published results and editorial showcase archive.',
    meta: [
      { label: 'Finalists', value: '12' },
      { label: 'Ceremony', value: 'Published' },
    ],
    tags: ['Archive'],
  },
];

const VERIFICATION_PENDING_COUNT = ADMIN_VERIFICATION_QUEUE.filter(
  (record) => record.status === 'pending' || record.status === 'in-review',
).length;

const OPEN_REPORT_COUNT = ADMIN_REPORTS.filter(
  (report) => report.status !== 'resolved',
).length;

const ACTIVE_FLAG_COUNT = ADMIN_FLAGS.filter(
  (flag) => flag.status !== 'cleared',
).length;

interface AdminRoute {
  path: string;
  render: () => ReactNode;
}

/** Admin route table — grouped governance and ecosystem modules. */
const ADMIN_ROUTES: readonly AdminRoute[] = [
  {
    path: '/overview',
    render: () => <AdminOverviewPage />,
  },
  {
    path: '/governance/verification',
    render: () => (
      <AdminGroupPage
        title="Verification"
        description="Designer and brand verification workflows and records."
        cards={[
          {
            id: 'verification-queue',
            title: 'Verification queue',
            description:
              'Review pending designer and brand verification requests.',
            to: '/governance/verification/queue',
            count: `${VERIFICATION_PENDING_COUNT} in queue`,
            meta: [
              { label: 'Documents', value: 'Avg 2.5 / request' },
              { label: 'Target SLA', value: '24 hours' },
            ],
            tags: ['Verification'],
          },
          {
            id: 'verification-designers',
            title: 'Designers',
            description:
              'Verified designer records, levels and account standing.',
            to: '/governance/verification/designers',
            count: ADMIN_DESIGNERS.length,
            meta: [
              {
                label: 'Verified',
                value: String(
                  ADMIN_DESIGNERS.filter((record) => record.verified).length,
                ),
              },
              { label: 'Regions', value: '3' },
            ],
            tags: ['Designers'],
          },
          {
            id: 'verification-brands',
            title: 'Brands',
            description: 'Verified brand accounts and business documentation.',
            to: '/governance/verification/brands',
            count: ADMIN_BRANDS.length,
            meta: [
              {
                label: 'Verified',
                value: String(
                  ADMIN_BRANDS.filter((record) => record.verified).length,
                ),
              },
              { label: 'Industries', value: '5' },
            ],
            tags: ['Brands'],
          },
        ]}
      />
    ),
  },
  {
    path: '/governance/verification/queue',
    render: () => (
      <AdminTablePage<AdminVerificationRecord>
        title="Verification queue"
        description="Pending and in-review designer and brand verification requests."
        columns={VERIFICATION_COLUMNS}
        rows={ADMIN_VERIFICATION_QUEUE}
        drawerFor={verificationDrawerRecord}
        inspectLabel={(record) => `Inspect verification request ${record.name}`}
        actionLabel="Assign reviewer"
      />
    ),
  },
  {
    path: '/governance/verification/designers',
    render: () => (
      <AdminTablePage<AdminDesignerRecord>
        title="Designer verification"
        description="Designer identities, studio provenance and verification standing."
        columns={DESIGNER_COLUMNS}
        rows={ADMIN_DESIGNERS}
        drawerFor={designerDrawerRecord}
        inspectLabel={(record) => `Inspect designer ${record.name}`}
        actionLabel="Request documents"
      />
    ),
  },
  {
    path: '/governance/verification/brands',
    render: () => (
      <AdminTablePage<AdminBrandRecord>
        title="Brand verification"
        description="Brand business registration, team size and verification standing."
        columns={BRAND_COLUMNS}
        rows={ADMIN_BRANDS}
        drawerFor={brandDrawerRecord}
        inspectLabel={(record) => `Inspect brand ${record.name}`}
        actionLabel="Request documents"
      />
    ),
  },
  {
    path: '/governance/moderation',
    render: () => (
      <AdminGroupPage
        title="Moderation"
        description="Community reports, moderation policies and automated content flags."
        cards={[
          {
            id: 'moderation-reports',
            title: 'Reports',
            description:
              'User and brand reports triaged by the trust and safety team.',
            to: '/governance/moderation/reports',
            count: `${OPEN_REPORT_COUNT} open`,
            meta: [
              { label: 'Total', value: String(ADMIN_REPORTS.length) },
              { label: 'SLA', value: '24 hours' },
            ],
            tags: ['Reports'],
          },
          {
            id: 'moderation-flags',
            title: 'Content flags',
            description:
              'Automated detections for duplicates, abuse and misleading claims.',
            to: '/governance/moderation/flags',
            count: `${ACTIVE_FLAG_COUNT} active`,
            meta: [
              { label: 'Escalated', value: '1' },
              {
                label: 'Auto threshold',
                value: '85% confidence',
              },
            ],
            tags: ['Flags'],
          },
        ]}
      />
    ),
  },
  {
    path: '/governance/moderation/reports',
    render: () => (
      <AdminTablePage<AdminReport>
        title="Moderation reports"
        description="Incoming reports with severity, status and triage ownership."
        columns={REPORT_COLUMNS}
        rows={ADMIN_REPORTS}
        drawerFor={reportDrawerRecord}
        inspectLabel={(report) => `Inspect report ${report.subject}`}
        actionLabel="Assign report"
      />
    ),
  },
  {
    path: '/governance/moderation/flags',
    render: () => (
      <AdminTablePage<AdminFlag>
        title="Content flags"
        description="Automated content flags awaiting review, clearance or escalation."
        columns={FLAG_COLUMNS}
        rows={ADMIN_FLAGS}
        drawerFor={flagDrawerRecord}
        inspectLabel={(flag) => `Inspect flag ${flag.target}`}
        actionLabel="Review flags"
      />
    ),
  },
  {
    path: '/ecosystem/monitoring',
    render: () => (
      <AdminGroupPage
        title="Monitoring"
        description="Platform service health and ecosystem growth monitoring."
        cards={[
          {
            id: 'monitoring-platform',
            title: 'Platform health',
            description:
              'Service status, latency and uptime across the Adorzia estate.',
            to: '/ecosystem/monitoring/platform',
            count: `${ADMIN_SERVICES.length} services`,
            meta: [
              { label: 'Degraded', value: '1' },
              { label: 'Owners', value: '5 teams' },
            ],
            tags: ['Health'],
          },
          {
            id: 'monitoring-growth',
            title: 'Growth signals',
            description:
              'Adoption, recruitment and retention trends across the ecosystem.',
            to: '/ecosystem/monitoring/growth',
            count: `${ADMIN_GROWTH_SIGNALS.length} signals`,
            meta: [
              { label: 'Window', value: 'Last 30 days' },
              { label: 'Retention', value: '91%' },
            ],
            tags: ['Growth'],
          },
        ]}
      />
    ),
  },
  {
    path: '/ecosystem/monitoring/platform',
    render: () => (
      <AdminTablePage<AdminServiceHealth>
        title="Platform health"
        description="Service health, latency and uptime across the platform estate."
        columns={SERVICE_COLUMNS}
        rows={ADMIN_SERVICES}
        drawerFor={serviceDrawerRecord}
        inspectLabel={(service) => `Inspect service ${service.name}`}
        actionLabel="Open incident log"
      />
    ),
  },
  {
    path: '/ecosystem/monitoring/growth',
    render: () => (
      <AdminTablePage<AdminGrowthSignal>
        title="Growth signals"
        description="Designer, brief and competition growth across the ecosystem."
        columns={GROWTH_COLUMNS}
        rows={ADMIN_GROWTH_SIGNALS}
        drawerFor={growthDrawerRecord}
        inspectLabel={(signal) => `Inspect growth signal ${signal.label}`}
      />
    ),
  },
  {
    path: '/ecosystem/directory',
    render: () => (
      <AdminGroupPage
        title="Directory"
        description="Searchable directory of ecosystem participants and programmes."
        cards={[
          {
            id: 'directory-designers',
            title: 'Designers',
            description: 'Directory of designers, studios and disciplines.',
            to: '/ecosystem/directory/designers',
            count: ADMIN_DESIGNERS.length,
            meta: [
              { label: 'Active', value: '3' },
              { label: 'Regions', value: '3' },
            ],
            tags: ['Designers'],
          },
          {
            id: 'directory-brands',
            title: 'Brands',
            description: 'Directory of brands, industries and team sizes.',
            to: '/ecosystem/directory/brands',
            count: ADMIN_BRANDS.length,
            meta: [
              { label: 'Active', value: '4' },
              { label: 'Industries', value: '5' },
            ],
            tags: ['Brands'],
          },
          {
            id: 'directory-spotlights',
            title: 'Spotlights',
            description: 'Spotlight competition programmes and season archive.',
            to: '/ecosystem/directory/spotlights',
            count: SPOTLIGHT_DIRECTORY_ITEMS.length,
            meta: [
              { label: 'Active season', value: 'Season 05' },
              { label: 'Archive', value: 'Season 04' },
            ],
            tags: ['Spotlights'],
          },
        ]}
      />
    ),
  },
  {
    path: '/ecosystem/directory/designers',
    render: () => (
      <AdminTablePage<AdminDesignerRecord>
        title="Designer directory"
        description="Ecosystem directory of designers, studios and portfolio activity."
        columns={DIRECTORY_DESIGNER_COLUMNS}
        rows={ADMIN_DESIGNERS}
        drawerFor={designerDrawerRecord}
        inspectLabel={(record) => `Inspect designer ${record.name}`}
      />
    ),
  },
  {
    path: '/ecosystem/directory/brands',
    render: () => (
      <AdminTablePage<AdminBrandRecord>
        title="Brand directory"
        description="Ecosystem directory of brands, industries and project activity."
        columns={BRAND_COLUMNS}
        rows={ADMIN_BRANDS}
        drawerFor={brandDrawerRecord}
        inspectLabel={(record) => `Inspect brand ${record.name}`}
      />
    ),
  },
  {
    path: '/ecosystem/directory/spotlights',
    render: () => (
      <AdminInfoPage
        title="Spotlights"
        description="Spotlight competition programmes and season archive."
        layout="wide"
        items={SPOTLIGHT_DIRECTORY_ITEMS}
      />
    ),
  },
  {
    path: '/settings',
    render: () => (
      <AdminInfoPage
        title="Settings"
        description="Platform access, workspace preferences, moderation policy and notifications."
        layout="centered"
        items={ADMIN_SETTINGS}
        actionLabel="Save changes"
      />
    ),
  },
  {
    path: '/audit-logs',
    render: () => (
      <AdminTablePage<AdminAuditEntry>
        title="Audit Logs"
        description="Immutable record of privileged actions across the Adorzia platform."
        columns={AUDIT_COLUMNS}
        rows={ADMIN_AUDIT_LOG}
        drawerFor={auditDrawerRecord}
        inspectLabel={(entry) => `Inspect audit entry ${entry.action}`}
        actionLabel="Export audit log"
      />
    ),
  },
];

function AdminNotFoundPage() {
  return (
    <PageShell
      title="Page not found"
      description="This Admin route does not exist yet. Use the navigation to return to the control center."
      layout="centered"
    >
      <Link
        to={ADMIN_NAVIGATION.defaultPath}
        className={buttonVariants({ variant: 'primary', size: 'sm' })}
      >
        Back to Overview
      </Link>
    </PageShell>
  );
}

/** Route entry point for the Admin ecosystem control center. */
export function AppRoutes() {
  const currentPath = resolveAppPath(
    useAppPath(),
    ADMIN_NAVIGATION.defaultPath,
  );
  const route = matchRoute(ADMIN_ROUTES, currentPath);

  return (
    <AdminLayout>
      {route ? route.render() : <AdminNotFoundPage />}
    </AdminLayout>
  );
}
