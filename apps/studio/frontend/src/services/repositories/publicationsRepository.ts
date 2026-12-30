import { useQuery } from '@tanstack/react-query';

import {
  PUBLICATIONS_LIBRARY,
  type StudioPublicationRecord,
} from '../../data/publications';
import { listPublications } from '../live/studioApi';
import { publicationDtoToRecord } from '../live/studioMappers';
import { hasLiveSession } from '../live/session';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const publicationsQueryKey = ['studio', 'publications'] as const;

/** GET /publications (live) or the seeded publications fixture (demo). */
export function fetchPublications(): Promise<StudioPublicationRecord[]> {
  if (hasLiveSession()) {
    return listPublications().then((page) =>
      page.items.map((dto) => publicationDtoToRecord(dto)),
    );
  }
  return mockStudioRequest(STUDIO_ENDPOINTS.publications, () => [
    ...PUBLICATIONS_LIBRARY,
  ]);
}

/** Publications read model shaped for the Studio publications API. */
export function usePublicationsRepository() {
  return useQuery({
    queryKey: publicationsQueryKey,
    queryFn: fetchPublications,
    initialData: PUBLICATIONS_LIBRARY,
    staleTime: 60_000,
  });
}

/** Live publications query; idle without an authenticated browser session. */
export function useLivePublicationsRepository() {
  return useQuery({
    queryKey: [...publicationsQueryKey, 'live'],
    queryFn: fetchPublications,
    enabled: hasLiveSession(),
    staleTime: 60_000,
  });
}
