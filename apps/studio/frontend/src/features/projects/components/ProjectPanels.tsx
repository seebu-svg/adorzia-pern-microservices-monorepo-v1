import {
  CalendarClock,
  Check,
  CircleAlert,
  FileText,
  FolderKanban,
  Search,
} from 'lucide-react';
import { useCallback, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  Link,
  MetricCard,
  ProgressIndicator,
  Tabs,
  buttonVariants,
  cn,
  useAppDrawer,
  type ContextualDrawerContent,
} from '@adorzia/ui';

import {
  EditorialCard,
  EditorialEmpty,
  IconMedallion,
  SwatchRibbon,
} from '../../../components/editorial';
import {
  STUDIO_ILLUSTRATIONS,
  getBrandImagery,
  stableHash,
} from '../../../data/studioImagery';
import {
  PROJECT_DELIVERABLE_BADGE,
  PROJECT_MILESTONE_LABEL,
  PROJECT_STATUSES,
  PROJECT_STATUS_BADGE,
  PROJECT_STATUS_TONE,
  type ProjectStatus,
  type StudioProjectRecord,
} from '../data/projects';
import { useProjectsStore } from '../store/useProjectsStore';

const PROJECT_PALETTES: readonly (readonly string[])[] = [
  ['#800020', '#c6a76d', '#1c1c1c', '#f4efe6'],
  ['#6d1a2b', '#d8c3a5', '#2f3a34', '#efe7d9'],
  ['#c6a76d', '#7a1c2b', '#1c1c1c', '#f7f2e8'],
];

function getProjectSwatches(projectId: string): readonly string[] {
  return PROJECT_PALETTES[stableHash(projectId) % PROJECT_PALETTES.length]!;
}

