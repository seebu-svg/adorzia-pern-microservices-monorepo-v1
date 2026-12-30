import { beforeEach, describe, expect, it } from 'vitest';

import { INITIAL_LIBRARY_ASSETS } from '../src/features/design-library/data/library';
import {
  DESIGN_LIBRARY_STORAGE_KEY,
  resetDesignLibraryStore,
  useDesignLibraryStore,
} from '../src/features/design-library/store/useDesignLibraryStore';
import { STUDIO_HELP_GUIDES } from '../src/features/help-support/data/help';
import {
  SUPPORT_REQUESTS_STORAGE_KEY,
  resetSupportStore,
  useSupportStore,
} from '../src/features/help-support/store/useSupportStore';
import { STUDIO_PROJECT_RECORDS } from '../src/features/projects/data/projects';
import {
  PROJECTS_STORAGE_KEY,
  resetProjectsStore,
  useProjectsStore,
} from '../src/features/projects/store/useProjectsStore';
import {
  readStoredValue,
  removeStoredValue,
  writeStoredValue,
  type StudioStorage,
} from '../src/stores/persistence';
import {
  resetProfileStore,
  useProfileStore,
} from '../src/stores/useProfileStore';

function createMemoryStorage(): StudioStorage {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
    removeItem: (key) => {
      values.delete(key);
    },
  };
}

describe('persisted Studio storage helpers', () => {
  it('round-trips JSON values and falls back when guards fail', () => {
    const storage = createMemoryStorage();
    writeStoredValue('adorzia.studio.test', { count: 2 }, storage);

    expect(
      readStoredValue('adorzia.studio.test', { count: 0 }, undefined, storage),
    ).toEqual({
      count: 2,
    });
    expect(
      readStoredValue(
        'adorzia.studio.test',
        { count: 0 },
        (value): value is { count: number } =>
          typeof value === 'object' &&
          value !== null &&
          typeof (value as { count?: unknown }).count === 'number' &&
          (value as { count: number }).count > 5,
        storage,
      ),
    ).toEqual({ count: 0 });
    expect(
      readStoredValue('adorzia.studio.missing', 'fallback', undefined, storage),
    ).toBe('fallback');

    removeStoredValue('adorzia.studio.test', storage);
    expect(storage.getItem('adorzia.studio.test')).toBeNull();
  });

  it('is SSR-safe when no browser storage is available', () => {
    expect(() =>
      writeStoredValue('adorzia.studio.ssr', { ok: true }, undefined),
    ).not.toThrow();
    expect(readStoredValue('adorzia.studio.ssr', 'safe')).toBe('safe');
  });
});

