import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  ARCHIVE_COLLECTIONS,
  BRIDAL_COLLECTIONS,
  COLLECTION_CATEGORIES,
  COLLECTION_CATEGORY_SUMMARIES,
  COLLECTION_DIRECTORY,
  COLLECTION_SEASONS,
  COLLECTION_SORT_OPTIONS,
  COLLABORATIVE_COLLECTIONS,
  COUTURE_COLLECTIONS,
  DEFAULT_COLLECTION_FILTERS,
  FEATURED_COLLECTIONS,
  INDEPENDENT_DESIGNER_COLLECTIONS,
  LATEST_COLLECTIONS,
  LUXURY_PRET_COLLECTIONS,
  MENSWEAR_COLLECTIONS,
  READY_TO_WEAR_COLLECTIONS,
  SEASONAL_COLLECTIONS,
  TEXTILE_DESIGN_COLLECTIONS,
  TRENDING_COLLECTIONS,
  collectionCategoryHref,
  filterAndSortCollections,
  formatCollectionHouse,
  getCollectionBySlug,
} from '../src/data/collections';
import { AllCollectionsDirectory } from '../src/features/collections/components/CollectionDiscovery';
import { CollectionsPage } from '../src/pages/CollectionsPage';

const html = renderToStaticMarkup(<CollectionsPage />);

