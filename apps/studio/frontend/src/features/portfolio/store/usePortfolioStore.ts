import { create } from 'zustand';

import { INITIAL_PORTFOLIO_PROJECTS } from '../data/mockPortfolio';
import type { PortfolioProject, PortfolioVisibility } from '../model/portfolio';

interface PortfolioState {
  projects: PortfolioProject[];
  /** Inserts a new project or replaces an existing one by id. */
  saveProject: (project: PortfolioProject) => void;
  deleteProject: (id: string) => void;
  toggleFeatured: (id: string) => void;
  setVisibility: (id: string, visibility: PortfolioVisibility) => void;
  /** Restores the seeded demo portfolio (used by tests and reset actions). */
  resetPortfolio: () => void;
}

function cloneProject(project: PortfolioProject): PortfolioProject {
  return {
    ...project,
    tags: [...project.tags],
    materials: [...project.materials],
    media: project.media.map((item) => ({
      ...item,
      palette: [...item.palette] as typeof item.palette,
    })),
    process: project.process.map((stage) => ({ ...stage })),
  };
}

/** Fresh copy of the seeded portfolio so tests stay hermetic. */
export function createInitialPortfolioProjects(): PortfolioProject[] {
  return INITIAL_PORTFOLIO_PROJECTS.map(cloneProject);
}

/**
 * Client-side portfolio workspace state. The project catalogue is seeded from
 * mock data until the Studio portfolio API is connected; edits made in the
 * editor update this store so management and editing stay in sync.
 */
export const usePortfolioStore = create<PortfolioState>()((set) => ({
  projects: createInitialPortfolioProjects(),
  saveProject: (project) =>
    set((state) => {
      const exists = state.projects.some((item) => item.id === project.id);
      return {
        projects: exists
          ? state.projects.map((item) =>
              item.id === project.id ? project : item,
            )
          : [project, ...state.projects],
      };
    }),
  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== id),
    })),
  toggleFeatured: (id) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id
          ? {
              ...project,
              featured: !project.featured,
              updatedAt: new Date().toISOString(),
            }
          : project,
      ),
    })),
  setVisibility: (id, visibility) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id ? { ...project, visibility } : project,
      ),
    })),
  resetPortfolio: () => set({ projects: createInitialPortfolioProjects() }),
}));
