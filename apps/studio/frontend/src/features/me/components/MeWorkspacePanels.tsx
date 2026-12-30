import {
  Bookmark,
  CalendarClock,
  Check,
  CircleCheck,
  Clock,
  FolderKanban,
  ListChecks,
  Lock,
  NotebookPen,
  Plus,
  Target,
  Trash2,
  type LucideIcon,
} from 'lucide-react';
import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  EmptyState,
  Link,
  MetricCard,
  ProgressIndicator,
  Tabs,
  cn,
  type DashboardTone,
} from '@adorzia/ui';

import { DateRangeFilter, Heatmap } from '../../../components/charts';
import {
  IconMedallion,
  StudioPageBanner,
  type MedallionTone,
} from '../../../components/editorial';
import { DESIGNER } from '../../../components/navigation/data';
import {
  ME_ACTIVITY_RANGES,
  getMeActivityColumns,
} from '../../../data/studioAnalytics';
import { STUDIO_HEROES, getBrandImagery } from '../../../data/studioImagery';
import {
  ME_CALENDAR_EVENTS,
  ME_DRAFT_DESIGNS,
  ME_EVENT_KIND_LABEL,
  ME_GOALS,
  ME_NOTES,
  ME_PROJECTS,
  ME_RECENT_ACTIVITY,
  ME_SAVED_RESOURCES,
  ME_TASKS,
  ME_TASK_PRIORITY_LABEL,
  ME_TASK_PRIORITY_TONE,
  ME_WORKSPACE_SUMMARY,
  formatGoalValue,
  goalProgressPercent,
  type MeActivityKind,
  type MeEventKind,
  type MeNote,
  type MeResourceKind,
  type MeTask,
} from '../../../data/meWorkspace';
import { usePersistedState } from '../../../hooks/usePersistedState';
import { useStudioDetailDrawer } from '../../../hooks/useStudioDetailDrawer';

type BadgeVariant =
  | 'default'
  | 'muted'
  | 'gold'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

const BADGE_VARIANT: Record<DashboardTone, BadgeVariant> = {
  primary: 'default',
  accent: 'gold',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const SOFT_TONE: Record<DashboardTone, string> = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/15 text-gold-text',
  info: 'bg-info/10 text-info-text',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/10 text-warning-text',
  danger: 'bg-error/10 text-error-text',
  muted: 'bg-muted-foreground/10 text-muted-foreground',
};

const RESOURCE_KIND_BADGE: Record<MeResourceKind, BadgeVariant> = {
  Report: 'info',
  Template: 'gold',
  Guide: 'default',
  Library: 'muted',
};

const ACTIVITY_ICONS: Record<MeActivityKind, LucideIcon> = {
  task: Check,
  draft: NotebookPen,
  goal: Target,
  resource: Bookmark,
  calendar: CalendarClock,
  availability: CircleCheck,
};

const ACTIVITY_TONES: Record<DashboardTone, MedallionTone> = {
  primary: 'primary',
  accent: 'accent',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  muted: 'muted',
};

const TASK_FILTERS: readonly {
  id: 'all' | 'open' | 'completed';
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'open', label: 'Open' },
  { id: 'completed', label: 'Completed' },
];

const CALENDAR_KINDS: readonly MeEventKind[] = [
  'meeting',
  'fitting',
  'review',
  'deadline',
];

const CALENDAR_KIND_LABELS: Record<MeEventKind, string> = {
  meeting: 'Meetings',
  fitting: 'Fittings',
  review: 'Reviews',
  deadline: 'Deadlines',
};

const STAT_TILE_CLASS =
  'rounded-button border border-border bg-background/60 px-3 py-2';

const LINK_ACTION_CLASS =
  'inline-flex items-center gap-1 text-xs font-medium text-link underline-offset-4 hover:underline';

const BANNER_CHIP_CLASS =
  'inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-sm';

