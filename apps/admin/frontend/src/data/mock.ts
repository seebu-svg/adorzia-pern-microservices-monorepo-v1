export interface AdminMetaField {
  label: string;
  value: string;
}

/** Drawer-ready projection of any Admin record inspected from tables and queues. */
export interface AdminDrawerRecord {
  title: string;
  subtitle?: string;
  description?: string;
  meta: readonly AdminMetaField[];
  tags?: readonly string[];
  footerHref?: string;
  footerLabel?: string;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export const RISK_LEVEL_LABELS: Record<RiskLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export type VerificationStatus =
  | 'pending'
  | 'in-review'
  | 'verified'
  | 'rejected';

export const VERIFICATION_STATUS_LABELS: Record<VerificationStatus, string> = {
  pending: 'Pending',
  'in-review': 'In review',
  verified: 'Verified',
  rejected: 'Rejected',
};

export type VerificationKind = 'designer' | 'brand';

export const VERIFICATION_KIND_LABELS: Record<VerificationKind, string> = {
  designer: 'Designer',
  brand: 'Brand',
};

export interface AdminVerificationRecord {
  id: string;
  name: string;
  kind: VerificationKind;
  entity: string;
  submittedAt: string;
  status: VerificationStatus;
  documents: number;
  region: string;
  reviewer: string;
  risk: RiskLevel;
  notes: string;
}

export const ADMIN_VERIFICATION_QUEUE: readonly AdminVerificationRecord[] = [
  {
    id: 'ver-ndlovu-studio',
    name: 'Naledi Ndlovu',
    kind: 'designer',
    entity: 'Ndlovu Studio',
    submittedAt: '2 hours ago',
    status: 'pending',
    documents: 3,
    region: 'West Africa',
    reviewer: 'Unassigned',
    risk: 'low',
    notes: 'Identity documents and portfolio attestation uploaded for review.',
  },
  {
    id: 'ver-maison-lumiere',
    name: 'Maison Lumière',
    kind: 'brand',
    entity: 'Maison Lumière SARL',
    submittedAt: '5 hours ago',
    status: 'in-review',
    documents: 4,
    region: 'Europe',
    reviewer: 'Priya Nair',
    risk: 'medium',
    notes: 'Business registration matches VAT records; awaiting director check.',
  },
  {
    id: 'ver-bennett-co',
    name: 'Bennett & Co',
    kind: 'brand',
    entity: 'Bennett & Co Ltd',
    submittedAt: 'Yesterday',
    status: 'pending',
    documents: 2,
    region: 'Europe',
    reviewer: 'Unassigned',
    risk: 'high',
    notes: 'Company number mismatch flagged against registry filing.',
  },
  {
    id: 'ver-tanaka-textiles',
    name: 'Mei Tanaka',
    kind: 'designer',
    entity: 'Tanaka Textiles',
    submittedAt: '2 days ago',
    status: 'verified',
    documents: 3,
    region: 'East Asia',
    reviewer: 'Priya Nair',
    risk: 'low',
    notes: 'Portfolio provenance and identity confirmed.',
  },
  {
    id: 'ver-silva-objetos',
    name: 'Ana Silva',
    kind: 'designer',
    entity: 'Silva Objetos',
    submittedAt: '3 days ago',
    status: 'in-review',
    documents: 2,
    region: 'Europe',
    reviewer: 'Marcus Bell',
    risk: 'low',
    notes: 'Second reference requested for textile provenance.',
  },
  {
    id: 'ver-ibrahim-atelier',
    name: 'Yusuf Ibrahim',
    kind: 'designer',
    entity: 'Ibrahim Atelier',
    submittedAt: '4 days ago',
    status: 'rejected',
    documents: 1,
    region: 'West Africa',
    reviewer: 'Marcus Bell',
    risk: 'high',
    notes: 'Missing identity document; resubmission requested.',
  },
];

export type AdminAccountStatus = 'active' | 'pending' | 'suspended' | 'review';

export const ADMIN_ACCOUNT_STATUS_LABELS: Record<
  AdminAccountStatus,
  string
> = {
  active: 'Active',
  pending: 'Pending',
  suspended: 'Suspended',
  review: 'In review',
};

export interface AdminDesignerRecord {
  id: string;
  name: string;
  studio: string;
  discipline: string;
  level: string;
  region: string;
  status: AdminAccountStatus;
  portfolioCount: number;
  joinedAt: string;
  verified: boolean;
  notes: string;
}

export const ADMIN_DESIGNERS: readonly AdminDesignerRecord[] = [
  {
    id: 'designer-amara-okafor',
    name: 'Amara Okafor',
    studio: 'Maison Okafor',
    discipline: 'Eveningwear',
    level: 'Atelier Gold',
    region: 'West Africa',
    status: 'active',
    portfolioCount: 18,
    joinedAt: 'Mar 2024',
    verified: true,
    notes: 'Flagship designer with continuous verification standing.',
  },
  {
    id: 'designer-tolu-adeyemi',
    name: 'Tolu Adeyemi',
    studio: 'Kora Atelier',
    discipline: 'Bridal',
    level: 'Atelier Silver',
    region: 'West Africa',
    status: 'active',
    portfolioCount: 12,
    joinedAt: 'Jul 2024',
    verified: true,
    notes: 'Bridal specialist with complete identity verification.',
  },
  {
    id: 'designer-sofia-marchetti',
    name: 'Sofia Marchetti',
    studio: 'Studio Marchetti',
    discipline: 'Knitwear',
    level: 'Atelier Silver',
    region: 'Europe',
    status: 'active',
    portfolioCount: 14,
    joinedAt: 'Jan 2024',
    verified: true,
    notes: 'European knitwear designer in good standing.',
  },
  {
    id: 'designer-noah-bennett',
    name: 'Noah Bennett',
    studio: 'Bennett & Co',
    discipline: 'Tailoring',
    level: 'Emerging',
    region: 'Europe',
    status: 'review',
    portfolioCount: 7,
    joinedAt: 'Nov 2026',
    verified: false,
    notes: 'Verification held pending company registry check.',
  },
  {
    id: 'designer-mei-tanaka',
    name: 'Mei Tanaka',
    studio: 'Tanaka Textiles',
    discipline: 'Textiles',
    level: 'Atelier Silver',
    region: 'East Asia',
    status: 'active',
    portfolioCount: 11,
    joinedAt: 'May 2025',
    verified: true,
    notes: 'Textile practitioner with verified studio provenance.',
  },
  {
    id: 'designer-kwame-mensah',
    name: 'Kwame Mensah',
    studio: 'Mensah Studio',
    discipline: 'Print',
    level: 'Emerging',
    region: 'West Africa',
    status: 'pending',
    portfolioCount: 4,
    joinedAt: 'Dec 2026',
    verified: false,
    notes: 'New account awaiting initial verification review.',
  },
];

export interface AdminBrandRecord {
  id: string;
  name: string;
  industry: string;
  location: string;
  status: AdminAccountStatus;
  teamSize: number;
  projects: number;
  joinedAt: string;
  verified: boolean;
  notes: string;
}

export const ADMIN_BRANDS: readonly AdminBrandRecord[] = [
  {
    id: 'brand-maison-lumiere',
    name: 'Maison Lumière',
    industry: 'Luxury fashion house',
    location: 'Paris, France',
    status: 'active',
    teamSize: 8,
    projects: 5,
    joinedAt: 'Feb 2024',
    verified: true,
    notes: 'Verified brand account with active recruitment briefs.',
  },
  {
    id: 'brand-kora-group',
    name: 'Kora Group',
    industry: 'Bridal retail',
    location: 'Accra, Ghana',
    status: 'active',
    teamSize: 12,
    projects: 3,
    joinedAt: 'Sep 2024',
    verified: true,
    notes: 'Regional bridal retailer collaborating across West Africa.',
  },
  {
    id: 'brand-rossi-casa',
    name: 'Casa Rossi',
    industry: 'Eveningwear',
    location: 'Milan, Italy',
    status: 'review',
    teamSize: 5,
    projects: 2,
    joinedAt: 'Oct 2026',
    verified: false,
    notes: 'Business documents under review for EU registration.',
  },
  {
    id: 'brand-lindqvist',
    name: 'Lindqvist Workwear',
    industry: 'Workwear',
    location: 'Stockholm, Sweden',
    status: 'active',
    teamSize: 6,
    projects: 4,
    joinedAt: 'Jun 2025',
    verified: true,
    notes: 'Workwear brand with traceable mill partnerships.',
  },
  {
    id: 'brand-park-house',
    name: 'Park Atelier House',
    industry: 'Couture',
    location: 'Seoul, South Korea',
    status: 'pending',
    teamSize: 4,
    projects: 1,
    joinedAt: 'Dec 2026',
    verified: false,
    notes: 'Awaiting initial company verification.',
  },
  {
    id: 'brand-dupuont',
    name: 'Maison Dupont',
    industry: 'Resortwear',
    location: 'Lyon, France',
    status: 'active',
    teamSize: 7,
    projects: 3,
    joinedAt: 'Apr 2025',
    verified: true,
    notes: 'Verified brand focused on regional linen sourcing.',
  },
];

export type ReportType =
  | 'counterfeit'
  | 'harassment'
  | 'plagiarism'
  | 'misleading'
  | 'spam';

export const REPORT_TYPE_LABELS: Record<ReportType, string> = {
  counterfeit: 'Counterfeit',
  harassment: 'Harassment',
  plagiarism: 'Plagiarism',
  misleading: 'Misleading claim',
  spam: 'Spam',
};

export type ReportSeverity = 'high' | 'medium' | 'low';

export const REPORT_SEVERITY_LABELS: Record<ReportSeverity, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export type ReportStatus = 'open' | 'triage' | 'resolved';

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  open: 'Open',
  triage: 'Triaging',
  resolved: 'Resolved',
};

