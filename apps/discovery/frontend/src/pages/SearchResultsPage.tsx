import { useState } from 'react';

import {
  DEFAULT_SEARCH_FILTERS,
  SEARCH_INDEX,
  SEARCH_SORT_OPTIONS,
  countSearchResultsByTab,
  filterAndSortSearchResults,
  normalizeSearchTab,
  type SearchFilters,
} from '../data/searchResults';
import { SearchCategoryTabs } from '../features/search/components/SearchCategoryTabs';
import {
  SearchFiltersSection,
  SearchSortingSection,
} from '../features/search/components/SearchFilters';
import { SearchHero } from '../features/search/components/SearchHero';
import { SearchResultsSection } from '../features/search/components/SearchResultSections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AppShell } from '../layouts/AppShell';
import { useLiveSearch } from '../services/catalog/useLiveCatalog';

function readInitialFilters(): SearchFilters {
  if (typeof window === 'undefined') return { ...DEFAULT_SEARCH_FILTERS };

  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('category') ?? params.get('tab');
  const sortParam = params.get('sort');

  return {
    query: params.get('q') ?? '',
    tab: normalizeSearchTab(tabParam) ?? 'all',
    verifiedOnly: params.get('verified') === '1',
    featuredOnly: params.get('featured') === '1',
    sort:
      SEARCH_SORT_OPTIONS.find((option) => option.value === sortParam)?.value ??
      'relevance',
  };
}

/** Global Search results: /search. */
export function SearchResultsPage() {
  useDocumentTitle('Search Results · Adorzia');

  const [filters, setFilters] = useState<SearchFilters>(readInitialFilters);
  const liveResults = useLiveSearch(filters.query);
  const searchIndex = liveResults ?? SEARCH_INDEX;
  const results = filterAndSortSearchResults(searchIndex, filters);
  const counts = countSearchResultsByTab(searchIndex, filters);

  return (
    <AppShell>
      <div>
        <SearchHero filters={filters} onChange={setFilters} />
        <SearchCategoryTabs
          filters={filters}
          onChange={setFilters}
          counts={counts}
        />
        <SearchFiltersSection
          filters={filters}
          onChange={setFilters}
          resultCount={results.length}
          totalCount={searchIndex.length}
        />
        <SearchSortingSection filters={filters} onChange={setFilters} />
        <SearchResultsSection
          filters={filters}
          results={results}
          totalCount={searchIndex.length}
          onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULT_SEARCH_FILTERS })}
        />
      </div>
    </AppShell>
  );
}
