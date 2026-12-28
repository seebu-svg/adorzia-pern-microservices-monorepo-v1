import { ArrowUpRight, BadgeCheck, Search } from 'lucide-react';

import {
  BRAND_CATEGORIES,
  BRAND_CITIES,
  BRAND_SORT_OPTIONS,
  DEFAULT_BRAND_FILTERS,
  formatBrandPlace,
  type BrandFilters,
  type BrandSort,
  type DirectoryBrand,
} from '../../../data/brands';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

export interface BrandSearchControlsProps {
  filters: BrandFilters;
  onChange: (filters: BrandFilters) => void;
  visibleCount: number;
  totalCount: number;
}

/** 02 — Brand search, filters and sorting. */
export function BrandSearchControls({
  filters,
  onChange,
  visibleCount,
  totalCount,
}: BrandSearchControlsProps) {
  const update = <K extends keyof BrandFilters>(
    key: K,
    value: BrandFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.category !== 'All' ||
    filters.location !== 'All' ||
    filters.verifiedOnly ||
    filters.seekingOnly ||
    filters.sort !== 'featured';

  return (
    <section
      className="section-space"
      aria-labelledby="brand-search-heading"
    >
      <SectionHeading
        headingId="brand-search-heading"
        kicker="Find Your Next House"
        title="Search, Filter & Sort."
        description="Search by name, discipline or city, then filter to verified houses, brands seeking designers or a specific location."
      />

      <div className="mt-8 rounded-[1.75rem] border border-stone-200 bg-white p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label htmlFor="brand-search" className={FIELD_LABEL_CLASS}>
              Search brands
            </label>
            <div className="relative mt-2">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-stone-400"
              />
              <input
                id="brand-search"
                type="search"
                value={filters.query}
                onChange={(event) => update('query', event.target.value)}
                placeholder="Search by name, category or city"
                className={`${FIELD_CONTROL_CLASS} mt-0 pl-11`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="brand-category" className={FIELD_LABEL_CLASS}>
              Category
            </label>
            <select
              id="brand-category"
              value={filters.category}
              onChange={(event) =>
                update(
                  'category',
                  event.target.value as BrandFilters['category'],
                )
              }
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All categories</option>
              {BRAND_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="brand-location" className={FIELD_LABEL_CLASS}>
              Location
            </label>
            <select
              id="brand-location"
              value={filters.location}
              onChange={(event) => update('location', event.target.value)}
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All locations</option>
              {BRAND_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="brand-sort" className={FIELD_LABEL_CLASS}>
              Sort by
            </label>
            <select
              id="brand-sort"
              value={filters.sort}
              onChange={(event) =>
                update('sort', event.target.value as BrandSort)
              }
              className={FIELD_CONTROL_CLASS}
            >
              {BRAND_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:col-span-2 lg:col-span-3 lg:self-end lg:pb-2">
            <label className="inline-flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={filters.verifiedOnly}
                onChange={(event) =>
                  update('verifiedOnly', event.target.checked)
                }
                className="size-4 rounded border-stone-300 accent-[#800020]"
              />
              Verified brands only
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={filters.seekingOnly}
                onChange={(event) =>
                  update('seekingOnly', event.target.checked)
                }
                className="size-4 rounded border-stone-300 accent-[#800020]"
              />
              Seeking designers
            </label>
          </div>

          <div className="lg:col-span-1 lg:self-end">
            <button
              type="button"
              onClick={() => onChange({ ...DEFAULT_BRAND_FILTERS })}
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
            of {totalCount} brands
          </p>
          <a
            href="#all-brands"
            className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
          >
            View results
          </a>
        </div>
      </div>
    </section>
  );
}

export interface AllBrandsDirectoryProps {
  brands: readonly DirectoryBrand[];
  totalCount: number;
  onReset: () => void;
}

/** 12 — All brands directory, driven by the search and filter controls. */
export function AllBrandsDirectory({
  brands,
  totalCount,
  onReset,
}: AllBrandsDirectoryProps) {
  return (
    <section
      id="all-brands"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="all-brands-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="all-brands-heading"
          kicker="The Complete Directory"
          title="All Brands Directory"
          description="Every fashion brand on Adorzia, from established houses to emerging labels. Use the search and filters above to refine the list."
          action={<SectionLink href="/collections">Explore Collections</SectionLink>}
        />

        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-sm text-stone-600"
        >
          Showing{' '}
          <span className="font-semibold text-stone-900">
            {brands.length}
          </span>{' '}
          of {totalCount} brands
        </p>

        {brands.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-display text-3xl text-stone-900">
              No brands match your search.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Try a different name, category or city — or reset the filters to
              see every brand in the directory.
            </p>
            <button type="button" onClick={onReset} className="cta-primary mt-6">
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <a
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
              >
                <div
                  className={`relative flex min-h-36 items-end bg-gradient-to-br p-5 ${brand.tone}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-0 font-logo text-7xl leading-none text-white/15"
                  >
                    {brand.mark}
                  </span>
                  <span className="relative z-10 rounded-full bg-black/25 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                    {brand.category}
                  </span>
                  {brand.verified ? (
                    <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                      <BadgeCheck aria-hidden="true" className="size-3.5" />
                      Verified
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl">{brand.name}</h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                    />
                  </div>
                  <p className="mt-1 text-sm text-stone-500">
                    {formatBrandPlace(brand)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                    {brand.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {brand.featured ? (
                      <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                        Featured
                      </span>
                    ) : null}
                    {brand.emerging ? (
                      <span className="rounded-full bg-[#f7f4ef] px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-stone-600">
                        Emerging brand
                      </span>
                    ) : null}
                    {brand.seekingDesigners ? (
                      <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[.58rem] font-semibold uppercase tracking-[.12em] text-stone-600">
                        Seeking designers
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    <span>Since {brand.foundedYear}</span>
                    <span>{brand.collections} collections</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
