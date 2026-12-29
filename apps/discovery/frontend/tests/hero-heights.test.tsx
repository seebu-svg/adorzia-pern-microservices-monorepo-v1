import { readFileSync } from 'node:fs';

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ProfileBanner } from '../src/components/profile/ProfileBanner';
import { DEFAULT_SEARCH_FILTERS } from '../src/data/searchResults';
import { BrandsHero } from '../src/features/brands/components/BrandsHero';
import { CollaborationsHero } from '../src/features/collaborations/components/CollaborationsHero';
import { CollectionsHero } from '../src/features/collections/components/CollectionsHero';
import { DesignersHero } from '../src/features/designers/components/DesignersHero';
import { EmergingTalentHero } from '../src/features/designers/components/emerging/EmergingTalentHero';
import { EditorialHero } from '../src/features/editorial/components/EditorialHero';
import { BrandLandingHeroSection } from '../src/features/join/components/BrandLandingHeroSections';
import { DesignerLandingHeroSection } from '../src/features/join/components/DesignerLandingHeroSections';
import { HeroCarousel } from '../src/features/landing/components/HeroCarousel';
import { OpportunitiesHero } from '../src/features/opportunities/components/OpportunitiesHero';
import { SearchHero } from '../src/features/search/components/SearchHero';
import { SpotlightHero } from '../src/features/spotlight/components/SpotlightHero';
import { VerifyHero } from '../src/features/verify/components/VerifyHeroSections';

const css = readFileSync(
  new URL('../src/styles/index.css', import.meta.url),
  'utf8',
);

describe('Standardised responsive hero heights', () => {
  const tablet = css.slice(
    css.indexOf('@media (min-width: 640px) {\n  .hero-home'),
    css.indexOf('@media (min-width: 1024px) {\n  .hero-home'),
  );
  const desktop = css.slice(
    css.indexOf('@media (min-width: 1024px) {\n  .hero-home'),
    css.indexOf('/* Compact CTAs'),
  );

  it('sizes the homepage hero within a 520-560px desktop band', () => {
    expect(css).toMatch(
      /\.hero-home\s*\{[^}]*height:\s*clamp\(460px, calc\(100svh - 8rem\), 520px\);[^}]*max-height:\s*520px;/,
    );
    expect(tablet).toMatch(
      /\.hero-home\s*\{[^}]*height:\s*clamp\(480px, calc\(100svh - 8rem\), 540px\);[^}]*max-height:\s*540px;/,
    );
    expect(desktop).toMatch(
      /\.hero-home\s*\{[^}]*height:\s*clamp\(520px, calc\(100svh - 9\.25rem\), 560px\);[^}]*max-height:\s*560px;/,
    );
  });

  it('matches main discovery heroes to the homepage editorial band', () => {
    expect(css).toMatch(
      /\.hero-main\s*\{[^}]*height:\s*clamp\(460px, calc\(100svh - 8rem\), 520px\);[^}]*max-height:\s*520px;/,
    );
    expect(tablet).toMatch(
      /\.hero-main\s*\{[^}]*height:\s*clamp\(480px, calc\(100svh - 8rem\), 540px\);[^}]*max-height:\s*540px;/,
    );
    expect(desktop).toMatch(
      /\.hero-main\s*\{[^}]*height:\s*clamp\(520px, calc\(100svh - 9\.25rem\), 560px\);[^}]*max-height:\s*560px;/,
    );
  });

  it('matches secondary heroes to the homepage editorial band', () => {
    expect(css).toMatch(
      /\.hero-secondary\s*\{[^}]*height:\s*clamp\(460px, calc\(100svh - 8rem\), 520px\);[^}]*max-height:\s*520px;/,
    );
    expect(tablet).toMatch(
      /\.hero-secondary\s*\{[^}]*height:\s*clamp\(480px, calc\(100svh - 8rem\), 540px\);[^}]*max-height:\s*540px;/,
    );
    expect(desktop).toMatch(
      /\.hero-secondary\s*\{[^}]*height:\s*clamp\(520px, calc\(100svh - 9\.25rem\), 560px\);[^}]*max-height:\s*560px;/,
    );
  });

  it('compacts portrait previews inside hero bands', () => {
    expect(css).toMatch(/\.portrait-art-hero\s*\{[^}]*min-height:\s*0;/);
    expect(css).toMatch(/\.portrait-art-portrait\s*\{[^}]*min-height:\s*0;/);
  });

  it('does not leave arbitrary min-height constraints on hero tiers', () => {
    expect(css).not.toMatch(/\.hero-(?:home|main|secondary)[^}]*min-height/);
  });

  it('keeps viewport-aware sizing within the shared hero tiers', () => {
    const withoutHeroTiers = css.replace(
      /\.hero-(?:home|main|secondary)\s*\{[^}]*\}/g,
      '',
    );

    expect(withoutHeroTiers).not.toContain('100svh');
    expect(css).toContain('calc(100svh - 8rem)');
    expect(css).toContain('calc(100svh - 9.25rem)');
  });

  it('gives hero actions subtle corners instead of pills', () => {
    expect(css).toMatch(
      /\.hero-main \.cta-light,[\s\S]*?\.hero-secondary \.cta-secondary\s*\{\s*border-radius:\s*0\.5rem;/,
    );
  });
});

const HERO_TIERS = [
  ['home carousel', 'hero-home', <HeroCarousel />],
  ['designers', 'hero-main', <DesignersHero />],
  ['brands', 'hero-main', <BrandsHero />],
  ['collections', 'hero-main', <CollectionsHero />],
  ['collaborations', 'hero-main', <CollaborationsHero />],
  ['spotlight', 'hero-main', <SpotlightHero />],
  ['editorial', 'hero-main', <EditorialHero />],
  ['opportunities', 'hero-main', <OpportunitiesHero />],
  ['emerging talent', 'hero-main', <EmergingTalentHero />],
  [
    'search',
    'hero-secondary',
    <SearchHero filters={DEFAULT_SEARCH_FILTERS} onChange={() => undefined} />,
  ],
  ['brand landing', 'hero-secondary', <BrandLandingHeroSection />],
  ['designer landing', 'hero-secondary', <DesignerLandingHeroSection />],
  ['verify', 'hero-secondary', <VerifyHero lookup={{ status: 'idle' }} />],
  [
    'profile banner',
    'hero-secondary',
    <ProfileBanner
      tone="from-stone-700 to-stone-500"
      marks={[]}
      backHref="/designers"
      backLabel="All Designers"
      meta="Designer"
      identity={<h1>Profile</h1>}
    >
      <p>Body</p>
    </ProfileBanner>,
  ],
] as const;

describe('Hero height tiers and constraints', () => {
  it.each(HERO_TIERS)(
    'caps the %s hero with the %s tier',
    (_label, tier, element) => {
      const html = renderToStaticMarkup(element);

      expect(html).toContain(tier);
      expect(html).not.toMatch(/100svh|100vh|min-h-\[|max-h-\[|min-h-screen/);
      expect(html).toContain('overflow-hidden');
    },
  );
});
