import type { DashboardSpan, DashboardTone } from '@adorzia/ui';

import { ADMIN_IDENTITY } from '../config/navigation';
import {
  ADMIN_REPORTS,
  ADMIN_SERVICES,
  ADMIN_VERIFICATION_QUEUE,
  type AdminDrawerRecord,
  type AdminMetaField,
} from './mock';

export const ADMIN_DASHBOARD_SKELETON_SPANS: readonly DashboardSpan[] = [
  12, 3, 3, 3, 3, 8, 4, 6, 6, 7, 5, 12,
];

export const ADMIN_PENDING_APPROVAL_COUNT = ADMIN_VERIFICATION_QUEUE.filter(
  (record) => record.status === 'pending' || record.status === 'in-review',
).length;

export const ADMIN_PENDING_APPROVAL_BREAKDOWN = {
  pending: ADMIN_VERIFICATION_QUEUE.filter(
    (record) => record.status === 'pending',
  ).length,
  inReview: ADMIN_VERIFICATION_QUEUE.filter(
    (record) => record.status === 'in-review',
  ).length,
};

export const ADMIN_ACTIVE_REPORT_COUNT = ADMIN_REPORTS.filter(
  (report) => report.status !== 'resolved',
).length;

export const ADMIN_SERVICE_SUMMARY = {
  total: ADMIN_SERVICES.length,
  operational: ADMIN_SERVICES.filter(
    (service) => service.status === 'operational',
  ).length,
  degraded: ADMIN_SERVICES.filter((service) => service.status === 'degraded')
    .length,
  down: ADMIN_SERVICES.filter((service) => service.status === 'down').length,
};

export const ADMIN_WELCOME = {
  eyebrow: 'Adorzia Admin · Local development',
  title: 'Ecosystem overview',
  summary:
    'The ecosystem is healthy with 4 of 5 platform services operational. Clear pending verification requests, moderate open reports and resolve the Spotlight service latency degradation.',
  focusLabel: "Today's focus",
  focus:
    'Clear high-priority moderation reports and review the Bennett & Co registry mismatch',
  quickLinks: [
    {
      id: 'verification-queue',
      label: 'Verification queue',
      href: '/governance/verification/queue',
    },
    {
      id: 'moderation-reports',
      label: 'Moderation reports',
      href: '/governance/moderation/reports',
    },
  ],
  workspaceName: ADMIN_IDENTITY.workspaceName,
  workspaceLabel: ADMIN_IDENTITY.workspaceLabel,
} as const;

export interface AdminDashboardMetric {
  id:
    | 'total-designers'
    | 'total-brands'
    | 'active-users'
    | 'pending-approvals';
  label: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down' | 'flat';
  context: string;
  footerLabel: string;
  href: string;
  tone: DashboardTone;
}

export const ADMIN_DASHBOARD_METRICS: readonly AdminDashboardMetric[] = [
  {
    id: 'total-designers',
    label: 'Total designers',
    value: '1,284',
    delta: '+4.2%',
    trend: 'up',
    context: '184 joined in 30 days',
    footerLabel: 'Open designer directory',
    href: '/ecosystem/directory/designers',
    tone: 'primary',
  },
  {
    id: 'total-brands',
    label: 'Total brands',
    value: '312',
    delta: '+2.8%',
    trend: 'up',
    context: '63 briefs published this month',
    footerLabel: 'Open brand directory',
    href: '/ecosystem/directory/brands',
    tone: 'accent',
  },
  {
    id: 'active-users',
    label: 'Active users',
    value: '3,942',
    delta: '+6.1%',
    trend: 'up',
    context: 'Rolling 30-day active accounts',
    footerLabel: 'Platform growth signals',
    href: '/ecosystem/monitoring/growth',
    tone: 'success',
  },
  {
    id: 'pending-approvals',
    label: 'Pending approvals',
    value: String(ADMIN_PENDING_APPROVAL_COUNT),
    context: `${ADMIN_PENDING_APPROVAL_BREAKDOWN.pending} pending · ${ADMIN_PENDING_APPROVAL_BREAKDOWN.inReview} in review`,
    footerLabel: 'Oldest waiting 2 days · 96% SLA',
    href: '/governance/verification/queue',
    tone: 'warning',
  },
];

export type AdminGrowthDimension = 'designers' | 'brands' | 'projects';

export interface AdminGrowthTrend {
  id: AdminGrowthDimension;
  label: string;
  summary: string;
  tone: DashboardTone;
  values: readonly number[];
}

