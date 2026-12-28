import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MobileMenu } from '../src/components/layout/MobileMenu';
import { SiteFooter } from '../src/components/layout/SiteFooter';
import { SiteHeader } from '../src/components/layout/SiteHeader';
import { SiteSearchDialog } from '../src/components/layout/SiteSearchDialog';
import {
  PRIMARY_NAV,
  filterSiteSearch,
  isNavLinkActive,
} from '../src/components/layout/siteNavigation';

describe('Adorzia.com header', () => {
  it('renders the brand logo, primary navigation and right-side actions', () => {
    const html = renderToStaticMarkup(<SiteHeader />);

    expect(html).toContain('<header');
    expect(html).toContain('aria-label="Adorzia home"');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('aria-label="Primary"');
    for (const link of PRIMARY_NAV) {
      expect(html).toContain(`href="${link.href}"`);
      expect(html).toContain(link.label);
    }
    expect(html).toContain('aria-label="Global search"');
    expect(html).toContain('aria-haspopup="menu"');
    expect(html).toContain('Sign In');
    expect(html).toContain('Join Adorzia');
  });

  it('renders the mobile header with hamburger, logo and search icon', () => {
    const html = renderToStaticMarkup(<SiteHeader />);

    expect(html).toContain('aria-label="Open menu"');
    expect(html).toContain('aria-controls="site-mobile-menu"');
    expect(html).toContain('aria-label="Global search"');
    expect(html).toContain('xl:hidden');
    expect(html).toContain('xl:flex');
  });

  it('renders the mobile drawer with every navigation and account link', () => {
    const html = renderToStaticMarkup(
      <MobileMenu open onClose={() => {}} pathname="/" />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-label="Site navigation"');
    expect(html).toContain('aria-label="Close menu"');
    for (const link of PRIMARY_NAV) {
      expect(html).toContain(link.label);
    }
    expect(html).toContain('Designer Studio');
    expect(html).toContain('Brand Portal');
    expect(html).toContain('Join as Designer');
    expect(html).toContain('Join as Brand');
  });

  it('marks the home link active only on the root pathname', () => {
    expect(isNavLinkActive('/', '/')).toBe(true);
    expect(isNavLinkActive('/', '/designers')).toBe(false);
    expect(isNavLinkActive('/designers', '/designers')).toBe(true);
    expect(isNavLinkActive('/designers', '/designers/amara-okafor')).toBe(true);
    expect(isNavLinkActive('/brands', '/designers')).toBe(false);
  });
});

describe('Adorzia.com global search', () => {
  it('renders the search dialog with grouped results', () => {
    const html = renderToStaticMarkup(
      <SiteSearchDialog open onClose={() => {}} />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-label="Global search"');
    expect(html).toContain('aria-label="Search Adorzia"');
    expect(html).toContain('Designers');
    expect(html).toContain('Brands');
    expect(html).toContain('Collections');
    expect(html).toContain('Editorial');
    expect(html).toContain('Amara Okafor');
  });

  it('filters search results by label, description and category', () => {
    expect(filterSiteSearch('')).toHaveLength(4);
    expect(
      filterSiteSearch('amara').map((group) => group.items[0]?.label),
    ).toEqual(['Amara Okafor']);
    expect(
      filterSiteSearch('copenhagen').map((group) => group.category),
    ).toEqual(['Brands']);
    expect(filterSiteSearch('editorial')).toHaveLength(1);
    expect(filterSiteSearch('no-such-result')).toEqual([]);
  });
});

describe('Adorzia.com footer', () => {
  it('renders brand identity, social links and all sitemap columns', () => {
    const html = renderToStaticMarkup(<SiteFooter />);

    expect(html).toContain('<footer');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('Where Visionaries Rise.');
    expect(html).toContain('aria-label="Adorzia on social media"');
    for (const social of ['Instagram', 'X', 'LinkedIn', 'YouTube']) {
      expect(html).toContain(`aria-label="${social}"`);
    }
    for (const heading of [
      'Discover',
      'Opportunities',
      'Ecosystem',
      'Company',
      'Support',
    ]) {
      expect(html).toContain(heading);
    }
    for (const link of [
      'Emerging Talent',
      'Open Opportunities',
      'Styleathon',
      'Awards &amp; Recognition',
      'Digital Design Passport',
      'Verify a Design',
      'StyleBoxes',
      'About Adorzia',
      'How It Works',
      'Press &amp; Media',
      'Help Center',
      'Report an Issue',
      'Design Attribution Disputes',
    ]) {
      expect(html).toContain(link);
    }
  });

  it('renders the legal bar, copyright and back-to-top control', () => {
    const html = renderToStaticMarkup(<SiteFooter />);

    expect(html).toContain('© 2026 Adorzia. All rights reserved.');
    for (const link of [
      'Terms of Use',
      'Privacy Policy',
      'Intellectual Property Policy',
      'Cookie Settings',
    ]) {
      expect(html).toContain(link);
    }
    expect(html).toContain('Back to Top');
  });
});