export interface AdminReport {
  id: string;
  subject: string;
  type: ReportType;
  reporter: string;
  reportedEntity: string;
  severity: ReportSeverity;
  status: ReportStatus;
  createdAt: string;
  notes: string;
}

export const ADMIN_REPORTS: readonly AdminReport[] = [
  {
    id: 'report-rio-capsule',
    subject: 'Suspected counterfeit capsule listing',
    type: 'counterfeit',
    reporter: 'Maison Lumière',
    reportedEntity: 'Rio Capsule Store',
    severity: 'high',
    status: 'open',
    createdAt: '1 hour ago',
    notes:
      'Listing images match a protected capsule sketch with altered labels.',
  },
  {
    id: 'report-plagiarism-storyboard',
    subject: 'Portfolio plagiarism claim',
    type: 'plagiarism',
    reporter: 'Amara Okafor',
    reportedEntity: 'Studio Aria Portfolio',
    severity: 'medium',
    status: 'triage',
    createdAt: '4 hours ago',
    notes: 'Two storyboard panels appear to duplicate a StyleBox asset.',
  },
  {
    id: 'report-spam-briefs',
    subject: 'Repeated spam brief applications',
    type: 'spam',
    reporter: 'System detection',
    reportedEntity: 'Brief #4821 applicants',
    severity: 'low',
    status: 'resolved',
    createdAt: 'Yesterday',
    notes: 'Automated rate limit resolved duplicate applications.',
  },
  {
    id: 'report-harassment-comment',
    subject: 'Harassing comment on showcase entry',
    type: 'harassment',
    reporter: 'Tolu Adeyemi',
    reportedEntity: 'Comment #9912',
    severity: 'high',
    status: 'open',
    createdAt: '2 hours ago',
    notes: 'Comment hidden pending moderation review.',
  },
  {
    id: 'report-misleading-sustain',
    subject: 'Misleading sustainability claim',
    type: 'misleading',
    reporter: 'Audit monitor',
    reportedEntity: 'Linea Materials profile',
    severity: 'medium',
    status: 'triage',
    createdAt: '6 hours ago',
    notes: 'Claimed certification not present in verification records.',
  },
  {
    id: 'report-counterfeit-swatch',
    subject: 'Counterfeit swatch set',
    type: 'counterfeit',
    reporter: 'Mei Tanaka',
    reportedEntity: 'Indigo Market',
    severity: 'medium',
    status: 'resolved',
    createdAt: '2 days ago',
    notes: 'Listing removed and designer notified.',
  },
];

