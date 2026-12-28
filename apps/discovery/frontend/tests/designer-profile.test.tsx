import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  getDesignerProfile,
  getSimilarDesigners,
} from '../src/data/designerProfiles';
import { DesignerProfilePage } from '../src/pages/DesignerProfilePage';

const profile = getDesignerProfile('amara-okafor');
const html = renderToStaticMarkup(
  <DesignerProfilePage username="amara-okafor" />,
);

const SECTION_IDS = [
  'profile-hero-heading',
  'profile-bio-heading',
  'profile-specialisations-heading',
  'profile-portfolio-heading',
  'profile-collections-heading',
  'profile-credits-heading',
  'profile-passports-heading',
  'profile-brands-heading',
  'profile-collaborations-heading',
  'profile-timeline-heading',
  'profile-education-heading',
  'profile-awards-heading',
  'profile-styleathon-heading',
  'profile-stories-heading',
  'profile-films-heading',
  'profile-socials-heading',
  'follow-designer-heading',
  'profile-similar-heading',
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

describe('Public Designer Profile page', () => {
  it('builds a full profile for every directory designer', () => {
    expect(profile).not.toBeNull();
    expect(profile?.name).toBe('Amara Okafor');
    expect(profile?.bio.length).toBeGreaterThan(0);
    expect(profile?.portfolio).toHaveLength(4);
    expect(profile?.publishedCollections).toHaveLength(3);
    expect(profile?.credits.length).toBeGreaterThan(0);
    expect(profile?.passports.length).toBeGreaterThan(0);
    expect(profile?.brandsWorkedWith.length).toBeGreaterThan(0);
    expect(profile?.collaborations.length).toBeGreaterThan(0);
    expect(profile?.timeline.length).toBeGreaterThan(0);
    expect(profile?.education.length).toBeGreaterThan(0);
    expect(profile?.experience.length).toBeGreaterThan(0);
    expect(profile?.awards.length).toBeGreaterThan(0);
    expect(profile?.styleathon.length).toBeGreaterThan(0);
    expect(profile?.stories.length).toBeGreaterThan(0);
    expect(profile?.films.length).toBeGreaterThan(0);
    expect(profile?.socials.length).toBeGreaterThan(0);
    expect(getDesignerProfile('not-a-designer')).toBeNull();
  });

  it('renders all eighteen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Public Designer Profile',
      'Professional Biography',
      'Design Specialisations &amp; Signature Style',
      'Public Portfolio',
      'Published Collections',
      'Verified Design Credits',
      'Digital Design Passports',
      'Brands Worked With',
      'Brand × Designer Collaborations',
      'Creative Career Timeline',
      'Education &amp; Professional Experience',
      'Awards &amp; Achievements',
      'Styleathon Recognition',
      'Designer Stories &amp; Interviews',
      'Fashion Films',
      'Social Media &amp; Professional Links',
      'Follow Designer &amp; Request Collaboration',
      'Similar Designers',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero identity and actions', () => {
    expect(html).toContain('Amara Okafor');
    expect(html).toContain('Verified Designer');
    expect(html).toContain('Available for collaboration');
    expect(html).toContain('Follow Designer');
    expect(html).toContain('Request Collaboration');
    expect(html).toContain('href="#follow-designer"');
    expect(html).toContain('href="#collaboration-request"');
    expect(html).toContain('href="/designers"');
    expect(html).toContain('All Designers');
  });

  it('renders curated content from the profile data', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const piece of profile.portfolio) {
      expect(html).toContain(escapeHtml(piece.title));
      expect(html).toContain(`href="/designs/${piece.slug}"`);
    }
    for (const collection of profile.publishedCollections) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
    }
    for (const credit of profile.credits) {
      expect(html).toContain(credit.passportId);
      expect(html).toContain(`href="/design-passport/${credit.passportId}"`);
    }
    for (const passport of profile.passports) {
      expect(html).toContain(passport.id);
      expect(html).toContain(escapeHtml(passport.piece));
    }
    for (const brand of profile.brandsWorkedWith) {
      expect(html).toContain(escapeHtml(brand.name));
      expect(html).toContain(`href="/brands/${brand.slug}"`);
    }
    for (const collaboration of profile.collaborations) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
    }
    for (const entry of profile.timeline) {
      expect(html).toContain(escapeHtml(entry.title));
    }
    for (const item of profile.education) {
      expect(html).toContain(escapeHtml(item.qualification));
      expect(html).toContain(escapeHtml(item.institution));
    }
    for (const item of profile.experience) {
      expect(html).toContain(escapeHtml(item.role));
      expect(html).toContain(escapeHtml(item.company));
    }
    for (const award of profile.awards) {
      expect(html).toContain(escapeHtml(award.title));
    }
    for (const entry of profile.styleathon) {
      expect(html).toContain(escapeHtml(entry.challenge));
      expect(html).toContain(escapeHtml(entry.placement));
    }
    for (const story of profile.stories) {
      expect(html).toContain(`href="/editorial/${story.slug}"`);
    }
    for (const film of profile.films) {
      expect(html).toContain(escapeHtml(film.title));
      expect(html).toContain(escapeHtml(film.duration));
    }
    expect(html).toContain('href="/design-passport"');
    expect(html).toContain('href="/verify"');
    expect(html).toContain('href="/styleathon"');
    expect(html).toContain('href="/fashion-films"');
  });

  it('renders social links as safe external links', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const social of profile.socials) {
      expect(html).toContain(`href="${social.href}"`);
      expect(html).toContain(
        `aria-label="${social.label} (${social.handle}) (opens in a new tab)"`,
      );
    }
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noreferrer"');
  });

  it('renders follow and collaboration request controls', () => {
    expect(html).toContain('id="follow-designer"');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('id="collaboration-request"');
    expect(html).toContain('id="collab-name"');
    expect(html).toContain('id="collab-email"');
    expect(html).toContain('id="collab-brand"');
    expect(html).toContain('id="collab-type"');
    expect(html).toContain('id="collab-message"');
    expect(html).toContain('Send Collaboration Request');
    for (const option of [
      'Paid Design Projects',
      'Freelance Collaborations',
      'Design Commissions',
      'Career Opportunities',
      'Fashion Internships',
    ]) {
      expect(html).toContain(option);
    }
  });

  it('suggests similar designers excluding the current profile', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    const similar = getSimilarDesigners(profile);
    expect(similar).toHaveLength(3);
    expect(similar.every((designer) => designer.slug !== profile.slug)).toBe(
      true,
    );
    expect(similar.some((designer) => designer.slug === 'maison-lumiere')).toBe(
      true,
    );

    for (const designer of similar) {
      expect(html).toContain(`href="/designers/${designer.slug}"`);
    }
  });

  it('renders other directory profiles and handles unknown usernames', () => {
    const maisonHtml = renderToStaticMarkup(
      <DesignerProfilePage username="maison-lumiere" />,
    );
    expect(maisonHtml).toContain('Maison Lumière');
    expect(maisonHtml).toContain('Public Portfolio');

    const missingHtml = renderToStaticMarkup(
      <DesignerProfilePage username="unknown-designer" />,
    );
    expect(missingHtml).toContain('Profile Not Found');
    expect(missingHtml).toContain('unknown-designer');
    expect(missingHtml).toContain('Explore All Designers');
  });

  it('routes /designers/:username to the public profile page', () => {
    const routeHtml = renderAtPath('/designers/amara-okafor');
    expect(routeHtml).toContain('Public Designer Profile');
    expect(routeHtml).toContain('Professional Biography');
    expect(routeHtml).not.toContain('All Designers Directory');

    const emergingHtml = renderAtPath('/designers/emerging');
    expect(emergingHtml).not.toContain('Public Designer Profile');
  });
});
