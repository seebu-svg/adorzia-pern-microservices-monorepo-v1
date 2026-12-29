import {
  SEARCH_TABS,
  buildSearchHref,
  type SearchFilters,
  type SearchResultTab,
} from '../../../data/searchResults';
import {
  SectionHeading,
  SectionLink,
} from '../../landing/components/SectionHeading';

export interface SearchCategoryTabsProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  counts: Record<SearchResultTab, number>;
}

/** 02: All Results and per-category result tabs. */
export function SearchCategoryTabs({
  filters,
  onChange,
  counts,
}: SearchCategoryTabsProps) {
  return (
    <section
      className="section-space"
      aria-labelledby="search-categories-heading"
    >
      <SectionHeading
        headingId="search-categories-heading"
        kicker="Browse by Category"
        title="All Results & Categories"
        description="View everything at once or narrow the results to a single category: designers, brands, collections, fashion creations, design passports, collaborations, opportunities, spotlight or editorial."
        action={
          <SectionLink href="#search-results">Jump to Results</SectionLink>
        }
      />

      <nav aria-label="Search result categories" className="mt-8">
        <ul className="flex flex-wrap gap-2.5">
          {SEARCH_TABS.map((tab) => {
            const active = filters.tab === tab.value;
            return (
              <li key={tab.value}>
                <a
                  href={buildSearchHref({ ...filters, tab: tab.value })}
                  aria-current={active ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onChange({ ...filters, tab: tab.value });
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'border-[#800020] bg-[#800020] text-white shadow-sm'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-[#c6a76d] hover:text-[#800020]'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[.68rem] font-semibold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {counts[tab.value]}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