export type FlagKind = 'portfolio' | 'comment' | 'listing' | 'profile';

export const FLAG_KIND_LABELS: Record<FlagKind, string> = {
  portfolio: 'Portfolio asset',
  comment: 'Comment',
  listing: 'Listing',
  profile: 'Profile',
};

export type FlagStatus = 'flagged' | 'cleared' | 'escalated';

export const FLAG_STATUS_LABELS: Record<FlagStatus, string> = {
  flagged: 'Flagged',
  cleared: 'Cleared',
  escalated: 'Escalated',
};

export interface AdminFlag {
  id: string;
  target: string;
  kind: FlagKind;
  reason: string;
  confidence: number;
  status: FlagStatus;
  detectedAt: string;
  entity: string;
  notes: string;
}

export const ADMIN_FLAGS: readonly AdminFlag[] = [
  {
    id: 'flag-portfolio-duplicate',
    target: 'StyleBox · Atelier Promo',
    kind: 'portfolio',
    reason: 'Duplicate asset fingerprint',
    confidence: 92,
    status: 'escalated',
    detectedAt: '30 minutes ago',
    entity: 'Studio Aria Portfolio',
    notes: 'Fingerprint matched an existing StyleBox asset from another studio.',
  },
  {
    id: 'flag-comment-language',
    target: 'Comment #9912',
    kind: 'comment',
    reason: 'Abusive language',
    confidence: 88,
    status: 'flagged',
    detectedAt: '2 hours ago',
    entity: 'Spotlight Showcase entry',
    notes: 'Held from public display pending human moderation.',
  },
  {
    id: 'flag-listing-images',
    target: 'Listing · Rio Capsule',
    kind: 'listing',
    reason: 'Reverse-image match',
    confidence: 81,
    status: 'flagged',
    detectedAt: '3 hours ago',
    entity: 'Rio Capsule Store',
    notes: 'Matched product imagery against a protected brand capsule.',
  },
  {
    id: 'flag-profile-cert',
    target: 'Profile · Linea Materials',
    kind: 'profile',
    reason: 'Unverified certification claim',
    confidence: 66,
    status: 'cleared',
    detectedAt: 'Yesterday',
    entity: 'Linea Materials',
    notes: 'Certification document supplied and accepted by reviewer.',
  },
  {
    id: 'flag-portfolio-watermark',
    target: 'Portfolio · Archive 04',
    kind: 'portfolio',
    reason: 'Stock watermark detected',
    confidence: 57,
    status: 'flagged',
    detectedAt: 'Yesterday',
    entity: 'Studio Aria Portfolio',
    notes: 'Low-confidence match queued for manual inspection.',
  },
];

