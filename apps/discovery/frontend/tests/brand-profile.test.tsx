import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { getBrandProfile, getSimilarBrands } from '../src/data/brandProfiles';
import { BRAND_DIRECTORY } from '../src/data/brands';
import { BrandProfilePage } from '../src/pages/BrandProfilePage';

const profile = getBrandProfile('vela-studio');
const html = renderToStaticMarkup(<BrandProfilePage slug="vela-studio" />);

const SECTION_IDS = [
  'brand-profile-hero-heading',
  'brand-overview-heading',
  'brand-story-heading',
  'brand-creative-director-heading',
  'brand-team-heading',
  'brand-previous-designers-heading',
  'brand-latest-collections-heading',
  'brand-archive-heading',
  'brand-collaborations-heading',
  'brand-contributors-heading',
  'brand-passports-heading',
  'brand-opportunities-heading',
  'brand-editorial-heading',
  'brand-films-heading',
  'brand-contact-heading',
  'follow-brand-heading',
  'brand-similar-heading',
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

describe('Public Brand Profile page', () => {
  it('builds a full profile for every directory brand', () => {
    expect(profile).not.toBeNull();
    expect(profile?.name).toBe('Vela Studio');
    expect(profile?.overview).toHaveLength(3);
    expect(profile?.verification.checks).toHaveLength(4);
    expect(profile?.story).toHaveLength(2);
    expect(profile?.pillars).toHaveLength(4);
    expect(profile?.creativeDirector.name).toBe('Amara Okafor');
    expect(profile?.team).toHaveLength(4);
    expect(profile?.previousDesigners).toHaveLength(3);
    expect(profile?.latestCollections).toHaveLength(3);
    expect(profile?.archive).toHaveLength(4);
    expect(profile?.collaborations).toHaveLength(3);
    expect(profile?.contributors).toHaveLength(4);
    expect(profile?.passports).toHaveLength(3);
    expect(profile?.opportunities).toHaveLength(3);
    expect(profile?.editorial).toHaveLength(3);
    expect(profile?.films).toHaveLength(2);
    expect(profile?.socials).toHaveLength(5);
    expect(profile?.website).toBe('https://velastudio.com');

    for (const brand of BRAND_DIRECTORY) {
      const built = getBrandProfile(brand.slug);
      expect(built, brand.slug).not.toBeNull();
      expect(built?.overview.length, brand.slug).toBeGreaterThan(0);
      expect(built?.creativeDirector.name, brand.slug).toBeTruthy();
      expect(built?.team.length, brand.slug).toBeGreaterThan(0);
      expect(built?.previousDesigners.length, brand.slug).toBeGreaterThan(0);
      expect(built?.latestCollections.length, brand.slug).toBeGreaterThan(0);
      expect(built?.archive.length, brand.slug).toBeGreaterThan(0);
      expect(built?.collaborations.length, brand.slug).toBeGreaterThan(0);
      expect(built?.contributors.length, brand.slug).toBeGreaterThan(0);
      expect(built?.passports.length, brand.slug).toBeGreaterThan(0);
      expect(built?.opportunities.length, brand.slug).toBeGreaterThan(0);
      expect(built?.editorial.length, brand.slug).toBeGreaterThan(0);
      expect(built?.films.length, brand.slug).toBeGreaterThan(0);
      expect(built?.socials.length, brand.slug).toBeGreaterThan(0);
    }

    expect(getBrandProfile('not-a-brand')).toBeNull();
  });

  it('renders all seventeen sections in order', () => {
    let previousIndex = -1;
    for (const id of SECTION_IDS) {
      const index = html.indexOf(`id="${id}"`);
      expect(index, id).toBeGreaterThan(-1);
      expect(index, id).toBeGreaterThan(previousIndex);
      previousIndex = index;
    }

    for (const heading of [
      'Public Brand Profile',
      'Brand Overview &amp; Verification',
      'Brand Story &amp; Creative Philosophy',
      'Creative Director',
      'Current Design Team',
      'Previous Designers &amp; Creative Credits',
      'Latest Collections',
      'Collection Archive',
      'Brand × Designer Collaborations',
      'Creative Contributors',
      'Digital Design Passports',
      'Open Collaboration Opportunities',
      'Editorial Features &amp; Interviews',
      'Fashion Films &amp; Behind the Scenes',
      'Social Media &amp; Contact Information',
      'Follow Brand &amp; Visit Official Website',
      'Similar Fashion Brands',
    ]) {
      expect(html).toContain(heading);
    }
  });

  it('renders the hero identity and actions', () => {
    expect(html).toContain('Vela Studio');
    expect(html).toContain('Verified Brand');
    expect(html).toContain('Seeking designers');
    expect(html).toContain('Established house');
    expect(html).toContain('Since 2012');
    expect(html).toContain('Follow Brand');
    expect(html).toContain('Visit Official Website');
    expect(html).toContain('href="#follow-brand"');
    expect(html).toContain('href="https://velastudio.com"');
    expect(html).toContain('href="/brands"');
    expect(html).toContain('All Brands');
  });

  it('renders curated content from the profile data', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    for (const paragraph of profile.overview) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    for (const paragraph of profile.story) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    expect(html).toContain(escapeHtml(profile.philosophyQuote));
    for (const pillar of profile.pillars) {
      expect(html).toContain(escapeHtml(pillar.label));
      expect(html).toContain(escapeHtml(pillar.value));
    }

    const director = profile.creativeDirector;
    expect(html).toContain(escapeHtml(director.name));
    expect(html).toContain(escapeHtml(director.bio));
    expect(html).toContain(`href="/designers/${director.slug}"`);

    for (const member of profile.team) {
      expect(html).toContain(escapeHtml(member.name));
      expect(html).toContain(escapeHtml(member.role));
      expect(html).toContain(escapeHtml(member.focus));
      expect(html).toContain(`href="/designers/${member.slug}"`);
    }
    for (const designer of profile.previousDesigners) {
      expect(html).toContain(escapeHtml(designer.name));
      expect(html).toContain(escapeHtml(designer.role));
      expect(html).toContain(escapeHtml(designer.credit));
      expect(html).toContain(designer.passportId);
      expect(html).toContain(`href="/design-passport/${designer.passportId}"`);
      expect(html).toContain(`href="/designers/${designer.slug}"`);
    }
    for (const collection of profile.latestCollections) {
      expect(html).toContain(escapeHtml(collection.name));
      expect(html).toContain(`href="/collections/${collection.slug}"`);
    }
    for (const entry of profile.archive) {
      expect(html).toContain(escapeHtml(entry.name));
      expect(html).toContain(`href="/collections/${entry.slug}"`);
    }
    for (const collaboration of profile.collaborations) {
      expect(html).toContain(escapeHtml(collaboration.title));
      expect(html).toContain(`href="/collaborations/${collaboration.slug}"`);
    }
    for (const contributor of profile.contributors) {
      expect(html).toContain(escapeHtml(contributor.name));
      expect(html).toContain(escapeHtml(contributor.role));
    }
    for (const passport of profile.passports) {
      expect(html).toContain(passport.id);
      expect(html).toContain(escapeHtml(passport.piece));
      expect(html).toContain(`href="/design-passport/${passport.id}"`);
    }
    for (const opportunity of profile.opportunities) {
      expect(html).toContain(escapeHtml(opportunity.title));
      expect(html).toContain(escapeHtml(opportunity.brief));
      expect(html).toContain(`href="/opportunities/${opportunity.slug}"`);
    }
    for (const entry of profile.editorial) {
      expect(html).toContain(escapeHtml(entry.title));
      expect(html).toContain(`href="/editorial/${entry.slug}"`);
    }
    for (const film of profile.films) {
      expect(html).toContain(escapeHtml(film.title));
      expect(html).toContain(escapeHtml(film.duration));
    }

    expect(html).toContain('href="/how-it-works"');
    expect(html).toContain('href="/collections"');
    expect(html).toContain('href="/collaborations"');
    expect(html).toContain('href="/opportunities"');
    expect(html).toContain('href="/editorial"');
    expect(html).toContain('href="/fashion-films"');
    expect(html).toContain('href="/design-passport"');
    expect(html).toContain('href="/verify"');
  });

  it('renders social links as safe external links and contact details', () => {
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
    expect(html).toContain(`href="mailto:${profile.contact.email}"`);
    expect(html).toContain(`href="mailto:${profile.contact.pressEmail}"`);
    expect(html).toContain('href="tel:+15550142200"');
    expect(html).toContain(escapeHtml(profile.contact.headquarters));
    expect(html).toContain(escapeHtml(profile.contact.hours));
  });

  it('renders follow and official website controls', () => {
    expect(html).toContain('id="follow-brand"');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain('Follow Brand');
    expect(html).toContain('Visit Official Website');
    expect(html).toContain('15,240 followers');
    expect(html).toContain('id="brand-contact"');
  });

  it('suggests similar fashion brands excluding the current brand', () => {
    expect(profile).not.toBeNull();
    if (!profile) return;

    const similar = getSimilarBrands(profile);
    expect(similar).toHaveLength(3);
    expect(similar.every((brand) => brand.slug !== profile.slug)).toBe(true);
    expect(similar.some((brand) => brand.slug === 'kaya-label')).toBe(true);
    expect(similar.some((brand) => brand.slug === 'lumen-objects')).toBe(true);
    expect(similar.some((brand) => brand.slug === 'maison-lumiere')).toBe(true);

    for (const brand of similar) {
      expect(html).toContain(`href="/brands/${brand.slug}"`);
    }
  });

  it('renders other brand profiles including unverified labels and handles unknown slugs', () => {
    const kayaHtml = renderToStaticMarkup(
      <BrandProfilePage slug="kaya-label" />,
    );
    expect(kayaHtml).toContain('Kaya Label');
    expect(kayaHtml).toContain('Public Brand Profile');
    expect(kayaHtml).toContain('Verification in progress');
    expect(kayaHtml).toContain('Pending review');
    expect(kayaHtml).toContain('Awaiting review');
    expect(kayaHtml).toContain('Emerging brand');
    expect(kayaHtml).not.toContain('Verified Brand');

    const missingHtml = renderToStaticMarkup(
      <BrandProfilePage slug="unknown-brand" />,
    );
    expect(missingHtml).toContain('Brand Not Found');
    expect(missingHtml).toContain('unknown-brand');
    expect(missingHtml).toContain('Explore All Brands');
  });

  it('routes /brands/:slug to the public brand profile page', () => {
    const routeHtml = renderAtPath('/brands/vela-studio');
    expect(routeHtml).toContain('Public Brand Profile');
    expect(routeHtml).toContain('Brand Overview &amp; Verification');
    expect(routeHtml).not.toContain('All Brands Directory');

    const missingHtml = renderAtPath('/brands/unknown-brand');
    expect(missingHtml).toContain('Brand Not Found');

    const directoryHtml = renderAtPath('/brands');
    expect(directoryHtml).toContain('Featured Fashion Brands');
    expect(directoryHtml).toContain('All Brands Directory');
    expect(directoryHtml).not.toContain('Public Brand Profile');
  });
});