export const ADMIN_GROWTH_MONTHS: readonly string[] = [
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const ADMIN_GROWTH_TRENDS: Record<
  AdminGrowthDimension,
  AdminGrowthTrend
> = {
  designers: {
    id: 'designers',
    label: 'Designers',
    summary:
      'Registered designers grew steadily through the Spotlight season launch, ending at 1,284 accounts.',
    tone: 'primary',
    values: [980, 1035, 1092, 1156, 1221, 1284],
  },
  brands: {
    id: 'brands',
    label: 'Brands',
    summary:
      'Brand accounts reached 312 after 63 recruitment briefs were published this month.',
    tone: 'accent',
    values: [238, 251, 264, 279, 295, 312],
  },
  projects: {
    id: 'projects',
    label: 'Projects',
    summary:
      'Active brand-designer collaborations reached 205 with 28 projects launched in the last 30 days.',
    tone: 'success',
    values: [142, 151, 163, 176, 190, 205],
  },
};

export type AdminAssetKind = 'stylebox' | 'passport';

export const ADMIN_ASSET_KIND_LABELS: Record<AdminAssetKind, string> = {
  stylebox: 'StyleBox',
  passport: 'Digital Design Passport',
};

export type AdminAssetStatus =
  | 'live'
  | 'in-review'
  | 'draft'
  | 'verified'
  | 'flagged';

export const ADMIN_ASSET_STATUS_LABELS: Record<AdminAssetStatus, string> = {
  live: 'Live',
  'in-review': 'In review',
  draft: 'Draft',
  verified: 'Verified',
  flagged: 'Flagged',
};

export interface AdminManagedAsset {
  id: string;
  kind: AdminAssetKind;
  name: string;
  owner: string;
  status: AdminAssetStatus;
  updatedAt: string;
  summary: string;
  detail: string;
  meta: readonly AdminMetaField[];
  tags?: readonly string[];
}

export const ADMIN_MANAGED_ASSETS: readonly AdminManagedAsset[] = [
  {
    id: 'asset-stylebox-atelier-noir',
    kind: 'stylebox',
    name: 'Atelier Noir — SS27',
    owner: 'Maison Okafor · Amara Okafor',
    status: 'live',
    updatedAt: '2 hours ago',
    summary: 'Eveningwear capsule storyboard with 12 looks signed off.',
    detail:
      'Published to the Spotlight season directory with 9 of 12 looks approved and a brand review window closing 09 Jan.',
    meta: [
      { label: 'Collaborator', value: 'Maison Lumière' },
      { label: 'Looks', value: '12' },
      { label: 'Signed off', value: '9 / 12' },
      { label: 'Visibility', value: 'Directory' },
    ],
    tags: ['Eveningwear', 'SS27'],
  },
  {
    id: 'asset-stylebox-maison-resort',
    kind: 'stylebox',
    name: 'Maison Lumière Resort 27',
    owner: 'Maison Lumière · Lena Fischer',
    status: 'in-review',
    updatedAt: '5 hours ago',
    summary:
      'Resort capsule direction with 8 signed-off looks awaiting brand approval.',
    detail:
      'Commercial StyleBox in final brand review. Two looks remain before the review window closes on 09 Jan.',
    meta: [
      { label: 'Collaborator', value: 'Maison Okafor' },
      { label: 'Looks', value: '10' },
      { label: 'Signed off', value: '8 / 10' },
      { label: 'Visibility', value: 'Private' },
    ],
    tags: ['Resort', 'Commercial'],
  },
  {
    id: 'asset-stylebox-kora-bridal',
    kind: 'stylebox',
    name: 'Kora Bridal Capsule',
    owner: 'Kora Atelier · Tolu Adeyemi',
    status: 'draft',
    updatedAt: 'Yesterday',
    summary: 'Bridal capsule storyboard still gathering concept look approvals.',
    detail:
      'Draft commercial StyleBox with four of eight looks sketched and no brand review scheduled yet.',
    meta: [
      { label: 'Collaborator', value: 'Kora Group' },
      { label: 'Looks', value: '8' },
      { label: 'Signed off', value: '4 / 8' },
      { label: 'Visibility', value: 'Draft' },
    ],
    tags: ['Bridal', 'Draft'],
  },
  {
    id: 'asset-stylebox-marchetti-knitwear',
    kind: 'stylebox',
    name: 'Studio Marchetti Knitwear',
    owner: 'Studio Marchetti · Sofia Marchetti',
    status: 'live',
    updatedAt: '2 days ago',
    summary: 'Knitwear storyboard live in the commercial directory.',
    detail:
      'Published commercial StyleBox with all 7 looks signed off and available to brand partners in Europe.',
    meta: [
      { label: 'Collaborator', value: 'Maison Dupont' },
      { label: 'Looks', value: '7' },
      { label: 'Signed off', value: '7 / 7' },
      { label: 'Visibility', value: 'Directory' },
    ],
    tags: ['Knitwear', 'Commercial'],
  },
  {
    id: 'asset-passport-amara-okafor',
    kind: 'passport',
    name: 'Amara Okafor',
    owner: 'Maison Okafor · West Africa',
    status: 'verified',
    updatedAt: '2 days ago',
    summary:
      'Digital Design Passport verified with all five provenance checks complete.',
    detail:
      'Atelier Gold passport covering identity, studio attestation, portfolio provenance, originality sign-off and payout verification.',
    meta: [
      { label: 'Passport ID', value: 'DP-0142' },
      { label: 'Tier', value: 'Atelier Gold' },
      { label: 'Checks', value: '5 / 5' },
      { label: 'Region', value: 'West Africa' },
    ],
    tags: ['Atelier Gold', 'Verified'],
  },
  {
    id: 'asset-passport-tolu-adeyemi',
    kind: 'passport',
    name: 'Tolu Adeyemi',
    owner: 'Kora Atelier · West Africa',
    status: 'in-review',
    updatedAt: 'Yesterday',
    summary:
      'Passport in review with four of five provenance checks complete.',
    detail:
      'Atelier Silver passport awaiting a final bridal collection provenance reference before approval.',
    meta: [
      { label: 'Passport ID', value: 'DP-0218' },
      { label: 'Tier', value: 'Atelier Silver' },
      { label: 'Checks', value: '4 / 5' },
      { label: 'Region', value: 'West Africa' },
    ],
    tags: ['Atelier Silver', 'In review'],
  },
  {
    id: 'asset-passport-mei-tanaka',
    kind: 'passport',
    name: 'Mei Tanaka',
    owner: 'Tanaka Textiles · East Asia',
    status: 'verified',
    updatedAt: '3 days ago',
    summary:
      'Passport verified after identity and studio provenance were confirmed.',
    detail:
      'Atelier Silver passport covering textile provenance and studio verification for Tanaka Textiles.',
    meta: [
      { label: 'Passport ID', value: 'DP-0176' },
      { label: 'Tier', value: 'Atelier Silver' },
      { label: 'Checks', value: '5 / 5' },
      { label: 'Region', value: 'East Asia' },
    ],
    tags: ['Atelier Silver', 'Verified'],
  },
  {
    id: 'asset-passport-noah-bennett',
    kind: 'passport',
    name: 'Noah Bennett',
    owner: 'Bennett & Co · Europe',
    status: 'flagged',
    updatedAt: '4 hours ago',
    summary:
      'Passport held while a company registry filing mismatch is resolved.',
    detail:
      'Emerging tier passport flagged for a company number mismatch against the registry filing. Two of five checks complete.',
    meta: [
      { label: 'Passport ID', value: 'DP-0231' },
      { label: 'Tier', value: 'Emerging' },
      { label: 'Checks', value: '2 / 5' },
      { label: 'Region', value: 'Europe' },
    ],
    tags: ['Emerging', 'Registry hold'],
  },
];

export function managedAssetDrawerRecord(
  asset: AdminManagedAsset,
): AdminDrawerRecord {
  return {
    title: asset.name,
    subtitle: `${ADMIN_ASSET_KIND_LABELS[asset.kind]} · ${ADMIN_ASSET_STATUS_LABELS[asset.status]}`,
    description: asset.detail,
    meta: [
      { label: 'Owner', value: asset.owner },
      { label: 'Updated', value: asset.updatedAt },
      ...asset.meta,
    ],
    tags: asset.tags,
    footerHref:
      asset.kind === 'passport'
        ? '/governance/verification/designers'
        : '/ecosystem/directory/spotlights',
    footerLabel:
      asset.kind === 'passport'
        ? 'Open designer verification'
        : 'Open spotlight directory',
  };
}

export type AdminAlertSeverity = 'critical' | 'high' | 'medium';

export const ADMIN_ALERT_SEVERITY_LABELS: Record<AdminAlertSeverity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
};

