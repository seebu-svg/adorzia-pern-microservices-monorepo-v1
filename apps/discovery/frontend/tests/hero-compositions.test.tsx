import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { MainNavigation } from '../src/components/layout/MainNavigation';
import { SiteHeader } from '../src/components/layout/SiteHeader';
import {
  EDITORIAL_FEATURED_STORY,
  EDITORIAL_STORIES,
} from '../src/data/editorial';
import { HERO_IMAGES } from '../src/data/heroImages';
import { BrandsHero } from '../src/features/brands/components/BrandsHero';
import { CollaborationsHero } from '../src/features/collaborations/components/CollaborationsHero';
import { CollectionsHero } from '../src/features/collections/components/CollectionsHero';
import { DesignersHero } from '../src/features/designers/components/DesignersHero';
import { EditorialHero } from '../src/features/editorial/components/EditorialHero';
import { HeroCarousel } from '../src/features/landing/components/HeroCarousel';
import { SpotlightHero } from '../src/features/spotlight/components/SpotlightHero';
import { AppShell } from '../src/layouts/AppShell';
import { EditorialPage } from '../src/pages/EditorialPage';

function renderAt(pathname: string) {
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

describe('Adorzia header in normal document flow', () => {
  it('renders the header without sticky, fixed or absolute positioning', () => {
    const html = renderToStaticMarkup(<SiteHeader />);
    const start = html.indexOf('<header');
    const end = html.indexOf('>', start);
    const headerTag = html.slice(start, end + 1);

    expect(headerTag).toBe('<header class="w-full bg-brand-white">');
    expect(headerTag).not.toMatch(/sticky|fixed|absolute|top-0|z-40/);
  });

  it('marks the active navigation link with a border instead of an absolute indicator', () => {
    const html = renderToStaticMarkup(<MainNavigation pathname="/designers" />);

    expect(html).toContain('border-brand-burgundy text-brand-burgundy');
    expect(html).not.toMatch(/pointer-events-none absolute/);
  });

  it('starts page content beneath the header without header offsets', () => {
    const html = renderToStaticMarkup(
      <AppShell>
        <p>Page content</p>
      </AppShell>,
    );

    expect(html).toContain('overflow-x-clip');
    expect(html).toMatch(/<main class="[^"]*px-5 sm:px-8 lg:px-10"/);
    expect(html).not.toContain('pt-5');
  });
});

describe('Page-specific hero compositions', () => {
  it('renders the Home cinematic carousel', () => {
    const html = renderToStaticMarkup(<HeroCarousel />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain('aria-roledescription="carousel"');
    for (const src of HERO_IMAGES.homeSlides) {
      expect(html).toContain(`src="${src}"`);
    }
    expect(html).toContain('Previous highlight');
    expect(html).toContain('Next highlight');
    expect(html).toContain('Show highlight 1');
    expect(html).not.toContain('The House of Fashion');
    expect(html).not.toContain('hero-panel');
  });

  it('renders the Designers split-screen editorial', () => {
    const html = renderToStaticMarkup(<DesignersHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain(`src="${HERO_IMAGES.designersPortrait}"`);
    expect(html).toContain('Featured designer');
  });

  it('renders the Brands centred typography with an image triptych', () => {
    const html = renderToStaticMarkup(<BrandsHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain('grid-cols-3');
    for (const src of HERO_IMAGES.brandsTriptych) {
      expect(html).toContain(`src="${src}"`);
    }
  });

  it('renders the Collections immersive lookbook', () => {
    const html = renderToStaticMarkup(<CollectionsHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain(`src="${HERO_IMAGES.collectionsCover}"`);
    for (const src of HERO_IMAGES.collectionsLooks) {
      expect(html).toContain(`src="${src}"`);
    }
  });

  it('renders the Collaborations dual-identity composition', () => {
    const html = renderToStaticMarkup(<CollaborationsHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain(`src="${HERO_IMAGES.collaborationsHouse}"`);
    expect(html).toContain(`src="${HERO_IMAGES.collaborationsDesigner}"`);
    expect(html).toContain('The House');
    expect(html).toContain('The Designer');
  });

  it('renders the Spotlight dramatic feature story', () => {
    const html = renderToStaticMarkup(<SpotlightHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain('id="spotlight-hero"');
    expect(html).toContain(`src="${HERO_IMAGES.spotlightFeature}"`);
  });

  it('renders the Editorial magazine masthead with a cover story', () => {
    const html = renderToStaticMarkup(<EditorialHero />);

    expect(html).toContain('hero-bleed');
    expect(html).toContain('The Adorzia Journal');
    expect(html).toContain('EDITORIAL');
    expect(html).toContain(`src="${HERO_IMAGES.editorialFeature}"`);
    expect(html).toContain(EDITORIAL_FEATURED_STORY.title);
    expect(html).toContain('Also in this issue');
  });
});

describe('Editorial page', () => {
  it('renders the magazine hero and the full story grid', () => {
    const html = renderToStaticMarkup(<EditorialPage />);

    expect(html).toContain('id="editorial-stories"');
    expect(html).toContain('All Stories');
    expect(html).toContain('aria-label="Editorial sections"');
    for (const story of EDITORIAL_STORIES) {
      expect(html).toContain(`href="${story.href}"`);
    }
  });

  it('routes /editorial to the Editorial page and keeps article routes working', () => {
    const editorialHtml = renderAt('/editorial');

    expect(editorialHtml).toContain('The Adorzia Journal');
    expect(editorialHtml).toContain('All Stories');
    expect(editorialHtml).toContain(`href="${EDITORIAL_FEATURED_STORY.href}"`);

    const articleTitle = EDITORIAL_FEATURED_STORY.slug
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
    const articleHtml = renderAt(EDITORIAL_FEATURED_STORY.href);

    expect(articleHtml).toContain(articleTitle);
    expect(articleHtml).toContain('The Adorzia journal');
  });

  it('keeps every page hero free of negative top offsets', () => {
    for (const path of [
      '/',
      '/designers',
      '/brands',
      '/collections',
      '/collaborations',
      '/spotlight',
      '/editorial',
    ]) {
      expect(renderAt(path)).not.toContain('-mt-5');
    }
  }, 30_000);
});
