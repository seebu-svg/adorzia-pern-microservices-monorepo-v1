import { BadgeCheck } from 'lucide-react';

import {
  ALL_RESULTS_PREVIEW_LIMIT,
  buildSearchHref,
  groupSearchResults,
  searchCategoryTab,
  searchTabLabel,
  type SearchFilters,
  type SearchResult,
} from '../../../data/searchResults';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

export interface SearchResultsSectionProps {
  filters: SearchFilters;
  results: readonly SearchResult[];
  totalCount: number;
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
}

function resultsHeading(filters: SearchFilters): string {
  return filters.tab === 'all'
    ? 'All Results'
    : `${searchTabLabel(filters.tab)} Results`;
}

function resultsDescription(filters: SearchFilters): string {
  const query = filters.query.trim();
  if (filters.tab === 'all') {
    return query
      ? `Every match for “${query}” across all nine categories, grouped by category and ordered by your selected sort.`
      : 'Browse the complete Adorzia index grouped by category, or use the tabs and filters above to narrow your search.';
  }
  const label = searchTabLabel(filters.tab);
  return query
    ? `Matches for “${query}” in ${label}.`
    : `Every ${label.toLowerCase()} entry in the Adorzia index.`;
}

export interface SearchResultCardProps {
  result: SearchResult;
}

/** Compact global search result card linking to the indexed destination. */
export function SearchResultCard({ result }: SearchResultCardProps) {
  return (
    <a
      href={result.href}
      data-search-result={result.id}
      data-search-category={result.category}
      className="group flex gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-lg"
    >
      <div
        aria-hidden="true"
        className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${result.tone}`}
      >
        <span className="font-display text-2xl font-semibold text-white/90">
          {result.mark}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-[.62rem] uppercase tracking-[.16em] text-stone-500">
          <span className="text-[#800020]">{result.category}</span>
          {result.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f7f4ef] px-2 py-0.5 text-[.6rem] text-stone-700">
              <BadgeCheck
                aria-hidden="true"
                className="size-3 text-[#800020]"
              />
              Verified
            </span>
          ) : null}
          {result.featured ? (
            <span className="rounded-full bg-[#f7f4ef] px-2 py-0.5 text-[.6rem] text-[#800020]">
              Featured
            </span>
          ) : null}
        </div>
        <div className="mt-1 flex items-start justify-between gap-2">
          <h4 className="font-display text-xl leading-snug text-stone-900 transition group-hover:text-[#800020]">
            {result.title}
          </h4>
        </div>
        <p className="mt-0.5 text-xs text-stone-500">{result.subtitle}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
          {result.description}
        </p>
        {result.meta.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {result.meta.slice(0, 4).map((value, index) => (
              <li
                key={`${value}-${index}`}
                className="rounded-full bg-[#faf8f4] px-2.5 py-1 text-[.66rem] text-stone-600"
              >
                {value}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </a>
  );
}

/** 05: Search results: grouped All Results or a single category listing. */
export function SearchResultsSection({
  filters,
  results,
  totalCount,
  onChange,
  onReset,
}: SearchResultsSectionProps) {
  const groups = groupSearchResults(results);

  return (
    <section
      id="search-results"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="search-results-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="search-results-heading"
          kicker="Search Results"
          title={resultsHeading(filters)}
          description={resultsDescription(filters)}
          action={
            <SectionLink href="#search-categories">Refine Category</SectionLink>
          }
        />

        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-sm text-stone-600"
        >
          Showing{' '}
          <span className="font-semibold text-stone-900">{results.length}</span>{' '}
          {results.length === 1 ? 'result' : 'results'} of {totalCount} indexed{' '}
          {totalCount === 1 ? 'entry' : 'entries'}
        </p>

        {results.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-display text-3xl text-stone-900">
              No results match your search.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Try a different keyword, switch category, or reset the filters to
              browse the full Adorzia index.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="cta-primary mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : filters.tab === 'all' ? (
          <div className="mt-10 space-y-12">
            {groups.map((group) => {
              const tab = searchCategoryTab(group.category);
              const preview = group.results.slice(0, ALL_RESULTS_PREVIEW_LIMIT);
              const hasMore = group.results.length > preview.length;

              return (
                <div key={group.category} id={`search-group-${tab}`}>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl text-stone-900">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[.16em] text-stone-500">
                        {group.results.length}{' '}
                        {group.results.length === 1 ? 'result' : 'results'}
                      </p>
                    </div>
                    <a
                      href={buildSearchHref({ ...filters, tab })}
                      onClick={(event) => {
                        event.preventDefault();
                        onChange({ ...filters, tab });
                      }}
                      className="section-link"
                    >
                      {hasMore
                        ? `View all ${group.results.length} ${group.category} results`
                        : `View all ${group.category}`}
                    </a>
                  </div>
                  <div className="mt-5 grid gap-4 lg:grid-cols-2">
                    {preview.map((result) => (
                      <SearchResultCard key={result.id} result={result} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {results.map((result) => (
              <SearchResultCard key={result.id} result={result} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
