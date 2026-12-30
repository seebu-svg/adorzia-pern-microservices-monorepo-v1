import {
  Building2,
  CalendarDays,
  Check,
  Clock,
  FileText,
  FolderKanban,
  ListChecks,
  Lock,
  Mail,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserCheck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  Link,
  ProgressIndicator,
  Tabs,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { GanttChart, WorkloadChart } from '../../../components/charts';
import {
  EditorialEmpty,
  SwatchRibbon,
  TextureSurface,
} from '../../../components/editorial';
import {
  TEAM_GANTT_LANES,
  TEAM_GANTT_TODAY,
  TEAM_GANTT_WINDOWS,
  TEAM_WORKLOAD_ROWS,
  TEAM_WORKLOAD_STATUSES,
} from '../../../data/studioAnalytics';
import {
  TEAM_STATUS_BADGE,
  type StudioTeamMember,
} from '../../../data/studioModules';
import { STUDIO_ILLUSTRATIONS, stableHash } from '../../../data/studioImagery';
import {
  TEAM_DESIGN_FILES,
  TEAM_FILE_ACCESS_BADGE,
  TEAM_FILE_KIND_TONE,
  TEAM_INVITATION_STATUS_BADGE,
  TEAM_PROJECT_STATUS_BADGE,
  TEAM_PROJECT_STATUS_TONE,
  TEAM_ROLES,
  TEAM_SETTING_OPTIONS,
  TEAM_SETTINGS,
  TEAM_SHARED_PROJECTS,
  TEAM_TASK_ASSIGNMENTS,
  TEAM_TASK_PRIORITY_BADGE,
  TEAM_TASK_STATUS_BADGE,
  TEAM_TASK_STATUS_FLOW,
  TEAM_WORKSPACE_PLANS,
  TEAM_WORKSPACE_STATUS_BADGE,
  type StudioTeam,
  type TeamInvitation,
  type TeamTaskStatus,
  type TeamWorkspacePlan,
} from '../../../data/teamWorkspace';

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const TEAM_PALETTES: readonly (readonly string[])[] = [
  ['#800020', '#C6A76D', '#1C1C1C', '#F3EDE3'],
  ['#5E1B2B', '#D6BE96', '#2A2A2A', '#EFE7DA'],
  ['#6F2434', '#B8975A', '#33302E', '#F5F0E8'],
];

function teamSwatches(team: StudioTeam): readonly string[] {
  return TEAM_PALETTES[stableHash(team.id) % TEAM_PALETTES.length]!;
}

export type TeamMemberFilter = 'all' | 'Active' | 'Pending' | 'Invited';

/** Active team workspace overview with mission, cadence and next milestone. */
export function TeamWorkspacePanel({ team }: { team: StudioTeam }) {
  return (
    <DashboardCard
      span={8}
      eyebrow="Team workspace"
      title="Team workspace"
      description="The shared home for your team's projects, files and decisions."
      actions={
        <Badge variant={TEAM_WORKSPACE_STATUS_BADGE[team.status]}>
          {team.status}
        </Badge>
      }
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            {team.cadence}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Building2 aria-hidden="true" className="size-3.5" />
            Workspace {team.code}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <span
              aria-hidden="true"
              className={cn(
                'inline-flex size-11 shrink-0 items-center justify-center rounded-button',
                SOFT_TONE[team.tone],
              )}
            >
              <UsersRound className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-foreground">
                {team.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {team.workspace} · {team.created}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge variant="muted">
                  <ShieldCheck aria-hidden="true" className="size-3.5" />
                  Your role: {team.role}
                </Badge>
                <span className="text-[11px] text-muted-foreground">
                  Owner {team.owner}
                </span>
              </div>
            </div>
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:w-48">
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                Members
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {team.memberCount}
              </p>
            </div>
            <div className="rounded-button border border-border bg-background/60 px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                Projects
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {team.projectCount}
              </p>
            </div>
          </div>
        </div>

        <SwatchRibbon colors={teamSwatches(team)} />

        <p className="text-sm leading-relaxed text-muted-foreground">
          {team.description}
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-button border border-accent/30 bg-accent/10 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-text">
              Team focus
            </p>
            <p className="mt-1 text-xs leading-relaxed text-foreground">
              {team.focus}
            </p>
          </div>
          <div className="rounded-button border border-border bg-background/60 px-3.5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Next milestone
            </p>
            <p className="mt-1 text-xs leading-relaxed text-foreground">
              {team.nextMilestone}
            </p>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

export interface MyTeamsPanelProps {
  teams: readonly StudioTeam[];
  activeTeamId: string;
  onSelectTeam: (teamId: string) => void;
}

/** My teams: every team the designer belongs to with quick switching. */
export function MyTeamsPanel({
  teams,
  activeTeamId,
  onSelectTeam,
}: MyTeamsPanelProps) {
  return (
    <DashboardCard
      span={4}
      eyebrow="My teams"
      title="My teams"
      description="Switch between the crews you own or collaborate with."
      actions={<Badge variant="muted">{teams.length} teams</Badge>}
    >
      <ul className="flex flex-col gap-2.5">
        {teams.map((team) => {
          const active = team.id === activeTeamId;
          return (
            <li key={team.id}>
              <TextureSurface texture="linen" className="p-1.5">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTeam(team.id)}
                  className={cn(
                    'flex w-full flex-col gap-2 rounded-button border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'border-accent/60 bg-accent/10'
                      : 'border-border bg-background/60 hover:border-accent/40',
                  )}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {team.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                        {team.workspace}
                      </span>
                    </span>
                    <Badge variant={TEAM_WORKSPACE_STATUS_BADGE[team.status]}>
                      {team.status}
                    </Badge>
                  </span>
                  <span className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <UsersRound aria-hidden="true" className="size-3" />
                        {team.memberCount} members
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FolderKanban aria-hidden="true" className="size-3" />
                        {team.projectCount} projects
                      </span>
                    </span>
                    <Badge variant={active ? 'gold' : 'muted'}>
                      {team.role}
                    </Badge>
                  </span>
                </button>
                <div className="px-3 pb-1.5 pt-1">
                  <SwatchRibbon colors={teamSwatches(team)} size="xs" />
                </div>
              </TextureSurface>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

export interface CreateTeamPanelProps {
  onCreateTeam: (team: StudioTeam) => void;
}

/** Create team: start a new workspace crew with a focus and workspace type. */
export function CreateTeamPanel({ onCreateTeam }: CreateTeamPanelProps) {
  const [name, setName] = useState('');
  const [focus, setFocus] = useState('');
  const [workspaceType, setWorkspaceType] =
    useState<TeamWorkspacePlan>('Studio workspace');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const teamName = name.trim();
    if (!teamName) return;
    const teamFocus =
      focus.trim() || 'New creative team ready for its first brief.';
    onCreateTeam({
      id: `team-${teamName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: teamName,
      workspace: `${teamName} · ${workspaceType}`,
      code: 'NEW-TEAM',
      description:
        'New team workspace. Invite collaborators, share projects and assign tasks to get started.',
      focus: teamFocus,
      role: 'Owner',
      owner: 'Amara Okafor',
      created: 'Created today',
      memberCount: 1,
      projectCount: 0,
      nextMilestone: 'Invite members and set a first milestone',
      cadence: 'No recurring review scheduled yet',
      status: 'Planning',
      tone: 'success',
    });
    setName('');
    setFocus('');
    setWorkspaceType('Studio workspace');
  }

  return (
    <DashboardCard
      span={4}
      eyebrow="New team"
      title="Create team"
      description="Spin up a focused crew for a collection, campaign or client."
      footer={
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          You become the team owner and can invite collaborators right after
          creating the workspace.
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">Team name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Resort 28 Runway"
            className={INPUT_CLASS}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">
            Workspace type
          </span>
          <select
            value={workspaceType}
            onChange={(event) =>
              setWorkspaceType(event.target.value as TeamWorkspacePlan)
            }
            className={INPUT_CLASS}
          >
            {TEAM_WORKSPACE_PLANS.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">Team focus</span>
          <input
            type="text"
            value={focus}
            onChange={(event) => setFocus(event.target.value)}
            placeholder="What is this team shipping?"
            className={INPUT_CLASS}
          />
        </label>
        <Button type="submit" variant="primary" size="sm">
          <Plus aria-hidden="true" className="size-3.5" />
          Create team
        </Button>
      </form>
    </DashboardCard>
  );
}

export interface TeamInvitationsPanelProps {
  invitations: readonly TeamInvitation[];
  notice?: string;
  onResend: (invitationId: string) => void;
  onRevoke: (invitationId: string) => void;
}

/** Team invitations: pending invitations with resend and revoke controls. */
export function TeamInvitationsPanel({
  invitations,
  notice,
  onResend,
  onRevoke,
}: TeamInvitationsPanelProps) {
  return (
    <DashboardCard
      span={8}
      eyebrow="Invitations"
      title="Team invitations"
      description="Outstanding invitations to your teams and shared project workspaces."
      actions={<Badge variant="muted">{invitations.length} open</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Invitations expire after 14 days if not accepted.
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        {notice ? (
          <p
            role="status"
            className="flex items-center gap-2 rounded-button border border-success/30 bg-success/10 px-3 py-2 text-xs text-success-text"
          >
            <Check aria-hidden="true" className="size-3.5" />
            {notice}
          </p>
        ) : null}

        {invitations.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.teamEmblem}
            title="No open invitations"
            description="Invite a collaborator to bring them into your team workspace."
          />
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {invitations.map((invitation) => (
              <li
                key={invitation.id}
                className="flex flex-col gap-3 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-2 ring-card',
                      SOFT_TONE[invitation.tone],
                    )}
                  >
                    {invitation.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium text-foreground">
                        {invitation.name}
                      </p>
                      <Badge
                        variant={
                          TEAM_INVITATION_STATUS_BADGE[invitation.status]
                        }
                      >
                        {invitation.status}
                      </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {invitation.role} · {invitation.team}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Mail aria-hidden="true" className="size-3" />
                        {invitation.email}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock aria-hidden="true" className="size-3" />
                        Sent {invitation.sent} · Expires {invitation.expires}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    aria-label={`Resend invitation to ${invitation.name}`}
                    onClick={() => onResend(invitation.id)}
                  >
                    <RefreshCw aria-hidden="true" className="size-3.5" />
                    Resend
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={`Revoke invitation for ${invitation.name}`}
                    onClick={() => onRevoke(invitation.id)}
                  >
                    <Trash2 aria-hidden="true" className="size-3.5" />
                    Revoke
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

export interface TeamMembersPanelProps {
  members: readonly StudioTeamMember[];
  filter: TeamMemberFilter;
  onFilterChange: (filter: TeamMemberFilter) => void;
}

/** Team members: collaborator directory with status filters and access details. */
export function TeamMembersPanel({
  members,
  filter,
  onFilterChange,
}: TeamMembersPanelProps) {
  const visibleMembers = useMemo(
    () =>
      filter === 'all'
        ? members
        : members.filter((member) => member.status === filter),
    [filter, members],
  );

  const activeCount = members.filter(
    (member) => member.status === 'Active',
  ).length;
  const pendingCount = members.filter(
    (member) => member.status !== 'Active',
  ).length;

  const tabs = [
    { id: 'all', label: 'All', badge: members.length },
    { id: 'Active', label: 'Active', badge: activeCount },
    { id: 'Pending', label: 'Pending', badge: pendingCount },
    { id: 'Invited', label: 'Invited' },
  ];

  return (
    <DashboardCard
      span={8}
      eyebrow="Directory"
      title="Team members"
      description="Designers, artisans and partners with access to your workspace."
      actions={
        <Tabs
          ariaLabel="Filter team by status"
          value={filter}
          onChange={(value) => onFilterChange(value as TeamMemberFilter)}
          items={tabs}
        />
      }
    >
      {visibleMembers.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.teamEmblem}
          title="No team members in this view"
          description="Switch status filters or invite a collaborator to get started."
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {visibleMembers.map((member) => (
            <li
              key={member.id}
              className="flex min-w-0 flex-col gap-3 rounded-card border border-border bg-background/60 p-4"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-accent/10 text-sm font-semibold text-gold-text ring-2 ring-accent/20"
                >
                  {member.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {member.name}
                    </p>
                    <Badge variant={TEAM_STATUS_BADGE[member.status]}>
                      {member.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {member.role} · {member.affiliation}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 text-[11px] text-muted-foreground">
                <span className="truncate">
                  Specialism: {member.discipline}
                </span>
                <span className="truncate">Based in {member.location}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail aria-hidden="true" className="size-3.5" />
                  <span className="truncate">{member.email}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="muted">{member.access}</Badge>
                {member.sharedProjects.slice(0, 2).map((project) => (
                  <Badge key={project} variant="muted">
                    {project}
                  </Badge>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Roles and permissions: access levels and what each role can do. */
export function RolesPermissionsPanel() {
  return (
    <DashboardCard
      span={4}
      eyebrow="Access control"
      title="Roles and permissions"
      description="What owners, leads, contributors and reviewers can do in a team."
      actions={<Badge variant="muted">{TEAM_ROLES.length} roles</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Adjust a member's role from Team settings or the member profile.
        </span>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {TEAM_ROLES.map((role) => (
          <li
            key={role.id}
            className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex size-7 shrink-0 items-center justify-center rounded-button',
                    SOFT_TONE[role.tone],
                  )}
                >
                  <ShieldCheck className="size-3.5" />
                </span>
                <p className="truncate text-sm font-medium text-foreground">
                  {role.name}
                </p>
              </div>
              <Badge variant="muted">
                {role.memberCount}{' '}
                {role.memberCount === 1 ? 'member' : 'members'}
              </Badge>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {role.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {role.permissions.length === 0 ? (
                <Badge variant="muted">View only</Badge>
              ) : (
                role.permissions.map((permission) => (
                  <Badge key={permission} variant="success">
                    <Check aria-hidden="true" className="size-3" />
                    {permission}
                  </Badge>
                ))
              )}
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Shared projects: team-wide projects with progress and contributors. */
export function SharedProjectsPanel() {
  return (
    <DashboardCard
      span={8}
      eyebrow="Shared projects"
      title="Shared projects"
      description="Active projects the whole team can see, comment on and ship together."
      actions={
        <Badge variant="muted">{TEAM_SHARED_PROJECTS.length} projects</Badge>
      }
      footer={
        <Link to="/creative/styleboxes" className={LINK_ACTION_CLASS}>
          Open StyleBoxes
        </Link>
      }
    >
      <ul className="flex flex-col gap-3">
        {TEAM_SHARED_PROJECTS.map((project) => (
          <li
            key={project.id}
            className="flex flex-col gap-3 rounded-card border border-border bg-background/60 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {project.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {project.client} · {project.season} · Due {project.due} ·
                  Updated {project.updated}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant={TEAM_PROJECT_STATUS_BADGE[project.status]}>
                  {project.status}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <ProgressIndicator
                  value={project.progress}
                  label={`${project.progress}% complete`}
                  tone={TEAM_PROJECT_STATUS_TONE[project.status]}
                />
              </div>
              <div className="flex shrink-0 items-center gap-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <ListChecks aria-hidden="true" className="size-3.5" />
                  {project.taskCount} tasks
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText aria-hidden="true" className="size-3.5" />
                  {project.fileCount} files
                </span>
                <span className="flex items-center -space-x-1.5">
                  {project.contributorInitials.map((initials) => (
                    <span
                      key={initials}
                      title={initials}
                      className="inline-flex size-6 items-center justify-center rounded-full border border-card bg-primary/10 text-[9px] font-semibold text-primary"
                    >
                      {initials}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
}

/** Task assignments: team tasks with assignee, priority and status flow. */
export function TaskAssignmentsPanel() {
  const [statuses, setStatuses] = useState<Record<string, TeamTaskStatus>>(() =>
    Object.fromEntries(
      TEAM_TASK_ASSIGNMENTS.map((task) => [task.id, task.status]),
    ),
  );

  const openCount = TEAM_TASK_ASSIGNMENTS.filter(
    (task) => (statuses[task.id] ?? task.status) !== 'Done',
  ).length;

  function advanceTask(taskId: string, currentStatus: TeamTaskStatus) {
    const index = TEAM_TASK_STATUS_FLOW.indexOf(currentStatus);
    const next =
      TEAM_TASK_STATUS_FLOW[(index + 1) % TEAM_TASK_STATUS_FLOW.length] ??
      'To do';
    setStatuses((current) => ({ ...current, [taskId]: next }));
  }

  return (
    <DashboardCard
      span={8}
      eyebrow="Task assignments"
      title="Task assignments"
      description="Work assigned across the team with owners, due dates and status."
      actions={<Badge variant="gold">{openCount} open</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Advance a task to move it through the team workflow.
        </span>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {TEAM_TASK_ASSIGNMENTS.map((task) => {
          const status = statuses[task.id] ?? task.status;
          return (
            <li
              key={task.id}
              className="flex flex-col gap-2.5 rounded-button border border-border bg-background/60 p-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-[11px] font-semibold text-foreground"
                >
                  {task.assigneeInitials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {task.project} · Assigned to {task.assignee}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <CalendarDays aria-hidden="true" className="size-3" />
                      Due {task.due}
                    </span>
                    <Badge variant={TEAM_TASK_PRIORITY_BADGE[task.priority]}>
                      {task.priority}
                    </Badge>
                    <Badge variant={TEAM_TASK_STATUS_BADGE[status]}>
                      {status}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`${status === 'Done' ? 'Reopen' : 'Advance'} task: ${task.title}`}
                  onClick={() => advanceTask(task.id, status)}
                >
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  {status === 'Done' ? 'Reopen' : 'Advance'}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Team schedule: Gantt view of phases across shared projects. */
export function TeamSchedulePanel() {
  return (
    <DashboardCard
      span={8}
      eyebrow="Team schedule"
      title="Project schedule"
      description="Phase timelines across shared projects with progress and delivery windows."
    >
      <GanttChart
        lanes={TEAM_GANTT_LANES}
        windows={TEAM_GANTT_WINDOWS}
        today={TEAM_GANTT_TODAY}
        ariaLabel="Shared project phase schedule"
      />
    </DashboardCard>
  );
}

/** Team workload: stacked task status distribution per collaborator. */
export function TeamWorkloadPanel() {
  return (
    <DashboardCard
      span={4}
      eyebrow="Workload"
      title="Team workload"
      description="How open and completed tasks are distributed across the team."
    >
      <WorkloadChart
        statuses={TEAM_WORKLOAD_STATUSES}
        rows={TEAM_WORKLOAD_ROWS}
        ariaLabel="Task workload distribution per team member"
      />
    </DashboardCard>
  );
}

const FILE_ICON: Record<string, LucideIcon> = {
  PDF: FileText,
  AI: FileText,
  PSD: FileText,
  CLO: FileText,
};

/** Shared design files: drawings, tech packs and prototypes shared with the team. */
export function SharedDesignFilesPanel() {
  return (
    <DashboardCard
      span={4}
      eyebrow="Shared design files"
      title="Shared design files"
      description="Tech packs, prints and fit studies shared with collaborators."
      actions={<Badge variant="muted">{TEAM_DESIGN_FILES.length} files</Badge>}
      footer={
        <Link to="/creative/design-library" className={LINK_ACTION_CLASS}>
          Open design library
        </Link>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {TEAM_DESIGN_FILES.map((file) => {
          const Icon = FILE_ICON[file.kind] ?? FileText;
          return (
            <li
              key={file.id}
              className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-3"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex size-9 shrink-0 items-center justify-center rounded-button',
                  SOFT_TONE[TEAM_FILE_KIND_TONE[file.kind]],
                )}
              >
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate text-sm font-medium text-foreground">
                    {file.name}
                  </p>
                  <Badge variant="muted">{file.kind}</Badge>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  {file.project} · {file.owner}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span>
                    {file.size} · {file.modified}
                  </span>
                  <Badge variant={TEAM_FILE_ACCESS_BADGE[file.access]}>
                    {file.access === 'Private' ? (
                      <Lock aria-hidden="true" className="size-3" />
                    ) : (
                      <UserCheck aria-hidden="true" className="size-3" />
                    )}
                    {file.access}
                  </Badge>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

interface SettingsToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function SettingsToggleRow({
  label,
  description,
  checked,
  onChange,
}: SettingsToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-button border border-border bg-background/60 px-3.5 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          checked ? 'border-primary bg-primary' : 'border-border bg-muted',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-block size-4 rounded-full bg-background shadow-sm transition-transform',
            checked ? 'translate-x-[18px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  );
}

/** Team settings: workspace defaults, invitation policy and shared-file rules. */
export function TeamSettingsPanel() {
  const [plan, setPlan] = useState<TeamWorkspacePlan>(TEAM_SETTINGS.plan);
  const [defaultRole, setDefaultRole] = useState<string>(
    TEAM_SETTINGS.defaultRole,
  );
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      TEAM_SETTING_OPTIONS.map((option) => [option.id, option.defaultEnabled]),
    ),
  );

  return (
    <DashboardCard
      span={4}
      eyebrow="Workspace settings"
      title="Team settings"
      description="Defaults for access, invitations and file sharing across your teams."
      actions={<Badge variant="muted">Owner controls</Badge>}
      footer={
        <span className="text-[11px] text-muted-foreground">
          Changes apply to the active team workspace.
        </span>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">
              Workspace type
            </span>
            <select
              value={plan}
              onChange={(event) =>
                setPlan(event.target.value as TeamWorkspacePlan)
              }
              className={INPUT_CLASS}
            >
              {TEAM_WORKSPACE_PLANS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-medium text-muted-foreground">
              Default role
            </span>
            <select
              value={defaultRole}
              onChange={(event) => setDefaultRole(event.target.value)}
              className={INPUT_CLASS}
            >
              {TEAM_ROLES.map((role) => (
                <option key={role.id} value={role.name}>
                  {role.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {TEAM_SETTING_OPTIONS.map((option) => (
          <SettingsToggleRow
            key={option.id}
            label={option.label}
            description={option.description}
            checked={enabled[option.id] ?? option.defaultEnabled}
            onChange={(checked) =>
              setEnabled((current) => ({ ...current, [option.id]: checked }))
            }
          />
        ))}
      </div>
    </DashboardCard>
  );
}