export type AuditOutcome = 'success' | 'denied' | 'warning';

export const AUDIT_OUTCOME_LABELS: Record<AuditOutcome, string> = {
  success: 'Success',
  denied: 'Denied',
  warning: 'Warning',
};

export interface AdminAuditEntry {
  id: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
  timestamp: string;
  ip: string;
  outcome: AuditOutcome;
  notes: string;
}

export const ADMIN_AUDIT_LOG: readonly AdminAuditEntry[] = [
  {
    id: 'audit-1041',
    actor: 'Priya Nair',
    role: 'Verification lead',
    action: 'Approved designer verification',
    entity: 'Tanaka Textiles',
    timestamp: 'Dec 28 · 09:42',
    ip: '10.2.14.8',
    outcome: 'success',
    notes: 'Identity and studio provenance confirmed.',
  },
  {
    id: 'audit-1040',
    actor: 'Marcus Bell',
    role: 'Trust & safety',
    action: 'Hid reported comment',
    entity: 'Comment #9912',
    timestamp: 'Dec 28 · 09:15',
    ip: '10.2.14.22',
    outcome: 'success',
    notes: 'Comment hidden pending moderation follow-up.',
  },
  {
    id: 'audit-1039',
    actor: 'System',
    role: 'Automation',
    action: 'Escalated duplicate asset flag',
    entity: 'StyleBox · Atelier Promo',
    timestamp: 'Dec 28 · 08:58',
    ip: 'internal',
    outcome: 'warning',
    notes: 'Confidence 92% exceeded auto-escalation threshold.',
  },
  {
    id: 'audit-1038',
    actor: 'Priya Nair',
    role: 'Verification lead',
    action: 'Requested additional documents',
    entity: 'Maison Lumière SARL',
    timestamp: 'Dec 28 · 08:30',
    ip: '10.2.14.8',
    outcome: 'success',
    notes: 'Director identity check pending.',
  },
  {
    id: 'audit-1037',
    actor: 'Unknown session',
    role: 'Unauthenticated',
    action: 'Attempted audit log export',
    entity: 'Audit logs',
    timestamp: 'Dec 28 · 07:54',
    ip: '203.0.113.42',
    outcome: 'denied',
    notes: 'Blocked by role-based access control.',
  },
  {
    id: 'audit-1036',
    actor: 'Marcus Bell',
    role: 'Trust & safety',
    action: 'Rejected verification request',
    entity: 'Ibrahim Atelier',
    timestamp: 'Dec 27 · 17:20',
    ip: '10.2.14.22',
    outcome: 'success',
    notes: 'Missing identity document; resubmission requested.',
  },
  {
    id: 'audit-1035',
    actor: 'System',
    role: 'Automation',
    action: 'Resolved duplicate applications',
    entity: 'Brief #4821 applicants',
    timestamp: 'Dec 27 · 15:02',
    ip: 'internal',
    outcome: 'success',
    notes: 'Rate-limit automation cleared repeated submissions.',
  },
  {
    id: 'audit-1034',
    actor: 'Nadia Haddad',
    role: 'Platform admin',
    action: 'Updated moderation rubric',
    entity: 'Moderation policy',
    timestamp: 'Dec 27 · 11:45',
    ip: '10.2.14.3',
    outcome: 'success',
    notes: 'Raised image-match sensitivity to 80%.',
  },
];

