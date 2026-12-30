import { Sparkles } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  EditorialCard,
  EditorialEmpty,
  EditorialSectionHeader,
  IconMedallion,
  Moodboard,
  StudioPageBanner,
  SwatchRibbon,
  TextureSurface,
} from '../src/components/editorial';

describe('StudioPageBanner', () => {
  it('renders image-led hero chrome with breadcrumbs, meta and actions', () => {
    const html = renderToStaticMarkup(
      <StudioPageBanner
        image="/images/studio/hero-dashboard-atelier.jpg"
        imageAlt="Designer worktable with pattern paper"
        eyebrow="Workspace"
        title="Dashboard"
        description="Your creative studio at a glance."
        meta={<span>Updated today</span>}
        actions={<button type="button">New brief</button>}
        breadcrumbs={[
          { label: 'Studio', to: '/dashboard' },
          { label: 'Dashboard' },
        ]}
        texture
      >
        <span>Banner footer</span>
      </StudioPageBanner>,
    );

    expect(html).toContain('reveal-fade');
    expect(html).toContain('hero-dashboard-atelier.jpg');
    expect(html).toContain('Designer worktable with pattern paper');
    expect(html).toMatch(/fetchpriority="high"/i);
    expect(html).toContain('scrim-editorial');
    expect(html).toContain('texture-silk');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Dashboard');
    expect(html).toContain('Workspace');
    expect(html).toContain('Your creative studio at a glance.');
    expect(html).toContain('Updated today');
    expect(html).toContain('New brief');
    expect(html).toContain('Banner footer');
  });

  it('respects scroll variants, height variants and optional texture', () => {
    const html = renderToStaticMarkup(
      <StudioPageBanner
        image="/images/studio/hero-team-collaboration.jpg"
        imageAlt="Hands pinning moodboard"
        title="Team"
        scrim="full"
        height="tall"
      />,
    );

    expect(html).toContain('scrim-full');
    expect(html).toContain('min-h-[280px] sm:min-h-[340px]');
    expect(html).not.toContain('texture-silk');
  });
});

describe('EditorialCard', () => {
  it('renders lazy image-led cards with badge, caption, footer and link', () => {
    const html = renderToStaticMarkup(
      <EditorialCard
        image="/images/studio/cover-eveningwear-velvet.jpg"
        imageAlt="Deep burgundy velvet drape"
        eyebrow="Eveningwear"
        title="Noir Atelier"
        description="Sculptural eveningwear story."
        badge={<span>Featured</span>}
        overlayCaption={<span>AW26</span>}
        footer={<span>12 looks</span>}
        to="/me/portfolio/noir-atelier"
        revealDelay={120}
      >
        <p>Child content</p>
      </EditorialCard>,
    );

    expect(html).toContain('hover-lift');
    expect(html).toContain('reveal-fade');
    expect(html).toContain('--reveal-delay:120ms');
    expect(html).toContain('img-zoom');
    expect(html).toContain('loading="lazy"');
    expect(html).not.toMatch(/fetchpriority="high"/i);
    expect(html).toContain('Deep burgundy velvet drape');
    expect(html).toContain('Noir Atelier');
    expect(html).toContain('Eveningwear');
    expect(html).toContain('Sculptural eveningwear story.');
    expect(html).toContain('Featured');
    expect(html).toContain('AW26');
    expect(html).toContain('12 looks');
    expect(html).toContain('Child content');
    expect(html).toContain('href="#/me/portfolio/noir-atelier"');
  });

  it('eager-loads priority cards and supports plain titles', () => {
    const html = renderToStaticMarkup(
      <EditorialCard
        image="/images/studio/cover-fashion-design.jpg"
        imageAlt="Burgundy wool tailoring detail"
        title="Tailoring study"
        priority
        aspectClassName="aspect-[4/5]"
      />,
    );

    expect(html).toContain('loading="eager"');
    expect(html).toMatch(/fetchpriority="high"/i);
    expect(html).toContain('aspect-[4/5]');
    expect(html).not.toContain('<a ');
  });
});

