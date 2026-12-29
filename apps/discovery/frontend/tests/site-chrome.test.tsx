import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MobileMenu } from '../src/components/layout/MobileMenu';
import { SiteFooter } from '../src/components/layout/SiteFooter';
import { SiteHeader } from '../src/components/layout/SiteHeader';
import { SiteSearchDialog } from '../src/components/layout/SiteSearchDialog';
import {
  FOOTER_COLUMNS,
  PRIMARY_NAV,
  filterSiteSearch,
  isNavLinkActive,
} from '../src/components/layout/siteNavigation';

describe('Adorzia.com header', () => {
  it('renders the utility bar, brand logo, search and join actions', () => {
    const html = renderToStaticMarkup(<SiteHeader />);

    expect(html).toContain('<header');
    expect(html).toContain('Where Visionaries Rise.');
    expect(html).toContain('aria-label="Adorzia ecosystem"');
    for (const label of ['Studio', 'Brand', 'Styleathon']) {
      expect(html).toContain(`>${label}</a>`);
    }
    expect(html).toContain('aria-label="Adorzia home"');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('aria-label="Primary navigation"');
    expect(PRIMARY_NAV.map((link) => link.label)).toEqual([
      'Home',
      'Designers',
      'Brands',
      'Collections',
      'Collaborations',
      'Spotlight',
      'Editorial',
    ]);
    for (const link of PRIMARY_NAV) {
      expect(html).toContain(`href="${link.href}"`);
      expect(html).toContain(link.label);
    }
    expect(html).toContain('role="search"');
    expect(html).toContain('action="/search"');
    expect(html).toContain('name="q"');
    expect(html).toContain('aria-label="Search Adorzia"');
    expect(html).toContain('placeholder="Discover fashion..."');
    expect(html).not.toContain('Verify a Design');
    expect(html).not.toContain('href="/verify"');
    expect(html).toContain('Join as Brand');
    expect(html).toContain('Join as Designer');
    expect(html).toContain('http://localhost:3001/join');
    expect(html).toContain('http://localhost:3002/join');
    expect(html.indexOf('Join as Brand')).toBeLessThan(
      html.indexOf('Join as Designer'),
    );
  });

  it('uses the specified tier heights and normal document flow', () => {
    const html = renderToStaticMarkup(<SiteHeader />);

    expect(html).toContain('h-7');
    expect(html).toContain('h-[72px]');
    expect(html).toContain('h-11');
    expect(html).toContain('max-w-[90rem]');
    expect(html).toContain('size-[38px]');
    expect(html).not.toContain('sticky');
  });

  it('renders the mobile header with logo, hamburger menu and search field underneath', () => {
    const html = renderToStaticMarkup(<SiteHeader />);

    expect(html).toContain('aria-label="Open navigation menu"');
    expect(html).toContain('aria-controls="site-mobile-menu"');
    expect(html).toContain('xl:hidden');
    expect(html.match(/placeholder="Discover fashion\.\.\."/g)).toHaveLength(2);
    expect(html).not.toContain('aria-haspopup="dialog"');
  });

  it('renders the mobile drawer with navigation and join actions', () => {
    const html = renderToStaticMarkup(
      <MobileMenu open onClose={() => {}} pathname="/" />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-label="Site navigation"');
    expect(html).toContain('aria-label="Close menu"');
    for (const link of PRIMARY_NAV) {
      expect(html).toContain(link.label);
    }
    for (const label of ['Studio', 'Brand', 'Styleathon']) {
      expect(html).toContain(`>${label}</a>`);
    }
    expect(html).not.toContain('Verify a Design');
    expect(html).not.toContain('href="/verify"');
    expect(html).toContain('Designer Studio');
    expect(html).toContain('Brand Portal');
    expect(html).toContain('Join as Brand');
    expect(html).toContain('Join as Designer');
    expect(html.indexOf('Join as Brand')).toBeLessThan(
      html.indexOf('Join as Designer'),
    );
  });

  it('marks navigation links active for their route trees', () => {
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
  it('renders brand identity, social links and the five sitemap columns', () => {
    const html = renderToStaticMarkup(<SiteFooter />);

    expect(html).toContain('<footer');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('Where Visionaries Rise.');
    expect(html).toContain('creative minds behind it.');
    expect(html).toContain('aria-label="Adorzia on social media"');
    for (const social of ['Instagram', 'X', 'LinkedIn', 'YouTube']) {
      expect(html).toContain(`aria-label="${social} (opens in a new tab)"`);
    }
    expect(FOOTER_COLUMNS.map((column) => column.title)).toEqual([
      'Discover',
      'Ecosystem',
      'Company',
      'Support',
      'Legal',
    ]);
    for (const heading of [
      'Discover',
      'Ecosystem',
      'Company',
      'Support',
      'Legal',
    ]) {
      expect(html).toContain(heading);
    }
    for (const link of [
      'Designers',
      'Brands',
      'Collections',
      'Collaborations',
      'Spotlight',
      'Editorial',
      'Adorzia Studio',
      'Adorzia Brand',
      'Adorzia Styleathon',
      'Digital Design Passports',
      'StyleBoxes',
      'About Adorzia',
      'Our Vision',
      'How It Works',
      'Partnerships',
      'Contact',
      'Help Centre',
      'Verify a Design',
      'Designer Support',
      'Brand Support',
      'Report an Attribution Issue',
      'Privacy Policy',
      'Terms of Service',
      'Creative Attribution Policy',
      'Intellectual Property Policy',
    ]) {
      expect(html).toContain(link);
    }
  });

  it('renders the copyright bar and back-to-top control', () => {
    const html = renderToStaticMarkup(<SiteFooter />);

    expect(html).toContain('Adorzia. All rights reserved.');
    expect(html).toContain('Back to Top');
  });
});
