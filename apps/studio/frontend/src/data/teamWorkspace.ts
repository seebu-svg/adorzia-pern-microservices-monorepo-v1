import type { DashboardTone } from '@adorzia/ui';

import type { StudioBadgeVariant } from './studioModules';

/* --------------------------------------------------------------------------
 * My teams and team workspace
 * ------------------------------------------------------------------------ */

export type TeamWorkspaceStatus = 'Active' | 'In production' | 'Planning';

export interface StudioTeam {
  id: string;
  name: string;
  workspace: string;
  code: string;
  description: string;
  focus: string;
  role: string;
  owner: string;
  created: string;
  memberCount: number;
  projectCount: number;
  nextMilestone: string;
  cadence: string;
  status: TeamWorkspaceStatus;
  tone: DashboardTone;
}

export const STUDIO_TEAMS: readonly StudioTeam[] = [
  {
    id: 'team-maison-okafor',
    name: 'Maison Okafor Atelier',
    workspace: 'Maison Okafor · Core studio',
    code: 'MKO-ATELIER',
    description:
      'Core atelier team shaping eveningwear, bridal and editorial work from sketch to final fitting.',
    focus: 'Core collections and private client commissions.',
    role: 'Owner',
    owner: 'Amara Okafor',
    created: 'Founded Jun 2023',
    memberCount: 6,
    projectCount: 4,
    nextMilestone: 'Atelier Noir · SS27 first fitting · 08 Jan',
    cadence: 'Weekly production review · Thursdays at 10:00 WAT',
    status: 'Active',
    tone: 'accent',
  },
  {
    id: 'team-atelier-noir',
    name: 'Atelier Noir · SS27',
    workspace: 'Maison Lumière · Collaboration',
    code: 'ANO-SS27',
    description:
      'Project team delivering the twelve-look Atelier Noir collection with Maison Lumière.',
    focus: 'Runway storyboard, sampling and brand sign-off.',
    role: 'Team lead',
    owner: 'Amara Okafor',
    created: 'Started Sep 2026',
    memberCount: 4,
    projectCount: 2,
    nextMilestone: 'Brand review with Lena Fischer · 05 Jan',
    cadence: 'Daily standup · 09:30 WAT',
    status: 'In production',
    tone: 'info',
  },
  {
    id: 'team-bridal-capsule',
    name: 'Bridal Capsule',
    workspace: 'Maison Okafor · Bridal',
    code: 'BRD-CAPSULE',
    description:
      'Small specialist team developing hand-finished bridal gowns, veils and ceremonial separates.',
    focus: 'Hand embroidery, veil studies and private fittings.',
    role: 'Contributor',
    owner: 'Mina Rahman',
    created: 'Started Nov 2026',
    memberCount: 3,
    projectCount: 1,
    nextMilestone: 'Bridal lookbook 26 refresh · 18 Jan',
    cadence: 'Fortnightly fitting review · Mondays at 15:00 WAT',
    status: 'Planning',
    tone: 'success',
  },
];

export const TEAM_WORKSPACE_STATUS_BADGE: Record<
  TeamWorkspaceStatus,
  StudioBadgeVariant
> = {
  Active: 'success',
  'In production': 'info',
  Planning: 'warning',
};

/* --------------------------------------------------------------------------
 * Roles and permissions
 * ------------------------------------------------------------------------ */

export const TEAM_PERMISSIONS = [
  'Manage team',
  'Invite members',
  'Edit projects',
  'Publish work',
  'Review files',
] as const;

export type TeamPermission = (typeof TEAM_PERMISSIONS)[number];

export interface TeamRoleDefinition {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  permissions: readonly TeamPermission[];
  tone: DashboardTone;
}