describe('EditorialEmpty', () => {
  it('renders decorative illustrations and actions with compact and error variants', () => {
    const html = renderToStaticMarkup(
      <EditorialEmpty
        illustration="/illustrations/empty.svg"
        title="Nothing here yet"
        description="Start a brief to see it here."
        action={<button type="button">Create brief</button>}
        tone="error"
        compact
      />,
    );

    expect(html).toContain('border-error/40');
    expect(html).toContain('h-20');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('Nothing here yet');
    expect(html).toContain('Start a brief to see it here.');
    expect(html).toContain('Create brief');
  });

  it('exposes meaningful alt text when supplied', () => {
    const html = renderToStaticMarkup(
      <EditorialEmpty
        illustration="/illustrations/empty.svg"
        illustrationAlt="Empty portfolio illustration"
        title="No portfolio pieces"
      />,
    );

    expect(html).toContain('alt="Empty portfolio illustration"');
    expect(html).not.toContain('aria-hidden="true"');
    expect(html).toContain('h-28');
  });
});

describe('Editorial primitives', () => {
  it('renders textured surfaces for each texture variant', () => {
    expect(
      renderToStaticMarkup(
        <TextureSurface texture="linen">
          <span>Linen content</span>
        </TextureSurface>,
      ),
    ).toContain('texture-linen');
    expect(
      renderToStaticMarkup(
        <TextureSurface>
          <span>Paper content</span>
        </TextureSurface>,
      ),
    ).toContain('texture-paper');
    expect(
      renderToStaticMarkup(
        <TextureSurface texture="silk">
          <span>Silk content</span>
        </TextureSurface>,
      ),
    ).toContain('texture-silk');
  });

  it('renders swatch ribbons capped at five swatches with a null empty state', () => {
    const html = renderToStaticMarkup(
      <SwatchRibbon
        colors={['#5b1a24', '#c6a76d', '#f5f0e6', '#2b2b2b', '#8a3b4a', '#000']}
        size="xs"
      />,
    );

    expect(html.match(/background-color:/g)).toHaveLength(5);
    expect(html).toContain('h-1.5');
    expect(html).toContain('#5b1a24');
    expect(html).not.toContain('#000');

    expect(renderToStaticMarkup(<SwatchRibbon colors={[]} />)).toBe('');
  });

  it('renders icon medallions with tone and size classes', () => {
    const html = renderToStaticMarkup(
      <IconMedallion icon={Sparkles} tone="accent" size="lg" />,
    );

    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('size-11');
    expect(html).toContain('text-gold-text');
    expect(html).toContain('<svg');
  });

  it('renders moodboards in collage and strip variants with capped tiles', () => {
    const tiles = Array.from({ length: 8 }, (_, index) => ({
      image: `/images/studio/mood-0${(index % 6) + 1}.jpg`,
      alt: `Mood tile ${index + 1}`,
      label: index === 0 ? 'Fabric study' : undefined,
    }));

    const collage = renderToStaticMarkup(<Moodboard tiles={tiles} />);
    expect(collage.match(/<figure/g)).toHaveLength(6);
    expect(collage).toContain('img-zoom');
    expect(collage).toContain('Fabric study');
    expect(collage).toContain('col-span-2 row-span-2');
    expect(collage).not.toContain('Mood tile 8');

    const strip = renderToStaticMarkup(
      <Moodboard tiles={tiles.slice(0, 3)} variant="strip" />,
    );
    expect(strip).toContain('sm:grid-cols-6');
    expect(strip.match(/<figure/g)).toHaveLength(3);
    expect(strip).not.toContain('col-span-2');

    expect(renderToStaticMarkup(<Moodboard tiles={[]} />)).toBe('');
  });

  it('renders editorial section headers with eyebrow, description and action', () => {
    const html = renderToStaticMarkup(
      <EditorialSectionHeader
        eyebrow="Portfolio"
        title="Selected work"
        description="Curated collections and client commissions."
        action={<button type="button">View all</button>}
      />,
    );

    expect(html).toContain('font-display');
    expect(html).toContain('Portfolio');
    expect(html).toContain('Selected work');
    expect(html).toContain('Curated collections and client commissions.');
    expect(html).toContain('View all');
  });
});
