import { create } from 'zustand';

import {
  createDesign,
  deleteDesign,
  setDesignVisibility,
  updateDesign,
} from '../../../services/live/studioApi';
import {
  designDtoToPortfolioProject,
  isUuid,
  portfolioProjectToDesignPayload,
} from '../../../services/live/studioMappers';
import { hasLiveSession } from '../../../services/live/session';
import type { OwnerDesignDto } from '../../../services/live/studioDtos';
import { INITIAL_PORTFOLIO_PROJECTS } from '../data/mockPortfolio';
import type { PortfolioProject, PortfolioVisibility } from '../model/portfolio';

interface PortfolioState {
  projects: PortfolioProject[];
  /** Replaces the catalogue with server designs fetched from the live API. */
  hydrateProjects: (projects: PortfolioProject[]) => void;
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
 * Client-side portfolio workspace state. Seeded from mock data until a live OIDC
 * session exists, at which point reads hydrate from the Studio API and
 * mutations mirror to the backend owner endpoints.
 */
export const usePortfolioStore = create<PortfolioState>()((set, get) => {
  function applyServerDesign(localId: string, dto: OwnerDesignDto) {
    const mapped = designDtoToPortfolioProject(dto);
    set((state) => ({
      projects: state.projects.map((item) =>
        item.id === localId
          ? { ...mapped, views: item.views, saves: item.saves }
          : item,
      ),
    }));
  }

  return {
    projects: createInitialPortfolioProjects(),
    hydrateProjects: (projects) =>
      set({ projects: projects.map(cloneProject) }),
    saveProject: (project) => {
      set((state) => {
        const exists = state.projects.some((item) => item.id === project.id);
        return {
          projects: exists
            ? state.projects.map((item) =>
                item.id === project.id ? project : item,
              )
            : [project, ...state.projects],
        };
      });
      if (!hasLiveSession()) return;
      const payload = portfolioProjectToDesignPayload(project);
      const request = isUuid(project.id)
        ? updateDesign(project.id, payload)
        : createDesign(payload);
      void request
        .then((dto) => applyServerDesign(project.id, dto))
        .catch(() => undefined);
    },
    deleteProject: (id) => {
      set((state) => ({
        projects: state.projects.filter((project) => project.id !== id),
      }));
      if (hasLiveSession() && isUuid(id)) {
        void deleteDesign(id).catch(() => undefined);
      }
    },
    toggleFeatured: (id) => {
      const current = get().projects.find((project) => project.id === id);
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
      }));
      if (current && hasLiveSession() && isUuid(id)) {
        void updateDesign(id, { featured: !current.featured })
          .then((dto) => applyServerDesign(id, dto))
          .catch(() => undefined);
      }
    },
    setVisibility: (id, visibility) => {
      set((state) => ({
        projects: state.projects.map((project) =>
          project.id === id ? { ...project, visibility } : project,
        ),
      }));
      if (hasLiveSession() && isUuid(id)) {
        void setDesignVisibility(id, visibility)
          .then((dto) => applyServerDesign(id, dto))
          .catch(() => undefined);
      }
    },
    resetPortfolio: () => set({ projects: createInitialPortfolioProjects() }),
  };
});
