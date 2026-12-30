import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  DashboardLoadingLayout,
  DataStateBoundary,
  PageShell,
  SelectField,
  type DashboardDataState,
} from '@adorzia/ui';

import { EditorialEmpty, StudioPageBanner } from '../components/editorial';
import { STUDIO_HEROES, STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import {
  CreateProjectPanel,
  ProjectAttentionPanel,
  ProjectBoardPanel,
  ProjectTimelinePanel,
  ProjectsMetricsRow,
  useProjectDetailDrawer,
} from '../features/projects/components/ProjectPanels';
import type { ProjectStatus } from '../features/projects/data/projects';
import { useProjectsStore } from '../features/projects/store/useProjectsStore';

const STATE_OPTIONS: readonly { value: DashboardDataState; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
];

const PROJECT_SKELETON_SPANS = [3, 3, 3, 3, 12, 8, 4] as const;

/**
 * Projects: brand collaborations and production milestones with status tabs,
 * search, a detail drawer (milestones, tasks, deliverables, collaborators) and
 * store-backed project creation.
 */
export function ProjectsPage() {
  const projects = useProjectsStore((state) => state.projects);
  const createProject = useProjectsStore((state) => state.createProject);
  const openProject = useProjectDetailDrawer();
  const [filter, setFilter] = useState<ProjectStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [dataState, setDataState] = useState<DashboardDataState>('ready');

  const filteredProjects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (filter !== 'all' && project.status !== filter) return false;
      if (!needle) return true;
      return `${project.title} ${project.brand} ${project.stage} ${project.tags.join(' ')} ${project.collaborators.join(' ')}`
        .toLowerCase()
        .includes(needle);
    });
  }, [filter, projects, query]);

  return (
    <PageShell title="Projects" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <StudioPageBanner
          image={STUDIO_HEROES.projects.src}
          imageAlt={STUDIO_HEROES.projects.alt}
          breadcrumbs={[{ label: 'Creative' }, { label: 'Projects' }]}
          eyebrow="Creative practice · Production"
          title="Projects"
          description="Brand collaborations and production milestones in flight."
          meta={<Badge variant="gold">{projects.length} projects</Badge>}
          actions={
            <div className="flex flex-wrap items-end gap-2">
              <SelectField
                label="Projects state"
                hideLabel
                ariaLabel="Preview projects state"
                value={dataState}
                onChange={(value) => setDataState(value as DashboardDataState)}
                options={STATE_OPTIONS}
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                aria-expanded={createOpen}
                onClick={() => setCreateOpen((open) => !open)}
              >
                <Plus aria-hidden="true" className="size-3.5" />
                New project
              </Button>
            </div>
          }
        />
        <DataStateBoundary
          state={dataState}
          loading={
            <DashboardLoadingLayout
              spans={PROJECT_SKELETON_SPANS}
              label="Loading Studio projects"
            />
          }
          empty={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  illustration={STUDIO_ILLUSTRATIONS.emptyStylebox}
                  title="No projects yet"
                  description="Start a project brief to track milestones, tasks and deliverables with a brand partner."
                  action={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setDataState('ready')}
                    >
                      Restore sample projects
                    </Button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
          error={
            <DashboardGrid>
              <DashboardCard span={12}>
                <EditorialEmpty
                  tone="error"
                  illustration={STUDIO_ILLUSTRATIONS.errorThread}
                  title="Projects unavailable"
                  description="We could not load your creative projects. Retry to restore the workspace view."
                  action={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => setDataState('ready')}
                    >
                      Retry
                    </Button>
                  }
                />
              </DashboardCard>
            </DashboardGrid>
          }
        >
          <DashboardGrid>
            <ProjectsMetricsRow projects={projects} />

            {createOpen ? (
              <CreateProjectPanel
                onCreate={(draft) => {
                  const project = createProject(draft);
                  setFilter('all');
                  setQuery('');
                  setCreateOpen(false);
                  openProject(project);
                }}
                onCancel={() => setCreateOpen(false)}
              />
            ) : null}

            <ProjectBoardPanel
              projects={filteredProjects}
              totalCount={projects.length}
              filter={filter}
              onFilterChange={setFilter}
              query={query}
              onQueryChange={setQuery}
              onOpenProject={openProject}
            />
            <ProjectTimelinePanel projects={projects} />
            <ProjectAttentionPanel projects={projects} />
          </DashboardGrid>
        </DataStateBoundary>
      </div>
    </PageShell>
  );
}
