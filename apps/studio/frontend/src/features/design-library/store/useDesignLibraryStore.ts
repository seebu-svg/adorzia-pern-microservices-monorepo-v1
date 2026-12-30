import { create } from 'zustand';

import { readStoredValue, writeStoredValue } from '../../../stores/persistence';
import { useProjectsStore } from '../../projects/store/useProjectsStore';
import {
  buildAssetFromDraft,
  createInitialLibraryAssets,
  type LibraryAsset,
  type NewAssetDraft,
} from '../data/library';

/** Browser-storage key for persisted design library assets. */
export const DESIGN_LIBRARY_STORAGE_KEY = 'adorzia.studio.design-library';

function isAssetList(value: unknown): value is LibraryAsset[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'type' in item &&
        'palette' in item,
    )
  );
}

interface DesignLibraryState {
  assets: LibraryAsset[];
  addAsset: (draft: NewAssetDraft) => LibraryAsset;
  linkAssetToProject: (assetId: string, projectId: string) => void;
  resetLibrary: () => void;
}

function persist(assets: LibraryAsset[]): void {
  writeStoredValue(DESIGN_LIBRARY_STORAGE_KEY, assets);
}

/**
 * Design Library workspace state: sketches, swatches, references and lookbooks
 * seeded from mock data, persisted in localStorage and linkable to projects.
 */
export const useDesignLibraryStore = create<DesignLibraryState>()((set) => ({
  assets: readStoredValue(
    DESIGN_LIBRARY_STORAGE_KEY,
    createInitialLibraryAssets(),
    isAssetList,
  ),
  addAsset: (draft) => {
    const asset = buildAssetFromDraft(
      draft,
      useDesignLibraryStore.getState().assets,
    );
    set((state) => {
      const assets = [asset, ...state.assets];
      persist(assets);
      return { assets };
    });
    return asset;
  },
  linkAssetToProject: (assetId, projectId) =>
    set((state) => {
      const project = useProjectsStore
        .getState()
        .projects.find((item) => item.id === projectId);
      const assets = state.assets.map((asset) =>
        asset.id === assetId
          ? {
              ...asset,
              linkedProjectId: project?.id,
              linkedProjectTitle: project?.title,
            }
          : asset,
      );
      persist(assets);
      return { assets };
    }),
  resetLibrary: () =>
    set(() => {
      const assets = createInitialLibraryAssets();
      persist(assets);
      return { assets };
    }),
}));

/** Restores the seeded asset library (used by tests and reset actions). */
export function resetDesignLibraryStore(): void {
  useDesignLibraryStore.setState({ assets: createInitialLibraryAssets() });
}
