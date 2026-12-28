import { ArrowUpRight, BadgeCheck, Search } from 'lucide-react';

import {
  DEFAULT_DESIGNER_FILTERS,
  DESIGNER_CITIES,
  DESIGNER_SPECIALISATIONS,
  DESIGNER_SORT_OPTIONS,
  type DesignerFilters,
  type DesignerSort,
  type DirectoryDesigner,
} from '../../../data/designers';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

export interface DesignerSearchControlsProps {
  filters: DesignerFilters;
  onChange: (filters: DesignerFilters) => void;
  visibleCount: number;
  totalCount: number;
}

/** 02 — Designer search, filters and sorting. */
export function DesignerSearchControls({
  filters,
  onChange,
  visibleCount,
  totalCount,
}: DesignerSearchControlsProps) {
  const update = <K extends keyof DesignerFilters>(
    key: K,
    value: DesignerFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.specialisation !== 'All' ||
    filters.location !== 'All' ||
    filters.verifiedOnly ||
    filters.availableOnly ||
    filters.sort !== 'featured';

  return (
    <section
      className="section-space"
      aria-labelledby="designer-search-heading"
    >
      <SectionHeading
        headingId="designer-search-heading"
        kicker="Find Your Creative Connection"
        title="Search, Filter & Sort."
        description="Narrow the directory by name, craft, city or availability to find the designers who fit your next project."
        action={
          <SectionLink href="#all-designers">Jump to Directory</SectionLink>
        }
      />

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2">
            <label htmlFor="designer-search" className={FIELD_LABEL_CLASS}>
              Search designers
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-stone-400"
              />
              <input
                id="designer-search"
                type="search"
                value={filters.query}
                onChange={(event) => update('query', event.target.value)}
                placeholder="Search by name, specialisation or city"
                className={`${FIELD_CONTROL_CLASS} pl-10`}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="designer-specialisation"
              className={FIELD_LABEL_CLASS}
            >
              Specialisation
            </label>
            <select
              id="designer-specialisation"
              value={filters.specialisation}
              onChange={(event) =>
                update(
                  'specialisation',
                  event.target.value as DesignerFilters['specialisation'],
                )
              }
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All specialisations</option>
              {DESIGNER_SPECIALISATIONS.map((specialisation) => (
                <option key={specialisation} value={specialisation}>
                  {specialisation}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="designer-location" className={FIELD_LABEL_CLASS}>
              Location
            </label>
            <select
              id="designer-location"
              value={filters.location}
              onChange={(event) => update('location', event.target.value)}
              className={FIELD_CONTROL_CLASS}
            >
              <option value="All">All locations</option>
              {DESIGNER_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="designer-sort" className={FIELD_LABEL_CLASS}>
              Sort by
            </label>
            <select
              id="designer-sort"
              value={filters.sort}
              onChange={(event) =>
                update('sort', event.target.value as DesignerSort)
              }
              className={FIELD_CONTROL_CLASS}
            >
              {DESIGNER_SORT_OPTIONS.map((option) => (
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
                Verified designers only
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                <input
                  type="checkbox"
                  checked={filters.availableOnly}
                  onChange={(event) =>
                    update('availableOnly', event.target.checked)
                  }
                  className="size-4 accent-[#800020]"
                />
                Available for collaboration
              </label>
            </div>
          </fieldset>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => onChange({ ...DEFAULT_DESIGNER_FILTERS })}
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
            of {totalCount} designers
          </p>
          <a
            href="#all-designers"
            className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
          >
            View results
          </a>
        </div>
      </div>
    </section>
  );
}

export interface AllDesignersDirectoryProps {
  designers: readonly DirectoryDesigner[];
  totalCount: number;
  onReset: () => void;
}

/** 10 — All designers directory, driven by the search and filter controls. */
export function AllDesignersDirectory({
  designers,
  totalCount,
  onReset,
}: AllDesignersDirectoryProps) {
  return (
    <section
      id="all-designers"
      className="section-space border-y border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="all-designers-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="all-designers-heading"
          kicker="The Complete Directory"
          title="All Designers Directory"
          description="Every designer on Adorzia, from emerging independents to established houses. Use the search and filters above to refine the list."
          action={
            <SectionLink href="/designers/emerging-talent">
              Discover Emerging Talent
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
            {designers.length}
          </span>{' '}
          of {totalCount} designers
        </p>

        {designers.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
            <p className="font-display text-3xl text-stone-900">
              No designers match your search.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
              Try a different name, specialisation or city — or reset the
              filters to see every designer in the directory.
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
            {designers.map((designer) => (
              <a
                href={`/designers/${designer.slug}`}
                key={designer.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c6a76d] hover:shadow-xl"
              >
                <div
                  className={`portrait-art portrait-art-compact bg-gradient-to-br ${designer.tone}`}
                >
                  <span className="portrait-initials">{designer.mark}</span>
                  {designer.verified ? (
                    <span className="absolute right-4 top-4 z-[2] inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-white backdrop-blur-sm">
                      <BadgeCheck aria-hidden="true" className="size-3.5" />
                      Verified
                    </span>
                  ) : null}
                  {designer.availableForCollaboration ? (
                    <span className="absolute left-4 top-4 z-[2] rounded-full bg-white/85 px-3 py-1 text-[.6rem] uppercase tracking-[.14em] text-[#800020] backdrop-blur-sm">
                      Open to collaboration
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl">{designer.name}</h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-stone-400 transition group-hover:text-[#800020]"
                    />
                  </div>
                  <p className="mt-1 text-sm text-stone-500">
                    {designer.specialisation} · {designer.city},{' '}
                    {designer.country}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                    {designer.tagline}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-[.64rem] uppercase tracking-[.14em] text-stone-400">
                    <span>
                      {designer.collections}{' '}
                      {designer.collections === 1
                        ? 'collection'
                        : 'collections'}
                    </span>
                    {designer.emerging ? (
                      <span className="text-[#800020]">Emerging talent</span>
                    ) : null}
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