export const TEAM_ROLES: readonly TeamRoleDefinition[] = [
  {
    id: 'role-owner',
    name: 'Owner',
    description:
      'Full control of the workspace, billing, roles and team settings.',
    memberCount: 1,
    permissions: [...TEAM_PERMISSIONS],
    tone: 'accent',
  },
  {
    id: 'role-lead-designer',
    name: 'Lead Designer',
    description:
      'Leads collections, assigns tasks and approves shared project work.',
    memberCount: 2,
    permissions: [
      'Invite members',
      'Edit projects',
      'Publish work',
      'Review files',
    ],
    tone: 'primary',
  },
  {
    id: 'role-contributor',
    name: 'Contributor',
    description:
      'Creates designs, advances assigned tasks and shares review files.',
    memberCount: 2,
    permissions: ['Edit projects', 'Review files'],
    tone: 'info',
  },
  {
    id: 'role-reviewer',
    name: 'Reviewer',
    description:
      'Read-only access to shared projects, design files and review notes.',
    memberCount: 1,
    permissions: ['Review files'],
    tone: 'muted',
  },
];

/* --------------------------------------------------------------------------
 * Shared projects
 * ------------------------------------------------------------------------ */

export type TeamProjectStatus =
  | 'In review'
  | 'Approved'
  | 'Published'
  | 'Draft';

export interface TeamSharedProject {
  id: string;
  title: string;
  client: string;
  season: string;
  teamId: string;
  status: TeamProjectStatus;
  progress: number;
  due: string;
  updated: string;
  contributorInitials: readonly string[];
  taskCount: number;
  fileCount: number;
}

export const TEAM_SHARED_PROJECTS: readonly TeamSharedProject[] = [
  {
    id: 'shared-project-atelier-noir',
    title: 'Atelier Noir · SS27',
    client: 'Maison Lumière',
    season: 'SS27',
    teamId: 'team-atelier-noir',
    status: 'In review',
    progress: 72,
    due: '09 Jan',
    updated: '2 hours ago',
    contributorInitials: ['AO', 'LF', 'MC', 'MR'],
    taskCount: 6,
    fileCount: 4,
  },
  {
    id: 'shared-project-resort-tailoring',
    title: 'Resort Tailoring 27',
    client: 'Maison Lumière',
    season: 'Resort 27',
    teamId: 'team-maison-okafor',
    status: 'Approved',
    progress: 92,
    due: '14 Feb',
    updated: '3 days ago',
    contributorInitials: ['AO', 'LF', 'MR'],
    taskCount: 4,
    fileCount: 3,
  },
  {
    id: 'shared-project-bridal-lookbook',
    title: 'Bridal Lookbook 26',
    client: 'Adorzia Spotlight',
    season: 'Bridal 26',
    teamId: 'team-bridal-capsule',
    status: 'Published',
    progress: 100,
    due: 'Completed',
    updated: '2 weeks ago',
    contributorInitials: ['AO', 'MJ', 'SR'],
    taskCount: 3,
    fileCount: 2,
  },
  {
    id: 'shared-project-capsule-04',
    title: 'Atelier Capsule 04',
    client: 'Internal',
    season: 'Resort 27',
    teamId: 'team-atelier-noir',
    status: 'Draft',
    progress: 35,
    due: '22 Jan',
    updated: 'Yesterday',
    contributorInitials: ['AO', 'MR', 'AK'],
    taskCount: 5,
    fileCount: 2,
  },
];

export const TEAM_PROJECT_STATUS_BADGE: Record<
  TeamProjectStatus,
  StudioBadgeVariant
> = {
  Draft: 'muted',
  'In review': 'warning',
  Approved: 'info',
  Published: 'success',
};

export const TEAM_PROJECT_STATUS_TONE: Record<
  TeamProjectStatus,
  DashboardTone
> = {
  Draft: 'muted',
  'In review': 'warning',
  Approved: 'info',
  Published: 'success',
};

/* --------------------------------------------------------------------------
 * Task assignments
 * ------------------------------------------------------------------------ */

export type TeamTaskStatus = 'To do' | 'In progress' | 'In review' | 'Done';
export type TeamTaskPriority = 'High' | 'Medium' | 'Low';

export interface TeamTaskAssignment {
  id: string;
  title: string;
  project: string;
  teamId: string;
  assignee: string;
  assigneeInitials: string;
  due: string;
  status: TeamTaskStatus;
  priority: TeamTaskPriority;
}