export interface AdminPriorityAlert {
  id: string;
  title: string;
  description: string;
  severity: AdminAlertSeverity;
  source: string;
  time: string;
  relatedEntity: string;
  detail: string;
  meta: readonly AdminMetaField[];
  initiallyAcknowledged?: boolean;
}

export const ADMIN_PRIORITY_ALERTS: readonly AdminPriorityAlert[] = [
  {
    id: 'alert-spotlight-latency',
    title: 'Spotlight service latency above target',
    description:
      'Judging score aggregation is running at 214 ms against the 150 ms target.',
    severity: 'high',
    source: 'Platform monitoring',
    time: '12 minutes ago',
    relatedEntity: 'Spotlight service',
    detail:
      'The Spotlight service is degraded at 99.61% uptime. Follow up with the event platform team before judging closes on 16 Feb.',
    meta: [
      { label: 'Status', value: 'Degraded' },
      { label: 'Latency', value: '214 ms' },
      { label: 'Uptime', value: '99.61%' },
      { label: 'Owner', value: 'Event platform' },
    ],
  },
  {
    id: 'alert-counterfeit-listing',
    title: 'Counterfeit capsule listing reported',
    description:
      'Maison Lumière reported listing images matching a protected capsule sketch with altered labels.',
    severity: 'critical',
    source: 'Moderation reports',
    time: '1 hour ago',
    relatedEntity: 'Rio Capsule Store',
    detail:
      'Suspected counterfeit capsule listing reported by Maison Lumière. Automated reverse-image matching linked the listing to a protected brand capsule.',
    meta: [
      { label: 'Report type', value: 'Counterfeit' },
      { label: 'Severity', value: 'High' },
      { label: 'Status', value: 'Open' },
      { label: 'Reporter', value: 'Maison Lumière' },
    ],
  },
  {
    id: 'alert-bennett-registry',
    title: 'Bennett & Co registry mismatch',
    description: 'Company number mismatch flagged against registry filing.',
    severity: 'high',
    source: 'Verification queue',
    time: 'Yesterday',
    relatedEntity: 'Bennett & Co Ltd',
    detail:
      'Verification request held pending a company registry check. Two documents submitted and no reviewer assigned yet.',
    meta: [
      { label: 'Risk', value: 'High' },
      { label: 'Submitted', value: 'Yesterday' },
      { label: 'Reviewer', value: 'Unassigned' },
      { label: 'Documents', value: '2' },
    ],
  },
  {
    id: 'alert-duplicate-asset',
    title: 'Duplicate StyleBox asset escalated',
    description:
      'Fingerprint matched an existing StyleBox asset from another studio at 92% confidence.',
    severity: 'high',
    source: 'Automated flags',
    time: '30 minutes ago',
    relatedEntity: 'StyleBox · Atelier Promo',
    detail:
      'Escalated automatically because confidence exceeded the 85% auto-escalation threshold. Studio Aria Portfolio is the flagged entity.',
    meta: [
      { label: 'Confidence', value: '92%' },
      { label: 'Entity', value: 'Studio Aria Portfolio' },
      { label: 'Status', value: 'Escalated' },
      { label: 'Kind', value: 'Portfolio asset' },
    ],
  },
  {
    id: 'alert-harassment-comment',
    title: 'Harassing comment on showcase entry',
    description:
      'Comment #9912 was hidden from the Spotlight showcase pending moderation review.',
    severity: 'medium',
    source: 'Moderation reports',
    time: '2 hours ago',
    relatedEntity: 'Comment #9912',
    detail:
      'Reported by Tolu Adeyemi. Content is currently hidden while trust and safety completes the review.',
    meta: [
      { label: 'Report type', value: 'Harassment' },
      { label: 'Severity', value: 'High' },
      { label: 'Status', value: 'Open' },
      { label: 'Reporter', value: 'Tolu Adeyemi' },
    ],
    initiallyAcknowledged: true,
  },
];

