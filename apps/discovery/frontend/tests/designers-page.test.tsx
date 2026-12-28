import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  DEFAULT_DESIGNER_FILTERS,
  DESIGNER_DIRECTORY,
  DESIGNER_LOCATIONS,
  DESIGNER_SPECIALISATIONS,
  SPECIALISATION_SUMMARIES,
  filterAndSortDesigners,
} from '../src/data/designers';
import { DesignersPage } from '../src/pages/DesignersPage';

const html = renderToStaticMarkup(<DesignersPage />);

describe('Discover Designers page', () => {
  it('renders the hero and page introduction', () => {
    expect(html).toContain('Meet the Creative Minds Shaping Fashion.');
    expect(html).toContain('Discover Designers');
    expect(html).toContain('Explore the Directory');
    expect(html).toContain('href="#all-designers"');
    expect(html).toContain('Join as Designer');
    expect(html).toContain('href="http://localhost:3001/join"');
    expect(html).toContain('Specialisations');
    expect(html).toContain('Cities');
  });

  it('renders designer search, filters and sorting controls', () => {
    expect(html).toContain('Search, Filter &amp; Sort.');
    expect(html).toContain('id="designer-search"');
    expect(html).toContain(
      'placeholder="Search by name, specialisation or city"',
    );
    expect(html).toContain('id="designer-specialisation"');
    expect(html).toContain('id="designer-location"');
    expect(html).toContain('id="designer-sort"');

    for (const specialisation of DESIGNER_SPECIALISATIONS) {
      expect(html).toContain(
        `value="${specialisation.replaceAll('&', '&amp;')}"`,
      );
    }
    for (const option of [
      'All specialisations',
      'All locations',
      'Featured first',
      'Name A–Z',
      'Newest first',
      'Most collections',
      'Verified designers only',
      'Available for collaboration',
      'Reset filters',
    ]) {
      expect(html).toContain(option);
    }
    expect(html).toContain(`of ${DESIGNER_DIRECTORY.length} designers`);
  });

  it('renders every required section in order', () => {
    const headings = [
      'Meet the Creative Minds Shaping Fashion.',
      'Search, Filter &amp; Sort.',
      'Featured Designers',
      'Trending Designers',
      'Verified Designers',
      'Emerging Fashion Talent',
      'Designers by Specialisation',
      'Designers by Location',
      'Designers Available for Collaboration',
      'All Designers Directory',
      'Your Creativity Deserves Recognition.',
    ];

    let previousIndex = -1;
    for (const heading of headings) {
      const index = html.indexOf(heading);
      expect(index, heading).toBeGreaterThan(-1);
      expect(index, heading).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }
  });

  it('renders the full designer directory with profile links', () => {
    for (const designer of DESIGNER_DIRECTORY) {
      expect(html).toContain(designer.name);
      expect(html).toContain(`href="/designers/${designer.slug}"`);
    }
    expect(html).toContain('The Complete Directory');
  });

  it('renders specialisations and locations with filter links', () => {
    for (const summary of SPECIALISATION_SUMMARIES) {
      expect(html).toContain(summary.specialisation.replaceAll('&', '&amp;'));
      expect(html).toContain(`href="${summary.href}"`);
      expect(html).toContain(
        `${summary.count} ${summary.count === 1 ? 'designer' : 'designers'}`,
      );
    }
    for (const location of DESIGNER_LOCATIONS) {
      expect(html).toContain(location.city);
      expect(html).toContain(`href="${location.href}"`);
    }
    expect(html).toContain(
      'href="/designers?specialisation=Couture#all-designers"',
    );
    expect(html).toContain('href="/designers?location=Lagos#all-designers"');
  });

  it('renders featured, trending, verified, emerging and collaboration showcases', () => {
    for (const name of [
      'Amara Okafor',
      'Kofi Mensah',
      'Maison Lumière',
      'Nia Adeyemi',
      'Elias Laurent',
      'Mina Park',
      'Clara Bennett',
    ]) {
      expect(html).toContain(name);
    }
    expect(html).toContain('Rising This Season');
    expect(html).toContain('7 verified designers');
    expect(html).toContain(
      'Every established name was once an undiscovered talent.',
    );
    expect(html).toContain('Available for collaboration');
    expect(html).toContain('href="/collaborations"');
    expect(html).toContain('href="/designers/emerging-talent"');
    expect(html).toContain('href="/how-it-works"');
  });

  it('renders the Join as Designer call to action', () => {
    expect(html).toContain('id="join-as-designer"');
    expect(html).toContain('href="http://localhost:3001/join"');
    expect(html).toContain('href="/opportunities"');
    expect(html).toContain('Explore Opportunities');
  });
});

describe('filterAndSortDesigners', () => {
  it('starts with featured designers first', () => {
    const result = filterAndSortDesigners(
      DESIGNER_DIRECTORY,
      DEFAULT_DESIGNER_FILTERS,
    );
    expect(result).toHaveLength(DESIGNER_DIRECTORY.length);
    expect(result.slice(0, 3).every((designer) => designer.featured)).toBe(
      true,
    );
  });

  it('searches by name, specialisation and city', () => {
    const lagos = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      query: 'lagos',
    });
    expect(lagos.map((designer) => designer.name).sort()).toEqual([
      'Amara Okafor',
      'Nia Adeyemi',
    ]);

    const couture = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      query: 'couture',
    });
    expect(couture.map((designer) => designer.name).sort()).toEqual([
      'Amara Okafor',
      'Maison Lumière',
      'Zainab Qureshi',
    ]);
  });

  it('filters by specialisation, location, verification and availability', () => {
    const couture = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      specialisation: 'Couture',
    });
    expect(couture).toHaveLength(2);

    const paris = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      location: 'Paris',
    });
    expect(paris.map((designer) => designer.name)).toEqual(['Maison Lumière']);

    const verified = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      verifiedOnly: true,
    });
    expect(verified).toHaveLength(7);
    expect(verified.every((designer) => designer.verified)).toBe(true);

    const available = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      availableOnly: true,
    });
    expect(
      available.every((designer) => designer.availableForCollaboration),
    ).toBe(true);
  });

  it('sorts by name, newest and collections', () => {
    const byName = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      sort: 'name',
    });
    expect(byName[0]?.name).toBe('Amara Okafor');

    const newest = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      sort: 'newest',
    });
    expect(newest[0]?.joinedYear).toBe(2026);

    const mostCollections = filterAndSortDesigners(DESIGNER_DIRECTORY, {
      ...DEFAULT_DESIGNER_FILTERS,
      sort: 'collections',
    });
    expect(mostCollections[0]?.name).toBe('Maison Lumière');
  });

  it('returns an empty list when nothing matches', () => {
    expect(
      filterAndSortDesigners(DESIGNER_DIRECTORY, {
        ...DEFAULT_DESIGNER_FILTERS,
        query: 'no-such-designer',
      }),
    ).toEqual([]);
  });
});

describe('Discover Designers route', () => {
  it('renders the page at /designers', () => {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: { location: { pathname: '/designers', search: '' } },
    });

    try {
      const routeHtml = renderToStaticMarkup(<App />);
      expect(routeHtml).toContain('Meet the Creative Minds Shaping Fashion.');
      expect(routeHtml).toContain('All Designers Directory');
    } finally {
      if (descriptor) {
        Object.defineProperty(globalThis, 'window', descriptor);
      } else {
        Reflect.deleteProperty(globalThis, 'window');
      }
    }
  });
});
