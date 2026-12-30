import { useQuery } from '@tanstack/react-query';

import {
  STUDIO_TEAM_MEMBERS,
  type StudioTeamMember,
} from '../../data/studioModules';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const teamQueryKey = ['studio', 'team-members'] as const;

/** GET /studio/team/members — returns collaborators and invitations. */
export function fetchTeamMembers(): Promise<StudioTeamMember[]> {
  return mockStudioRequest(STUDIO_ENDPOINTS.teamMembers, () => [
    ...STUDIO_TEAM_MEMBERS,
  ]);
}

/** Team read model shaped for the future Studio team API. */
export function useTeamRepository() {
  return useQuery({
    queryKey: teamQueryKey,
    queryFn: fetchTeamMembers,
    initialData: STUDIO_TEAM_MEMBERS,
    staleTime: 60_000,
  });
}
