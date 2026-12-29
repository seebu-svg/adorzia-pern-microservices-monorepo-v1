import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { SiteSearchDialog } from '../src/components/layout/SiteSearchDialog';
import { BRAND_DIRECTORY } from '../src/data/brands';
import { COLLABORATIONS } from '../src/data/collaborations';
import { COLLECTION_DIRECTORY } from '../src/data/collections';
import { DESIGNER_DIRECTORY } from '../src/data/designers';
import { EXTRA_TALENT_DESIGNERS } from '../src/data/emergingTalent';
import { OPPORTUNITY_DIRECTORY } from '../src/data/opportunities';
import {
  ALL_RESULTS_PREVIEW_LIMIT,
  DEFAULT_SEARCH_FILTERS,
  SEARCH_CATEGORIES,
  SEARCH_INDEX,
  SEARCH_SORT_OPTIONS,
  SEARCH_TABS,
  buildSearchHref,
  countSearchResultsByTab,
  filterAndSortSearchResults,
  groupSearchResults,
  normalizeSearchTab,
  searchCategoryTab,
  searchTabLabel,
  type SearchFilters,
  type SearchResultCategory,
} from '../src/data/searchResults';
import { SearchResultsPage } from '../src/pages/SearchResultsPage';

const html = renderToStaticMarkup(<SearchResultsPage />);

