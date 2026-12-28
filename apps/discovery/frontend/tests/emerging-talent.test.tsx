import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { getDesignerProfile } from '../src/data/designerProfiles';
import {
  CREATIVE_PORTFOLIOS,
  DEBUT_COLLECTIONS,
  DEFAULT_EMERGING_TALENT_FILTERS,
  DESIGN_CONCEPTS,
  EMERGING_STORIES,
  EMERGING_TALENTS,
  FASHION_GRADUATES,
  FASHION_STUDENTS,
  FEATURED_EMERGING_DESIGNERS,
  INDEPENDENT_DESIGNERS,
  RISING_EMERGING_TALENT,
  STYLEATHON_DISCOVERIES,
  filterAndSortEmergingTalent,
} from '../src/data/emergingTalent';
import { EmergingTalentDirectorySection } from '../src/features/designers/components/emerging/EmergingTalentDirectory';
import { EmergingTalentPage } from '../src/pages/EmergingTalentPage';

const html = renderToStaticMarkup(<EmergingTalentPage />);

const SECTION_IDS = [
  'emerging-hero-heading',
  'featured-emerging-heading',
  'rising-talent-heading',
  'independent-designers-heading',
  'fashion-students-heading',
  'fashion-graduates-heading',
  'debut-collections-heading',
  'original-sketches-heading',
  'creative-portfolios-heading',
  'styleathon-discoveries-heading',
  'emerging-stories-heading',
  'emerging-directory-heading',
  'join-designer-heading',
];

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

function renderAtPath(pathname: string) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { location: { pathname, search: '' } },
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

