import { useState } from 'react';

import {
  BRAND_CATEGORIES,
  BRAND_CITIES,
  BRAND_DIRECTORY,
  BRAND_SORT_OPTIONS,
  DEFAULT_BRAND_FILTERS,
  filterAndSortBrands,
  type BrandFilters,
} from '../data/brands';
import {
  AllBrandsDirectory,
  BrandSearchControls,
} from '../features/brands/components/BrandDiscovery';
import {
  BrandCollaborationsSection,
  BrandsSeekingDesignersSection,
  JoinBrandCta,
  LatestBrandCollectionsSection,
} from '../features/brands/components/BrandEditorial';
import {
  BrandCategoriesSection,
  BrandLocationsSection,
  EmergingBrandsSection,
  EstablishedHousesSection,
  FeaturedBrandsSection,
  IndependentLabelsSection,
} from '../features/brands/components/BrandShowcases';
import { BrandsHero } from '../features/brands/components/BrandsHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';

function readInitialFilters(): BrandFilters {
  if (typeof window === 'undefined') return { ...DEFAULT_BRAND_FILTERS };

  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get('category');
  const locationParam = params.get('location');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    category:
      BRAND_CATEGORIES.find((category) => category === categoryParam) ?? 'All',
    location: BRAND_CITIES.find((city) => city === locationParam) ?? 'All',
    verifiedOnly: params.get('verified') === '1',
    seekingOnly: params.get('seeking') === '1',
    sort:
      BRAND_SORT_OPTIONS.find((option) => option.value === sortParam)?.value ??
      'featured',
  };
}

/** Discover Brands page — /brands. */
export function BrandsPage() {
  useDocumentTitle('Discover Brands — Adorzia');

  const [filters, setFilters] = useState<BrandFilters>(readInitialFilters);
  const visibleBrands = filterAndSortBrands(BRAND_DIRECTORY, filters);

  return (
    <AppShell>
      <div className="-mt-5">
        <BrandsHero />
        <BrandSearchControls
          filters={filters}
          onChange={setFilters}
          visibleCount={visibleBrands.length}
          totalCount={BRAND_DIRECTORY.length}
        />
        <FeaturedBrandsSection />
        <EstablishedHousesSection />
        <EmergingBrandsSection />
        <IndependentLabelsSection />
        <BrandCategoriesSection />
        <BrandLocationsSection />
        <LatestBrandCollectionsSection />
        <BrandCollaborationsSection />
        <BrandsSeekingDesignersSection />
        <AllBrandsDirectory
          brands={visibleBrands}
          totalCount={BRAND_DIRECTORY.length}
          onReset={() => setFilters({ ...DEFAULT_BRAND_FILTERS })}
        />
        <JoinBrandCta />
      </div>
    </AppShell>
  );
}
