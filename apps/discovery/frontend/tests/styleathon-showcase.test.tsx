import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  ENTER_COMPETITION,
  FEATURED_CHALLENGES,
  FEATURED_PARTICIPANTS,
  FINALIST_SHOWCASE,
  PREVIOUS_EDITIONS,
  UPCOMING_CHALLENGES,
  VISIT_STYLEATHON,
  WINNER_PROFILES,
  WINNING_CREATIONS,
} from '../src/data/styleathonShowcase';
import { StyleathonShowcasePage } from '../src/pages/StyleathonShowcasePage';

const html = renderToStaticMarkup(<StyleathonShowcasePage />);

const SECTION_IDS = [
  'featured-challenges-heading',
  'upcoming-challenges-heading',
  'featured-participants-heading',
  'finalist-showcase-heading',
  'winning-creations-heading',
  'winner-profiles-heading',
  'previous-editions-heading',
  'visit-styleathon-heading',
  'enter-competition-heading',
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

describe('Styleathon Showcase data', () => {
  it('assembles complete showcase datasets', () => {
    expect(FEATURED_CHALLENGES).toHaveLength(3);
    expect(
      FEATURED_CHALLENGES.every(
        (challenge) =>
          challenge.href.startsWith('/') &&
          challenge.title.length > 0 &&
          challenge.brief.length > 0,
      ),
    ).toBe(true);

    expect(UPCOMING_CHALLENGES).toHaveLength(3);
    expect(
      UPCOMING_CHALLENGES.every(
        (challenge) =>
          challenge.status === 'Upcoming' &&
          challenge.href.startsWith('/') &&
          challenge.opens.length > 0 &&
          challenge.deadline.length > 0 &&
          challenge.prize.length > 0,
      ),
    ).toBe(true);

    expect(FEATURED_PARTICIPANTS).toHaveLength(6);
    expect(
      FEATURED_PARTICIPANTS.every(
        (participant) =>
          participant.profileHref === `/designers/${participant.slug}` &&
          participant.project.length > 0 &&
          participant.description.length > 0,
      ),
    ).toBe(true);

    expect(FINALIST_SHOWCASE).toHaveLength(6);
    expect(
      FINALIST_SHOWCASE.every(
        (finalist) =>
          finalist.profileHref === `/designers/${finalist.slug}` &&
          finalist.workHref.startsWith('/') &&
          finalist.workLabel.length > 0,
      ),
    ).toBe(true);

    expect(WINNING_CREATIONS).toHaveLength(4);
    expect(
      WINNING_CREATIONS.every(
        (creation) =>
          creation.href.startsWith('/collections/') &&
          creation.designerHref === `/designers/${creation.designerSlug}` &&
          creation.collectionHref ===
            `/collections/${creation.collectionSlug}` &&
          creation.passportId.length > 0 &&
          creation.citation.length > 0,
      ),
    ).toBe(true);

    expect(WINNER_PROFILES).toHaveLength(4);
    expect(
      WINNER_PROFILES.every(
        (winner) =>
          winner.profileHref === `/designers/${winner.designer.slug}` &&
          winner.quote.length > 0 &&
          winner.prize.length > 0,
      ),
    ).toBe(true);
    const withCollection = WINNER_PROFILES.filter(
      (winner) => winner.collectionHref,
    );
    expect(withCollection.length).toBeGreaterThan(0);
    expect(
      withCollection.every((winner) =>
        winner.collectionHref?.startsWith('/collections/'),
      ),
    ).toBe(true);

    expect(PREVIOUS_EDITIONS).toHaveLength(4);
    expect(PREVIOUS_EDITIONS.map((edition) => edition.year)).toEqual([
      '2025',
      '2024',
      '2023',
      '2022',
    ]);
    expect(
      PREVIOUS_EDITIONS.every(
        (edition) =>
          edition.href.startsWith('/') &&
          edition.challengeCount > 0 &&
          edition.winners.length > 0 &&
          edition.highlights.length > 0 &&
          edition.winners.every(
            (winner) => winner.href === `/designers/${winner.slug}`,
          ),
      ),
    ).toBe(true);

    expect(VISIT_STYLEATHON.primaryHref.startsWith('/')).toBe(true);
    expect(VISIT_STYLEATHON.secondaryHref.startsWith('/')).toBe(true);
    expect(VISIT_STYLEATHON.highlights).toHaveLength(4);
    expect(VISIT_STYLEATHON.stats).toHaveLength(4);
    expect(
      VISIT_STYLEATHON.stats.every(
        (stat) => stat.value.length > 0 && Number(stat.value) > 0,
      ),
    ).toBe(true);
    expect(
      VISIT_STYLEATHON.stats.find((stat) => stat.label === 'Editions')?.value,
    ).toBe('5');
    expect(
      VISIT_STYLEATHON.stats.find((stat) => stat.label === 'Winning creations')
        ?.value,
    ).toBe(String(WINNING_CREATIONS.length));

    expect(ENTER_COMPETITION.steps).toHaveLength(4);
    expect(ENTER_COMPETITION.checklist).toHaveLength(4);
    expect(ENTER_COMPETITION.primaryHref.startsWith('/')).toBe(true);
    expect(ENTER_COMPETITION.secondaryHref.startsWith('/')).toBe(true);
    expect(ENTER_COMPETITION.note.length).toBeGreaterThan(0);
  });
});

describe('Styleathon Showcase page', () => {
  it('renders all nine sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Featured Challenges',
      'Upcoming Challenges',
      'Featured Participants',
      'Finalist Showcase',
      'Winning Creations',
      'Winner Profiles',
      'Previous Editions',
      'Visit Styleathon',
      'Enter Competition',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders featured and upcoming challenges', () => {
    for (const challenge of FEATURED_CHALLENGES) {
      expect(html).toContain(escapeHtml(challenge.title));
      expect(html).toContain(escapeHtml(challenge.theme));
      expect(html).toContain(escapeHtml(challenge.status));
      expect(html).toContain(escapeHtml(challenge.summary));
      expect(html).toContain(escapeHtml(challenge.brief));
      expect(html).toContain(escapeHtml(challenge.deadline));
      expect(html).toContain(escapeHtml(challenge.prize));
      expect(html).toContain(escapeHtml(challenge.entries));
      expect(html).toContain(`href="${challenge.href}"`);
    }

    for (const challenge of UPCOMING_CHALLENGES) {
      expect(html).toContain(escapeHtml(challenge.title));
      expect(html).toContain(escapeHtml(challenge.theme));
      expect(html).toContain(escapeHtml(challenge.status));
      expect(html).toContain(escapeHtml(challenge.summary));
      expect(html).toContain(escapeHtml(challenge.description));
      expect(html).toContain(escapeHtml(challenge.opens));
      expect(html).toContain(escapeHtml(challenge.deadline));
      expect(html).toContain(escapeHtml(challenge.prize));
      expect(html).toContain(escapeHtml(challenge.entries));
      expect(html).toContain(`href="${challenge.href}"`);
    }
  });

  it('renders featured participants and the finalist showcase', () => {
    for (const participant of FEATURED_PARTICIPANTS) {
      expect(html).toContain(escapeHtml(participant.name));
      expect(html).toContain(escapeHtml(participant.specialisation));
      expect(html).toContain(escapeHtml(participant.city));
      expect(html).toContain(escapeHtml(participant.country));
      expect(html).toContain(escapeHtml(participant.challenge));
      expect(html).toContain(escapeHtml(participant.placement));
      expect(html).toContain(escapeHtml(participant.year));
      expect(html).toContain(escapeHtml(participant.project));
      expect(html).toContain(escapeHtml(participant.description));
      expect(html).toContain(`href="${participant.profileHref}"`);
    }

    for (const finalist of FINALIST_SHOWCASE) {
      expect(html).toContain(escapeHtml(finalist.name));
      expect(html).toContain(escapeHtml(finalist.specialisation));
      expect(html).toContain(escapeHtml(finalist.city));
      expect(html).toContain(escapeHtml(finalist.country));
      expect(html).toContain(escapeHtml(finalist.challenge));
      expect(html).toContain(escapeHtml(finalist.placement));
      expect(html).toContain(escapeHtml(finalist.year));
      expect(html).toContain(escapeHtml(finalist.project));
      expect(html).toContain(escapeHtml(finalist.description));
      expect(html).toContain(escapeHtml(finalist.workLabel));
      expect(html).toContain(`href="${finalist.profileHref}"`);
      expect(html).toContain(`href="${finalist.workHref}"`);
    }
  });

  it('renders winning creations and winner profiles', () => {
    for (const creation of WINNING_CREATIONS) {
      expect(html).toContain(escapeHtml(creation.name));
      expect(html).toContain(escapeHtml(creation.type));
      expect(html).toContain(escapeHtml(creation.description));
      expect(html).toContain(escapeHtml(creation.materials));
      expect(html).toContain(escapeHtml(creation.edition));
      expect(html).toContain(escapeHtml(creation.season));
      expect(html).toContain(escapeHtml(creation.passportId));
      expect(html).toContain(escapeHtml(creation.designerName));
      expect(html).toContain(escapeHtml(creation.collectionName));
      expect(html).toContain(escapeHtml(creation.challenge));
      expect(html).toContain(escapeHtml(creation.placement));
      expect(html).toContain(escapeHtml(creation.year));
      expect(html).toContain(escapeHtml(creation.project));
      expect(html).toContain(escapeHtml(creation.citation));
      expect(html).toContain(`href="${creation.href}"`);
    }

    for (const winner of WINNER_PROFILES) {
      expect(html).toContain(escapeHtml(winner.designer.name));
      expect(html).toContain(escapeHtml(winner.designer.specialisation));
      expect(html).toContain(escapeHtml(winner.designer.city));
      expect(html).toContain(escapeHtml(winner.designer.country));
      expect(html).toContain(escapeHtml(winner.placement));
      expect(html).toContain(escapeHtml(winner.competition));
      expect(html).toContain(escapeHtml(winner.challenge));
      expect(html).toContain(escapeHtml(winner.projectTitle));
      expect(html).toContain(escapeHtml(winner.quote));
      expect(html).toContain(escapeHtml(winner.description));
      expect(html).toContain(escapeHtml(winner.prize));
      expect(html).toContain(`href="${winner.profileHref}"`);
      if (winner.collectionHref && winner.collectionName) {
        expect(html).toContain(`href="${winner.collectionHref}"`);
        expect(html).toContain(escapeHtml(`Explore ${winner.collectionName}`));
      }
    }
  });

  it('renders previous editions, visit and enter competition sections', () => {
    for (const edition of PREVIOUS_EDITIONS) {
      expect(html).toContain(escapeHtml(edition.year));
      expect(html).toContain(escapeHtml(edition.season));
      expect(html).toContain(escapeHtml(edition.theme));
      expect(html).toContain(escapeHtml(edition.title));
      expect(html).toContain(escapeHtml(edition.description));
      expect(html).toContain(escapeHtml(edition.entries));
      expect(html).toContain(
        `${edition.challengeCount} ${
          edition.challengeCount === 1 ? 'challenge' : 'challenges'
        }`,
      );
      expect(html).toContain(`href="${edition.href}"`);
      for (const winner of edition.winners) {
        expect(html).toContain(escapeHtml(winner.name));
        expect(html).toContain(`href="${winner.href}"`);
      }
      for (const highlight of edition.highlights) {
        expect(html).toContain(escapeHtml(highlight));
      }
    }

    expect(html).toContain(escapeHtml(VISIT_STYLEATHON.eyebrow));
    expect(html).toContain(escapeHtml(VISIT_STYLEATHON.description));
    expect(html).toContain(`href="${VISIT_STYLEATHON.primaryHref}"`);
    expect(html).toContain(`href="${VISIT_STYLEATHON.secondaryHref}"`);
    for (const highlight of VISIT_STYLEATHON.highlights) {
      expect(html).toContain(escapeHtml(highlight));
    }
    for (const stat of VISIT_STYLEATHON.stats) {
      expect(html).toContain(escapeHtml(stat.label));
      expect(html).toContain(`>${escapeHtml(stat.value)}<`);
    }

    expect(html).toContain(escapeHtml(ENTER_COMPETITION.description));
    expect(html).toContain(escapeHtml(ENTER_COMPETITION.note));
    expect(html).toContain(`href="${ENTER_COMPETITION.primaryHref}"`);
    expect(html).toContain(`href="${ENTER_COMPETITION.secondaryHref}"`);
    for (const step of ENTER_COMPETITION.steps) {
      expect(html).toContain(escapeHtml(step.number));
      expect(html).toContain(escapeHtml(step.title));
      expect(html).toContain(escapeHtml(step.description));
    }
    for (const item of ENTER_COMPETITION.checklist) {
      expect(html).toContain(escapeHtml(item));
    }
  });

  it('routes Styleathon Showcase paths and keeps Spotlight and designer routes working', () => {
    for (const path of [
      '/spotlight/styleathon',
      '/spotlight/styleathon-showcase',
    ]) {
      const routeHtml = renderAtPath(path);
      expect(routeHtml).toContain('Featured Challenges');
      expect(routeHtml).toContain('Winning Creations');
      expect(routeHtml).toContain('Enter Competition');
    }

    const spotlightHtml = renderAtPath('/spotlight');
    expect(spotlightHtml).toContain(
      'Where Creative Excellence Takes Centre Stage.',
    );
    expect(spotlightHtml).toContain('href="/spotlight/styleathon"');

    const awardsHtml = renderAtPath('/spotlight/awards');
    expect(awardsHtml).toContain('Featured Awards');

    const profileHtml = renderAtPath('/designers/amara-okafor');
    expect(profileHtml).toContain('Public Designer Profile');
  });
});