const SECTION_IDS = [
  'collections-hero-heading',
  'collection-search-heading',
  'featured-collections-heading',
  'latest-collections-heading',
  'trending-collections-heading',
  'seasonal-collections-heading',
  'bridal-collections-heading',
  'couture-collections-heading',
  'luxury-pret-collections-heading',
  'ready-to-wear-collections-heading',
  'menswear-collections-heading',
  'textile-design-collections-heading',
  'independent-designer-collections-heading',
  'collaborative-collections-heading',
  'collection-archive-heading',
  'all-collections-heading',
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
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

function showing(count: number) {
  return (
    'Showing <span class="font-semibold text-stone-900">' +
    `${count}</span> of ${COLLECTION_DIRECTORY.length} collections`
  );
}

describe('Discover Collections page', () => {
  it('builds a collection directory across categories and seasons', () => {
    expect(COLLECTION_DIRECTORY.length).toBe(41);
    expect(new Set(COLLECTION_DIRECTORY.map((item) => item.slug)).size).toBe(
      COLLECTION_DIRECTORY.length,
    );
    expect(COLLECTION_CATEGORIES).toHaveLength(6);
    expect(COLLECTION_SEASONS.length).toBeGreaterThan(0);

    expect(COLLECTION_CATEGORY_SUMMARIES).toHaveLength(
      COLLECTION_CATEGORIES.length,
    );
    expect(
      COLLECTION_CATEGORY_SUMMARIES.reduce((sum, item) => sum + item.count, 0),
    ).toBe(COLLECTION_DIRECTORY.length);
    expect(COLLECTION_CATEGORY_SUMMARIES.every((item) => item.count > 0)).toBe(
      true,
    );

    expect(FEATURED_COLLECTIONS.length).toBeGreaterThan(0);
    expect(LATEST_COLLECTIONS).toHaveLength(6);
    expect(LATEST_COLLECTIONS.every((item) => !item.archive)).toBe(true);
    expect(TRENDING_COLLECTIONS.length).toBeGreaterThan(0);
    expect(TRENDING_COLLECTIONS.every((item) => item.trending)).toBe(true);
    expect(SEASONAL_COLLECTIONS.length).toBeGreaterThan(0);
    expect(SEASONAL_COLLECTIONS.every((item) => !item.archive)).toBe(true);
    expect(INDEPENDENT_DESIGNER_COLLECTIONS).toHaveLength(6);
    expect(
      INDEPENDENT_DESIGNER_COLLECTIONS.every(
        (item) => item.independent && !item.archive,
      ),
    ).toBe(true);
    expect(COLLABORATIVE_COLLECTIONS).toHaveLength(4);
    expect(COLLABORATIVE_COLLECTIONS.every((item) => item.collaborator)).toBe(
      true,
    );
    expect(ARCHIVE_COLLECTIONS.length).toBeGreaterThan(0);
    expect(ARCHIVE_COLLECTIONS.every((item) => item.archive)).toBe(true);

    for (const collections of [
      BRIDAL_COLLECTIONS,
      COUTURE_COLLECTIONS,
      LUXURY_PRET_COLLECTIONS,
      READY_TO_WEAR_COLLECTIONS,
      MENSWEAR_COLLECTIONS,
      TEXTILE_DESIGN_COLLECTIONS,
    ]) {
      expect(collections.length).toBeGreaterThan(0);
      expect(collections.every((item) => !item.archive)).toBe(true);
    }
    expect(
      COUTURE_COLLECTIONS.every((item) => item.category === 'Couture'),
    ).toBe(true);

    expect(getCollectionBySlug('the-quiet-form')?.name).toBe('The Quiet Form');
    expect(getCollectionBySlug('no-such-collection')).toBeNull();
  });

  it('renders all sixteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Discover the Collections Shaping Fashion.',
      'Search, Filter &amp; Sort.',
      'Featured Collections',
      'Latest Collections',
      'Trending Collections',
      'Seasonal Collections',
      'Bridal Collections',
      'Couture Collections',
      'Luxury Pret Collections',
      'Ready-to-Wear Collections',
      'Menswear Collections',
      'Textile Design Collections',
      'Independent Designer Collections',
      'Brand × Designer Collaborative Collections',
      'Collection Archive',
      'All Collections Directory',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero and page introduction', () => {
    expect(html).toContain('Discover Collections');
    expect(html).toContain('Explore the Directory');
    expect(html).toContain('Explore Fashion Brands');
    expect(html).toContain('href="#all-collections"');
    expect(html).toContain('href="/brands"');
    expect(html).toContain('Atelier No. 9');
    expect(html).toContain('href="/collections/atelier-no-9"');
    for (const label of ['Collections', 'Categories', 'Seasons', 'Verified']) {
      expect(html).toContain(label);
    }
  });

  it('renders collection search, filters and sorting controls', () => {
    expect(html).toContain('id="collection-search-heading"');
    expect(html).toContain('id="collection-search"');
    expect(html).toContain(
      'placeholder="Search by name, house, category or season"',
    );
    expect(html).toContain('id="collection-category"');
    expect(html).toContain('id="collection-season"');
    expect(html).toContain('id="collection-sort"');
    expect(html).toContain('Jump to Directory');

    for (const label of [
      'All categories',
      'All seasons',
      'Verified collections only',
      'Independent designer collections',
      'Featured first',
      'Name A–Z',
      'Newest first',
      'Most looks',
      'Reset filters',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(`of ${COLLECTION_DIRECTORY.length} collections`);
  });

  it('renders featured, latest, trending and seasonal showcases', () => {
    for (const collection of [
      ...FEATURED_COLLECTIONS,
      ...LATEST_COLLECTIONS,
      ...TRENDING_COLLECTIONS,
      ...SEASONAL_COLLECTIONS,
    ]) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
      expect(html).toContain(escapeHtml(collection.season));
    }
    expect(html).toContain('href="/collections?sort=newest#all-collections"');
    expect(html).toContain('href="/collections?sort=looks#all-collections"');
  });

  it('renders the collections by discipline', () => {
    for (const summary of COLLECTION_CATEGORY_SUMMARIES) {
      expect(html).toContain(
        `href="${collectionCategoryHref(summary.category)}"`,
      );
    }
    for (const collection of [
      ...BRIDAL_COLLECTIONS,
      ...COUTURE_COLLECTIONS,
      ...LUXURY_PRET_COLLECTIONS,
      ...READY_TO_WEAR_COLLECTIONS,
      ...MENSWEAR_COLLECTIONS,
      ...TEXTILE_DESIGN_COLLECTIONS,
    ]) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
    }
  });

  it('renders independent, collaborative and archive collections', () => {
    for (const collection of [
      ...INDEPENDENT_DESIGNER_COLLECTIONS,
      ...COLLABORATIVE_COLLECTIONS,
      ...ARCHIVE_COLLECTIONS,
    ]) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
    }
    for (const collection of COLLABORATIVE_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.house));
      expect(html).toContain(escapeHtml(collection.collaborator ?? ''));
    }
    for (const collection of INDEPENDENT_DESIGNER_COLLECTIONS) {
      expect(html).toContain(
        escapeHtml(
          `${collection.category} · ${formatCollectionHouse(collection)} · ${collection.season}`,
        ),
      );
    }
    expect(html).toContain('href="/designers"');
    expect(html).toContain('href="/collaborations"');
    expect(html).toContain('Brand × Designer');
    expect(html).toContain('From the Archive');
    expect(html).toContain('View collection');
  });

  it('renders the all collections directory and its empty state', () => {
    expect(html).toContain('id="all-collections"');
    expect(html).toContain(showing(COLLECTION_DIRECTORY.length));
    for (const collection of COLLECTION_DIRECTORY) {
      expect(html).toContain(`href="/collections/${collection.slug}"`);
    }

    const emptyHtml = renderToStaticMarkup(
      <AllCollectionsDirectory
        collections={[]}
        totalCount={COLLECTION_DIRECTORY.length}
        onReset={() => undefined}
      />,
    );
    expect(emptyHtml).toContain('No collections match your search.');
    expect(emptyHtml).toContain('Showing <span');
  });

  it('routes /collections and applies query filters', () => {
    const routeHtml = renderAtPath('/collections');
    expect(routeHtml).toContain('Discover the Collections Shaping Fashion.');
    expect(routeHtml).toContain('All Collections Directory');
    expect(routeHtml).not.toContain('A closer look at the work.');

    const couture = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      category: 'Couture',
    });
    const coutureHtml = renderAtPath('/collections', '?category=Couture');
    expect(coutureHtml).toContain(showing(couture.length));

    const verifiedIndependent = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      verifiedOnly: true,
      independentOnly: true,
    });
    const filteredHtml = renderAtPath(
      '/collections',
      '?independent=1&verified=1',
    );
    expect(filteredHtml).toContain(showing(verifiedIndependent.length));
  });
});

