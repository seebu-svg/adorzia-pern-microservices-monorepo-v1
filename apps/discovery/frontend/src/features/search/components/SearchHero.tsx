import { Search } from 'lucide-react';

import {
  SEARCH_CATEGORIES,
  SEARCH_INDEX,
  buildSearchHref,
  type SearchFilters,
} from '../../../data/searchResults';

const POPULAR_SEARCHES = [
  'Couture',
  'Velvet Noir',
  'Lagos',
  'Styleathon',
  'Design Passport',
  'Amara Okafor',
] as const;

export interface SearchHeroProps {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
}

/** 01: Global search hero with the primary query field. */
export function SearchHero({ filters, onChange }: SearchHeroProps) {
  const stats = [
    { label: 'Indexed results', value: SEARCH_INDEX.length },
    { label: 'Categories', value: SEARCH_CATEGORIES.length },
    {
      label: 'Verified',
      value: SEARCH_INDEX.filter((result) => result.verified).length,
    },
    {
      label: 'Featured',
      value: SEARCH_INDEX.filter((result) => result.featured).length,
    },
  ];

  return (
    <section
      className="search-hero hero-secondary hero-panel overflow-hidden rounded-[2rem] p-4 text-white sm:p-5 lg:p-6"
      aria-labelledby="search-hero-heading"
    >
      <div className="grid h-full items-center gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="eyebrow hero-kicker hero-kicker-gold">Global Search</p>
          <h1
            id="search-hero-heading"
            className="editorial-heading mt-1.5 max-w-2xl text-2xl leading-[1.02] sm:text-3xl lg:text-4xl"
          >
            Search Adorzia.
          </h1>
          <p className="mt-1.5 max-w-xl line-clamp-2 text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
            Search across designers, brands, collections, fashion creations,
            design passports, collaborations, opportunities, spotlight and
            editorial: all in one place.
          </p>

          <form action="/search" method="get" role="search" className="mt-3">
            <label htmlFor="search-hero-input" className="sr-only">
              Search all of Adorzia
            </label>
            <div className="flex flex-row gap-2">
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/45"
                />
                <input
                  id="search-hero-input"
                  name="q"
                  type="search"
                  value={filters.query}
                  onChange={(event) =>
                    onChange({ ...filters, query: event.target.value })
                  }
                  placeholder="Search designers, brands, collections, creations, passports…"
                  className="h-11 w-full rounded-full border border-white/20 bg-white/10 pl-9 pr-3 text-sm text-white outline-none backdrop-blur-sm transition placeholder:text-white/45 focus:border-[#e2c992] focus:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#c6a76d]/50"
                />
              </div>
              <button type="submit" className="cta-light px-4">
                Search
              </button>
            </div>
          </form>

          <dl className="mt-3 hidden grid-cols-4 gap-3 border-t border-white/10 pt-2 sm:grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[.62rem] uppercase tracking-[.18em] text-white/50">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-xl text-[#e2c992]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="hidden rounded-[1.75rem] border border-[#c6a76d]/30 bg-white/5 p-4 backdrop-blur-sm lg:block">
          <p className="eyebrow hero-kicker hero-kicker-gold">Quick searches</p>
          <h2 className="mt-1.5 font-display text-lg text-white">
            Start with a signature search.
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {POPULAR_SEARCHES.map((term) => (
              <a
                key={term}
                href={buildSearchHref({ ...filters, query: term })}
                onClick={(event) => {
                  event.preventDefault();
                  onChange({ ...filters, query: term });
                }}
                className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80 transition hover:border-[#c6a76d] hover:text-[#e2c992]"
              >
                {term}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-white/55">
            Results update as you type, and every search can be refined by
            category, verified status, featured status and sort order.
          </p>
        </aside>
      </div>
    </section>
  );
}
