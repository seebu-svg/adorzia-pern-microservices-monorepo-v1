import { useQuery } from '@tanstack/react-query';

import {
  createInitialLibraryAssets,
  type LibraryAsset,
} from '../../features/design-library/data/library';
import { useDesignLibraryStore } from '../../features/design-library/store/useDesignLibraryStore';
import { STUDIO_ENDPOINTS, mockStudioRequest } from '../studioEndpoints';

export const designLibraryQueryKey = ['studio', 'design-library'] as const;

/** GET /studio/library/assets — returns the design library catalogue. */
export function fetchLibraryAssets(): Promise<LibraryAsset[]> {
  return mockStudioRequest(STUDIO_ENDPOINTS.libraryAssets, () =>
    useDesignLibraryStore.getState().assets.length > 0
      ? useDesignLibraryStore.getState().assets
      : createInitialLibraryAssets(),
  );
}

/** Design Library read model shaped for the future Studio library API. */
export function useDesignLibraryRepository() {
  return useQuery({
    queryKey: designLibraryQueryKey,
    queryFn: fetchLibraryAssets,
    initialData: () =>
      useDesignLibraryStore.getState().assets.length > 0
        ? useDesignLibraryStore.getState().assets
        : createInitialLibraryAssets(),
    staleTime: 60_000,
  });
}