const SECTION_IDS = [
  'search-hero-heading',
  'search-categories-heading',
  'search-filters-heading',
  'search-sorting-heading',
  'search-results-heading',
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function countOccurrences(haystack: string, needle: string) {
  let count = 0;
  let index = haystack.indexOf(needle);
  while (index !== -1) {
    count += 1;
    index = haystack.indexOf(needle, index + needle.length);
  }
  return count;
}

function renderAtPath(pathname: string, search = '') {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search } },
  });

  try {
    return renderToStaticMarkup(<App />);
  } finally {
    if (descriptor) {
      Object.defineProperty(globalThis, 'window', descriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  }
}

function resultsInCategory(category: SearchResultCategory) {
  return SEARCH_INDEX.filter((result) => result.category === category);
}

describe('Global search data', () => {
  it('builds a deterministic index across all nine categories', () => {
    expect(SEARCH_CATEGORIES).toEqual([
      'Designers',
      'Brands',
      'Collections',
      'Fashion Creations',
      'Design Passports',
      'Collaborations',
      'Opportunities',
      'Spotlight',
      'Editorial',
    ]);
    expect(SEARCH_TABS.map((tab) => tab.label)).toEqual([
      'All Results',
      ...SEARCH_CATEGORIES,
    ]);

    expect(resultsInCategory('Designers')).toHaveLength(
      DESIGNER_DIRECTORY.length + EXTRA_TALENT_DESIGNERS.length,
    );
    expect(resultsInCategory('Brands')).toHaveLength(BRAND_DIRECTORY.length);
    expect(resultsInCategory('Collections')).toHaveLength(
      COLLECTION_DIRECTORY.length,
    );
    expect(resultsInCategory('Collaborations')).toHaveLength(
      COLLABORATIONS.length,
    );
    expect(resultsInCategory('Opportunities')).toHaveLength(
      OPPORTUNITY_DIRECTORY.length,
    );

    const creations = resultsInCategory('Fashion Creations');
    const passports = resultsInCategory('Design Passports');
    expect(creations.length).toBeGreaterThan(0);
    expect(passports).toHaveLength(creations.length);

    for (const category of SEARCH_CATEGORIES) {
      expect(resultsInCategory(category).length, category).toBeGreaterThan(0);
    }
    expect(resultsInCategory('Spotlight').length).toBeGreaterThan(10);
    expect(resultsInCategory('Editorial').length).toBeGreaterThanOrEqual(9);

    const ids = SEARCH_INDEX.map((result) => result.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const result of SEARCH_INDEX) {
      expect(result.id.length, result.id).toBeGreaterThan(0);
      expect(result.title.length, result.id).toBeGreaterThan(0);
      expect(result.description.length, result.id).toBeGreaterThan(0);
      expect(result.href.startsWith('/'), result.id).toBe(true);
      expect(result.tone.length, result.id).toBeGreaterThan(0);
    }
  });

  it('indexes detail routes for creations, passports and editorial', () => {
    const creationHrefs = resultsInCategory('Fashion Creations').map(
      (result) => result.href,
    );
    expect(
      creationHrefs.every((href) => /^\/collections\/[^/]+\/[^/]+$/.test(href)),
    ).toBe(true);

    const passportHrefs = resultsInCategory('Design Passports').map(
      (result) => result.href,
    );
    expect(
      passportHrefs.every((href) =>
        /^\/design-passport\/ADZ-\d{4}-\d{4}$/.test(href),
      ),
    ).toBe(true);

    const editorialHrefs = resultsInCategory('Editorial').map(
      (result) => result.href,
    );
    expect(editorialHrefs.every((href) => href.startsWith('/editorial/'))).toBe(
      true,
    );
    expect(editorialHrefs).toContain('/editorial/digital-design-passports');
    expect(editorialHrefs).toContain('/editorial/styleathon-2026');
    expect(editorialHrefs).toContain('/editorial/emerging-talent-fellows');
  });

  it('normalizes tab params and builds search hrefs', () => {
    expect(normalizeSearchTab('designers')).toBe('designers');
    expect(normalizeSearchTab('Fashion Creations')).toBe('fashion-creations');
    expect(normalizeSearchTab('design-passports')).toBe('design-passports');
    expect(normalizeSearchTab(' design_passports ')).toBe('design-passports');
    expect(normalizeSearchTab('unknown')).toBeNull();
    expect(searchTabLabel('fashion-creations')).toBe('Fashion Creations');
    expect(searchTabLabel('all')).toBe('All Results');

    expect(buildSearchHref(DEFAULT_SEARCH_FILTERS)).toBe('/search');
    expect(
      buildSearchHref({
        query: ' couture ',
        tab: 'collections',
        verifiedOnly: true,
        featuredOnly: true,
        sort: 'newest',
      }),
    ).toBe(
      '/search?q=couture&category=collections&verified=1&featured=1&sort=newest',
    );
  });

  it('filters by category, query, verified and featured flags', () => {
    const byDesigners = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      tab: 'designers',
    });
    expect(byDesigners).toHaveLength(resultsInCategory('Designers').length);
    expect(byDesigners.every((result) => result.category === 'Designers')).toBe(
      true,
    );

    const amara = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      query: 'amara okafor',
    });
    expect(amara.length).toBeGreaterThan(0);
    expect(amara[0]?.id).toBe('designer-amara-okafor');

    const copenhagen = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      query: 'copenhagen',
    });
    expect(copenhagen.some((result) => result.category === 'Brands')).toBe(
      true,
    );

    expect(
      filterAndSortSearchResults(SEARCH_INDEX, {
        ...DEFAULT_SEARCH_FILTERS,
        query: 'no-such-result-xyz',
      }),
    ).toEqual([]);

    const verified = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      verifiedOnly: true,
    });
    expect(verified.length).toBeGreaterThan(0);
    expect(verified.every((result) => result.verified)).toBe(true);

    const featured = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      featuredOnly: true,
    });
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((result) => result.featured)).toBe(true);
  });

  it('sorts by featured, newest, title and category', () => {
    const brands = (filters: Partial<SearchFilters>) =>
      filterAndSortSearchResults(SEARCH_INDEX, {
        ...DEFAULT_SEARCH_FILTERS,
        tab: 'brands',
        ...filters,
      });

    const byTitle = brands({ sort: 'title' });
    const titles = byTitle.map((result) => result.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));

    const byFeatured = brands({ sort: 'featured' });
    const featuredFlags = byFeatured.map((result) => (result.featured ? 1 : 0));
    expect(featuredFlags).toEqual([...featuredFlags].sort().reverse());

    const byNewest = brands({ sort: 'newest' });
    const dates = byNewest.map((result) => result.date);
    expect(dates).toEqual([...dates].sort().reverse());

    const byCategory = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      sort: 'category',
    });
    const order = byCategory.map((result) =>
      SEARCH_CATEGORIES.indexOf(result.category),
    );
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('counts results per tab and groups results by category', () => {
    const counts = countSearchResultsByTab(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
    });
    expect(counts.all).toBe(SEARCH_INDEX.length);
    for (const category of SEARCH_CATEGORIES) {
      const tab = searchCategoryTab(category);
      expect(counts[tab]).toBe(resultsInCategory(category).length);
    }
    const sum = SEARCH_TABS.filter((tab) => tab.value !== 'all').reduce(
      (total, tab) => total + counts[tab.value],
      0,
    );
    expect(sum).toBe(counts.all);

    const velvetQuery = { ...DEFAULT_SEARCH_FILTERS, query: 'velvet noir' };
    const velvetCounts = countSearchResultsByTab(SEARCH_INDEX, velvetQuery);
    expect(velvetCounts.all).toBeGreaterThan(0);
    expect(velvetCounts.collections).toBeGreaterThan(0);
    expect(velvetCounts.brands).toBe(0);

    const sorted = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      sort: 'title',
    });
    const groups = groupSearchResults(sorted);
    expect(groups.map((group) => group.category)).toEqual([
      ...SEARCH_CATEGORIES,
    ]);
    for (const group of groups) {
      expect(group.results.length).toBeGreaterThan(0);
      expect(
        group.results.every((result) => result.category === group.category),
      ).toBe(true);
    }
  });
});

