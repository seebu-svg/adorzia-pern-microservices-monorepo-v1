import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { STYLEATHON_STEPS } from '../src/data/landing';
import {
  COMPETITION_WINNERS,
  DESIGNER_OF_THE_MONTH,
  FEATURED_CREATIVE_ACHIEVEMENTS,
  FEATURED_STYLEATHON_CHALLENGES,
  INDUSTRY_RECOGNITION,
  OUTSTANDING_COLLECTIONS,
  RISING_STARS,
  SPOTLIGHT_EDITION,
  SPOTLIGHT_SPONSORS_PARTNERS,
  UPCOMING_FASHION_EVENTS,
  styleathonChallengesHref,
  styleathonHref,
} from '../src/data/spotlight';
import { SpotlightPage } from '../src/pages/SpotlightPage';

const html = renderToStaticMarkup(<SpotlightPage />);

const SECTION_IDS = [
  'spotlight-hero-heading',
  'designer-of-the-month-heading',
  'rising-stars-heading',
  'featured-creative-achievements-heading',
  'outstanding-collections-heading',
  'industry-recognition-heading',
  'featured-styleathon-challenges-heading',
  'competition-winners-heading',
  'upcoming-fashion-events-heading',
  'sponsors-and-partners-heading',
  'explore-styleathon-heading',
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

describe('Adorzia Spotlight data', () => {
  it('assembles the Spotlight edition and honouree datasets', () => {
    expect(SPOTLIGHT_EDITION.season).toBe('Season 05');
    expect(SPOTLIGHT_EDITION.year).toBe('2026');
    expect(DESIGNER_OF_THE_MONTH.designer.slug).toBe('amara-okafor');
    expect(DESIGNER_OF_THE_MONTH.profileHref).toBe('/designers/amara-okafor');
    expect(DESIGNER_OF_THE_MONTH.collectionHref).toBe(
      '/collections/velvet-noir',
    );
    expect(DESIGNER_OF_THE_MONTH.highlights.length).toBeGreaterThanOrEqual(3);
    expect(DESIGNER_OF_THE_MONTH.stats.length).toBeGreaterThanOrEqual(4);

    expect(RISING_STARS.length).toBeGreaterThanOrEqual(5);
    expect(RISING_STARS.map((star) => star.rank)).toEqual(
      RISING_STARS.map((_, index) => index + 1),
    );
    expect(RISING_STARS[0]?.name).toBe('Mina Park');

    expect(FEATURED_CREATIVE_ACHIEVEMENTS).toHaveLength(4);
    expect(OUTSTANDING_COLLECTIONS).toHaveLength(6);
    expect(INDUSTRY_RECOGNITION).toHaveLength(4);
    expect(FEATURED_STYLEATHON_CHALLENGES).toHaveLength(3);
    expect(COMPETITION_WINNERS).toHaveLength(4);
    expect(UPCOMING_FASHION_EVENTS).toHaveLength(4);
    expect(SPOTLIGHT_SPONSORS_PARTNERS).toHaveLength(6);

    expect(
      FEATURED_STYLEATHON_CHALLENGES.every(
        (challenge) => challenge.href === styleathonChallengesHref,
      ),
    ).toBe(true);
    expect(styleathonHref).toBe('/styleathon');
    expect(styleathonChallengesHref).toBe('/styleathon/challenges');
    expect(
      UPCOMING_FASHION_EVENTS.some((event) => event.href === styleathonHref),
    ).toBe(true);
  });
});

describe('Adorzia Spotlight page', () => {
  it('renders all eleven sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      escapeHtml(SPOTLIGHT_EDITION.title),
      'Designer of the Month',
      'Rising Stars',
      'Featured Creative Achievements',
      'Outstanding Collections',
      'Industry Recognition',
      'Featured Styleathon Challenges',
      'Competition Winners',
      'Upcoming Fashion Events',
      'Sponsors &amp; Partners',
      'Explore Styleathon',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the Spotlight hero and edition details', () => {
    expect(html).toContain('Adorzia Spotlight');
    expect(html).toContain(escapeHtml(SPOTLIGHT_EDITION.description));
    expect(html).toContain('Meet the Honourees');
    expect(html).toContain('href="#designer-of-the-month"');
    expect(html).toContain('href="/styleathon"');
    for (const pill of [
      SPOTLIGHT_EDITION.theme,
      `Showcase · ${SPOTLIGHT_EDITION.showcaseDate}`,
      SPOTLIGHT_EDITION.prizePool,
    ]) {
      expect(html).toContain(escapeHtml(pill));
    }
    for (const stat of [
      'Spotlight honourees',
      'Creative achievements',
      'Styleathon challenges',
      'Upcoming events',
    ]) {
      expect(html).toContain(stat);
    }
  });

  it('renders Designer of the Month and Rising Stars', () => {
    const honouree = DESIGNER_OF_THE_MONTH.designer;
    expect(html).toContain(escapeHtml(honouree.name));
    expect(html).toContain(escapeHtml(honouree.specialisation));
    expect(html).toContain(escapeHtml(DESIGNER_OF_THE_MONTH.citation));
    expect(html).toContain(escapeHtml(DESIGNER_OF_THE_MONTH.quote));
    expect(html).toContain(escapeHtml(DESIGNER_OF_THE_MONTH.spotlightNote));
    expect(html).toContain('View Designer Profile');
    expect(html).toContain(`href="${DESIGNER_OF_THE_MONTH.profileHref}"`);
    expect(html).toContain(`href="${DESIGNER_OF_THE_MONTH.collectionHref}"`);
    expect(html).toContain(`href="${DESIGNER_OF_THE_MONTH.editorialHref}"`);
    expect(html).toContain(
      escapeHtml(`Explore ${DESIGNER_OF_THE_MONTH.collection.name}`),
    );
    for (const highlight of DESIGNER_OF_THE_MONTH.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    for (const stat of DESIGNER_OF_THE_MONTH.stats) {
      expect(html).toContain(escapeHtml(stat.label));
    }

    expect(html).toContain('href="/designers/emerging-talent"');
    for (const star of RISING_STARS) {
      expect(html).toContain(escapeHtml(star.name));
      expect(html).toContain(escapeHtml(star.note));
      expect(html).toContain(`href="/designers/${star.slug}"`);
      expect(html).toContain(`Rising #${star.rank}`);
    }
  });

  it('renders creative achievements, outstanding collections and industry recognition', () => {
    for (const achievement of FEATURED_CREATIVE_ACHIEVEMENTS) {
      expect(html).toContain(escapeHtml(achievement.title));
      expect(html).toContain(escapeHtml(achievement.type));
      expect(html).toContain(escapeHtml(achievement.description));
      expect(html).toContain(escapeHtml(achievement.metric));
      expect(html).toContain(escapeHtml(achievement.designer));
      expect(html).toContain(`href="${achievement.href}"`);
    }
    expect(html).toContain('href="/editorial"');

    for (const collection of OUTSTANDING_COLLECTIONS) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(escapeHtml(collection.house));
      expect(html).toContain(escapeHtml(collection.honour));
      expect(html).toContain(escapeHtml(collection.citation));
      expect(html).toContain(escapeHtml(collection.description));
      expect(html).toContain(`href="${collection.href}"`);
    }
    expect(html).toContain('href="/collections"');
    expect(html).toContain('12 looks');

    for (const recognition of INDUSTRY_RECOGNITION) {
      expect(html).toContain(escapeHtml(recognition.organisation));
      expect(html).toContain(escapeHtml(recognition.programme));
      expect(html).toContain(escapeHtml(recognition.description));
      expect(html).toContain(escapeHtml(recognition.recipient));
      expect(html).toContain(escapeHtml(recognition.category));
      expect(html).toContain(escapeHtml(recognition.year));
      expect(html).toContain(`href="${recognition.recipientHref}"`);
    }
  });

  it('renders featured Styleathon challenges and competition winners', () => {
    for (const challenge of FEATURED_STYLEATHON_CHALLENGES) {
      expect(html).toContain(escapeHtml(challenge.title));
      expect(html).toContain(escapeHtml(challenge.theme));
      expect(html).toContain(escapeHtml(challenge.status));
      expect(html).toContain(escapeHtml(challenge.deadline));
      expect(html).toContain(escapeHtml(challenge.prize));
      expect(html).toContain(escapeHtml(challenge.summary));
      expect(html).toContain(escapeHtml(challenge.brief));
      expect(html).toContain(escapeHtml(challenge.entries));
    }
    expect(html).toContain('Browse All Challenges');
    expect(html).toContain('Discover Challenges');
    expect(html).toContain('href="/styleathon/challenges"');
    expect(html).toContain('href="/styleathon"');

    for (const winner of COMPETITION_WINNERS) {
      expect(html).toContain(escapeHtml(winner.placement));
      expect(html).toContain(escapeHtml(winner.competition));
      expect(html).toContain(escapeHtml(winner.challenge));
      expect(html).toContain(escapeHtml(winner.projectTitle));
      expect(html).toContain(escapeHtml(winner.designer));
      expect(html).toContain(escapeHtml(winner.description));
      expect(html).toContain(escapeHtml(winner.prize));
      expect(html).toContain(`href="${winner.href}"`);
    }
  });

  it('renders upcoming events, sponsors and partners, and Explore Styleathon', () => {
    for (const event of UPCOMING_FASHION_EVENTS) {
      expect(html).toContain(escapeHtml(event.title));
      expect(html).toContain(escapeHtml(event.type));
      expect(html).toContain(escapeHtml(event.dateLabel));
      expect(html).toContain(escapeHtml(event.venue));
      expect(html).toContain(escapeHtml(event.status));
      expect(html).toContain(escapeHtml(event.description));
      expect(html).toContain(escapeHtml(event.ctaLabel));
      expect(html).toContain(`href="${event.href}"`);
    }

    for (const partner of SPOTLIGHT_SPONSORS_PARTNERS) {
      expect(html).toContain(escapeHtml(partner.name));
      expect(html).toContain(escapeHtml(partner.tier));
      expect(html).toContain(escapeHtml(partner.type));
      expect(html).toContain(escapeHtml(partner.description));
      expect(html).toContain(escapeHtml(partner.contribution));
      expect(html).toContain(`href="${partner.href}"`);
    }
    expect(html).toContain('href="/partnerships"');
    expect(html).toContain('Become a Partner');

    for (const step of STYLEATHON_STEPS) {
      expect(html).toContain(escapeHtml(step.number));
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    expect(html).toContain('Explore Styleathon');
    expect(html).toContain('href="/styleathon"');
    expect(html).toContain('href="/styleathon/challenges"');
  });

  it('routes /spotlight and /spotlight/current to the Spotlight page', () => {
    for (const path of ['/spotlight', '/spotlight/current']) {
      const routeHtml = renderAtPath(path);
      expect(routeHtml).toContain(escapeHtml(SPOTLIGHT_EDITION.title));
      expect(routeHtml).toContain('Designer of the Month');
      expect(routeHtml).toContain('Explore Styleathon');
      expect(routeHtml).not.toContain('A platform for the next generation.');
    }

    const profileHtml = renderAtPath('/designers/amara-okafor');
    expect(profileHtml).toContain('Public Designer Profile');
  });
});
