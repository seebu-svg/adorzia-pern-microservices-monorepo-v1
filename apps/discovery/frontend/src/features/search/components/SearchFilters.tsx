import { Search } from 'lucide-react';

import {
  DEFAULT_SEARCH_FILTERS,
  SEARCH_SORT_OPTIONS,
  SEARCH_TABS,
  buildSearchHref,
  type SearchFilters,
  type SearchResultTab,
  type SearchSort,
} from '../../../data/searchResults';
import { SectionHeading } from '../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

export interface SearchFiltersSectionProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  resultCount: number;
  totalCount: number;
}

/** 03: Search Filters: query, category and refinement controls. */
export function SearchFiltersSection({
  filters,
  onChange,
  resultCount,
  totalCount,
}: SearchFiltersSectionProps) {
  const update = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.tab !== 'all' ||
    filters.verifiedOnly ||
    filters.featuredOnly ||
    filters.sort !== 'relevance';

  return (
    <section
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="search-filters-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="search-filters-heading"
          kicker="Refine Your Search"
          title="Search Filters"
          description="Combine a keyword search with a category, verified status and featured status to narrow the global index to the results that matter."
        />

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="md:col-span-2">
              <label htmlFor="search-query" className={FIELD_LABEL_CLASS}>
                Search all results
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  id="search-query"
                  type="search"
                  value={filters.query}
                  onChange={(event) => update('query', event.target.value)}
                  placeholder="Search designers, brands, collections, creations, passports…"
                  className={`${FIELD_CONTROL_CLASS} pl-10`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="search-category" className={FIELD_LABEL_CLASS}>
                Category
              </label>
              <select
                id="search-category"
                value={filters.tab}
                onChange={(event) =>
                  update('tab', event.target.value as SearchResultTab)
                }
                className={FIELD_CONTROL_CLASS}
              >
                {SEARCH_TABS.map((tab) => (
                  <option key={tab.value} value={tab.value}>
                    {tab.label}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className={FIELD_LABEL_CLASS}>Refine results</legend>
              <div className="mt-3 flex flex-col gap-2.5">
                <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={filters.verifiedOnly}
                    onChange={(event) =>
                      update('verifiedOnly', event.target.checked)
                    }
                    className="size-4 accent-[#800020]"
                  />
                  Verified results only
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={filters.featuredOnly}
                    onChange={(event) =>
                      update('featuredOnly', event.target.checked)
                    }
                    className="size-4 accent-[#800020]"
                  />
                  Featured results only
                </label>
              </div>
            </fieldset>

            <div className="flex items-end md:col-span-2 lg:col-span-4">
              <button
                type="button"
                onClick={() => onChange({ ...DEFAULT_SEARCH_FILTERS })}
                disabled={!hasActiveFilters}
                className="cta-secondary w-full disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
              >
                Reset filters
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-stone-600"
            >
              Showing{' '}
              <span className="font-semibold text-stone-900">
                {resultCount}
              </span>{' '}
              of {totalCount} results
            </p>
            <a
              href="#search-results"
              className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
            >
              View results
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface SearchSortingSectionProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
}

/** 04: Sorting Options: select and quick sort controls. */
export function SearchSortingSection({
  filters,
  onChange,
}: SearchSortingSectionProps) {
  const activeSort =
    SEARCH_SORT_OPTIONS.find((option) => option.value === filters.sort) ??
    SEARCH_SORT_OPTIONS[0];

  return (
    <section className="section-space" aria-labelledby="search-sorting-heading">
      <SectionHeading
        headingId="search-sorting-heading"
        kicker="Order the Results"
        title="Sorting Options"
        description="Choose how matching results are ordered across every category or within the category you are viewing."
      />

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 md:grid-cols-[minmax(0,18rem)_1fr]">
          <div>
            <label htmlFor="search-sort" className={FIELD_LABEL_CLASS}>
              Sort results by
            </label>
            <select
              id="search-sort"
              value={filters.sort}
              onChange={(event) =>
                onChange({ ...filters, sort: event.target.value as SearchSort })
              }
              className={FIELD_CONTROL_CLASS}
            >
              {SEARCH_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className={FIELD_LABEL_CLASS}>Quick sort</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {SEARCH_SORT_OPTIONS.map((option) => {
                const active = filters.sort === option.value;
                return (
                  <li key={option.value}>
                    <a
                      href={buildSearchHref({ ...filters, sort: option.value })}
                      aria-current={active ? 'true' : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        onChange({ ...filters, sort: option.value });
                      }}
                      className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition ${
                        active
                          ? 'border-[#800020] bg-[#800020] text-white shadow-sm'
                          : 'border-stone-200 bg-[#faf8f4] text-stone-700 hover:border-[#c6a76d] hover:text-[#800020]'
                      }`}
                    >
                      {option.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm text-stone-600">
              {activeSort.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