describe('Global search results page', () => {
  it('renders all sections in order with every category and sort option', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    expect(html).toContain('Search Adorzia.');
    expect(html).toContain('All Results &amp; Categories');
    expect(html).toContain('Search Filters');
    expect(html).toContain('Sorting Options');

    for (const label of [
      'All Results',
      'Designers',
      'Brands',
      'Collections',
      'Fashion Creations',
      'Design Passports',
      'Collaborations',
      'Opportunities',
      'Spotlight',
      'Editorial',
    ]) {
      expect(html).toContain(label);
    }
    for (const option of SEARCH_SORT_OPTIONS) {
      expect(html).toContain(option.label);
    }
    const defaultSort = SEARCH_SORT_OPTIONS.find(
      (option) => option.value === DEFAULT_SEARCH_FILTERS.sort,
    );
    expect(defaultSort).toBeDefined();
    expect(html).toContain(escapeHtml(defaultSort?.description ?? ''));
  });

  it('renders the hero search form, filters and sorting controls', () => {
    expect(html).toContain('action="/search"');
    expect(html).toContain('id="search-hero-input"');
    expect(html).toContain('name="q"');
    expect(html).toContain('id="search-query"');
    expect(html).toContain('id="search-category"');
    expect(html).toContain('id="search-sort"');
    expect(html).toContain(
      'placeholder="Search designers, brands, collections, creations, passports…"',
    );

    for (const label of [
      'Verified results only',
      'Featured results only',
      'Reset filters',
    ]) {
      expect(html).toContain(label);
    }
    for (const tab of SEARCH_TABS) {
      expect(html).toContain(`<option value="${tab.value}"`);
      expect(html).toContain(`>${escapeHtml(tab.label)}</option>`);
    }
    for (const option of SEARCH_SORT_OPTIONS) {
      expect(html).toContain(`<option value="${option.value}"`);
      expect(html).toContain(`>${escapeHtml(option.label)}</option>`);
    }

    expect(html).toContain(`of ${SEARCH_INDEX.length} results`);
    expect(html).toContain(`of ${SEARCH_INDEX.length} indexed entries`);
  });

  it('renders All Results grouped by category with tab links and previews', () => {
    expect(html).toContain('id="search-results"');
    expect(html).toContain('>All Results</h2>');

    const defaults = filterAndSortSearchResults(
      SEARCH_INDEX,
      DEFAULT_SEARCH_FILTERS,
    );

    for (const category of SEARCH_CATEGORIES) {
      const tab = searchCategoryTab(category);
      expect(html).toContain(`id="search-group-${tab}"`);
      expect(html).toContain(
        `View all ${resultsInCategory(category).length} ${category} results`,
      );
      expect(
        countOccurrences(html, `data-search-category="${category}"`),
        category,
      ).toBe(
        Math.min(resultsInCategory(category).length, ALL_RESULTS_PREVIEW_LIMIT),
      );

      const preview = defaults
        .filter((result) => result.category === category)
        .slice(0, ALL_RESULTS_PREVIEW_LIMIT);
      for (const result of preview) {
        expect(html).toContain(`href="${escapeHtml(result.href)}"`);
      }
    }

    for (const tab of SEARCH_TABS) {
      const href = buildSearchHref({
        ...DEFAULT_SEARCH_FILTERS,
        tab: tab.value,
      });
      expect(html).toContain(`href="${escapeHtml(href)}"`);
    }
  });

  it('routes /search and applies query params for tabs, queries, filters and sorting', () => {
    const routeHtml = renderAtPath('/search');
    expect(routeHtml).toContain('id="search-hero-heading"');
    expect(routeHtml).toContain('id="search-results-heading"');

    const designersHtml = renderAtPath('/search', '?category=designers');
    expect(designersHtml).toContain('>Designers Results</h2>');
    expect(designersHtml).not.toContain('id="search-group-brands"');
    expect(
      countOccurrences(designersHtml, 'data-search-category="Designers"'),
    ).toBe(resultsInCategory('Designers').length);

    const velvetHtml = renderAtPath('/search', '?q=velvet%20noir');
    expect(velvetHtml).toContain('id="search-group-collections"');
    expect(velvetHtml).not.toContain('id="search-group-brands"');
    expect(velvetHtml).toContain(
      `href="${escapeHtml(
        buildSearchHref({
          ...DEFAULT_SEARCH_FILTERS,
          query: 'velvet noir',
          tab: 'collections',
        }),
      )}"`,
    );

    const emptyHtml = renderAtPath('/search', '?q=zzzz-no-match');
    expect(emptyHtml).toContain('No results match your search.');
    expect(emptyHtml).toContain(
      `Showing <span class="font-semibold text-stone-900">0</span> of ${SEARCH_INDEX.length} results`,
    );

    const verifiedHtml = renderAtPath('/search', '?category=brands&verified=1');
    const verifiedBrands = resultsInCategory('Brands').filter(
      (result) => result.verified,
    ).length;
    expect(
      countOccurrences(verifiedHtml, 'data-search-category="Brands"'),
    ).toBe(verifiedBrands);

    const featuredHtml = renderAtPath(
      '/search',
      '?category=designers&featured=1',
    );
    const featuredDesigners = resultsInCategory('Designers').filter(
      (result) => result.featured,
    ).length;
    expect(
      countOccurrences(featuredHtml, 'data-search-category="Designers"'),
    ).toBe(featuredDesigners);

    const sortedHtml = renderAtPath('/search', '?category=brands&sort=title');
    const sortedBrands = filterAndSortSearchResults(SEARCH_INDEX, {
      ...DEFAULT_SEARCH_FILTERS,
      tab: 'brands',
      sort: 'title',
    });
    const firstId = sortedBrands[0]?.id ?? '';
    const secondId = sortedBrands[1]?.id ?? '';
    expect(firstId).not.toBe('');
    expect(secondId).not.toBe('');
    expect(
      sortedHtml.indexOf(`data-search-result="${firstId}"`),
    ).toBeGreaterThan(-1);
    expect(sortedHtml.indexOf(`data-search-result="${firstId}"`)).toBeLessThan(
      sortedHtml.indexOf(`data-search-result="${secondId}"`),
    );
    const titleSort = SEARCH_SORT_OPTIONS.find(
      (option) => option.value === 'title',
    );
    expect(sortedHtml).toContain(escapeHtml(titleSort?.description ?? ''));
  }, 30000);

  it('wires the global search dialog to the full results page', () => {
    const dialogHtml = renderToStaticMarkup(
      <SiteSearchDialog open onClose={() => {}} />,
    );
    expect(dialogHtml).toContain('action="/search"');
    expect(dialogHtml).toContain('name="q"');
    expect(dialogHtml).toContain('View all results');
    expect(dialogHtml).toContain('href="/search"');
  });
});