export const TEAM_TASK_ASSIGNMENTS: readonly TeamTaskAssignment[] = [
  {
    id: 'team-task-final-flats',
    title: 'Finalize technical flats for look 08',
    project: 'Atelier Noir · SS27',
    teamId: 'team-atelier-noir',
    assignee: 'Mina Rahman',
    assigneeInitials: 'MR',
    due: '04 Jan',
    status: 'In progress',
    priority: 'High',
  },
  {
    id: 'team-task-fabric-booking',
    title: 'Confirm silk dupion booking with mill',
    project: 'Atelier Noir · SS27',
    teamId: 'team-atelier-noir',
    assignee: 'Marcus Chen',
    assigneeInitials: 'MC',
    due: '06 Jan',
    status: 'To do',
    priority: 'High',
  },
  {
    id: 'team-task-lookbook-edit',
    title: 'Select final selects from studio shoot',
    project: 'Bridal Lookbook 26',
    teamId: 'team-bridal-capsule',
    assignee: 'Malik Johnson',
    assigneeInitials: 'MJ',
    due: '05 Jan',
    status: 'In review',
    priority: 'Medium',
  },
  {
    id: 'team-task-brand-notes',
    title: 'Consolidate brand review notes',
    project: 'Resort Tailoring 27',
    teamId: 'team-maison-okafor',
    assignee: 'Lena Fischer',
    assigneeInitials: 'LF',
    due: '07 Jan',
    status: 'In progress',
    priority: 'Medium',
  },
  {
    id: 'team-task-print-repeats',
    title: 'Prepare print repeats for textile review',
    project: 'Atelier Capsule 04',
    teamId: 'team-atelier-noir',
    assignee: 'Ari Khan',
    assigneeInitials: 'AK',
    due: '10 Jan',
    status: 'To do',
    priority: 'Low',
  },
  {
    id: 'team-task-fitting-schedule',
    title: 'Share fitting schedule with atelier',
    project: 'Atelier Noir · SS27',
    teamId: 'team-atelier-noir',
    assignee: 'Amara Okafor',
    assigneeInitials: 'AO',
    due: '03 Jan',
    status: 'Done',
    priority: 'Medium',
  },
];

export const TEAM_TASK_STATUS_BADGE: Record<
  TeamTaskStatus,
  StudioBadgeVariant
> = {
  'To do': 'muted',
  'In progress': 'info',
  'In review': 'warning',
  Done: 'success',
};

export const TEAM_TASK_PRIORITY_BADGE: Record<
  TeamTaskPriority,
  StudioBadgeVariant
> = {
  High: 'danger',
  Medium: 'warning',
  Low: 'muted',
};

export const TEAM_TASK_STATUS_FLOW: readonly TeamTaskStatus[] = [
  'To do',
  'In progress',
  'In review',
  'Done',
];

/* --------------------------------------------------------------------------
 * Shared design files
 * ------------------------------------------------------------------------ */

export type TeamFileAccess = 'Team' | 'Reviewers' | 'Private';
export type TeamFileKind = 'PDF' | 'AI' | 'PSD' | 'CLO';

export interface TeamDesignFile {
  id: string;
  name: string;
  kind: TeamFileKind;
  project: string;
  teamId: string;
  owner: string;
  size: string;
  modified: string;
  access: TeamFileAccess;
  tone: DashboardTone;
}

