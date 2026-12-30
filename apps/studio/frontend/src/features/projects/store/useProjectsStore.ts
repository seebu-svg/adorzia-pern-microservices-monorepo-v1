import { create } from 'zustand';

import { readStoredValue, writeStoredValue } from '../../../stores/persistence';
import {
  buildProjectFromDraft,
  createInitialProjectRecords,
  type NewProjectDraft,
  type ProjectStatus,
  type StudioProjectRecord,
} from '../data/projects';

/** Browser-storage key for persisted Studio projects. */
export const PROJECTS_STORAGE_KEY = 'adorzia.studio.projects';

function isProjectList(value: unknown): value is StudioProjectRecord[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'tasks' in item &&
        'milestones' in item,
    )
  );
}

interface ProjectsState {
  projects: StudioProjectRecord[];
  createProject: (draft: NewProjectDraft) => StudioProjectRecord;
  toggleTask: (projectId: string, taskId: string) => void;
  updateProjectStatus: (projectId: string, status: ProjectStatus) => void;
  resetProjects: () => void;
}

function persist(projects: StudioProjectRecord[]): void {
  writeStoredValue(PROJECTS_STORAGE_KEY, projects);
}

/**
 * Creative projects workspace state: projects, milestones and deliverables
 * seeded from mock data and persisted in localStorage.
 */
export const useProjectsStore = create<ProjectsState>()((set, get) => ({
  projects: readStoredValue(
    PROJECTS_STORAGE_KEY,
    createInitialProjectRecords(),
    isProjectList,
  ),
  createProject: (draft) => {
    const project = buildProjectFromDraft(draft, get().projects);
    set((state) => {
      const projects = [project, ...state.projects];
      persist(projects);
      return { projects };
    });
    return project;
  },
  toggleTask: (projectId, taskId) =>
    set((state) => {
      const projects = state.projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.map((task) =>
                task.id === taskId ? { ...task, done: !task.done } : task,
              ),
            }
          : project,
      );
      persist(projects);
      return { projects };
    }),
  updateProjectStatus: (projectId, status) =>
    set((state) => {
      const projects = state.projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              status,
              progress:
                status === 'Completed'
                  ? 100
                  : status === 'Brief' && project.progress > 20
                    ? 20
                    : project.progress,
            }
          : project,
      );
      persist(projects);
      return { projects };
    }),
  resetProjects: () =>
    set(() => {
      const projects = createInitialProjectRecords();
      persist(projects);
      return { projects };
    }),
}));

/** Restores the seeded project catalogue (used by tests and reset actions). */
export function resetProjectsStore(): void {
  useProjectsStore.setState({ projects: createInitialProjectRecords() });
}
