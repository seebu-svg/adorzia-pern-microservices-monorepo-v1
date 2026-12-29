import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  DEFAULT_OPPORTUNITY_FILTERS,
  DESIGN_COMMISSIONS,
  FEATURED_OPPORTUNITIES,
  FREELANCE_OPPORTUNITIES,
  FULL_TIME_POSITIONS,
  INTERNSHIPS,
  OPPORTUNITY_CITIES,
  OPPORTUNITY_DIRECTORY,
  OPPORTUNITY_SHORTCUTS,
  OPPORTUNITY_TYPES,
  OPPORTUNITY_WORK_MODES,
  PAID_DESIGN_PROJECTS,
  REMOTE_OPPORTUNITIES,
  REMOTE_OPPORTUNITIES_HREF,
  filterAndSortOpportunities,
  getOpportunityBySlug,
  opportunityTypeHref,
  type OpportunityRecord,
} from '../src/data/opportunities';
import { OpportunitiesPage } from '../src/pages/OpportunitiesPage';

const html = renderToStaticMarkup(<OpportunitiesPage />);

const SECTION_HEADINGS: readonly [string, string][] = [
  [
    'opportunities-hero-heading',
    'Where Designers Meet Their Next Opportunity.',
  ],
  ['opportunity-search-heading', 'Opportunity Search'],
  ['featured-opportunities-heading', 'Featured Opportunities'],
  ['paid-design-projects-heading', 'Paid Design Projects'],
  ['freelance-opportunities-heading', 'Freelance Opportunities'],
  ['full-time-positions-heading', 'Full-Time Positions'],
  ['internships-heading', 'Internships'],
  ['design-commissions-heading', 'Design Commissions'],
  ['remote-opportunities-heading', 'Remote Opportunities'],
  ['opportunity-filters-heading', 'Filters &amp; Sorting'],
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

function showing(count: number, total: number) {
  return (
    'Showing <span class="font-semibold text-stone-900">' +
    `${count}</span> of ${total} opportunities`
  );
}

function sliceSection(
  source: string,
  headingId: string,
  nextHeadingId?: string,
) {
  const headingIndex = source.indexOf(`id="${headingId}"`);
  expect(headingIndex, headingId).toBeGreaterThan(-1);
  const start = source.lastIndexOf('<section', headingIndex);
  expect(start, headingId).toBeGreaterThan(-1);
  if (!nextHeadingId) return source.slice(start);
  const nextHeadingIndex = source.indexOf(
    `id="${nextHeadingId}"`,
    headingIndex + 1,
  );
  expect(nextHeadingIndex, nextHeadingId).toBeGreaterThan(-1);
  const end = source.lastIndexOf('<section', nextHeadingIndex);
  return source.slice(start, end > start ? end : source.length);
}

function matchesQuery(opportunity: OpportunityRecord, query: string) {
  return [
    opportunity.title,
    opportunity.type,
    opportunity.organisation,
    opportunity.organisationKind,
    opportunity.description,
    opportunity.seekingFor,
    opportunity.city,
    opportunity.country,
    opportunity.workMode,
    opportunity.location,
    opportunity.commitment,
    opportunity.compensation,
    ...opportunity.skills,
  ].some((field) => field.toLowerCase().includes(query));
}

describe('Open Collaboration Opportunities page', () => {
  it('builds a paid opportunity directory across all five types and remote roles', () => {
    expect(OPPORTUNITY_DIRECTORY).toHaveLength(33);
    expect(new Set(OPPORTUNITY_DIRECTORY.map((item) => item.slug)).size).toBe(
      OPPORTUNITY_DIRECTORY.length,
    );

    let typeCount = 0;
    for (const type of OPPORTUNITY_TYPES) {
      const records = OPPORTUNITY_DIRECTORY.filter(
        (item) => item.type === type,
      );
      expect(records.length, type).toBeGreaterThanOrEqual(5);
      typeCount += records.length;
    }
    expect(typeCount).toBe(OPPORTUNITY_DIRECTORY.length);

    expect(FEATURED_OPPORTUNITIES).toHaveLength(3);
    expect(FEATURED_OPPORTUNITIES.every((item) => item.featured)).toBe(true);
    expect(REMOTE_OPPORTUNITIES.length).toBeGreaterThanOrEqual(6);
    expect(
      REMOTE_OPPORTUNITIES.every(
        (item) => item.remote && item.workMode === 'Remote',
      ),
    ).toBe(true);

    expect(PAID_DESIGN_PROJECTS.length).toBeGreaterThanOrEqual(5);
    expect(
      PAID_DESIGN_PROJECTS.every(
        (item) => item.type === 'Paid Design Projects',
      ),
    ).toBe(true);
    expect(
      FREELANCE_OPPORTUNITIES.every(
        (item) => item.type === 'Freelance Opportunities',
      ),
    ).toBe(true);
    expect(
      FULL_TIME_POSITIONS.every((item) => item.type === 'Full-Time Positions'),
    ).toBe(true);
    expect(INTERNSHIPS.every((item) => item.type === 'Internships')).toBe(true);
    expect(
      DESIGN_COMMISSIONS.every((item) => item.type === 'Design Commissions'),
    ).toBe(true);

    expect(OPPORTUNITY_CITIES).toContain('Lagos');
    expect(OPPORTUNITY_CITIES).toContain('Paris');
    expect(OPPORTUNITY_CITIES).toContain('Mumbai');
    expect(OPPORTUNITY_CITIES).toContain('Cape Town');
    expect(OPPORTUNITY_SHORTCUTS).toHaveLength(OPPORTUNITY_TYPES.length + 1);
    expect(OPPORTUNITY_SHORTCUTS.at(-1)?.label).toBe('Remote Opportunities');
    expect(OPPORTUNITY_SHORTCUTS.at(-1)?.count).toBe(
      REMOTE_OPPORTUNITIES.length,
    );

    const studios = OPPORTUNITY_DIRECTORY.filter(
      (item) => item.organisationKind === 'Independent studio',
    );
    expect(studios).toHaveLength(5);
    expect(
      studios.every((item) => item.organisationHref.startsWith('/designers/')),
    ).toBe(true);
    expect(studios.map((item) => item.organisation)).toContain('Amara Okafor');

    for (const opportunity of OPPORTUNITY_DIRECTORY) {
      expect(opportunity.title.length).toBeGreaterThan(0);
      expect(opportunity.description.length).toBeGreaterThan(0);
      expect(opportunity.seekingFor.length).toBeGreaterThan(0);
      expect(opportunity.skills.length).toBeGreaterThanOrEqual(3);
      expect(opportunity.compensation.startsWith('Paid')).toBe(true);
      expect(OPPORTUNITY_WORK_MODES).toContain(opportunity.workMode);
      expect(opportunity.remote).toBe(opportunity.workMode === 'Remote');
      expect(['Open', 'Closing soon']).toContain(opportunity.status);
      expect(opportunity.isoDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(opportunity.closesIso > opportunity.isoDate).toBe(true);
      if (opportunity.organisationKind === 'Brand') {
        expect(opportunity.organisationHref).toBe(
          `/brands/${opportunity.organisationSlug}`,
        );
      } else {
        expect(opportunity.organisationHref).toBe(
          `/designers/${opportunity.organisationSlug}`,
        );
      }
    }

    const sample = OPPORTUNITY_DIRECTORY[0];
    expect(sample).toBeDefined();
    if (sample) {
      expect(getOpportunityBySlug(sample.slug.toUpperCase())?.slug).toBe(
        sample.slug,
      );
    }
    expect(getOpportunityBySlug('no-such-opportunity')).toBeNull();
  });

  it('filters and sorts opportunities across every dimension', () => {
    const defaultResults = filterAndSortOpportunities(
      OPPORTUNITY_DIRECTORY,
      DEFAULT_OPPORTUNITY_FILTERS,
    );
    expect(defaultResults).toHaveLength(OPPORTUNITY_DIRECTORY.length);
    expect(
      defaultResults
        .slice(0, FEATURED_OPPORTUNITIES.length)
        .every((item) => item.featured),
    ).toBe(true);
    expect(
      defaultResults
        .slice(FEATURED_OPPORTUNITIES.length)
        .some((item) => item.featured),
    ).toBe(false);

    const internships = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      type: 'Internships',
    });
    expect(internships).toHaveLength(INTERNSHIPS.length);
    expect(internships.every((item) => item.type === 'Internships')).toBe(true);

    const remote = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      workMode: 'Remote',
    });
    expect(remote).toHaveLength(REMOTE_OPPORTUNITIES.length);
    expect(remote.every((item) => item.workMode === 'Remote')).toBe(true);

    const remoteOnly = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      remoteOnly: true,
    });
    expect(remoteOnly.map((item) => item.slug).sort()).toEqual(
      remote.map((item) => item.slug).sort(),
    );

    const lagos = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      city: 'Lagos',
    });
    expect(lagos.length).toBeGreaterThan(0);
    expect(lagos.every((item) => item.city === 'Lagos')).toBe(true);

    const verified = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      verifiedOnly: true,
    });
    expect(verified.length).toBeGreaterThan(0);
    expect(verified.length).toBeLessThan(OPPORTUNITY_DIRECTORY.length);
    expect(verified.every((item) => item.verified)).toBe(true);

    const closingSoon = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      closingSoonOnly: true,
    });
    expect(closingSoon.length).toBeGreaterThan(0);
    expect(closingSoon.every((item) => item.status === 'Closing soon')).toBe(
      true,
    );

    const handloom = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      query: 'Handloom',
    });
    expect(handloom.length).toBeGreaterThan(0);
    expect(handloom.every((item) => matchesQuery(item, 'handloom'))).toBe(true);

    const combined = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      type: 'Internships',
      remoteOnly: true,
    });
    expect(combined.length).toBeGreaterThan(0);
    expect(
      combined.every((item) => item.type === 'Internships' && item.remote),
    ).toBe(true);

    const newest = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      sort: 'newest',
    });
    const dates = newest.map((item) => item.isoDate);
    expect(dates).toEqual([...dates].sort().reverse());

    const closing = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      sort: 'closing',
    });
    const closeDates = closing.map((item) => item.closesIso);
    expect(closeDates).toEqual([...closeDates].sort());

    const alphabetical = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      sort: 'title',
    });
    const titles = alphabetical.map((item) => item.title);
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));
  });

  it('renders the hero and nine sections in order', () => {
    let previousIndex = -1;
    for (const [id, heading] of SECTION_HEADINGS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      const headingEnd = html.indexOf('</h', index);
      expect(headingEnd, id).toBeGreaterThan(index);
      expect(html.slice(index, headingEnd)).toContain(heading);
      previousIndex = index;
    }
  });

  it('renders the hero introduction, stats and calls to action', () => {
    expect(html).toContain('opportunities-hero');
    expect(html).toContain('Open Collaboration Opportunities');
    expect(html).toContain('Where Designers Meet Their Next Opportunity.');
    expect(html).toContain('Search Opportunities');
    expect(html).toContain('href="#opportunity-search"');
    expect(html).toContain('See Featured Opportunities');
    expect(html).toContain('href="#featured-opportunities"');
    expect(html).toContain('Open opportunities');
    expect(html).toContain('Opportunity types');
    expect(html).toContain('Remote roles');

    const preview = FEATURED_OPPORTUNITIES[0];
    expect(preview).toBeDefined();
    if (preview) {
      expect(html).toContain(`href="/opportunities/${preview.slug}"`);
      expect(html).toContain(`Featured · ${preview.type}`);
    }
  });

  it('renders opportunity search, live count and type shortcuts', () => {
    const searchSlice = sliceSection(
      html,
      'opportunity-search-heading',
      'featured-opportunities-heading',
    );
    expect(searchSlice).toContain('id="opportunity-search"');
    expect(searchSlice).toContain('role="search"');
    expect(searchSlice).toContain('for="opportunity-search-input"');
    expect(searchSlice).toContain('id="opportunity-search-input"');
    expect(searchSlice).toContain('type="search"');
    expect(searchSlice).toContain(
      'placeholder="Search by title, skill, brand, city or work mode"',
    );
    expect(searchSlice).toContain(
      `${OPPORTUNITY_DIRECTORY.length}</span> of ${OPPORTUNITY_DIRECTORY.length} opportunities match your search`,
    );
    expect(searchSlice).toContain('Browse by opportunity type');

    for (const shortcut of OPPORTUNITY_SHORTCUTS) {
      expect(searchSlice).toContain(escapeHtml(shortcut.label));
      expect(searchSlice).toContain(escapeHtml(shortcut.description));
      expect(searchSlice).toContain(`href="${shortcut.href}"`);
      expect(searchSlice).toContain(`>${shortcut.count}</span>`);
    }
    expect(searchSlice).toContain(
      `href="${opportunityTypeHref('Internships')}"`,
    );
    expect(searchSlice).toContain(`href="${REMOTE_OPPORTUNITIES_HREF}"`);
  });

  it('renders featured opportunities as highlighted cards', () => {
    const featuredSlice = sliceSection(
      html,
      'featured-opportunities-heading',
      'paid-design-projects-heading',
    );
    expect(featuredSlice).toContain('opportunity-card');
    expect(featuredSlice).toContain('Browse All Opportunities');
    expect(featuredSlice).toContain('href="#all-opportunities"');

    for (const opportunity of FEATURED_OPPORTUNITIES) {
      expect(featuredSlice).toContain(
        `href="/opportunities/${opportunity.slug}"`,
      );
      expect(featuredSlice).toContain(`Featured · ${opportunity.type}`);
      expect(featuredSlice).toContain(escapeHtml(opportunity.title));
      expect(featuredSlice).toContain(escapeHtml(opportunity.organisation));
      expect(featuredSlice).toContain(escapeHtml(opportunity.description));
      expect(featuredSlice).toContain(escapeHtml(opportunity.seekingFor));
      expect(featuredSlice).toContain(escapeHtml(opportunity.compensation));
      expect(featuredSlice).toContain(escapeHtml(opportunity.commitment));
      expect(featuredSlice).toContain('View opportunity');
    }
  });

  it('renders every typed opportunity showcase with three cards and filtered links', () => {
    const showcases = [
      {
        headingId: 'paid-design-projects-heading',
        nextHeadingId: 'freelance-opportunities-heading',
        opportunities: PAID_DESIGN_PROJECTS,
        actionLabel: 'See All Paid Design Projects',
        actionHref: opportunityTypeHref('Paid Design Projects'),
      },
      {
        headingId: 'freelance-opportunities-heading',
        nextHeadingId: 'full-time-positions-heading',
        opportunities: FREELANCE_OPPORTUNITIES,
        actionLabel: 'See All Freelance Opportunities',
        actionHref: opportunityTypeHref('Freelance Opportunities'),
      },
      {
        headingId: 'full-time-positions-heading',
        nextHeadingId: 'internships-heading',
        opportunities: FULL_TIME_POSITIONS,
        actionLabel: 'See All Full-Time Positions',
        actionHref: opportunityTypeHref('Full-Time Positions'),
      },
      {
        headingId: 'internships-heading',
        nextHeadingId: 'design-commissions-heading',
        opportunities: INTERNSHIPS,
        actionLabel: 'See All Internships',
        actionHref: opportunityTypeHref('Internships'),
      },
      {
        headingId: 'design-commissions-heading',
        nextHeadingId: 'remote-opportunities-heading',
        opportunities: DESIGN_COMMISSIONS,
        actionLabel: 'See All Design Commissions',
        actionHref: opportunityTypeHref('Design Commissions'),
      },
    ] as const;

    for (const showcase of showcases) {
      const slice = sliceSection(
        html,
        showcase.headingId,
        showcase.nextHeadingId,
      );
      expect(slice).toContain(showcase.actionLabel);
      expect(slice).toContain(`href="${showcase.actionHref}"`);

      for (const opportunity of showcase.opportunities.slice(0, 3)) {
        expect(slice).toContain(escapeHtml(opportunity.title));
        expect(slice).toContain(escapeHtml(opportunity.type));
        expect(slice).toContain(escapeHtml(opportunity.organisation));
        expect(slice).toContain(escapeHtml(opportunity.seekingFor));
        expect(slice).toContain(`href="/opportunities/${opportunity.slug}"`);
        expect(slice).toContain('Looking for');
      }
    }
  });

  it('renders remote opportunities on the dark feature band', () => {
    const remoteSlice = sliceSection(
      html,
      'remote-opportunities-heading',
      'opportunity-filters-heading',
    );
    expect(remoteSlice).toContain('dark-feature');
    expect(remoteSlice).toContain('See All Remote Opportunities');
    expect(remoteSlice).toContain(`href="${REMOTE_OPPORTUNITIES_HREF}"`);

    for (const opportunity of REMOTE_OPPORTUNITIES.slice(0, 3)) {
      expect(remoteSlice).toContain(escapeHtml(opportunity.title));
      expect(remoteSlice).toContain(`${escapeHtml(opportunity.type)} · Remote`);
      expect(remoteSlice).toContain(escapeHtml(opportunity.organisation));
      expect(remoteSlice).toContain(escapeHtml(opportunity.location));
      expect(remoteSlice).toContain(escapeHtml(opportunity.seekingFor));
      expect(remoteSlice).toContain(escapeHtml(opportunity.compensation));
      expect(remoteSlice).toContain(
        `href="/opportunities/${opportunity.slug}"`,
      );
    }
  });

  it('renders filters, sorting, status and the full opportunity directory', () => {
    const filtersSlice = sliceSection(html, 'opportunity-filters-heading');
    expect(filtersSlice).toContain('id="opportunity-filters"');
    expect(filtersSlice).toContain('id="all-opportunities"');
    expect(filtersSlice).toContain('All Open Opportunities');

    expect(filtersSlice).toContain('for="opportunity-filter-type"');
    expect(filtersSlice).toContain('id="opportunity-filter-type"');
    expect(filtersSlice).toContain('All opportunity types');
    expect(filtersSlice).toContain('Paid Design Projects');
    expect(filtersSlice).toContain('Internships');

    expect(filtersSlice).toContain('for="opportunity-filter-mode"');
    expect(filtersSlice).toContain('id="opportunity-filter-mode"');
    expect(filtersSlice).toContain('All work modes');
    expect(filtersSlice).toContain('Remote');

    expect(filtersSlice).toContain('for="opportunity-filter-city"');
    expect(filtersSlice).toContain('id="opportunity-filter-city"');
    expect(filtersSlice).toContain('All cities');
    expect(filtersSlice).toContain('Lagos');

    expect(filtersSlice).toContain('for="opportunity-filter-sort"');
    expect(filtersSlice).toContain('id="opportunity-filter-sort"');
    expect(filtersSlice).toContain('Featured first');
    expect(filtersSlice).toContain('Newest first');
    expect(filtersSlice).toContain('Closing soonest');
    expect(filtersSlice).toContain('Title A–Z');

    expect(filtersSlice).toContain('Remote opportunities only');
    expect(filtersSlice).toContain('Closing soon only');
    expect(filtersSlice).toContain('Verified employers only');
    expect(filtersSlice).toContain('Reset filters');
    expect(filtersSlice).toContain('disabled=""');
    expect(filtersSlice).toContain(
      showing(OPPORTUNITY_DIRECTORY.length, OPPORTUNITY_DIRECTORY.length),
    );

    for (const opportunity of OPPORTUNITY_DIRECTORY) {
      expect(filtersSlice).toContain(escapeHtml(opportunity.title));
      expect(filtersSlice).toContain(escapeHtml(opportunity.organisation));
    }
  });

  it('applies search and filter parameters from the URL', () => {
    const filtered = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      type: 'Internships',
      remoteOnly: true,
    });
    const filteredHtml = renderAtPath(
      '/opportunities',
      '?type=Internships&remote=1',
    );
    expect(filteredHtml).toContain(
      showing(filtered.length, OPPORTUNITY_DIRECTORY.length),
    );

    const lagos = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      city: 'Lagos',
    });
    const lagosHtml = renderAtPath('/opportunities', '?city=Lagos');
    expect(lagosHtml).toContain(
      showing(lagos.length, OPPORTUNITY_DIRECTORY.length),
    );

    const sortedByName = filterAndSortOpportunities(OPPORTUNITY_DIRECTORY, {
      ...DEFAULT_OPPORTUNITY_FILTERS,
      sort: 'title',
    });
    const sortedHtml = renderAtPath('/opportunities', '?sort=title');
    expect(sortedHtml).toContain(
      showing(sortedByName.length, OPPORTUNITY_DIRECTORY.length),
    );
  });

  it('renders an empty state when no opportunities match', () => {
    const emptyHtml = renderAtPath('/opportunities', '?q=zzzz-no-match');
    expect(emptyHtml).toContain(showing(0, OPPORTUNITY_DIRECTORY.length));
    expect(emptyHtml).toContain('No opportunities match your search.');
    expect(emptyHtml).toContain(
      'Try a different keyword, opportunity type or work mode',
    );
    expect(emptyHtml).toContain('value="zzzz-no-match"');
    expect(emptyHtml).toContain('Reset filters');
  });

  it('routes /opportunities to the opportunities page', () => {
    const routeHtml = renderAtPath('/opportunities');
    expect(routeHtml).toContain('Where Designers Meet Their Next Opportunity.');
    expect(routeHtml).toContain('Opportunity Search');
    expect(routeHtml).toContain('Featured Opportunities');
    expect(routeHtml).toContain('Paid Design Projects');
    expect(routeHtml).toContain('Freelance Opportunities');
    expect(routeHtml).toContain('Full-Time Positions');
    expect(routeHtml).toContain('Internships');
    expect(routeHtml).toContain('Design Commissions');
    expect(routeHtml).toContain('Remote Opportunities');
    expect(routeHtml).toContain('Filters &amp; Sorting');
    expect(routeHtml).not.toContain(
      'Adorzia is a public home for fashion discovery',
    );
  });
});
