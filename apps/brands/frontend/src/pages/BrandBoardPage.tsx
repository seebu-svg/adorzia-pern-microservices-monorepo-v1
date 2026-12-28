import { Badge, Link, PageShell, buttonVariants } from '@adorzia/ui';

import {
  BRAND_PROJECTS,
  PROJECT_STAGES,
  PROJECT_STAGE_LABELS,
  PROJECT_STATUS_LABELS,
  projectDrawerRecord,
  type ProjectStatus,
} from '../data/mock';
import { useBrandDetailDrawer } from '../hooks/useBrandDetailDrawer';

const STATUS_BADGE: Record<ProjectStatus, 'success' | 'danger' | 'warning'> = {
  'on-track': 'success',
  'at-risk': 'danger',
  'in-review': 'warning',
};

/**
 * Brands project board: full-width Kanban pipeline organised by production
 * stage. Selecting a card opens the contextual project drawer.
 */
export function BrandBoardPage() {
  const openDetail = useBrandDetailDrawer();

  return (
    <PageShell
      title="Project board"
      description="Project management board organised by production stage."
      layout="full"
      meta={<Badge variant="muted">{BRAND_PROJECTS.length} projects</Badge>}
      actions={
        <Link
          to="/projects"
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          Table view
        </Link>
      }
    >
      <div
        className="flex gap-4 overflow-x-auto pb-2"
        aria-label="Project board columns"
      >
        {PROJECT_STAGES.map((stage) => {
          const items = BRAND_PROJECTS.filter(
            (project) => project.stage === stage,
          );
          return (
            <section
              key={stage}
              aria-label={`${PROJECT_STAGE_LABELS[stage]} column`}
              className="flex w-72 shrink-0 flex-col gap-3 rounded-card border border-border bg-background/60 p-3"
            >
              <header className="flex items-center justify-between gap-2 px-1">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {PROJECT_STAGE_LABELS[stage]}
                </h2>
                <Badge variant="muted">{items.length}</Badge>
              </header>
              <div className="flex flex-col gap-2">
                {items.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => openDetail(projectDrawerRecord(project))}
                    aria-label={`Open project ${project.name}`}
                    className="flex flex-col gap-2 rounded-card border border-border bg-card p-3 text-left shadow-card transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {project.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {project.category} · {project.lead}
                    </span>
                    <span
                      className="h-1.5 overflow-hidden rounded-full bg-border"
                      aria-hidden="true"
                    >
                      <span
                        className="block h-full rounded-full bg-accent"
                        style={{ width: `${project.progress}%` }}
                      />
                    </span>
                    <span className="flex items-center justify-between gap-2">
                      <Badge variant={STATUS_BADGE[project.status]}>
                        {PROJECT_STATUS_LABELS[project.status]}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">
                        Due {project.dueDate}
                      </span>
                    </span>
                  </button>
                ))}
                {items.length === 0 ? (
                  <p className="px-1 py-4 text-center text-xs text-muted-foreground">
                    No projects in this stage.
                  </p>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