function collaboratorMonogram(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

const INPUT_CLASS =
  'h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const TEXTAREA_CLASS =
  'min-h-20 w-full rounded-button border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** KPI row summarising the creative project portfolio. */
export function ProjectsMetricsRow({
  projects,
}: {
  projects: readonly StudioProjectRecord[];
}) {
  const active = projects.filter(
    (project) => project.status === 'In progress',
  ).length;
  const inReview = projects.filter(
    (project) => project.status === 'Review',
  ).length;
  const averageProgress =
    projects.length === 0
      ? 0
      : Math.round(
          projects.reduce((sum, project) => sum + project.progress, 0) /
            projects.length,
        );
  const completed = projects.filter(
    (project) => project.status === 'Completed',
  ).length;

  return (
    <>
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Active projects"
        value={active}
        icon={<FolderKanban aria-hidden="true" className="size-4" />}
        tone="primary"
        context={`${projects.length} total in workspace`}
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="In brand review"
        value={inReview}
        icon={<CircleAlert aria-hidden="true" className="size-4" />}
        tone="accent"
        context="Awaiting partner sign-off"
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Average completion"
        value={`${averageProgress}%`}
        icon={<Check aria-hidden="true" className="size-4" />}
        tone="info"
        context="Across all projects"
      />
      <MetricCard
        className="sm:col-span-1 lg:col-span-3"
        label="Completed"
        value={completed}
        icon={<FileText aria-hidden="true" className="size-4" />}
        tone="success"
        context="Delivered collaborations"
      />
    </>
  );
}

export interface ProjectBoardPanelProps {
  projects: readonly StudioProjectRecord[];
  totalCount: number;
  filter: ProjectStatus | 'all';
  onFilterChange: (value: ProjectStatus | 'all') => void;
  query: string;
  onQueryChange: (value: string) => void;
  onOpenProject: (project: StudioProjectRecord) => void;
}

/** Filterable project board with status tabs, search and project cards. */
export function ProjectBoardPanel({
  projects,
  totalCount,
  filter,
  onFilterChange,
  query,
  onQueryChange,
  onOpenProject,
}: ProjectBoardPanelProps) {
  const countsByStatus = (status: ProjectStatus) =>
    projects.filter((project) => project.status === status).length;
  const milestones = projects
    .flatMap((project) =>
      project.milestones.map((milestone) => ({
        ...milestone,
        projectTitle: project.title,
      })),
    )
    .sort((a, b) => {
      const order = { active: 0, upcoming: 1, done: 2 } as const;
      return order[a.status] - order[b.status];
    });
  const nextMilestone = milestones.find(
    (milestone) => milestone.status !== 'done',
  );

  return (
    <DashboardCard
      span={12}
      eyebrow="Project board"
      title="Creative projects"
      description="Brand collaborations and production milestones in flight."
      actions={
        <Tabs
          ariaLabel="Filter projects by status"
          value={filter}
          onChange={(value) => onFilterChange(value as ProjectStatus | 'all')}
          items={[
            { id: 'all', label: 'All', badge: totalCount },
            ...PROJECT_STATUSES.map((status) => ({
              id: status,
              label: status,
              badge: countsByStatus(status),
            })),
          ]}
        />
      }
    >
      <div className="flex flex-col gap-4">
        {nextMilestone ? (
          <div className="flex flex-wrap items-center gap-3 rounded-button border border-border bg-background/60 px-3 py-2.5">
            <IconMedallion icon={CalendarClock} tone="accent" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Next milestone
              </p>
              <p className="truncate text-xs font-medium text-foreground">
                {nextMilestone.name} · {nextMilestone.projectTitle}
              </p>
            </div>
            <Badge variant="gold" className="ml-auto shrink-0">
              {nextMilestone.due}
            </Badge>
          </div>
        ) : null}
        <label className="flex flex-col gap-1 text-xs sm:max-w-sm">
          <span className="font-medium text-muted-foreground">
            Search projects
          </span>
          <span className="relative block">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search brand, stage, tags or collaborators"
              aria-label="Search projects"
              className="h-9 w-full rounded-button border border-border bg-background pl-8 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </span>
        </label>

        {projects.length === 0 ? (
          <EditorialEmpty
            compact
            illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
            title="No projects match this view"
            description="Try another status filter or clear the search to see every collaboration."
          />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const doneTasks = project.tasks.filter(
                (task) => task.done,
              ).length;
              const image = getBrandImagery(project.id);
              const monograms = project.collaborators.slice(0, 3);
              return (
                <li key={project.id} className="min-w-0">
                  <EditorialCard
                    image={image.src}
                    imageAlt={image.alt}
                    aspectClassName="aspect-[4/3]"
                    eyebrow={project.brand}
                    title={project.title}
                    description={project.description}
                    revealDelay={Math.min(index, 6) * 40}
                    bodyClassName="gap-2.5"
                    badge={
                      <Badge variant={PROJECT_STATUS_BADGE[project.status]}>
                        {project.status}
                      </Badge>
                    }
                    overlayCaption={
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                        <CalendarClock aria-hidden="true" className="size-3" />
                        Due {project.due}
                      </span>
                    }
                    footer={
                      <div className="flex items-end justify-between gap-2">
                        <SwatchRibbon
                          colors={getProjectSwatches(project.id)}
                          size="xs"
                        />
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          aria-label={`Open details for ${project.title}`}
                          className={cn(
                            buttonVariants({
                              variant: 'secondary',
                              size: 'sm',
                            }),
                            'shrink-0',
                          )}
                        >
                          Open project
                        </button>
                      </div>
                    }
                  >
                    <ProgressIndicator
                      label={project.stage}
                      value={project.progress}
                      tone={PROJECT_STATUS_TONE[project.status]}
                      ariaLabel={`${project.title} completion`}
                    />

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Check aria-hidden="true" className="size-3.5" />
                        {doneTasks}/{project.tasks.length} tasks
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="flex -space-x-1.5">
                          {monograms.map((name) => (
                            <span
                              key={name}
                              aria-hidden="true"
                              className="inline-flex size-5 items-center justify-center rounded-full border border-border bg-primary/10 text-[9px] font-semibold text-primary"
                            >
                              {collaboratorMonogram(name)}
                            </span>
                          ))}
                        </span>
                        {project.collaborators.length} collaborators
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="muted">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </EditorialCard>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Cross-project milestone timeline ordered by milestone state. */
export function ProjectTimelinePanel({
  projects,
}: {
  projects: readonly StudioProjectRecord[];
}) {
  const milestones = projects
    .flatMap((project) =>
      project.milestones.map((milestone) => ({
        ...milestone,
        projectId: project.id,
        projectTitle: project.title,
      })),
    )
    .sort((a, b) => {
      const order = { active: 0, upcoming: 1, done: 2 } as const;
      return order[a.status] - order[b.status];
    })
    .slice(0, 8);

  return (
    <DashboardCard
      span={8}
      eyebrow="Timeline"
      title="Milestones in flight"
      description="Current and upcoming milestones across active projects."
    >
      {milestones.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
          title="No milestones yet"
          description="Milestones appear here once a project moves into planning."
        />
      ) : (
        <ol className="flex flex-col gap-2">
          {milestones.map((milestone) => (
            <li
              key={`${milestone.projectId}-${milestone.id}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {milestone.name}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {milestone.projectTitle}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge
                  variant={
                    milestone.status === 'done'
                      ? 'success'
                      : milestone.status === 'active'
                        ? 'gold'
                        : 'muted'
                  }
                >
                  {PROJECT_MILESTONE_LABEL[milestone.status]}
                </Badge>
                <span className="text-[11px] text-muted-foreground">
                  {milestone.due}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </DashboardCard>
  );
}

/** Panel highlighting projects that need creative attention or review. */
export function ProjectAttentionPanel({
  projects,
}: {
  projects: readonly StudioProjectRecord[];
}) {
  const attention = projects.filter(
    (project) =>
      project.status === 'Review' ||
      project.status === 'On hold' ||
      project.tasks.some((task) => !task.done),
  );

  return (
    <DashboardCard
      span={4}
      eyebrow="Focus"
      title="Needs attention"
      description="Open reviews, held work and unfinished tasks."
      footer={
        <Link
          to="/creative/design-library"
          className="text-xs font-medium text-link underline-offset-4 hover:underline"
        >
          Open Design Library
        </Link>
      }
    >
      {attention.length === 0 ? (
        <EditorialEmpty
          compact
          illustration={STUDIO_ILLUSTRATIONS.emptyLibrary}
          title="Everything is on track"
          description="No open tasks or reviews need attention right now."
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {attention.slice(0, 5).map((project) => {
            const openTasks = project.tasks.filter((task) => !task.done);
            return (
              <li
                key={project.id}
                className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2"
              >
                <span className="min-w-0 truncate text-xs font-medium text-foreground">
                  {project.title}
                </span>
                <Badge variant={PROJECT_STATUS_BADGE[project.status]}>
                  {openTasks.length > 0
                    ? `${openTasks.length} open`
                    : project.status}
                </Badge>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardCard>
  );
}

export interface CreateProjectPanelProps {
  onCreate: (draft: {
    title: string;
    brand: string;
    due: string;
    description: string;
    tags: readonly string[];
  }) => void;
  onCancel: () => void;
}

/** Inline project creation form rendered above the board. */
export function CreateProjectPanel({
  onCreate,
  onCancel,
}: CreateProjectPanelProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get('title') ?? '').trim();
    if (!title) return;
    const tags = String(data.get('tags') ?? '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    onCreate({
      title,
      brand: String(data.get('brand') ?? '').trim(),
      due: String(data.get('due') ?? '').trim(),
      description: String(data.get('description') ?? '').trim(),
      tags,
    });
    form.reset();
  }

  return (
    <DashboardCard
      span={12}
      eyebrow="New collaboration"
      title="Create project"
      description="Start a project brief. The project enters the Brief stage with a starter milestone and task."
    >
      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">
            Project title
          </span>
          <input
            name="title"
            type="text"
            required
            placeholder="e.g. Resort Capsule 28"
            className={INPUT_CLASS}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">Brand</span>
          <input
            name="brand"
            type="text"
            placeholder="e.g. Maison Lumière"
            className={INPUT_CLASS}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">Due date</span>
          <input
            name="due"
            type="text"
            placeholder="e.g. 28 Mar"
            className={INPUT_CLASS}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-medium text-muted-foreground">
            Tags (comma separated)
          </span>
          <input
            name="tags"
            type="text"
            placeholder="Resort, Collaboration"
            className={INPUT_CLASS}
          />
        </label>
        <label className="flex flex-col gap-1 text-xs sm:col-span-2">
          <span className="font-medium text-muted-foreground">Description</span>
          <textarea
            name="description"
            placeholder="What should this collaboration deliver?"
            className={TEXTAREA_CLASS}
          />
        </label>
        <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <Button type="submit" variant="primary" size="sm">
            Create project
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </form>
    </DashboardCard>
  );
}

/** Live drawer body so task toggles update without reopening the drawer. */
function ProjectDrawerBody({
  projectId,
  onClose,
}: {
  projectId: string;
  onClose: () => void;
}) {
  const project = useProjectsStore((state) =>
    state.projects.find((item) => item.id === projectId),
  );
  const toggleTask = useProjectsStore((state) => state.toggleTask);
  const updateProjectStatus = useProjectsStore(
    (state) => state.updateProjectStatus,
  );

  if (!project) {
    return (
      <EditorialEmpty
        compact
        illustration={STUDIO_ILLUSTRATIONS.emptyPortfolio}
        title="Project unavailable"
        description="This project may have been removed from the workspace."
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={PROJECT_STATUS_BADGE[project.status]}>
          {project.status}
        </Badge>
        <Badge variant="muted">{project.stage}</Badge>
        <Badge variant="muted">Due {project.due}</Badge>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <ProgressIndicator
        label="Completion"
        value={project.progress}
        tone={PROJECT_STATUS_TONE[project.status]}
        size="md"
        ariaLabel={`${project.title} completion`}
      />

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Milestones
        </h3>
        <ol className="mt-2 flex flex-col gap-1.5">
          {project.milestones.map((milestone) => (
            <li
              key={milestone.id}
              className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">
                {milestone.name}
              </span>
              <span className="flex items-center gap-2 text-muted-foreground">
                {milestone.due}
                <Badge
                  variant={
                    milestone.status === 'done'
                      ? 'success'
                      : milestone.status === 'active'
                        ? 'gold'
                        : 'muted'
                  }
                >
                  {PROJECT_MILESTONE_LABEL[milestone.status]}
                </Badge>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Tasks
        </h3>
        <ul className="mt-2 flex flex-col gap-1.5">
          {project.tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => toggleTask(project.id, task.id)}
                aria-pressed={task.done}
                className="flex w-full items-center gap-2.5 rounded-button border border-border bg-background/60 px-3 py-2 text-left text-xs transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden="true"
                  className={
                    task.done
                      ? 'inline-flex size-4 shrink-0 items-center justify-center rounded border border-primary bg-primary text-primary-foreground'
                      : 'inline-flex size-4 shrink-0 rounded border border-border'
                  }
                >
                  {task.done ? <Check className="size-3" /> : null}
                </span>
                <span
                  className={
                    task.done
                      ? 'min-w-0 flex-1 truncate text-muted-foreground line-through'
                      : 'min-w-0 flex-1 truncate font-medium text-foreground'
                  }
                >
                  {task.title}
                </span>
                <span className="shrink-0 text-[11px] text-muted-foreground">
                  {task.owner}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Deliverables
        </h3>
        <ul className="mt-2 flex flex-col gap-1.5">
          {project.deliverables.map((deliverable) => (
            <li
              key={deliverable.id}
              className="flex items-center justify-between gap-2 rounded-button border border-border bg-background/60 px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">
                {deliverable.name}
              </span>
              <Badge variant={PROJECT_DELIVERABLE_BADGE[deliverable.status]}>
                {deliverable.status}
              </Badge>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Collaborators
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.collaborators.map((collaborator) => (
            <Badge key={collaborator} variant="muted">
              {collaborator}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={project.status === 'Completed'}
          onClick={() => updateProjectStatus(project.id, 'Completed')}
        >
          Mark completed
        </Button>
        <Button type="button" variant="primary" size="sm" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
}

/** Opens the contextual project drawer with live milestone and task state. */
export function useProjectDetailDrawer() {
  const { openDrawer, closeDrawer } = useAppDrawer();

  return useCallback(
    (project: StudioProjectRecord) => {
      const content: ContextualDrawerContent = {
        title: project.title,
        subtitle: `${project.brand} · ${project.stage}`,
        description: project.description,
        width: 'md',
        content: (
          <ProjectDrawerBody projectId={project.id} onClose={closeDrawer} />
        ),
      };
      openDrawer(content);
    },
    [closeDrawer, openDrawer],
  );
}