describe('Emerging Talent page', () => {
  it('builds an emerging talent cohort across tracks', () => {
    expect(EMERGING_TALENTS.length).toBeGreaterThanOrEqual(9);
    expect(INDEPENDENT_DESIGNERS.every((t) => t.track === 'Independent')).toBe(
      true,
    );
    expect(FASHION_STUDENTS.every((t) => t.track === 'Student')).toBe(true);
    expect(FASHION_GRADUATES.every((t) => t.track === 'Graduate')).toBe(true);
    expect(FEATURED_EMERGING_DESIGNERS.length).toBeGreaterThan(0);
    expect(RISING_EMERGING_TALENT[0]?.name).toBe('Mina Park');
    expect(getDesignerProfile('imani-osei')?.name).toBe('Imani Osei');
    expect(getDesignerProfile('freya-lindqvist')?.name).toBe('Freya Lindqvist');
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
      'The Next Generation of Fashion Talent.',
      'Featured Emerging Designers',
      'Rising Fashion Talent',
      'Independent Designers',
      'Fashion Students',
      'Fashion Graduates',
      'Debut Collections',
      'Original Sketches &amp; Design Concepts',
      'Creative Portfolios',
      'Styleathon Discoveries',
      'Emerging Designer Stories',
      'Emerging Talent Directory',
      'Your Creativity Deserves Recognition.',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero and page introduction', () => {
    expect(html).toContain('Emerging Talent');
    expect(html).toContain('Explore the Directory');
    expect(html).toContain('href="#emerging-talent-directory"');
    expect(html).toContain('Join as Designer');
    expect(html).toContain('href="http://localhost:3001/join"');
    for (const label of [
      'Emerging talents',
      'Independent studios',
      'Fashion students',
      'New graduates',
    ]) {
      expect(html).toContain(label);
    }
  });

  it('renders featured, rising, independent, student and graduate showcases', () => {
    for (const talent of [
      ...FEATURED_EMERGING_DESIGNERS,
      ...RISING_EMERGING_TALENT,
      ...INDEPENDENT_DESIGNERS,
      ...FASHION_STUDENTS,
      ...FASHION_GRADUATES,
    ]) {
      expect(html).toContain(escapeHtml(talent.name));
      expect(html).toContain(`href="/designers/${talent.slug}"`);
    }

    for (const talent of FASHION_STUDENTS) {
      expect(html).toContain(escapeHtml(talent.affiliation));
    }
    for (const talent of FASHION_GRADUATES) {
      expect(html).toContain(escapeHtml(talent.affiliation));
    }
    expect(html).toContain('Rising #1');
    expect(html).toContain('Student');
    expect(html).toContain('Graduate');
  });

  it('renders debut collections, sketches, portfolios, Styleathon and stories', () => {
    for (const collection of DEBUT_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
      expect(html).toContain(escapeHtml(collection.designer));
    }
    for (const concept of DESIGN_CONCEPTS) {
      expect(html).toContain(escapeHtml(concept.title));
      expect(html).toContain(`href="/designs/${concept.slug}"`);
      expect(html).toContain(escapeHtml(concept.medium));
    }
    for (const talent of CREATIVE_PORTFOLIOS) {
      for (const piece of talent.portfolioHighlights) {
        expect(html).toContain(escapeHtml(piece));
      }
    }
    for (const entry of STYLEATHON_DISCOVERIES) {
      expect(html).toContain(escapeHtml(entry.challenge));
      expect(html).toContain(escapeHtml(entry.placement));
      expect(html).toContain(escapeHtml(entry.talent));
    }
    expect(html).toContain('href="/styleathon"');
    expect(html).toContain('href="/styleathon/challenges"');
    expect(html).toContain('Explore Styleathon');
    expect(html).toContain('Discover Challenges');

    for (const story of EMERGING_STORIES) {
      expect(html).toContain(escapeHtml(story.title));
      expect(html).toContain(`href="/editorial/${story.slug}"`);
    }
    expect(html).toContain('href="/editorial"');
  });

  it('renders the emerging talent directory with search, filters and sorting', () => {
    expect(html).toContain('id="emerging-talent-directory"');
    expect(html).toContain('id="emerging-talent-search"');
    expect(html).toContain(
      'placeholder="Search by name, specialisation, school or city"',
    );
    expect(html).toContain('id="emerging-talent-track"');
    expect(html).toContain('id="emerging-talent-specialisation"');
    expect(html).toContain('id="emerging-talent-location"');
    expect(html).toContain('id="emerging-talent-sort"');

    for (const label of [
      'All talent tracks',
      'Independent designers',
      'Fashion students',
      'Fashion graduates',
      'All specialisations',
      'All locations',
      'Featured first',
      'Rising first',
      'Name A–Z',
      'Newest first',
      'Reset filters',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(`of ${EMERGING_TALENTS.length} emerging talents`);
    for (const talent of EMERGING_TALENTS) {
      expect(html).toContain(`href="/designers/${talent.slug}"`);
    }
  });

  it('renders an empty state when nothing matches', () => {
    const emptyHtml = renderToStaticMarkup(
      <EmergingTalentDirectorySection
        filters={{
          ...DEFAULT_EMERGING_TALENT_FILTERS,
          query: 'no-such-talent',
        }}
        onChange={() => undefined}
        talents={[]}
        totalCount={EMERGING_TALENTS.length}
        onReset={() => undefined}
      />,
    );
    expect(emptyHtml).toContain('No emerging talent matches your search.');
    expect(emptyHtml).toContain(`Showing <span`);
  });

  it('renders the Join as Designer call to action', () => {
    expect(html).toContain('id="join-as-designer"');
    expect(html).toContain('href="/opportunities"');
    expect(html).toContain('Explore Opportunities');
  });

  it('routes /designers/emerging-talent and keeps profiles working', () => {
    const routeHtml = renderAtPath('/designers/emerging-talent');
    expect(routeHtml).toContain('The Next Generation of Fashion Talent.');
    expect(routeHtml).toContain('Featured Emerging Designers');
    expect(routeHtml).not.toContain('Public Designer Profile');

    const aliasHtml = renderAtPath('/designers/emerging');
    expect(aliasHtml).toContain('The Next Generation of Fashion Talent.');

    const legacyAliasHtml = renderAtPath('/emerging-talent');
    expect(legacyAliasHtml).toContain('The Next Generation of Fashion Talent.');

    const profileHtml = renderAtPath('/designers/amara-okafor');
    expect(profileHtml).toContain('Public Designer Profile');

    const talentProfileHtml = renderAtPath('/designers/imani-osei');
    expect(talentProfileHtml).toContain('Public Designer Profile');
    expect(talentProfileHtml).toContain('Imani Osei');
  });
});

describe('filterAndSortEmergingTalent', () => {
  it('starts with featured and rising emerging designers first', () => {
    const result = filterAndSortEmergingTalent(
      EMERGING_TALENTS,
      DEFAULT_EMERGING_TALENT_FILTERS,
    );
    expect(result).toHaveLength(EMERGING_TALENTS.length);
    expect(
      result
        .slice(0, FEATURED_EMERGING_DESIGNERS.length)
        .map((talent) => talent.slug)
        .sort(),
    ).toEqual(FEATURED_EMERGING_DESIGNERS.map((talent) => talent.slug).sort());
  });

  it('filters by track, specialisation, location and query', () => {
    const students = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      track: 'Student',
    });
    expect(students.map((talent) => talent.name).sort()).toEqual([
      'Imani Osei',
      'Luca Ferrante',
      'Priya Raman',
    ]);

    const textile = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      specialisation: 'Textile & Craft',
    });
    expect(textile.map((talent) => talent.name).sort()).toEqual([
      'Imani Osei',
      'Nia Adeyemi',
    ]);

    const lagos = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      location: 'Lagos',
    });
    expect(lagos.map((talent) => talent.name).sort()).toEqual([
      'Aisha Bello',
      'Nia Adeyemi',
    ]);

    const tailoring = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      query: 'tailoring',
    });
    expect(tailoring.map((talent) => talent.name).sort()).toEqual([
      'Elias Laurent',
      'Luca Ferrante',
    ]);

    expect(
      filterAndSortEmergingTalent(EMERGING_TALENTS, {
        ...DEFAULT_EMERGING_TALENT_FILTERS,
        query: 'no-such-talent',
      }),
    ).toEqual([]);
  });

  it('sorts by rising, name and newest', () => {
    const rising = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      sort: 'rising',
    });
    expect(rising[0]?.name).toBe('Mina Park');

    const byName = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      sort: 'name',
    });
    expect(byName[0]?.name).toBe('Aisha Bello');

    const newest = filterAndSortEmergingTalent(EMERGING_TALENTS, {
      ...DEFAULT_EMERGING_TALENT_FILTERS,
      sort: 'newest',
    });
    expect(newest[0]?.joinedYear).toBe(2026);
  });
});
