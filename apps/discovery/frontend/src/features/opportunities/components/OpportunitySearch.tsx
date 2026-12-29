import { Search } from 'lucide-react';

import {
  OPPORTUNITY_DIRECTORY,
  OPPORTUNITY_SHORTCUTS,
  type OpportunityFilters,
} from '../../../data/opportunities';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

const FIELD_LABEL_CLASS =
  'block text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500';

export interface OpportunitySearchSectionProps {
  filters: OpportunityFilters;
  onChange: (filters: OpportunityFilters) => void;
  visibleCount: number;
}

/** 02: Opportunity search and quick links to each opportunity type. */
export function OpportunitySearchSection({
  filters,
  onChange,
  visibleCount,
}: OpportunitySearchSectionProps) {
  return (
    <section
      id="opportunity-search"
      className="section-space scroll-mt-24"
      aria-labelledby="opportunity-search-heading"
    >
      <SectionHeading
        headingId="opportunity-search-heading"
        kicker="Start With a Search"
        title="Opportunity Search"
        description="Search open briefs by discipline, skill, city or organisation, then refine by opportunity type, work mode and closing date."
        action={
          <SectionLink href="#opportunity-filters">Refine Filters</SectionLink>
        }
      />

      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div>
            <label
              htmlFor="opportunity-search-input"
              className={FIELD_LABEL_CLASS}
            >
              Search opportunities
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-stone-400"
              />
              <input
                id="opportunity-search-input"
                type="search"
                value={filters.query}
                onChange={(event) =>
                  onChange({ ...filters, query: event.target.value })
                }
                placeholder="Search by title, skill, brand, city or work mode"
                className="mt-2 h-12 w-full rounded-xl border border-stone-200 bg-[#faf8f4] pl-10 pr-4 text-sm text-stone-800 outline-none transition focus:border-[#800020] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50"
              />
            </div>
          </div>
          <a href="#all-opportunities" className="cta-primary h-12">
            View results
          </a>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-stone-600"
          >
            <span className="font-semibold text-stone-900">{visibleCount}</span>{' '}
            of {OPPORTUNITY_DIRECTORY.length} opportunities match your search
          </p>
          <a
            href="#all-opportunities"
            className="text-xs font-semibold uppercase tracking-[.14em] text-[#800020] transition hover:text-[#4c0013]"
          >
            Jump to directory
          </a>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[.66rem] font-semibold uppercase tracking-[.16em] text-stone-500">
          Browse by opportunity type
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OPPORTUNITY_SHORTCUTS.map((shortcut) => (
            <a
              key={shortcut.label}
              href={shortcut.href}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#c6a76d] hover:shadow-md"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="font-display text-2xl leading-snug">
                  {shortcut.label}
                </span>
                <span className="flex items-center gap-2">
                  <span className="rounded-full bg-[#f4ece2] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.12em] text-[#800020]">
                    {shortcut.count}
                  </span>
                </span>
              </span>
              <span className="mt-2 flex-1 text-sm leading-6 text-stone-600">
                {shortcut.description}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