export type MetricTrend = 'up' | 'down' | 'flat';

export interface AdminPlatformMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: MetricTrend;
  context: string;
}

export const ADMIN_PLATFORM_METRICS: readonly AdminPlatformMetric[] = [
  {
    id: 'metric-designers',
    label: 'Active designers',
    value: '1,284',
    delta: '+4.2%',
    trend: 'up',
    context: 'vs. last 30 days',
  },
  {
    id: 'metric-brands',
    label: 'Active brands',
    value: '312',
    delta: '+2.8%',
    trend: 'up',
    context: 'vs. last 30 days',
  },
  {
    id: 'metric-verification',
    label: 'Verification queue',
    value: '14',
    delta: '-3',
    trend: 'down',
    context: 'pending reviews',
  },
  {
    id: 'metric-reports',
    label: 'Open reports',
    value: '5',
    delta: '+1',
    trend: 'up',
    context: 'moderation backlog',
  },
  {
    id: 'metric-sla',
    label: 'Verification SLA',
    value: '96%',
    delta: '+1.4%',
    trend: 'up',
    context: 'resolved in 24h',
  },
  {
    id: 'metric-errors',
    label: 'API error rate',
    value: '0.21%',
    delta: '-0.05%',
    trend: 'down',
    context: 'rolling 24h',
  },
];

export type ServiceHealthStatus = 'operational' | 'degraded' | 'down';

export const SERVICE_HEALTH_LABELS: Record<ServiceHealthStatus, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  down: 'Down',
};

export interface AdminServiceHealth {
  id: string;
  name: string;
  status: ServiceHealthStatus;
  latencyMs: number;
  uptime: string;
  owner: string;
  notes: string;
}

export const ADMIN_SERVICES: readonly AdminServiceHealth[] = [
  {
    id: 'service-gateway',
    name: 'API gateway',
    status: 'operational',
    latencyMs: 42,
    uptime: '99.98%',
    owner: 'Platform engineering',
    notes: 'Routing and rate limiting within target thresholds.',
  },
  {
    id: 'service-studio',
    name: 'Studio service',
    status: 'operational',
    latencyMs: 68,
    uptime: '99.95%',
    owner: 'Creative platform',
    notes: 'StyleBox and portfolio endpoints healthy.',
  },
  {
    id: 'service-brands',
    name: 'Brands service',
    status: 'operational',
    latencyMs: 74,
    uptime: '99.93%',
    owner: 'Brand platform',
    notes: 'Recruitment and project endpoints healthy.',
  },
  {
    id: 'service-spotlight',
    name: 'Spotlight service',
    status: 'degraded',
    latencyMs: 214,
    uptime: '99.61%',
    owner: 'Event platform',
    notes: 'Judging score aggregation latency above target.',
  },
  {
    id: 'service-notifications',
    name: 'Notification worker',
    status: 'operational',
    latencyMs: 58,
    uptime: '99.97%',
    owner: 'Messaging',
    notes: 'Queue depth nominal; no failed deliveries.',
  },
];

export interface AdminGrowthSignal {
  id: string;
  label: string;
  value: string;
  change: string;
  period: string;
  notes: string;
}

