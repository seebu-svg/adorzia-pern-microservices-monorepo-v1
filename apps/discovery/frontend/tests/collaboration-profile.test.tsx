import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  getCollaborationProfile,
  getRelatedCollaborations,
} from '../src/data/collaborationProfiles';
import { COLLABORATIONS } from '../src/data/collaborations';
import { getPassportProfile } from '../src/data/passportProfiles';
import { CollaborationProfilePage } from '../src/pages/CollaborationProfilePage';

const profile = getCollaborationProfile('vela-studio-amara-okafor');
const html = renderToStaticMarkup(
  <CollaborationProfilePage slug="vela-studio-amara-okafor" />,
);

const SECTION_IDS = [
  'collaboration-profile-hero-heading',
  'collaboration-campaign-heading',
  'collaboration-brand-heading',
  'collaboration-designer-heading',
  'collaboration-story-heading',
  'collaboration-brief-heading',
  'collaboration-responsibilities-heading',
  'collaboration-gallery-heading',
  'collaboration-contributors-heading',
  'collaboration-passports-heading',
  'collaboration-behind-scenes-heading',
  'collaboration-related-heading',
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

describe('Public Collaboration Detail page', () => {
  it('builds a full profile for every collaboration', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(profile.title).toBe('Vela Studio × Amara Okafor');
    expect(profile.brandIdentity.name).toBe('Vela Studio');
    expect(profile.brandIdentity.role).toBe('Brand');
    expect(profile.brandIdentity.label).toBe('Fashion House');
    expect(profile.brandIdentity.href).toBe('/brands/vela-studio');
    expect(profile.brandIdentity.isIndependent).toBe(false);
    expect(profile.brandIdentity.specialisation).toBe('Ready-to-Wear');
    expect(profile.brandIdentity.verified).toBe(true);
    expect(profile.designerIdentity.name).toBe('Amara Okafor');
    expect(profile.designerIdentity.role).toBe('Designer');
    expect(profile.designerIdentity.label).toBe('Designer');
    expect(profile.designerIdentity.href).toBe('/designers/amara-okafor');
    expect(profile.designerIdentity.specialisation).toBe('Couture');
    expect(profile.designerIdentity.verified).toBe(true);

    expect(profile.collectionHref).toBe('/collections/archival-study');
    expect(profile.campaign.shots).toHaveLength(4);
    expect(profile.campaign.photographer).toBeTruthy();
    expect(profile.campaign.stylist).toBeTruthy();
    expect(profile.campaign.location).toBeTruthy();
    expect(profile.story.paragraphs).toHaveLength(3);
    expect(profile.story.quote).toBeTruthy();
    expect(profile.brief.objectives).toHaveLength(3);
    expect(profile.brief.facts).toHaveLength(6);
    expect(profile.brief.keywords.length).toBeGreaterThanOrEqual(4);
    expect(profile.responsibilities).toHaveLength(2);
    for (const responsibility of profile.responsibilities) {
      expect(responsibility.items).toHaveLength(3);
    }
    expect(profile.gallery).toHaveLength(6);
    expect(
      profile.gallery.every(
        (item) => item.href === '/collections/archival-study',
      ),
    ).toBe(true);
    expect(profile.gallery.every((item) => item.passportId !== null)).toBe(
      true,
    );
    expect(profile.credits.length).toBeGreaterThanOrEqual(4);
    expect(profile.contributors).toHaveLength(4);
    expect(profile.passports).toHaveLength(3);
    expect(profile.behindScenes).toHaveLength(3);
    expect(profile.related).toHaveLength(3);
    expect(profile.related.every((item) => item.slug !== profile.slug)).toBe(
      true,
    );
    expect(profile.related.map((item) => item.slug)).toEqual(
      getRelatedCollaborations(profile).map((item) => item.slug),
    );
    expect(profile.shareUrl).toBe(
      'https://adorzia.com/collaborations/vela-studio-amara-okafor',
    );
    expect(getPassportProfile(profile.passports[0]?.id ?? '')).not.toBeNull();
    expect(getCollaborationProfile(' VELA-STUDIO-AMARA-OKAFOR ')?.slug).toBe(
      'vela-studio-amara-okafor',
    );
    expect(getCollaborationProfile('not-a-collaboration')).toBeNull();

    for (const collaboration of COLLABORATIONS) {
      const built = getCollaborationProfile(collaboration.slug);
      expect(built, collaboration.slug).not.toBeNull();
      if (!built) continue;

      expect(built.brandIdentity.name, collaboration.slug).toBe(
        collaboration.brand.name,
      );
      expect(built.brandIdentity.href, collaboration.slug).toBe(
        collaboration.brand.href,
      );
      expect(built.designerIdentity.name, collaboration.slug).toBe(
        collaboration.designer.name,
      );
      expect(built.designerIdentity.href, collaboration.slug).toBe(
        collaboration.designer.href,
      );
      expect(built.campaign.shots.length, collaboration.slug).toBe(4);
      expect(built.story.paragraphs.length, collaboration.slug).toBe(3);
      expect(built.brief.objectives.length, collaboration.slug).toBe(3);
      expect(built.brief.facts.length, collaboration.slug).toBe(6);
      expect(built.responsibilities.length, collaboration.slug).toBe(2);
      expect(built.gallery.length, collaboration.slug).toBeGreaterThan(0);
      expect(built.credits.length, collaboration.slug).toBeGreaterThanOrEqual(
        4,
      );
      expect(built.contributors.length, collaboration.slug).toBe(4);
      expect(built.passports.length, collaboration.slug).toBeGreaterThan(0);
      for (const passport of built.passports) {
        expect(passport.id, collaboration.slug).toMatch(/^ADZ-\d{4}-\d+$/);
      }
      expect(built.behindScenes.length, collaboration.slug).toBe(3);
      expect(built.related.length, collaboration.slug).toBe(3);
    }

    const features = getCollaborationProfile('studio-kestrel-mina-park');
    expect(features).not.toBeNull();
    if (!features) return;
    expect(features.collectionHref).toBeNull();
    expect(features.gallery.every((item) => item.href === null)).toBe(true);
    expect(features.gallery.every((item) => item.passportId === null)).toBe(
      true,
    );
    expect(features.gallery).toHaveLength(6);
    expect(
      features.credits.some(
        (credit) => credit.role === 'Pattern & Construction',
      ),
    ).toBe(true);
    expect(getPassportProfile(features.passports[0]?.id ?? '')).not.toBeNull();
  });

  it('renders all eleven sections plus the hero in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Collaboration Detail',
      'Vela Studio × Amara Okafor',
      'Campaign Photography',
      'Brand Identity',
      'Designer Identity',
      'Collaboration Story',
      'Creative Brief Overview',
      'Creative Responsibilities',
      'Collection Gallery',
      'Contributor Credits',
      'Digital Design Passports',
      'Behind the Scenes',
      'Related Collaborations',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero identity, badges and actions', () => {
    expect(html).toContain('Vela Studio × Amara Okafor');
    expect(html).toContain('Brand × Designer · Spring / Summer 2026 · 2026');
    expect(html).toContain('Verified Collaboration');
    expect(html).toContain('Featured collaboration');
    expect(html).toContain('View Collection Gallery');
    expect(html).toContain('href="#collaboration-gallery"');
    expect(html).toContain('Read the Story');
    expect(html).toContain('href="#collaboration-story"');
    expect(html).toContain('All Collaborations');
    expect(html).toContain('href="/collaborations"');
    for (const label of [
      'Pieces',
      'Campaign shots',
      'Contributors',
      'Design passports',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain(escapeHtml(profile?.description ?? ''));
  });

  it('renders campaign photography with credits and shots', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain('id="collaboration-campaign"');
    expect(html).toContain(escapeHtml(profile.campaign.summary));
    expect(html).toContain(escapeHtml(profile.campaign.theme));
    expect(html).toContain(escapeHtml(profile.campaign.photographer));
    expect(html).toContain(escapeHtml(profile.campaign.stylist));
    expect(html).toContain(escapeHtml(profile.campaign.location));
    for (const shot of profile.campaign.shots) {
      expect(html).toContain(`Shot ${shot.number}`);
      expect(html).toContain(escapeHtml(shot.title));
      expect(html).toContain(escapeHtml(shot.caption));
      expect(html).toContain(escapeHtml(shot.format));
    }
  });

  it('renders brand and designer identities with profile links', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const identity of [profile.brandIdentity, profile.designerIdentity]) {
      expect(html).toContain(escapeHtml(identity.tagline));
      expect(html).toContain(escapeHtml(identity.bio));
      expect(html).toContain(escapeHtml(identity.specialisation));
      expect(html).toContain(escapeHtml(identity.city));
      expect(html).toContain(`href="${identity.href}"`);
    }
    expect(html).toContain('Fashion House');
    expect(html).toContain('View brand profile');
    expect(html).toContain('View designer profile');
    expect(html).toContain('href="/brands"');
    expect(html).toContain('Explore Brands');
    expect(html).toContain('href="/designers"');
    expect(html).toContain('Explore Designers');
    expect(html).toContain('velastudio.com');
  });

  it('renders the story, creative brief and creative responsibilities', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const paragraph of profile.story.paragraphs) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    expect(html).toContain(escapeHtml(profile.story.quote));

    expect(html).toContain(escapeHtml(profile.brief.summary));
    for (const objective of profile.brief.objectives) {
      expect(html).toContain(escapeHtml(objective));
    }
    for (const fact of profile.brief.facts) {
      expect(html).toContain(escapeHtml(fact.label));
      expect(html).toContain(escapeHtml(fact.value));
    }
    for (const keyword of profile.brief.keywords) {
      expect(html).toContain(escapeHtml(keyword));
    }

    for (const responsibility of profile.responsibilities) {
      expect(html).toContain(escapeHtml(responsibility.role));
      expect(html).toContain(escapeHtml(responsibility.name));
      expect(html).toContain(`href="${responsibility.href}"`);
      for (const item of responsibility.items) {
        expect(html).toContain(escapeHtml(item));
      }
    }
  });

  it('renders the collection gallery and contributor credits', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    expect(html).toContain('id="collaboration-gallery"');
    expect(html).toContain('Explore Archival Study');
    expect(html).toContain('href="/collections/archival-study"');
    for (const item of profile.gallery) {
      expect(html).toContain(`Look ${item.number}`);
      expect(html).toContain(escapeHtml(item.title));
      expect(html).toContain(escapeHtml(item.description));
      expect(html).toContain(escapeHtml(item.material));
      expect(html).toContain('View in collection');
      if (item.passportId) {
        expect(html).toContain(`href="/design-passport/${item.passportId}"`);
      }
    }

    expect(html).toContain('id="collaboration-contributors"');
    for (const credit of profile.credits) {
      expect(html).toContain(escapeHtml(credit.role));
      expect(html).toContain(escapeHtml(credit.name));
      expect(html).toContain(escapeHtml(credit.note));
      expect(html).toContain(`href="${credit.href}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
      expect(html).toContain(escapeHtml(contributor.craft));
    }
  });

  it('renders digital design passports, behind the scenes and related collaborations', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const passport of profile.passports) {
      expect(html).toContain(escapeHtml(passport.piece));
      expect(html).toContain(escapeHtml(passport.collection));
      expect(html).toContain(escapeHtml(passport.issued));
      expect(html).toContain(escapeHtml(passport.status));
      expect(html).toContain(`href="/design-passport/${passport.id}"`);
    }
    expect(html).toContain('Verify this Design');
    expect(html).toContain('Verify a Design');
    expect(html).toContain('href="/design-passport"');
    expect(html).toContain('href="/verify"');
    expect(html).toContain('passport-card');
    expect(html).toContain('passport-stamp');

    for (const entry of profile.behindScenes) {
      expect(html).toContain(escapeHtml(entry.title));
      expect(html).toContain(escapeHtml(entry.stage));
      expect(html).toContain(escapeHtml(entry.description));
      expect(html).toContain(escapeHtml(entry.medium));
    }

    for (const related of profile.related) {
      expect(html).toContain(escapeHtml(related.title));
      expect(html).toContain(escapeHtml(related.description));
      expect(html).toContain(escapeHtml(related.outcome));
      expect(html).toContain(`href="/collaborations/${related.slug}"`);
    }
    expect(html).toContain('View collaboration');
    expect(html).toContain('Explore All Collaborations');
  });

  it('renders independent partnerships with both independent studios credited', () => {
    const independent = getCollaborationProfile('thabo-nkosi-clara-bennett');
    expect(independent).not.toBeNull();
    if (!independent) return;

    expect(independent.brandIdentity.label).toBe('Independent Studio');
    expect(independent.brandIdentity.role).toBe('Independent designer');
    expect(independent.brandIdentity.isIndependent).toBe(true);
    expect(independent.brandIdentity.href).toBe('/designers/thabo-nkosi');
    expect(independent.designerIdentity.role).toBe('Independent designer');
    expect(independent.designerIdentity.href).toBe('/designers/clara-bennett');
    expect(independent.responsibilities[0]?.role).toBe('Independent Studio');
    expect(independent.credits[0]?.role).toBe('Independent Studio');

    const independentHtml = renderToStaticMarkup(
      <CollaborationProfilePage slug="thabo-nkosi-clara-bennett" />,
    );
    expect(independentHtml).toContain('Independent Partnership');
    expect(independentHtml).toContain('Independent Studio');
    expect(independentHtml).toContain('View studio profile');
    expect(independentHtml).toContain('href="/designers/thabo-nkosi"');
    expect(independentHtml).toContain('href="/designers/clara-bennett"');
    expect(independentHtml).not.toContain('Fashion House');
  });

  it('labels emerging talent partnerships and unlinked collections', () => {
    const emerging = getCollaborationProfile('studio-kestrel-mina-park');
    expect(emerging).not.toBeNull();
    if (!emerging) return;

    expect(emerging.kind).toBe('Emerging Talent Partnership');
    expect(emerging.designerIdentity.role).toBe('Emerging talent');
    expect(emerging.designerIdentity.label).toBe('Emerging Talent');
    expect(emerging.designerIdentity.href).toBe('/designers/mina-park');
    expect(emerging.responsibilities[1]?.role).toBe('Emerging Talent');
    expect(emerging.credits[1]?.role).toBe('Emerging Talent');
    expect(emerging.collectionHref).toBeNull();

    const emergingHtml = renderToStaticMarkup(
      <CollaborationProfilePage slug="studio-kestrel-mina-park" />,
    );
    expect(emergingHtml).toContain('Emerging Talent');
    expect(emergingHtml).toContain('Emerging talent');
    expect(emergingHtml).toContain('Explore Collections');
    expect(emergingHtml).toContain('href="/collections"');
    for (const item of emerging.gallery) {
      expect(emergingHtml).toContain(escapeHtml(item.title));
    }
  });

  it('renders an explicit not-found state for unknown slugs', () => {
    const missingHtml = renderToStaticMarkup(
      <CollaborationProfilePage slug="unknown-collaboration" />,
    );
    expect(missingHtml).toContain('Collaboration Not Found');
    expect(missingHtml).toContain('unknown-collaboration');
    expect(missingHtml).toContain('Explore All Collaborations');
    expect(missingHtml).toContain('Back to Home');
    expect(missingHtml).toContain('href="/collaborations"');
    expect(missingHtml).toContain('href="/"');
  });

  it('routes /collaborations/:slug to the collaboration detail page', () => {
    const routeHtml = renderAtPath('/collaborations/vela-studio-amara-okafor');
    expect(routeHtml).toContain('Collaboration Detail');
    expect(routeHtml).toContain('Campaign Photography');
    expect(routeHtml).toContain('Creative Brief Overview');
    expect(routeHtml).toContain('Collection Gallery');
    expect(routeHtml).toContain('Contributor Credits');
    expect(routeHtml).toContain('Digital Design Passports');
    expect(routeHtml).toContain('Behind the Scenes');
    expect(routeHtml).toContain('Related Collaborations');
    expect(routeHtml).not.toContain('Where Creative Visions Meet.');

    const missingHtml = renderAtPath('/collaborations/unknown-collaboration');
    expect(missingHtml).toContain('Collaboration Not Found');

    const homepageHtml = renderAtPath('/collaborations');
    expect(homepageHtml).toContain('Where Creative Visions Meet.');
    expect(homepageHtml).not.toContain('Collaboration Detail');

    const featuredHtml = renderAtPath('/collaborations/featured');
    expect(featuredHtml).toContain('Where Creative Visions Meet.');
    expect(featuredHtml).not.toContain('Collaboration Detail');
  });
});
