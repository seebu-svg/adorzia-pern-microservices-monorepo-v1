import {
  FolderKanban,
  ListChecks,
  Mail,
  Plus,
  UserPlus,
  UsersRound,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  MetricCard,
  PageShell,
} from '@adorzia/ui';

import { StudioPageBanner } from '../components/editorial';
import {
  STUDIO_TEAM_MEMBERS,
  type StudioTeamMember,
} from '../data/studioModules';
import { STUDIO_HEROES } from '../data/studioImagery';
import { usePersistedState } from '../hooks/usePersistedState';
import {
  STUDIO_TEAMS,
  TEAM_DESIGN_FILES,
  TEAM_INVITATIONS,
  TEAM_SHARED_PROJECTS,
  type StudioTeam,
  type TeamInvitation,
} from '../data/teamWorkspace';
import {
  CreateTeamPanel,
  MyTeamsPanel,
  RolesPermissionsPanel,
  SharedDesignFilesPanel,
  SharedProjectsPanel,
  TaskAssignmentsPanel,
  TeamInvitationsPanel,
  TeamMembersPanel,
  TeamSchedulePanel,
  TeamSettingsPanel,
  TeamWorkloadPanel,
  TeamWorkspacePanel,
  type TeamMemberFilter,
} from '../features/team/components/TeamPanels';

const ROLE_SUGGESTIONS = [
  'Pattern Maker',
  'Stylist',
  'Production Lead',
  'Photographer',
] as const;