export const ADMIN_GROWTH_SIGNALS: readonly AdminGrowthSignal[] = [
  {
    id: 'growth-signups',
    label: 'Designer signups',
    value: '184',
    change: '+18%',
    period: 'Last 30 days',
    notes: 'Significant uplift following the Spotlight season launch.',
  },
  {
    id: 'growth-briefs',
    label: 'Briefs published',
    value: '63',
    change: '+11%',
    period: 'Last 30 days',
    notes: 'Brands increased recruitment activity across Europe and West Africa.',
  },
  {
    id: 'growth-projects',
    label: 'Projects launched',
    value: '28',
    change: '+7%',
    period: 'Last 30 days',
    notes: 'Capsule collaborations reaching production smoothly.',
  },
  {
    id: 'growth-retention',
    label: 'Designer retention',
    value: '91%',
    change: '+2.1%',
    period: 'Rolling 90 days',
    notes: 'Onboarding improvements correlate with higher first-project rates.',
  },
  {
    id: 'growth-applications',
    label: 'Spotlight applications',
    value: '412',
    change: '+34%',
    period: 'Season 05',
    notes: 'Submission volume tracking ahead of the previous season.',
  },
];

export interface AdminInfoCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  meta: readonly AdminMetaField[];
  tags?: readonly string[];
}

export const ADMIN_SETTINGS: readonly AdminInfoCard[] = [
  {
    id: 'settings-access',
    title: 'Platform access',
    subtitle: 'Roles, permissions and SSO enforcement',
    description:
      'Review administrator roles, approval limits and role-based access policies.',
    meta: [
      { label: 'Admins', value: '18' },
      { label: 'Roles', value: '6' },
    ],
    tags: ['Access'],
  },
  {
    id: 'settings-workspace',
    title: 'Workspace preferences',
    subtitle: 'Navigation, density and appearance',
    description:
      'Sidebar preference persists per app in browser storage. Appearance follows the shared theme provider.',
    meta: [
      { label: 'Sidebar', value: 'Persisted' },
      { label: 'Theme', value: 'Light / dark / system' },
    ],
    tags: ['Layout'],
  },
  {
    id: 'settings-policy',
    title: 'Moderation policy',
    subtitle: 'Escalation thresholds and review SLAs',
    description:
      'Configure automated flag confidence thresholds and review targets.',
    meta: [
      { label: 'Auto-escalate', value: '85% confidence' },
      { label: 'Review SLA', value: '24 hours' },
    ],
    tags: ['Policy'],
  },
  {
    id: 'settings-notifications',
    title: 'Notifications',
    subtitle: 'Verification, reports and platform alerts',
    description:
      'Choose which governance events notify the administration team.',
    meta: [
      { label: 'Channels', value: 'In-app, email' },
      { label: 'Digest', value: 'Hourly' },
    ],
    tags: ['Alerts'],
  },
];

export function verificationDrawerRecord(
  record: AdminVerificationRecord,
): AdminDrawerRecord {
  return {
    title: record.name,
    subtitle: `${VERIFICATION_KIND_LABELS[record.kind]} verification · ${VERIFICATION_STATUS_LABELS[record.status]}`,
    description: record.notes,
    meta: [
      { label: 'Entity', value: record.entity },
      { label: 'Submitted', value: record.submittedAt },
      { label: 'Documents', value: String(record.documents) },
      { label: 'Region', value: record.region },
      { label: 'Reviewer', value: record.reviewer },
      { label: 'Risk', value: RISK_LEVEL_LABELS[record.risk] },
    ],
    tags: [
      VERIFICATION_KIND_LABELS[record.kind],
      VERIFICATION_STATUS_LABELS[record.status],
    ],
    footerHref: '/governance/verification/queue',
    footerLabel: 'Open verification queue',
  };
}

export function designerDrawerRecord(
  record: AdminDesignerRecord,
): AdminDrawerRecord {
  return {
    title: record.name,
    subtitle: `${record.studio} · ${record.discipline}`,
    description: record.notes,
    meta: [
      { label: 'Status', value: ADMIN_ACCOUNT_STATUS_LABELS[record.status] },
      { label: 'Level', value: record.level },
      { label: 'Region', value: record.region },
      { label: 'Portfolio', value: `${record.portfolioCount} pieces` },
      { label: 'Joined', value: record.joinedAt },
      { label: 'Verification', value: record.verified ? 'Verified' : 'Pending' },
    ],
    tags: [record.discipline, record.level],
    footerHref: '/governance/verification/designers',
    footerLabel: 'Open designer verification',
  };
}

