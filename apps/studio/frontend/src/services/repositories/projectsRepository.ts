import { useQuery } from '@tanstack/react-query';

import {
  createInitialProjectRecords,
  type StudioProjectRecord,
} from '../../features/projects/data/projects';
import { useProjectsStore } from '../../features/projects/store/useProjectsStore';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const projectsQueryKey = ['studio', 'projects'] as const;

/** GET /studio/projects — returns the workspace project catalogue. */
export function fetchProjects(): Promise<StudioProjectRecord[]> {
  return mockStudioRequest(STUDIO_ENDPOINTS.projects, () =>
    useProjectsStore.getState().projects.length > 0
      ? useProjectsStore.getState().projects
      : createInitialProjectRecords(),
  );
}

/** Projects read model shaped for the future Studio projects API. */
export function useProjectsRepository() {
  return useQuery({
    queryKey: projectsQueryKey,
    queryFn: fetchProjects,
    initialData: () =>
      useProjectsStore.getState().projects.length > 0
        ? useProjectsStore.getState().projects
        : createInitialProjectRecords(),
    staleTime: 60_000,
  });
}