/** Team: creative teams, workspace, members, roles, projects and invitations. */
export function TeamPage() {
  const [members, setMembers] = usePersistedState<readonly StudioTeamMember[]>(
    'adorzia.studio.team.members',
    STUDIO_TEAM_MEMBERS,
  );
  const [teams, setTeams] = usePersistedState<readonly StudioTeam[]>(
    'adorzia.studio.team.teams',
    STUDIO_TEAMS,
  );
  const [activeTeamId, setActiveTeamId] = useState(STUDIO_TEAMS[0]?.id ?? '');
  const [invitations, setInvitations] = usePersistedState<
    readonly TeamInvitation[]
  >('adorzia.studio.team.invitations', TEAM_INVITATIONS);
  const [filter, setFilter] = useState<TeamMemberFilter>('all');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<string>(ROLE_SUGGESTIONS[0]);
  const [invitationNotice, setInvitationNotice] = useState('');

  const activeTeam =
    teams.find((team) => team.id === activeTeamId) ??
    teams[0] ??
    STUDIO_TEAMS[0];

  const activeCount = useMemo(
    () => members.filter((member) => member.status === 'Active').length,
    [members],
  );
  const pendingCount = useMemo(
    () => members.filter((member) => member.status !== 'Active').length,
    [members],
  );

  function handleInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = inviteName.trim();
    const email = inviteEmail.trim();
    if (!name || !email) return;

    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    setMembers((current) => [
      ...current,
      {
        id: `team-invite-${current.length + 1}`,
        name,
        initials: initials || 'ST',
        role: inviteRole,
        affiliation: 'Pending invitation',
        discipline: inviteRole,
        location: 'Invitation sent',
        email,
        status: 'Invited',
        access: 'Project briefs',
        sharedProjects: [],
      },
    ]);
    setInvitations((current) => [
      {
        id: `invitation-${current.length + 1}`,
        name,
        initials: initials || 'ST',
        email,
        role: inviteRole,
        team: activeTeam?.name ?? 'Studio team',
        sent: 'Today',
        expires: '14 Jan 2027',
        status: 'Invited',
        tone: 'info',
      },
      ...current,
    ]);
    setInvitationNotice(`Invitation sent to ${name}`);
    setInviteName('');
    setInviteEmail('');
    setInviteOpen(false);
    setFilter('all');
  }

  function handleCreateTeam(team: StudioTeam) {
    setTeams((current) => [team, ...current]);
    setActiveTeamId(team.id);
    setInvitationNotice(`Created team workspace ${team.name}`);
  }

  function handleResendInvitation(invitationId: string) {
    const target = invitations.find((item) => item.id === invitationId);
    if (!target) return;
    setInvitations((current) =>
      current.map((item) =>
        item.id === invitationId ? { ...item, sent: 'Today' } : item,
      ),
    );
    setInvitationNotice(`Invitation resent to ${target.name}`);
  }

  function handleRevokeInvitation(invitationId: string) {
    const target = invitations.find((item) => item.id === invitationId);
    if (!target) return;
    setInvitations((current) =>
      current.filter((item) => item.id !== invitationId),
    );
    setInvitationNotice(`Invitation revoked for ${target.name}`);
  }

  return (
    <PageShell title="Team" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.team.src}
          imageAlt={STUDIO_HEROES.team.alt}
          eyebrow="Creative collaboration"
          title="Team"
          description="Creative teams and collaborators working with Maison Okafor across collections and campaigns."
          breadcrumbs={[{ label: 'Creative' }, { label: 'Team' }]}
          meta={<Badge variant="muted">{members.length} people</Badge>}
          actions={
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setInviteOpen((open) => !open)}
              aria-expanded={inviteOpen}
            >
              <UserPlus aria-hidden="true" className="size-3.5" />
              Invite collaborator
            </Button>
          }
        />
        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Active collaborators"
            value={activeCount}
            icon={<UsersRound aria-hidden="true" className="size-4" />}
            tone="primary"
            context="With workspace access"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Pending and invited"
            value={pendingCount}
            icon={<Mail aria-hidden="true" className="size-4" />}
            tone="warning"
            context="Awaiting acceptance"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Shared projects"
            value={TEAM_SHARED_PROJECTS.length}
            icon={<FolderKanban aria-hidden="true" className="size-4" />}
            tone="accent"
            context="StyleBoxes and portfolio work"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-3"
            label="Shared design files"
            value={TEAM_DESIGN_FILES.length}
            icon={<ListChecks aria-hidden="true" className="size-4" />}
            tone="info"
            context="Tech packs, prints and studies"
          />

          {inviteOpen ? (
            <DashboardCard
              span={12}
              eyebrow="New invitation"
              title="Invite a collaborator"
              description="They will receive an email invitation to join your Studio workspace."
            >
              <form
                onSubmit={handleInvite}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
              >
                <label className="flex flex-col gap-1 text-xs">
                  <span className="font-medium text-muted-foreground">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={inviteName}
                    onChange={(event) => setInviteName(event.target.value)}
                    placeholder="e.g. Ada Mensah"
                    className="h-9 rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs">
                  <span className="font-medium text-muted-foreground">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(event) => setInviteEmail(event.target.value)}
                    placeholder="name@studio.com"
                    className="h-9 rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs">
                  <span className="font-medium text-muted-foreground">
                    Role
                  </span>
                  <select
                    value={inviteRole}
                    onChange={(event) => setInviteRole(event.target.value)}
                    className="h-9 rounded-button border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {ROLE_SUGGESTIONS.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="flex items-center gap-2">
                  <Button type="submit" variant="primary" size="sm">
                    <Plus aria-hidden="true" className="size-3.5" />
                    Send invite
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setInviteOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DashboardCard>
          ) : null}

          {activeTeam ? <TeamWorkspacePanel team={activeTeam} /> : null}
          <MyTeamsPanel
            teams={teams}
            activeTeamId={activeTeamId}
            onSelectTeam={setActiveTeamId}
          />

          <TeamInvitationsPanel
            invitations={invitations}
            notice={invitationNotice}
            onResend={handleResendInvitation}
            onRevoke={handleRevokeInvitation}
          />
          <CreateTeamPanel onCreateTeam={handleCreateTeam} />

          <TeamMembersPanel
            members={members}
            filter={filter}
            onFilterChange={setFilter}
          />
          <RolesPermissionsPanel />

          <SharedProjectsPanel />
          <SharedDesignFilesPanel />

          <TeamSchedulePanel />
          <TeamWorkloadPanel />

          <TaskAssignmentsPanel />
          <TeamSettingsPanel />
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
