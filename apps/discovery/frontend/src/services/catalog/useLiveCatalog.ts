import { ApiClientError } from '@adorzia/api-client';
import { useEffect, useRef, useState } from 'react';

import {
  getCollectionProfile,
  type CollectionProfile,
} from '../../data/collectionProfiles';
import {
  getCreationProfile,
  type CreationProfile,
} from '../../data/creationProfiles';
import {
  getDesignerProfile,
  type DesignerProfile,
} from '../../data/designerProfiles';
import {
  DESIGNER_DIRECTORY,
  type DirectoryDesigner,
} from '../../data/designers';
import {
  COLLECTION_DIRECTORY,
  type DirectoryCollection,
} from '../../data/collections';
import {
  getPassportProfile,
  type PassportProfile,
} from '../../data/passportProfiles';
import type { SearchResult } from '../../data/searchResults';
import type { VerifyLookupState } from '../../features/verify/types';
import {
  getCatalogCollection,
  getCatalogCollectionCreation,
  getCatalogDesigner,
  getCatalogPassport,
  listCatalogCollections,
  listCatalogDesigners,
  searchCatalog,
  verifyCatalogPassport,
} from './catalogApi';
import {
  collectionDetailToProfile,
  creationDetailToProfile,
  designerDetailToProfile,
  liveCollectionDirectory,
  liveDesignerDirectory,
  passportSnapshotToProfile,
  searchItemsToResults,
  verifyDtoToProfile,
} from './catalogMappers';

interface CatalogUpdate<T> {
  value: T;
}

/**
 * Browser-only live catalog resource with a synchronous fixture fallback.
 * Effects never run during SSR or static renders, so pages keep rendering the
 * seeded fixture content until the public Discovery API responds. `null`
 * updates and request failures keep the fallback; a resolved update replaces
 * it even when the value is empty (except for directory lists, which fall back
 * when the live catalog has no published entries yet).
 */
function useCatalogResource<T>(
  key: string,
  fallback: T,
  load: () => Promise<CatalogUpdate<T> | null>,
): T {
  const [state, setState] = useState<{ key: string; value: T }>({
    key,
    value: fallback,
  });
  const loaderRef = useRef(load);
  loaderRef.current = load;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let cancelled = false;
    loaderRef
      .current()
      .then((update) => {
        if (cancelled || update === null) return;
        setState({ key, value: update.value });
      })
      .catch(() => {
        // Network or API failures keep the fixture fallback.
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return state.key === key ? state.value : fallback;
}

function isNotFound(error: unknown): boolean {
  return error instanceof ApiClientError && error.status === 404;
}

/** Live designer directory backed by GET /designers with fixture fallback. */
export function useLiveDesignerDirectory(): readonly DirectoryDesigner[] {
  return useCatalogResource<readonly DirectoryDesigner[]>(
    'catalog:designers',
    DESIGNER_DIRECTORY,
    async () => {
      const page = await listCatalogDesigners();
      const items = liveDesignerDirectory(page.items ?? []);
      return items.length > 0 ? { value: items } : null;
    },
  );
}

/** Live designer profile backed by GET /designers/:slug with fixture fallback. */
export function useLiveDesignerProfile(
  username: string,
): DesignerProfile | null {
  const fallback = getDesignerProfile(username);
  return useCatalogResource<DesignerProfile | null>(
    `catalog:designer:${username}`,
    fallback,
    async () => {
      try {
        const dto = await getCatalogDesigner(username);
        return { value: designerDetailToProfile(dto, fallback) };
      } catch (error) {
        if (isNotFound(error)) return { value: null };
        return null;
      }
    },
  );
}

/** Live collection directory backed by GET /collections with fixture fallback. */
export function useLiveCollectionDirectory(): readonly DirectoryCollection[] {
  return useCatalogResource<readonly DirectoryCollection[]>(
    'catalog:collections',
    COLLECTION_DIRECTORY,
    async () => {
      const page = await listCatalogCollections();
      const items = liveCollectionDirectory(page.items ?? []);
      return items.length > 0 ? { value: items } : null;
    },
  );
}

/** Live collection profile backed by GET /collections/:slug with fixture fallback. */
export function useLiveCollectionProfile(
  slug: string,
): CollectionProfile | null {
  const fallback = getCollectionProfile(slug);
  return useCatalogResource<CollectionProfile | null>(
    `catalog:collection:${slug}`,
    fallback,
    async () => {
      try {
        const dto = await getCatalogCollection(slug);
        return { value: collectionDetailToProfile(dto, fallback) };
      } catch (error) {
        if (isNotFound(error)) return { value: null };
        return null;
      }
    },
  );
}

/** Live creation profile backed by GET /collections/:slug/creations/:creation with fixture fallback. */
export function useLiveCreationProfile(
  collectionSlug: string,
  creationSlug: string,
): CreationProfile | null {
  const fallback = getCreationProfile(collectionSlug, creationSlug);
  return useCatalogResource<CreationProfile | null>(
    `catalog:creation:${collectionSlug}:${creationSlug}`,
    fallback,
    async () => {
      try {
        const dto = await getCatalogCollectionCreation(
          collectionSlug,
          creationSlug,
        );
        return { value: creationDetailToProfile(dto, fallback) };
      } catch (error) {
        if (isNotFound(error)) return { value: null };
        return null;
      }
    },
  );
}

/** Live design passport backed by GET /passports/:code with fixture fallback. */
export function useLivePassportProfile(
  passportId: string,
): PassportProfile | null {
  const fallback = getPassportProfile(passportId);
  return useCatalogResource<PassportProfile | null>(
    `catalog:passport:${passportId}`,
    fallback,
    async () => {
      try {
        const snapshot = await getCatalogPassport(passportId);
        return { value: passportSnapshotToProfile(snapshot, { fallback }) };
      } catch (error) {
        if (isNotFound(error)) return { value: null };
        return null;
      }
    },
  );
}

function fixtureLookup(queryId: string): VerifyLookupState {
  if (!queryId) return { status: 'idle' };
  const profile = getPassportProfile(queryId);
  return profile
    ? { status: 'found', id: profile.id, profile }
    : { status: 'missing', id: queryId };
}

/** Live verification lookup backed by GET /verify with fixture fallback. */
export function useLiveVerifyLookup(queryId: string): VerifyLookupState {
  const normalized = queryId.trim().toUpperCase();
  const fallback = fixtureLookup(queryId);
  return useCatalogResource<VerifyLookupState>(
    `catalog:verify:${normalized}`,
    fallback,
    async () => {
      if (!normalized) return null;
      try {
        const dto = await verifyCatalogPassport(normalized);
        if (!dto.found) {
          return { value: { status: 'missing', id: normalized } };
        }
        const profile = verifyDtoToProfile(dto, getPassportProfile(queryId));
        return profile
          ? { value: { status: 'found', id: profile.id, profile } }
          : { value: { status: 'missing', id: normalized } };
      } catch (error) {
        if (isNotFound(error)) {
          return { value: { status: 'missing', id: normalized } };
        }
        return null;
      }
    },
  );
}

/**
 * Live catalog search backed by GET /search for non-empty queries. Returns
 * `null` until the API responds (or when it is unreachable) so callers can
 * keep the seeded search index as their fallback.
 */
export function useLiveSearch(query: string): SearchResult[] | null {
  const normalized = query.trim();
  return useCatalogResource<SearchResult[] | null>(
    `catalog:search:${normalized}`,
    null,
    async () => {
      if (!normalized) return null;
      const page = await searchCatalog({ q: normalized });
      return { value: searchItemsToResults(page.items ?? []) };
    },
  );
}
