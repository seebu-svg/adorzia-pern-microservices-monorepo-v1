import { useState } from 'react';

import {
  COLLECTION_CATEGORIES,
  COLLECTION_SEASONS,
  COLLECTION_SORT_OPTIONS,
  DEFAULT_COLLECTION_FILTERS,
  filterAndSortCollections,
  type CollectionFilters,
} from '../data/collections';
import {
  CollectionSearchControls,
  AllCollectionsDirectory,
} from '../features/collections/components/CollectionDiscovery';
import {
  CollectionArchiveSection,
  CollaborativeCollectionsSection,
  IndependentDesignerCollectionsSection,
} from '../features/collections/components/CollectionEditorial';
import {
  BridalCollectionsSection,
  CoutureCollectionsSection,
  FeaturedCollectionsSection,
  LatestCollectionsSection,
  LuxuryPretCollectionsSection,
  MenswearCollectionsSection,
  ReadyToWearCollectionsSection,
  SeasonalCollectionsSection,
  TextileDesignCollectionsSection,
  TrendingCollectionsSection,
} from '../features/collections/components/CollectionShowcases';
import { CollectionsHero } from '../features/collections/components/CollectionsHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLiveCollectionDirectory } from '../services/catalog/useLiveCatalog';

function readInitialFilters(): CollectionFilters {
  if (typeof window === 'undefined') return { ...DEFAULT_COLLECTION_FILTERS };

  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get('category');
  const seasonParam = params.get('season');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    category:
      COLLECTION_CATEGORIES.find((category) => category === categoryParam) ??
      'All',
    season:
      COLLECTION_SEASONS.find((season) => season === seasonParam) ?? 'All',
    verifiedOnly: params.get('verified') === '1',
    independentOnly: params.get('independent') === '1',
    sort:
      COLLECTION_SORT_OPTIONS.find((option) => option.value === sortParam)
        ?.value ?? 'featured',
  };
}

/** Discover Collections page: /collections. */
export function CollectionsPage() {
  useDocumentTitle('Discover Collections · Adorzia');

  const [filters, setFilters] = useState<CollectionFilters>(readInitialFilters);
  const collections = useLiveCollectionDirectory();
  const visibleCollections = filterAndSortCollections(collections, filters);

  return (
    <AppShell>
      <div>
        <CollectionsHero />
        <CollectionSearchControls
          filters={filters}
          onChange={setFilters}
          visibleCount={visibleCollections.length}
          totalCount={collections.length}
        />
        <FeaturedCollectionsSection />
        <LatestCollectionsSection />
        <TrendingCollectionsSection />
        <SeasonalCollectionsSection />
        <BridalCollectionsSection />
        <CoutureCollectionsSection />
        <LuxuryPretCollectionsSection />
        <ReadyToWearCollectionsSection />
        <MenswearCollectionsSection />
        <TextileDesignCollectionsSection />
        <IndependentDesignerCollectionsSection />
        <CollaborativeCollectionsSection />
        <CollectionArchiveSection />
        <AllCollectionsDirectory
          collections={visibleCollections}
          totalCount={collections.length}
          onReset={() => setFilters({ ...DEFAULT_COLLECTION_FILTERS })}
        />
      </div>
    </AppShell>
  );
}