function alertFooterFor(
  source: string,
): Pick<AdminDrawerRecord, 'footerHref' | 'footerLabel'> {
  if (source === 'Verification queue') {
    return {
      footerHref: '/governance/verification/queue',
      footerLabel: 'Open verification queue',
    };
  }
  if (source === 'Moderation reports') {
    return {
      footerHref: '/governance/moderation/reports',
      footerLabel: 'Open moderation reports',
    };
  }
  if (source === 'Automated flags') {
    return {
      footerHref: '/governance/moderation/flags',
      footerLabel: 'Open content flags',
    };
  }
  return {
    footerHref: '/ecosystem/monitoring/platform',
    footerLabel: 'Open platform health',
  };
}

export function alertDrawerRecord(alert: AdminPriorityAlert): AdminDrawerRecord {
  return {
    title: alert.title,
    subtitle: `${ADMIN_ALERT_SEVERITY_LABELS[alert.severity]} · ${alert.source}`,
    description: alert.detail,
    meta: [
      { label: 'Related entity', value: alert.relatedEntity },
      { label: 'Detected', value: alert.time },
      ...alert.meta,
    ],
    tags: [ADMIN_ALERT_SEVERITY_LABELS[alert.severity], alert.source],
    ...alertFooterFor(alert.source),
  };
}
