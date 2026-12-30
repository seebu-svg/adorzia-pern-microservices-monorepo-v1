import { useQuery } from '@tanstack/react-query';

import type { PortfolioProject } from '../../features/portfolio/model/portfolio';
import { usePortfolioStore } from '../../features/portfolio/store/usePortfolioStore';
import { listDesigns } from '../live/studioApi';
import { designDtoToPortfolioProject } from '../live/studioMappers';
import { hasLiveSession } from '../live/session';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const portfolioQueryKey = ['studio', 'portfolio'] as const;

function clonePortfolioProjects(
  projects: readonly PortfolioProject[],
): PortfolioProject[] {
  return projects.map((project) => ({
    ...project,
    tags: [...project.tags],
    materials: [...project.materials],
    media: project.media.map((item) => ({
      ...item,
      palette: [...item.palette] as typeof item.palette,
    })),
    process: project.process.map((stage) => ({ ...stage })),
  }));
}

/** GET /portfolio/designs (live) or the seeded portfolio fixture (demo). */
export function fetchPortfolioProjects(): Promise<PortfolioProject[]> {
  if (hasLiveSession()) {
    return listDesigns().then((page) =>
      page.items.map(designDtoToPortfolioProject),
    );
  }
  return mockStudioRequest(STUDIO_ENDPOINTS.portfolio, () =>
    clonePortfolioProjects(usePortfolioStore.getState().projects),
  );
}

/** Portfolio read model shaped for the Studio portfolio API. */
export function usePortfolioRepository() {
  return useQuery({
    queryKey: portfolioQueryKey,
    queryFn: fetchPortfolioProjects,
    initialData: () => usePortfolioStore.getState().projects,
    staleTime: 60_000,
  });
}

/** Live portfolio sync query; idle without an authenticated browser session. */
export function useLivePortfolioRepository() {
  return useQuery({
    queryKey: [...portfolioQueryKey, 'live'],
    queryFn: fetchPortfolioProjects,
    enabled: hasLiveSession(),
    staleTime: 60_000,
  });
}