export const TEAM_DESIGN_FILES: readonly TeamDesignFile[] = [
  {
    id: 'team-file-tech-pack',
    name: 'Atelier Noir SS27 Tech Pack',
    kind: 'PDF',
    project: 'Atelier Noir · SS27',
    teamId: 'team-atelier-noir',
    owner: 'Mina Rahman',
    size: '18.4 MB',
    modified: '2 hours ago',
    access: 'Team',
    tone: 'accent',
  },
  {
    id: 'team-file-print-repeats',
    name: 'Indigo Heritage Print Repeats',
    kind: 'AI',
    project: 'Atelier Capsule 04',
    teamId: 'team-atelier-noir',
    owner: 'Ari Khan',
    size: '42.1 MB',
    modified: 'Yesterday',
    access: 'Reviewers',
    tone: 'info',
  },
  {
    id: 'team-file-drape-study',
    name: 'Velvet Noir Drape Study',
    kind: 'PSD',
    project: 'Atelier Noir · SS27',
    teamId: 'team-atelier-noir',
    owner: 'Malik Johnson',
    size: '126 MB',
    modified: '3 days ago',
    access: 'Team',
    tone: 'success',
  },
  {
    id: 'team-file-resort-fits',
    name: 'Resort Tailoring Fit Notes',
    kind: 'CLO',
    project: 'Resort Tailoring 27',
    teamId: 'team-maison-okafor',
    owner: 'Marcus Chen',
    size: '8.2 MB',
    modified: '5 days ago',
    access: 'Private',
    tone: 'primary',
  },
];

export const TEAM_FILE_ACCESS_BADGE: Record<
  TeamFileAccess,
  StudioBadgeVariant
> = {
  Team: 'success',
  Reviewers: 'info',
  Private: 'muted',
};

export const TEAM_FILE_KIND_TONE: Record<TeamFileKind, DashboardTone> = {
  PDF: 'accent',
  AI: 'info',
  PSD: 'success',
  CLO: 'primary',
};

/* --------------------------------------------------------------------------
 * Team invitations
 * ------------------------------------------------------------------------ */

export type TeamInvitationStatus = 'Invited' | 'Pending';

export interface TeamInvitation {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  team: string;
  sent: string;
  expires: string;
  status: TeamInvitationStatus;
  tone: DashboardTone;
}

export const TEAM_INVITATIONS: readonly TeamInvitation[] = [
  {
    id: 'invitation-sofia-rossi',
    name: 'Sofia Rossi',
    initials: 'SR',
    email: 'sofia.rossi@studiomarchetti.it',
    role: 'Stylist',
    team: 'Maison Okafor Atelier',
    sent: '22 Dec 2026',
    expires: '05 Jan 2027',
    status: 'Invited',
    tone: 'info',
  },
  {
    id: 'invitation-ari-khan',
    name: 'Ari Khan',
    initials: 'AK',
    email: 'ari.khan@indusprint.studio',
    role: 'Textile Designer',
    team: 'Atelier Noir · SS27',
    sent: '18 Dec 2026',
    expires: '01 Jan 2027',
    status: 'Pending',
    tone: 'warning',
  },
];

export const TEAM_INVITATION_STATUS_BADGE: Record<
  TeamInvitationStatus,
  StudioBadgeVariant
> = {
  Invited: 'info',
  Pending: 'warning',
};

/* --------------------------------------------------------------------------
 * Team settings
 * ------------------------------------------------------------------------ */

export const TEAM_WORKSPACE_PLANS = [
  'Studio workspace',
  'Brand collaboration',
  'Private atelier',
] as const;

export type TeamWorkspacePlan = (typeof TEAM_WORKSPACE_PLANS)[number];

export const TEAM_SETTINGS = {
  plan: 'Studio workspace' as TeamWorkspacePlan,
  defaultRole: 'Contributor',
} as const;

export interface TeamSettingOption {
  id: string;
  label: string;
  description: string;
  defaultEnabled: boolean;
}

export const TEAM_SETTING_OPTIONS: readonly TeamSettingOption[] = [
  {
    id: 'member-invites',
    label: 'Allow member invitations',
    description:
      'Let leads and contributors invite collaborators to shared projects.',
    defaultEnabled: true,
  },
  {
    id: 'file-approvals',
    label: 'Require file sharing approval',
    description:
      'Design files must be approved before they leave the workspace.',
    defaultEnabled: false,
  },
  {
    id: 'weekly-digest',
    label: 'Weekly team digest',
    description:
      'Send a Monday summary of tasks, files and project milestones.',
    defaultEnabled: true,
  },
  {
    id: 'guest-review',
    label: 'Guest reviewer access',
    description:
      'Allow time-limited review links for brands and external editors.',
    defaultEnabled: true,
  },
];