export function brandDrawerRecord(
  record: AdminBrandRecord,
): AdminDrawerRecord {
  return {
    title: record.name,
    subtitle: `${record.industry} · ${record.location}`,
    description: record.notes,
    meta: [
      { label: 'Status', value: ADMIN_ACCOUNT_STATUS_LABELS[record.status] },
      { label: 'Team size', value: String(record.teamSize) },
      { label: 'Projects', value: String(record.projects) },
      { label: 'Joined', value: record.joinedAt },
      { label: 'Verification', value: record.verified ? 'Verified' : 'Pending' },
    ],
    tags: [record.industry],
    footerHref: '/governance/verification/brands',
    footerLabel: 'Open brand verification',
  };
}

export function reportDrawerRecord(record: AdminReport): AdminDrawerRecord {
  return {
    title: record.subject,
    subtitle: `${REPORT_TYPE_LABELS[record.type]} · ${REPORT_STATUS_LABELS[record.status]}`,
    description: record.notes,
    meta: [
      { label: 'Reported entity', value: record.reportedEntity },
      { label: 'Reporter', value: record.reporter },
      { label: 'Severity', value: REPORT_SEVERITY_LABELS[record.severity] },
      { label: 'Status', value: REPORT_STATUS_LABELS[record.status] },
      { label: 'Created', value: record.createdAt },
      { label: 'Type', value: REPORT_TYPE_LABELS[record.type] },
    ],
    tags: [REPORT_SEVERITY_LABELS[record.severity], REPORT_TYPE_LABELS[record.type]],
    footerHref: '/governance/moderation/reports',
    footerLabel: 'Open moderation reports',
  };
}

export function flagDrawerRecord(record: AdminFlag): AdminDrawerRecord {
  return {
    title: record.target,
    subtitle: `${FLAG_KIND_LABELS[record.kind]} · ${FLAG_STATUS_LABELS[record.status]}`,
    description: record.notes,
    meta: [
      { label: 'Reason', value: record.reason },
      { label: 'Confidence', value: `${record.confidence}%` },
      { label: 'Entity', value: record.entity },
      { label: 'Detected', value: record.detectedAt },
    ],
    tags: [FLAG_KIND_LABELS[record.kind], FLAG_STATUS_LABELS[record.status]],
    footerHref: '/governance/moderation/flags',
    footerLabel: 'Open content flags',
  };
}

export function auditDrawerRecord(record: AdminAuditEntry): AdminDrawerRecord {
  return {
    title: record.action,
    subtitle: `${record.actor} · ${record.role}`,
    description: record.notes,
    meta: [
      { label: 'Entity', value: record.entity },
      { label: 'Timestamp', value: record.timestamp },
      { label: 'Outcome', value: AUDIT_OUTCOME_LABELS[record.outcome] },
      { label: 'IP address', value: record.ip },
      { label: 'Entry', value: record.id },
    ],
    tags: [AUDIT_OUTCOME_LABELS[record.outcome]],
    footerHref: '/audit-logs',
    footerLabel: 'Open audit logs',
  };
}

export function serviceDrawerRecord(
  record: AdminServiceHealth,
): AdminDrawerRecord {
  return {
    title: record.name,
    subtitle: `${SERVICE_HEALTH_LABELS[record.status]} · ${record.owner}`,
    description: record.notes,
    meta: [
      { label: 'Status', value: SERVICE_HEALTH_LABELS[record.status] },
      { label: 'Latency', value: `${record.latencyMs} ms` },
      { label: 'Uptime', value: record.uptime },
      { label: 'Owner', value: record.owner },
    ],
    tags: [SERVICE_HEALTH_LABELS[record.status]],
    footerHref: '/ecosystem/monitoring/platform',
    footerLabel: 'Open platform health',
  };
}

export function growthDrawerRecord(
  record: AdminGrowthSignal,
): AdminDrawerRecord {
  return {
    title: record.label,
    subtitle: `${record.period} · ${record.change}`,
    description: record.notes,
    meta: [
      { label: 'Value', value: record.value },
      { label: 'Change', value: record.change },
      { label: 'Period', value: record.period },
    ],
    tags: ['Growth'],
    footerHref: '/ecosystem/monitoring/growth',
    footerLabel: 'Open growth signals',
  };
}
