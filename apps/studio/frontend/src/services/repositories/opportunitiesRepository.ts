import { useQuery } from '@tanstack/react-query';

import type { StudioOpportunityListing } from '../../data/studioModules';
import { useCareerStore } from '../../stores/useCareerStore';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const opportunitiesQueryKey = ['studio', 'opportunities'] as const;

/** GET /studio/opportunities — returns saved and open opportunity briefs. */
export function fetchOpportunities(): Promise<StudioOpportunityListing[]> {
  return mockStudioRequest(
    STUDIO_ENDPOINTS.opportunities,
    () => useCareerStore.getState().opportunities,
  );
}

/** Opportunities read model shaped for the future Studio career API. */
export function useOpportunitiesRepository() {
  return useQuery({
    queryKey: opportunitiesQueryKey,
    queryFn: fetchOpportunities,
    initialData: () => useCareerStore.getState().opportunities,
    staleTime: 60_000,
  });
}
