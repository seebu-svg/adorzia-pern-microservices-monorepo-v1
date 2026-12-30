import { useQuery } from '@tanstack/react-query';

import {
  STUDIO_HELP_CONTENT,
  type StudioHelpContent,
} from '../../features/help-support/data/help';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const helpQueryKey = ['studio', 'help'] as const;

/** GET /studio/help-support — returns guides, shortcuts, FAQ and topics. */
export function fetchHelpContent(): Promise<StudioHelpContent> {
  return mockStudioRequest(STUDIO_ENDPOINTS.help, () => STUDIO_HELP_CONTENT);
}

/** Help & Support read model shaped for the future Studio help API. */
export function useHelpRepository() {
  return useQuery({
    queryKey: helpQueryKey,
    queryFn: fetchHelpContent,
    initialData: STUDIO_HELP_CONTENT,
    staleTime: Infinity,
  });
}