/** Compact personalized editorial banner for the private workspace. */
export function MeWorkspaceHeaderPanel() {
  return (
    <StudioPageBanner
      className="sm:col-span-2 lg:col-span-12"
      height="compact"
      image={STUDIO_HEROES.me.src}
      imageAlt={STUDIO_HEROES.me.alt}
      eyebrow={ME_WORKSPACE_SUMMARY.eyebrow}
      title={ME_WORKSPACE_SUMMARY.title}
      description={ME_WORKSPACE_SUMMARY.summary}
      meta={
        <>
          <span className={BANNER_CHIP_CLASS}>
            <span
              aria-hidden="true"
              className="inline-flex size-5 items-center justify-center rounded-full border border-accent/50 bg-black/40 text-[9px] font-semibold text-[#c6a76d]"
            >
              {DESIGNER.initials}
            </span>
            <span className="font-medium text-white">{DESIGNER.name}</span>
            <span className="hidden text-white/70 sm:inline">
              · {DESIGNER.studio}
            </span>
          </span>
          <span className={BANNER_CHIP_CLASS}>
            <Lock aria-hidden="true" className="size-3.5 text-[#c6a76d]" />
            Private · designer only
          </span>
          <span className={`${BANNER_CHIP_CLASS} hidden xl:inline-flex`}>
            <Target aria-hidden="true" className="size-3.5 text-[#c6a76d]" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c6a76d]">
              {ME_WORKSPACE_SUMMARY.focusLabel}
            </span>
            <span className="max-w-md truncate">
              {ME_WORKSPACE_SUMMARY.focus}
            </span>
          </span>
        </>
      }
    />
  );
}

/** Four compact summary cards aligned in one row without sparklines. */
export function MeMetricsRow() {
  const openTasks = ME_TASKS.filter((task) => !task.done).length;
  const completedTasks = ME_TASKS.length - openTasks;
  const highPriorityOpen = ME_TASKS.filter(
    (task) => !task.done && task.priority === 'high',
  ).length;
  const projectsOnTrack = ME_PROJECTS.filter(
    (project) => project.status === 'On track',
  ).length;
  const projectsInReview = ME_PROJECTS.filter(
    (project) => project.status === 'In review',
  ).length;
  const projectsPlanning = ME_PROJECTS.filter(
    (project) => project.status === 'Planning',
  ).length;
  const draftCount = ME_DRAFT_DESIGNS.length;
  const goalsOnTrack = ME_GOALS.filter(
    (goal) => goalProgressPercent(goal) >= 50,
  ).length;
  const averageGoalProgress = Math.round(
    ME_GOALS.reduce((sum, goal) => sum + goalProgressPercent(goal), 0) /
      ME_GOALS.length,
  );

  const metrics = [
    {
      id: 'tasks',
      label: 'Open tasks',
      value: String(openTasks),
      context: `${completedTasks} completed · ${highPriorityOpen} high priority`,
      tone: 'accent' as const,
      icon: ListChecks,
    },
    {
      id: 'projects',
      label: 'Active projects',
      value: String(ME_PROJECTS.length),
      context: `${projectsOnTrack} on track · ${projectsInReview} in review · ${projectsPlanning} planning`,
      tone: 'primary' as const,
      icon: FolderKanban,
    },
    {
      id: 'drafts',
      label: 'Draft designs',
      value: String(draftCount),
      context: 'Latest edited 2 hours ago',
      tone: 'info' as const,
      icon: NotebookPen,
    },
    {
      id: 'goals',
      label: 'Personal goals',
      value: `${averageGoalProgress}%`,
      context: `${goalsOnTrack} of ${ME_GOALS.length} goals on track`,
      tone: 'success' as const,
      icon: Target,
    },
  ];

  return (
    <>
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <MetricCard
            key={metric.id}
            className="sm:col-span-1 lg:col-span-3"
            label={metric.label}
            value={metric.value}
            context={metric.context}
            tone={metric.tone}
            icon={<Icon aria-hidden="true" className="size-4" />}
          />
        );
      })}
    </>
  );
}

