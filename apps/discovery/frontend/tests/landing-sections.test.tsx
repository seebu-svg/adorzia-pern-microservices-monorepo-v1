import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { COLLECTION_CATEGORIES } from '../src/data/landing';

const html = renderToStaticMarkup(<App />);

describe('Adorzia homepage content', () => {
  it('renders the hero banner slides navigation and primary CTAs', () => {
    expect(html).toContain('The Future of Fashion');
    expect(html).toContain('Discover Designers');
    expect(html).toContain('href="/designers"');
    expect(html).toContain('Explore Adorzia');
    expect(html).toContain('href="/about"');
    expect(html).toContain('Show highlight 1');
    expect(html).toContain('Show highlight 3');
  });

  it('renders every collection category and the collections CTA', () => {
    for (const category of COLLECTION_CATEGORIES) {
      expect(html).toContain(category);
    }
    expect(html).toContain('Explore Collections');
    expect(html).toContain('href="/collections"');
  });

  it('renders every section CTA from the editorial brief', () => {
    for (const [label, href] of [
      ['Explore All Designers', '/designers'],
      ['Discover Collaborations', '/collaborations'],
      ['Discover Emerging Talent', '/designers/emerging-talent'],
      ['Discover Fashion Brands', '/brands'],
      ['Explore Digital Design Passports', '/design-passport'],
      ['Read Their Stories', '/editorial'],
      ['Explore Opportunities', '/opportunities'],
      ['Find Creative Talent', '/designers'],
      ['Explore Spotlight', '/spotlight'],
      ['Explore Styleathon', '/styleathon'],
      ['Discover Challenges', '/styleathon/challenges'],
      ['Watch Fashion Films', '/fashion-films'],
      ['Explore Editorial', '/editorial'],
      ['Discover Our Ecosystem', '/how-it-works'],
    ] as const) {
      expect(html).toContain(label);
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('renders the Digital Design Passport copy and verification actions', () => {
    expect(html).toContain(
      'Creative Attribution. Verified Identity. Lasting Recognition.',
    );
    expect(html).toContain('Verify a Design');
    expect(html).toContain('href="/verify"');
    expect(html).toContain('ADZ-2026-0417');
  });

  it('renders opportunity types, ecosystem modules and community paths', () => {
    for (const text of [
      'Paid Design Projects',
      'Freelance Collaborations',
      'Design Commissions',
      'Career Opportunities',
      'Fashion Internships',
      'Adorzia Discovery',
      'Adorzia Studio',
      'Adorzia Brand',
      'Adorzia Styleathon',
      'Adorzia Spotlight',
      'For Designers',
      'Your talent. Your identity. Your future.',
      'For Brands',
      'Exceptional talent. Meaningful collaborations.',
    ]) {
      expect(html).toContain(text);
    }
    expect(html).toContain('http://localhost:3001/join');
    expect(html).toContain('http://localhost:3002/join');
  });

  it('renders the newsletter form and call to action', () => {
    expect(html).toContain('placeholder="Enter your email address"');
    expect(html).toContain('Subscribe');
    expect(html).toContain('The Future of Fashion, Delivered.');
  });
});
