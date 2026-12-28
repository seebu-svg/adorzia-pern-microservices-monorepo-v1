import { Search } from 'lucide-react';

import {
  COLLECTION_CATEGORIES,
  COLLECTION_SEASONS,
  COLLECTION_SORT_OPTIONS,
  DEFAULT_COLLECTION_FILTERS,
  type CollectionFilters,
  type CollectionSort,
  type DirectoryCollection,
} from '../../../data/collections';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import { CollectionCard } from './CollectionShowcases';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

export interface CollectionSearchControlsProps {
  filters: CollectionFilters;
  onChange: (filters: CollectionFilters) => void;
  visibleCount: number;
  totalCount: number;
}

/** 02 — Collection search, filters and sorting. */
export function CollectionSearchControls({
  filters,
  onChange,
  visibleCount,
  totalCount,
}: CollectionSearchControlsProps) {
  const update = <K extends keyof CollectionFilters>(
    key: K,
    value: CollectionFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.category !== 'All' ||
    filters.season !== 'All' ||
    filters.verifiedOnly ||
    filters.independentOnly ||
    filters.sort !== 'featured';

  return (
    <section
      className="section-space"
      aria-labelledby="collection-search-heading"
    >
      <SectionHeading
        headingId="collection-search-heading"
        kicker="Find the Work"
        title="Search, Filter & Sort."
        description="Narrow the directory by name, category, season or house to find the collections that fit your research, moodboard or next collaboration."
        action={
          <SectionLink href="#all-collections">Jump to Directory</SectionLink>
        }
      />

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2">
            <label htmlFor="collection-search" className={FIELD_LABEL_CLASS}>
              Search collections
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-stone-400"
              />
              <input
                id="collection-search"
                type="search"
                value={filters.query}
                onChange={(event) => update('query', event.target.value)}
                placeholder="Search by name, house, category or season"
                className={`${FIELD_CONTROL_CLASS} pl-10`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="collection-category" className={FIELD_LABEL_CLASS}>
              Category
            </label>
            <select
              id="collection-category"
              value={filters.category}
              onChange={(event) =>
                update(
                  'category',
                  event.target.value as CollectionFilters['category'],
                )
              }
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All categories</option>
              {COLLECTION_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="collection-season" className={FIELD_LABEL_CLASS}>
              Season
            </label>
            <select
              id="collection-season"
              value={filters.season}
              onChange={(event) =>
                update(
                  'season',
                  event.target.value as CollectionFilters['season'],
                )
              }
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All seasons</option>
              {COLLECTION_SEASONS.map((season) => (
                <option key={season} value={season}>
                  {season}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="collection-sort" className={FIELD_LABEL_CLASS}>
              Sort by
            </label>
            <select
              id="collection-sort"
              value={filters.sort}
              onChange={(event) =>
                update('sort', event.target.value as CollectionSort)
              }
              className={FIELD_CONTROL_CLASS}
            >
              {COLLECTION_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="md:col-span-1 lg:col-span-2">
            <legend className={FIELD_LABEL_CLASS}>Refine results</legend>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                <input
                  type="checkbox"
                  checked={filters.verifiedOnly}
                  onChange={(event) =>
                    update('verifiedOnly', event.target.checked)
                  }
                  className="size-4 accent-[#800020]"
                />
                Verified collections only
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                <input
                  type="checkbox"
                  checked={filters.independentOnly}
                  onChange={(event) =>
                    update('independentOnly', event.target.checked)
                  }
                  className="size-4 accent-[#800020]"
                />
                Independent designer collections
              </label>
            </div>
          </fieldset>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => onChange({ ...DEFAULT_COLLECTION_FILTERS })}
              disabled={!hasActiveFilters}
              className="cta-secondary w-full disabled:cursor-not-allowed disabled:opacity-45"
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
            <span className="font-semibold text-stone-900">{visibleCount}</span>{' '}
            of {totalCount} collections
          </p>
          <a
            href="#all-collections"
            className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
          >
            View results
          </a>
        </div>
      </div>
    </section>
  );
}

export interface AllCollectionsDirectoryProps {
  collections: readonly DirectoryCollection[];
  totalCount: number;
  onReset: () => void;
}

/** 16 — All collections directory, driven by the search and filter controls. */
export function AllCollectionsDirectory({
  collections,
  totalCount,
  onReset,
}: AllCollectionsDirectoryProps) {
  return (
    <section
      id="all-collections"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="all-collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="all-collections-heading"
          kicker="The Complete Directory"
          title="All Collections Directory"
          description="Every collection on Adorzia — couture, bridal, luxury pret, ready-to-wear, menswear and textile design — from established houses and independent designers alike. Use the search and filters above to refine the list."
          action={
            <SectionLink href="/collections?independent=1#all-collections">
              Independent Designer Collections
            </SectionLink>
          }
        />

        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-sm text-stone-600"
        >
          Showing{' '}
          <span className="font-semibold text-stone-900">
            {collections.length}
          </span>{' '}
          of {totalCount} collections
        </p>

        {collections.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-display text-3xl text-stone-900">
              No collections match your search.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Try a different name, category or season — or reset the filters to
              see every collection in the directory.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="cta-primary mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <CollectionCard
                key={collection.slug}
                collection={collection}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