/** Interactive daily tasks with quick capture, filters and completion toggles. */
export function MyTasksPanel() {
  const [tasks, setTasks] = useState<readonly MeTask[]>(() => ME_TASKS);
  const [filter, setFilter] = useState<'all' | 'open' | 'completed'>('open');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const completedCount = tasks.filter((task) => task.done).length;
  const openCount = tasks.length - completedCount;
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return filter === 'completed' ? task.done : !task.done;
  });
  const completion =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const tabs = TASK_FILTERS.map((tab) => ({
    ...tab,
    badge:
      tab.id === 'all'
        ? tasks.length
        : tab.id === 'open'
          ? openCount
          : completedCount,
  }));

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) return;
    const task: MeTask = {
      id: `task-${Date.now()}`,
      title,
      project: 'Personal workspace',
      due: 'Today',
      priority: 'medium',
      done: false,
    };
    setTasks((current) => [task, ...current]);
    setNewTaskTitle('');
    setFilter('open');
  }

  return (
    <DashboardCard
      span={7}
      eyebrow="Today"
      title="Daily tasks"
      description="Plan, track and complete your studio to-dos."
      actions={<Badge variant="gold">{openCount} open</Badge>}
    >
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter tasks"
          value={filter}
          onChange={(value) => setFilter(value as 'all' | 'open' | 'completed')}
          items={tabs}
        />
        <form onSubmit={addTask} className="flex items-center gap-2">
          <input
            aria-label="New task title"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="Add a task for today..."
            className="h-9 min-w-0 flex-1 rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button
            type="submit"
            size="sm"
            variant="secondary"
            disabled={!newTaskTitle.trim()}
            className="shrink-0"
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Add task
          </Button>
        </form>
        <ProgressIndicator
          value={completion}
          label="Today's progress"
          valueLabel={`${completedCount} of ${tasks.length} done`}
          tone="success"
        />
        {visibleTasks.length === 0 ? (
          <EmptyState
            compact
            title="No tasks in this view"
            description="Switch filters to review your open or completed tasks."
            icon={<ListChecks className="size-4" />}
          />
        ) : (
          <ul className="flex flex-col gap-2">
            {visibleTasks.map((task) => {
              const done = task.done;
              return (
                <li
                  key={task.id}
                  className="flex items-start gap-3 rounded-button border border-border bg-background/60 p-3"
                >
                  <button
                    type="button"
                    aria-pressed={done}
                    aria-label={`${done ? 'Mark as open' : 'Mark as completed'}: ${task.title}`}
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      done
                        ? 'border-success/50 bg-success/15 text-success-text'
                        : 'border-border bg-background text-transparent hover:border-accent/60',
                    )}
                  >
                    <Check aria-hidden="true" className="size-3" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'text-sm font-medium',
                        done
                          ? 'text-muted-foreground line-through'
                          : 'text-foreground',
                      )}
                    >
                      {task.title}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                      <span>{task.project}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock aria-hidden="true" className="size-3" />
                        {task.due}
                      </span>
                    </p>
                  </div>
                  <Badge
                    variant={
                      BADGE_VARIANT[ME_TASK_PRIORITY_TONE[task.priority]]
                    }
                  >
                    {ME_TASK_PRIORITY_LABEL[task.priority]}
                  </Badge>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Calendar with kind filters for meetings, fittings, reviews and deadlines. */
export function MyCalendarPanel() {
  const [kindFilter, setKindFilter] = useState<'all' | MeEventKind>('all');
  const visibleEvents = ME_CALENDAR_EVENTS.filter((event) =>
    kindFilter === 'all' ? true : event.kind === kindFilter,
  );
  const tabs = [
    { id: 'all', label: 'All', badge: ME_CALENDAR_EVENTS.length },
    ...CALENDAR_KINDS.map((kind) => ({
      id: kind,
      label: CALENDAR_KIND_LABELS[kind],
      badge: ME_CALENDAR_EVENTS.filter((event) => event.kind === kind).length,
    })),
  ];

  return (
    <DashboardCard
      span={5}
      eyebrow="Calendar"
      title="Upcoming schedule"
      description="Meetings, fittings, reviews and deadlines next on your calendar."
      actions={
        <Badge variant="muted">{ME_CALENDAR_EVENTS.length} scheduled</Badge>
      }
      bodyClassName="flex flex-col"
    >
      <div className="flex flex-1 flex-col gap-3">
        <Tabs
          ariaLabel="Filter calendar events"
          value={kindFilter}
          onChange={(value) => setKindFilter(value as 'all' | MeEventKind)}
          items={tabs}
        />
        {visibleEvents.length === 0 ? (
          <EmptyState
            compact
            title="No events in this view"
            description="Switch filters to review your upcoming schedule."
            icon={<CalendarClock className="size-4" />}
          />
        ) : (
          <ul className="flex flex-1 flex-col gap-2">
            {visibleEvents.map((event) => (
              <li key={event.id} className="flex-1">
                <div className="flex h-full items-start gap-3 rounded-button border border-border bg-background/60 p-3">
                  <span
                    className={cn(
                      'flex w-12 shrink-0 flex-col items-center rounded-button px-2 py-1.5 text-center',
                      SOFT_TONE[event.tone],
                    )}
                  >
                    <span className="text-xs font-semibold">{event.day}</span>
                    <span className="text-[10px]">{event.month}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {event.title}
                      </p>
                      <Badge variant="muted">
                        {ME_EVENT_KIND_LABEL[event.kind]}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {event.project}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <CalendarClock aria-hidden="true" className="size-3" />
                      {event.date} · {event.time}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Project progress with cover thumbnails, status and completion meters. */
export function MyProjectsPanel() {
  const openStudioDetail = useStudioDetailDrawer();

  return (
    <DashboardCard
      span={7}
      eyebrow="Projects"
      title="Project progress"
      description="Brand collaborations and production work in flight."
      actions={
        <Link to="/creative/projects" className={LINK_ACTION_CLASS}>
          View all
        </Link>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {ME_PROJECTS.map((project) => {
          const image = getBrandImagery(project.id);
          return (
            <li key={project.id}>
              <button
                type="button"
                onClick={() =>
                  openStudioDetail(project.drawer, {
                    href: '/creative/projects',
                    footerLabel: 'Open project',
                  })
                }
                aria-label={`Open project ${project.title}`}
                className="flex w-full items-start gap-3 rounded-button border border-border bg-background/60 p-3 text-left transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-12 shrink-0 rounded-button border border-border object-cover"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="flex flex-wrap items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {project.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        {project.client} · {project.stage} · Due {project.due}
                      </span>
                    </span>
                    <Badge variant={BADGE_VARIANT[project.statusTone]}>
                      {project.status}
                    </Badge>
                  </span>
                  <ProgressIndicator
                    value={project.progress}
                    ariaLabel={`${project.title} progress`}
                    tone={project.statusTone}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Personal goals shown as compact progress rows without generic gauges. */
export function PersonalGoalsPanel() {
  return (
    <DashboardCard
      span={5}
      eyebrow="Personal goals"
      title="Goals"
      description="Creative and career targets you are tracking this season."
      actions={<Badge variant="muted">{ME_GOALS.length} active</Badge>}
    >
      <ul className="flex flex-col gap-3.5">
        {ME_GOALS.map((goal) => {
          const percent = goalProgressPercent(goal);
          return (
            <li key={goal.id}>
              <ProgressIndicator
                value={percent}
                label={goal.title}
                valueLabel={formatGoalValue(goal)}
                description={`Due ${goal.due} · ${percent}% complete`}
                tone={goal.tone}
                size="md"
              />
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Image-led draft designs with compact progress indicators. */
export function DraftDesignsPanel() {
  return (
    <DashboardCard
      span={7}
      eyebrow="Draft designs"
      title="Unpublished drafts"
      description="Work in progress that has not been published to your portfolio yet."
      actions={<Badge variant="muted">{ME_DRAFT_DESIGNS.length} drafts</Badge>}
      bodyClassName="flex flex-col"
    >
      <ul className="grid flex-1 auto-rows-fr gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {ME_DRAFT_DESIGNS.map((draft, index) => {
          const image = getBrandImagery(draft.id);
          return (
            <li key={draft.id} className="min-w-0">
              <Link
                to={draft.href}
                className="group hover-lift reveal-fade flex h-full min-w-0 flex-col gap-2 overflow-hidden rounded-button border border-border bg-background/60 transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={
                  {
                    '--reveal-delay': `${Math.min(index, 6) * 40}ms`,
                  } as CSSProperties
                }
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="img-zoom size-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="scrim-bottom pointer-events-none absolute inset-0"
                  />
                  <span className="absolute left-2 top-2 z-10">
                    <Badge variant="muted">Draft</Badge>
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-1.5 px-2.5 pb-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-foreground">
                      {draft.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                      {draft.category} · {draft.season}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                      {draft.updated}
                    </span>
                  </span>
                  <ProgressIndicator
                    className="mt-auto"
                    value={draft.progress}
                    ariaLabel={`${draft.title} draft progress: ${draft.progressLabel}`}
                    valueLabel={`${draft.progress}%`}
                    tone="info"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}

/** Quick private notes: capture, persist and delete workspace notes. */
export function MeNotesPanel() {
  const [notes, setNotes] = usePersistedState<readonly MeNote[]>(
    'adorzia.studio.me.notes',
    ME_NOTES,
  );
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tag, setTag] = useState('Personal');

  function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle && !trimmedBody) return;
    const note: MeNote = {
      id: `note-${Date.now()}`,
      title: trimmedTitle || 'Untitled note',
      body: trimmedBody || 'No details yet.',
      tag: tag.trim() || 'Personal',
      updated: 'Just now',
    };
    setNotes((current) => [note, ...current]);
    setTitle('');
    setBody('');
    setTag('Personal');
  }

  function deleteNote(id: string) {
    setNotes((current) => current.filter((note) => note.id !== id));
  }

  return (
    <DashboardCard
      span={5}
      eyebrow="Notes"
      title="Quick notes"
      description="Capture private reminders, fitting notes and research snippets."
      actions={<Badge variant="muted">{notes.length} notes</Badge>}
      bodyClassName="flex flex-col"
    >
      <div className="flex flex-1 flex-col gap-3">
        <form
          onSubmit={addNote}
          className="flex flex-col gap-2 rounded-button border border-border bg-background/60 p-3"
        >
          <input
            aria-label="New note title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Note title"
            className="h-9 w-full rounded-button border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <textarea
            aria-label="Note details"
            rows={2}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Capture a quick thought, reminder or research link"
            className="w-full rounded-button border border-border bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex items-center gap-2">
            <input
              aria-label="Note tag"
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              placeholder="Tag"
              className="h-8 min-w-0 flex-1 rounded-button border border-border bg-background px-2.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="shrink-0"
            >
              <Plus aria-hidden="true" className="size-3.5" />
              Add note
            </Button>
          </div>
        </form>
        {notes.length === 0 ? (
          <EmptyState
            compact
            title="No notes yet"
            description="Add a note to keep fitting reminders and research in your workspace."
            icon={<NotebookPen className="size-4" />}
          />
        ) : (
          <ul className="flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
            {notes.map((note) => (
              <li
                key={note.id}
                className="flex items-start gap-2.5 rounded-button border border-border bg-background/60 p-2.5"
              >
                <IconMedallion icon={NotebookPen} tone="accent" size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="truncate text-xs font-medium text-foreground">
                      {note.title}
                    </p>
                    <Badge variant="muted">{note.tag}</Badge>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                    {note.body}
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Updated {note.updated}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete note ${note.title}`}
                  onClick={() => deleteNote(note.id)}
                  className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-error-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Trash2 aria-hidden="true" className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardCard>
  );
}

/** Creative activity heatmap with range control and summary stats. */
export function MeActivityHeatmapPanel() {
  const [range, setRange] = useState<string>('12w');
  const columns = getMeActivityColumns(range);
  const cells = columns.flatMap((column) => column.cells);
  const totalSessions = cells.reduce((sum, cell) => sum + cell.value, 0);
  const activeDays = cells.filter((cell) => cell.value > 0).length;
  const peak = cells.reduce(
    (best, cell) => (cell.value > best.value ? cell : best),
    cells[0] ?? { id: 'empty', label: 'No activity', value: 0 },
  );
  const stats = [
    { label: 'Creative sessions', value: totalSessions.toLocaleString() },
    { label: 'Active days', value: `${activeDays} of ${cells.length}` },
    { label: 'Peak day', value: String(peak.value), hint: peak.label },
  ];

  return (
    <DashboardCard
      span={7}
      eyebrow="Creative rhythm"
      title="Activity heatmap"
      description="Creative sessions logged day by day across your studio work."
      actions={
        <DateRangeFilter
          options={ME_ACTIVITY_RANGES.map((option) => ({
            id: option.id,
            label: option.label,
          }))}
          value={range}
          onChange={setRange}
          ariaLabel="Activity heatmap date range"
        />
      }
    >
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className={STAT_TILE_CLASS}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-foreground">
                {stat.value}
              </p>
              {stat.hint ? (
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                  {stat.hint}
                </p>
              ) : null}
            </div>
          ))}
        </div>
        <Heatmap
          columns={columns}
          ariaLabel="Creative sessions per day over the selected period"
          unitLabel="sessions"
        />
      </div>
    </DashboardCard>
  );
}

/** Saved resources with compact rows and remove/restore actions. */
export function SavedResourcesPanel() {
  const [savedIds, setSavedIds] = useState<readonly string[]>(() =>
    ME_SAVED_RESOURCES.map((resource) => resource.id),
  );

  const visibleResources = ME_SAVED_RESOURCES.filter((resource) =>
    savedIds.includes(resource.id),
  );

  return (
    <DashboardCard
      span={5}
      eyebrow="Bookmarks"
      title="Saved resources"
      description="Guides, templates and reports you bookmarked for later."
      actions={<Badge variant="muted">{visibleResources.length} saved</Badge>}
      bodyClassName="flex flex-col"
    >
      {visibleResources.length === 0 ? (
        <EmptyState
          compact
          title="No saved resources"
          description="Restore your bookmarked guides and templates to see them here again."
          icon={<Bookmark className="size-4" />}
          action={
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() =>
                setSavedIds(ME_SAVED_RESOURCES.map((resource) => resource.id))
              }
            >
              Restore saved resources
            </Button>
          }
        />
      ) : (
        <ul className="flex flex-1 flex-col gap-2">
          {visibleResources.map((resource) => (
            <li
              key={resource.id}
              className="flex flex-1 items-start gap-2.5 rounded-button border border-border bg-background/60 p-2.5"
            >
              <IconMedallion icon={Bookmark} tone="primary" size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to={resource.href}
                    className="truncate text-xs font-medium text-foreground hover:text-link"
                  >
                    {resource.title}
                  </Link>
                  <Badge variant={RESOURCE_KIND_BADGE[resource.kind]}>
                    {resource.kind}
                  </Badge>
                </div>
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                  {resource.source} · {resource.category} · {resource.savedAt}
                </p>
                <p className="mt-1 line-clamp-1 text-[11px] leading-relaxed text-muted-foreground">
                  {resource.description}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove saved resource ${resource.title}`}
                onClick={() =>
                  setSavedIds((current) =>
                    current.filter((id) => id !== resource.id),
                  )
                }
                className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-error-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Bookmark aria-hidden="true" className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
}

/** Compact workspace activity grid across tasks, drafts, goals and notes. */
export function MeActivityPanel() {
  return (
    <DashboardCard
      span={12}
      eyebrow="Activity"
      title="Recent activity"
      description="Latest updates across your tasks, drafts, goals and notes."
    >
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {ME_RECENT_ACTIVITY.map((activity) => {
          const Icon = ACTIVITY_ICONS[activity.kind];
          return (
            <li
              key={activity.id}
              className="flex min-w-0 items-start gap-2.5 rounded-button border border-border bg-background/60 p-3"
            >
              <IconMedallion
                icon={Icon}
                tone={ACTIVITY_TONES[activity.tone]}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="min-w-0 text-xs font-medium text-foreground">
                    {activity.title}
                  </span>
                  <span className="shrink-0 text-[10px] text-muted-foreground">
                    {activity.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                  {activity.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </DashboardCard>
  );
}