describe('filterAndSortCollections', () => {
  it('starts with featured collections first', () => {
    const result = filterAndSortCollections(
      COLLECTION_DIRECTORY,
      DEFAULT_COLLECTION_FILTERS,
    );
    expect(result).toHaveLength(COLLECTION_DIRECTORY.length);
    expect(result[0]?.name).toBe('The Quiet Form');
    expect(
      result
        .slice(0, FEATURED_COLLECTIONS.length)
        .every((collection) => collection.featured),
    ).toBe(true);
    expect(
      result
        .slice(FEATURED_COLLECTIONS.length)
        .some((collection) => collection.featured),
    ).toBe(false);
  });

  it('filters by category, season, verified, independent and query', () => {
    const couture = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      category: 'Couture',
    });
    expect(couture.map((collection) => collection.name).sort()).toEqual([
      'Atelier No. 9',
      'Atelier Reserve',
      'Ceremony in Gold',
      'First Light',
      'Sculpted Light',
      'Velvet Noir',
    ]);

    const resort = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      season: 'Resort 2026',
    });
    expect(resort.map((collection) => collection.name).sort()).toEqual([
      'Handwoven Series',
      'Heritage, Rewoven',
      'Low Tide',
      'Modern Heirlooms',
    ]);

    const verified = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      verifiedOnly: true,
    });
    expect(verified.length).toBeGreaterThan(0);
    expect(verified.every((collection) => collection.verified)).toBe(true);

    const independent = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      independentOnly: true,
    });
    expect(independent.length).toBeGreaterThan(0);
    expect(independent.every((collection) => collection.independent)).toBe(
      true,
    );

    const zardozi = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      query: 'zardozi',
    });
    expect(zardozi.map((collection) => collection.name)).toEqual([
      'Silk Route',
    ]);

    expect(
      filterAndSortCollections(COLLECTION_DIRECTORY, {
        ...DEFAULT_COLLECTION_FILTERS,
        query: 'no-such-collection',
      }),
    ).toEqual([]);
  });

  it('sorts by name, newest and looks', () => {
    const byName = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      sort: 'name',
    });
    expect(byName[0]?.name).toBe('After Hours');

    const newest = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      sort: 'newest',
    });
    expect(newest[0]?.name).toBe('Heritage Weave');

    const looks = filterAndSortCollections(COLLECTION_DIRECTORY, {
      ...DEFAULT_COLLECTION_FILTERS,
      sort: 'looks',
    });
    expect(looks[0]?.name).toBe('Heritage Weave');

    expect(COLLECTION_SORT_OPTIONS.map((option) => option.value)).toEqual([
      'featured',
      'name',
      'newest',
      'looks',
    ]);
  });
});