describe('persisted Studio workspace stores', () => {
  beforeEach(() => {
    resetProjectsStore();
    resetDesignLibraryStore();
    resetSupportStore();
    resetProfileStore();
  });

  it('persists project creation, task toggles and status updates under the Studio key', () => {
    expect(PROJECTS_STORAGE_KEY).toBe('adorzia.studio.projects');
    expect(useProjectsStore.getState().projects).toHaveLength(
      STUDIO_PROJECT_RECORDS.length,
    );

    const created = useProjectsStore.getState().createProject({
      title: 'Autumn Atelier Capsule',
      brand: 'Maison Lumière',
      due: '30 Mar',
      description: 'A new collaboration brief.',
      tags: ['Autumn', 'Capsule'],
    });
    expect(created.status).toBe('Brief');
    expect(created.progress).toBe(0);
    expect(useProjectsStore.getState().projects[0]?.id).toBe(created.id);

    const project = useProjectsStore
      .getState()
      .projects.find((item) => item.id === 'project-runway-edits')!;
    const firstTask = project.tasks[0]!;
    useProjectsStore.getState().toggleTask(project.id, firstTask.id);
    expect(
      useProjectsStore
        .getState()
        .projects.find((item) => item.id === project.id)
        ?.tasks.find((task) => task.id === firstTask.id)?.done,
    ).toBe(!firstTask.done);

    useProjectsStore
      .getState()
      .updateProjectStatus('project-kora-bridal', 'Completed');
    const completed = useProjectsStore
      .getState()
      .projects.find((item) => item.id === 'project-kora-bridal');
    expect(completed?.status).toBe('Completed');
    expect(completed?.progress).toBe(100);

    useProjectsStore.getState().resetProjects();
    expect(useProjectsStore.getState().projects).toHaveLength(
      STUDIO_PROJECT_RECORDS.length,
    );
  });

  it('persists library uploads and project links', () => {
    expect(DESIGN_LIBRARY_STORAGE_KEY).toBe('adorzia.studio.design-library');
    expect(useDesignLibraryStore.getState().assets).toHaveLength(
      INITIAL_LIBRARY_ASSETS.length,
    );

    const asset = useDesignLibraryStore.getState().addAsset({
      title: 'Pleated sleeve study',
      type: 'Sketch',
      collection: 'Resort 27',
      description: 'Sleeve construction study.',
      tags: ['Sketch'],
    });
    expect(asset.id).toBe('asset-pleated-sleeve-study');
    expect(asset.updatedAt).toBe('Just now');
    expect(useDesignLibraryStore.getState().assets[0]?.id).toBe(asset.id);

    useDesignLibraryStore
      .getState()
      .linkAssetToProject(asset.id, 'project-runway-edits');
    const linked = useDesignLibraryStore
      .getState()
      .assets.find((item) => item.id === asset.id);
    expect(linked?.linkedProjectId).toBe('project-runway-edits');
    expect(linked?.linkedProjectTitle).toBe('Atelier Noir Runway Edits');

    useDesignLibraryStore.getState().linkAssetToProject(asset.id, '');
    const unlinked = useDesignLibraryStore
      .getState()
      .assets.find((item) => item.id === asset.id);
    expect(unlinked?.linkedProjectId).toBeUndefined();
    expect(unlinked?.linkedProjectTitle).toBeUndefined();

    useDesignLibraryStore.getState().resetLibrary();
    expect(useDesignLibraryStore.getState().assets).toHaveLength(
      INITIAL_LIBRARY_ASSETS.length,
    );
  });

  it('persists support requests with sequential reference numbers', () => {
    expect(SUPPORT_REQUESTS_STORAGE_KEY).toBe(
      'adorzia.studio.support-requests',
    );
    expect(useSupportStore.getState().requests).toHaveLength(0);

    const first = useSupportStore.getState().submitRequest({
      topic: 'Projects & collaborations',
      subject: 'Milestone approvals',
      message: 'A milestone is stuck in review.',
    });
    expect(first.reference).toBe('SUP-2401');
    expect(first.status).toBe('Submitted');

    const second = useSupportStore.getState().submitRequest({
      topic: 'Technical issue',
      subject: 'Library upload',
      message: 'Upload dialog did not open.',
    });
    expect(second.reference).toBe('SUP-2402');
    expect(useSupportStore.getState().requests).toHaveLength(2);
    expect(useSupportStore.getState().requests[0]?.id).toBe(second.id);

    useSupportStore.getState().resetSupport();
    expect(useSupportStore.getState().requests).toHaveLength(0);
  });

  it('persists designer availability across workspace pages', () => {
    expect(useProfileStore.getState().availability).toBe('available');
    useProfileStore.getState().setAvailability('busy');
    expect(useProfileStore.getState().availability).toBe('busy');
    useProfileStore.getState().resetProfile();
    expect(useProfileStore.getState().availability).toBe('available');
  });

  it('persists editable professional profile details and specializations', () => {
    resetProfileStore();
    expect(useProfileStore.getState().profile.professionalTitle).toBe(
      'Senior Fashion Designer',
    );

    useProfileStore.getState().updateProfile({
      ...useProfileStore.getState().profile,
      professionalTitle: 'Creative Director',
      specializations: ['Eveningwear', 'Textile design'],
    });

    expect(useProfileStore.getState().profile.professionalTitle).toBe(
      'Creative Director',
    );
    expect(useProfileStore.getState().profile.specializations).toEqual([
      'Eveningwear',
      'Textile design',
    ]);

    resetProfileStore();
    expect(useProfileStore.getState().profile.professionalTitle).toBe(
      'Senior Fashion Designer',
    );
  });

  it('ships help guide data consumed by the support module and search index', () => {
    expect(STUDIO_HELP_GUIDES.length).toBeGreaterThanOrEqual(5);
    expect(STUDIO_HELP_GUIDES.map((guide) => guide.id)).toContain(
      'guide-getting-started',
    );
  });
});
