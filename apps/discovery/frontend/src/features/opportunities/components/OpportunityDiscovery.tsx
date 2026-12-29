import {
  DEFAULT_OPPORTUNITY_FILTERS,
  OPPORTUNITY_CITIES,
  OPPORTUNITY_SORT_OPTIONS,
  OPPORTUNITY_TYPES,
  OPPORTUNITY_WORK_MODES,
  type OpportunityFilters,
  type OpportunityRecord,
  type OpportunitySort,
} from '../../../data/opportunities';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';
import { OpportunityCard } from './OpportunityShowcases';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';
const FIELD_CONTROL_CLASS =
  'mt-2 h-11 w-full rounded-xl border border-stone-200 bg-[#faf8f4] px-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50';

export interface OpportunityFiltersSectionProps {
  filters: OpportunityFilters;
  onChange: (filters: OpportunityFilters) => void;
  opportunities: readonly OpportunityRecord[];
  totalCount: number;
  onReset: () => void;
}

/** 10: Filters, sorting and the full open opportunities directory. */
export function OpportunityFiltersSection({
  filters,
  onChange,
  opportunities,
  totalCount,
  onReset,
}: OpportunityFiltersSectionProps) {
  const update = <K extends keyof OpportunityFilters>(
    key: K,
    value: OpportunityFilters[K],
  ) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.type !== 'All' ||
    filters.workMode !== 'All' ||
    filters.city !== 'All' ||
    filters.remoteOnly ||
    filters.closingSoonOnly ||
    filters.verifiedOnly ||
    filters.sort !== 'featured';

  return (
    <section
      id="opportunity-filters"
      className="section-space scroll-mt-24 border-t border-stone-200 bg-[#f7f4ef]"
      aria-labelledby="opportunity-filters-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headingId="opportunity-filters-heading"
          kicker="Refine the Directory"
          title="Filters & Sorting"
          description="Narrow open opportunities by type, work mode, city or deadline, then sort to surface the briefs that fit your practice."
          action={
            <SectionLink href="#opportunity-search">Back to Search</SectionLink>
          }
        />

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="opportunity-filter-type"
                className={FIELD_LABEL_CLASS}
              >
                Opportunity type
              </label>
              <select
                id="opportunity-filter-type"
                value={filters.type}
                onChange={(event) =>
                  update(
                    'type',
                    event.target.value as OpportunityFilters['type'],
                  )
                }
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All opportunity types</option>
                {OPPORTUNITY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="opportunity-filter-mode"
                className={FIELD_LABEL_CLASS}
              >
                Work mode
              </label>
              <select
                id="opportunity-filter-mode"
                value={filters.workMode}
                onChange={(event) =>
                  update(
                    'workMode',
                    event.target.value as OpportunityFilters['workMode'],
                  )
                }
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All work modes</option>
                {OPPORTUNITY_WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="opportunity-filter-city"
                className={FIELD_LABEL_CLASS}
              >
                City
              </label>
              <select
                id="opportunity-filter-city"
                value={filters.city}
                onChange={(event) => update('city', event.target.value)}
                className={FIELD_CONTROL_CLASS}
              >
                <option value="All">All cities</option>
                {OPPORTUNITY_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="opportunity-filter-sort"
                className={FIELD_LABEL_CLASS}
              >
                Sort by
              </label>
              <select
                id="opportunity-filter-sort"
                value={filters.sort}
                onChange={(event) =>
                  update('sort', event.target.value as OpportunitySort)
                }
                className={FIELD_CONTROL_CLASS}
              >
                {OPPORTUNITY_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="md:col-span-2">
              <legend className={FIELD_LABEL_CLASS}>Refine results</legend>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
                <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={filters.remoteOnly}
                    onChange={(event) =>
                      update('remoteOnly', event.target.checked)
                    }
                    className="size-4 accent-[#800020]"
                  />
                  Remote opportunities only
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={filters.closingSoonOnly}
                    onChange={(event) =>
                      update('closingSoonOnly', event.target.checked)
                    }
                    className="size-4 accent-[#800020]"
                  />
                  Closing soon only
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={filters.verifiedOnly}
                    onChange={(event) =>
                      update('verifiedOnly', event.target.checked)
                    }
                    className="size-4 accent-[#800020]"
                  />
                  Verified employers only
                </label>
              </div>
            </fieldset>

            <div className="flex items-end md:col-span-2">
              <button
                type="button"
                onClick={() => onChange({ ...DEFAULT_OPPORTUNITY_FILTERS })}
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
              <span className="font-semibold text-stone-900">
                {opportunities.length}
              </span>{' '}
              of {totalCount} opportunities
            </p>
            <a
              href="#all-opportunities"
              className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
            >
              View results
            </a>
          </div>
        </div>

        <div id="all-opportunities" className="scroll-mt-24 pt-12">
          <p className="eyebrow">The Directory</p>
          <h3 className="editorial-heading mt-2 text-3xl sm:text-4xl">
            All Open Opportunities
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
            Every open brief on Adorzia: paid projects, freelance engagements,
            full-time roles, internships and commissions from fashion houses and
            independent studios. Use the search and filters above to refine the
            list.
          </p>

          {opportunities.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
              <p className="font-display text-3xl text-stone-900">
                No opportunities match your search.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
                Try a different keyword, opportunity type or work mode, or
                reset the filters to see every open opportunity.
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
              {opportunities.map((opportunity) => (
                <OpportunityCard
                  key={opportunity.slug}
                  opportunity={opportunity}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
