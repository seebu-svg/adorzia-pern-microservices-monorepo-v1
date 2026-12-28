import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  BRAND_CATEGORIES,
  BRAND_CATEGORY_SUMMARIES,
  BRAND_COLLABORATIONS,
  BRAND_COLLECTIONS,
  BRAND_DIRECTORY,
  BRAND_LOCATIONS,
  BRANDS_SEEKING_DESIGNERS,
  DEFAULT_BRAND_FILTERS,
  EMERGING_BRANDS,
  ESTABLISHED_BRANDS,
  INDEPENDENT_LABELS,
  filterAndSortBrands,
} from '../src/data/brands';
import { AllBrandsDirectory } from '../src/features/brands/components/BrandDiscovery';
import { BrandsPage } from '../src/pages/BrandsPage';

const html = renderToStaticMarkup(<BrandsPage />);

const SECTION_IDS = [
  'brands-hero-heading',
  'brand-search-heading',
  'featured-brands-heading',
  'established-houses-heading',
  'emerging-brands-heading',
  'independent-labels-heading',
  'brand-categories-heading',
  'brand-locations-heading',
  'brand-collections-heading',
  'brand-collaborations-heading',
  'brands-seeking-heading',
  'all-brands-heading',
  'join-brand-heading',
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

describe('Discover Brands page', () => {
  it('builds a brand directory across categories and segments', () => {
    expect(BRAND_DIRECTORY.length).toBeGreaterThanOrEqual(12);
    expect(ESTABLISHED_BRANDS.every((brand) => brand.established)).toBe(true);
    expect(EMERGING_BRANDS.every((brand) => brand.emerging)).toBe(true);
    expect(INDEPENDENT_LABELS.every((brand) => brand.independentLabel)).toBe(
      true,
    );
    expect(BRAND_LOCATIONS.length).toBeGreaterThan(0);
    expect(BRAND_CATEGORY_SUMMARIES).toHaveLength(BRAND_CATEGORIES.length);
    expect(BRANDS_SEEKING_DESIGNERS.length).toBeGreaterThan(0);
  });

  it('renders all thirteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Discover the Houses Behind the Fashion.',
      'Search, Filter &amp; Sort.',
      'Featured Fashion Brands',
      'Established Fashion Houses',
      'Emerging Fashion Brands',
      'Independent Designer Labels',
      'Brands by Category',
      'Brands by Location',
      'Latest Brand Collections',
      'Featured Brand × Designer Collaborations',
      'Brands Seeking Designers',
      'All Brands Directory',
      'Find the Creative Talent Behind Your Next Collection.',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero and page introduction', () => {
    expect(html).toContain('Discover Brands');
    expect(html).toContain('Explore the Directory');
    expect(html).toContain('href="#all-brands"');
    expect(html).toContain('Join as Brand');
    expect(html).toContain('href="http://localhost:3002/join"');
    for (const label of ['Brands', 'Categories', 'Cities', 'Verified']) {
      expect(html).toContain(label);
    }
  });

  it('renders brand search, filters and sorting controls', () => {
    expect(html).toContain('id="brand-search-heading"');
    expect(html).toContain('id="brand-search"');
    expect(html).toContain('placeholder="Search by name, category or city"');
    expect(html).toContain('id="brand-category"');
    expect(html).toContain('id="brand-location"');
    expect(html).toContain('id="brand-sort"');

    for (const label of [
      'All categories',
      'All locations',
      'Verified brands only',
      'Seeking designers',
      'Featured first',
      'Name A–Z',
      'Newest first',
      'Most collections',
      'Reset filters',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(`of ${BRAND_DIRECTORY.length} brands`);
  });

  it('renders featured, established, emerging and independent brand showcases', () => {
    for (const brand of [
      ...BRAND_DIRECTORY.filter((item) => item.featured),
      ...ESTABLISHED_BRANDS,
      ...EMERGING_BRANDS,
      ...INDEPENDENT_LABELS,
    ]) {
      expect(html).toContain(escapeHtml(brand.name));
      expect(html).toContain(`href="/brands/${brand.slug}"`);
    }
    expect(html).toContain('Featured');
    expect(html).toContain('Emerging brand');
    expect(html).toContain('Since');
  });

  it('renders brands by category and by location', () => {
    for (const summary of BRAND_CATEGORY_SUMMARIES) {
      expect(html).toContain(escapeHtml(summary.category));
      expect(html).toContain(escapeHtml(summary.description));
      expect(html).toContain(
        `href="/brands?category=${encodeURIComponent(summary.category)}#all-brands"`,
      );
    }
    for (const location of BRAND_LOCATIONS) {
      expect(html).toContain(escapeHtml(location.city));
      expect(html).toContain(escapeHtml(location.country));
      expect(html).toContain(
        `href="/brands?location=${encodeURIComponent(location.city)}#all-brands"`,
      );
    }
  });

  it('renders latest collections, collaborations and brands seeking designers', () => {
    for (const collection of BRAND_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
      expect(html).toContain(escapeHtml(collection.brand));
      expect(html).toContain(escapeHtml(collection.season));
    }
    for (const collaboration of BRAND_COLLABORATIONS) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
      expect(html).toContain(escapeHtml(collaboration.designer));
      expect(html).toContain(escapeHtml(collaboration.brand));
    }
    for (const brand of BRANDS_SEEKING_DESIGNERS) {
      expect(html).toContain(`href="/brands/${brand.slug}"`);
      expect(html).toContain(escapeHtml(brand.seekingFor));
    }
    expect(html).toContain('Looking for');
    expect(html).toContain('href="/opportunities"');
    expect(html).toContain('href="/collaborations"');
    expect(html).toContain('href="/collections"');
  });

  it('renders the all brands directory and its empty state', () => {
    expect(html).toContain('id="all-brands"');
    expect(html).toContain(`of ${BRAND_DIRECTORY.length} brands`);
    for (const brand of BRAND_DIRECTORY) {
      expect(html).toContain(`href="/brands/${brand.slug}"`);
    }

    const emptyHtml = renderToStaticMarkup(
      <AllBrandsDirectory
        brands={[]}
        totalCount={BRAND_DIRECTORY.length}
        onReset={() => undefined}
      />,
    );
    expect(emptyHtml).toContain('No brands match your search.');
    expect(emptyHtml).toContain('Showing <span');
  });

  it('renders the Join as Brand call to action', () => {
    expect(html).toContain('id="join-as-brand"');
    expect(html).toContain('href="http://localhost:3002/join"');
    expect(html).toContain('Explore Opportunities');
    expect(html).toContain(
      'Discover emerging and established designers in one directory',
    );
  });

  it('routes /brands and applies query filters', () => {
    const routeHtml = renderAtPath('/brands');
    expect(routeHtml).toContain('Discover the Houses Behind the Fashion.');
    expect(routeHtml).toContain('Featured Fashion Brands');

    const filteredHtml = renderAtPath('/brands', '?category=Accessories');
    expect(filteredHtml).toContain(
      'Showing <span class="font-semibold text-stone-900">2</span> of ' +
        `${BRAND_DIRECTORY.length} brands`,
    );

    const seekingHtml = renderAtPath('/brands', '?verified=1&location=Milan');
    expect(seekingHtml).toContain('Brands Seeking Designers');
    expect(seekingHtml).toContain(
      'Showing <span class="font-semibold text-stone-900">1</span> of ' +
        `${BRAND_DIRECTORY.length} brands`,
    );
  });
});

describe('filterAndSortBrands', () => {
  it('starts with featured brands first and alphabetical', () => {
    const result = filterAndSortBrands(BRAND_DIRECTORY, DEFAULT_BRAND_FILTERS);
    expect(result).toHaveLength(BRAND_DIRECTORY.length);
    expect(result.slice(0, 3).map((brand) => brand.name)).toEqual([
      'Maison Lumière',
      'Oja Collective',
      'Vela Studio',
    ]);
  });

  it('filters by category, location, verified, seeking and query', () => {
    const accessories = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      category: 'Accessories',
    });
    expect(accessories.map((brand) => brand.name).sort()).toEqual([
      'Lumen Objects',
      'Studio Kestrel',
    ]);

    const milan = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      location: 'Milan',
    });
    expect(milan.map((brand) => brand.name).sort()).toEqual([
      'Lumen Objects',
      'Vela Studio',
    ]);

    const verified = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      verifiedOnly: true,
    });
    expect(verified.every((brand) => brand.verified)).toBe(true);
    expect(verified).toHaveLength(8);

    const seeking = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      seekingOnly: true,
    });
    expect(seeking.every((brand) => brand.seekingDesigners)).toBe(true);

    const sustainable = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      query: 'sustainable',
    });
    expect(sustainable.map((brand) => brand.name).sort()).toEqual([
      'Loom & Larder',
      'Terra Atelier',
    ]);

    expect(
      filterAndSortBrands(BRAND_DIRECTORY, {
        ...DEFAULT_BRAND_FILTERS,
        query: 'no-such-brand',
      }),
    ).toEqual([]);
  });

  it('sorts by name, newest and collections', () => {
    const byName = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      sort: 'name',
    });
    expect(byName[0]?.name).toBe('Arden & Vale');

    const newest = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      sort: 'newest',
    });
    expect(newest[0]?.name).toBe('Kaya Label');

    const collections = filterAndSortBrands(BRAND_DIRECTORY, {
      ...DEFAULT_BRAND_FILTERS,
      sort: 'collections',
    });
    expect(collections[0]?.name).toBe('Maison Lumière');
  });
});
