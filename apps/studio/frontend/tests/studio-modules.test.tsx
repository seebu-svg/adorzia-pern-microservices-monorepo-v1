import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import {
  COMMAND_ITEMS,
  filterCommands,
} from '../src/components/navigation/data';
import { STUDIO_SEARCH_INDEX } from '../src/components/navigation/searchIndex';
import { STUDIO_NAVIGATION } from '../src/components/navigation/sidebarNav';
import { resetDesignLibraryStore } from '../src/features/design-library/store/useDesignLibraryStore';
import { resetSupportStore } from '../src/features/help-support/store/useSupportStore';
import { usePortfolioStore } from '../src/features/portfolio/store/usePortfolioStore';
import { resetProjectsStore } from '../src/features/projects/store/useProjectsStore';
import {
  STUDIO_LEGACY_ALIASES,
  STUDIO_ROUTES,
  canonicalizeStudioPath,
} from '../src/routes';

function renderRoute(initialPath: string): string {
  return renderToStaticMarkup(<App initialPath={initialPath} />);
}

describe('Studio Projects module', () => {
  beforeEach(() => {
    resetProjectsStore();
  });

  it('renders the project board, metrics, timeline and attention panels', () => {
    const html = renderRoute('/creative/projects');

    expect(html).toContain('Projects');
    expect(html).toContain('Creative projects');
    expect(html).toContain('Milestones in flight');
    expect(html).toContain('Needs attention');
    expect(html).toContain('New project');
    expect(html).toContain('aria-label="Search projects"');
    expect(html).toContain('Maison Lumière Resort Capsule');
    expect(html).toContain('Atelier Noir Runway Edits');
    expect(html).toContain(
      'aria-label="Open details for Maison Lumière Resort Capsule"',
    );
    expect(html).toContain('aria-label="Preview projects state"');
  });

  it('exposes loading, empty and error preview options for the module', () => {
    const html = renderRoute('/creative/projects');

    expect(html).toContain('value="loading"');
    expect(html).toContain('value="empty"');
    expect(html).toContain('value="error"');
    expect(html).toContain('>Ready</option>');
  });
});

describe('Studio Design Library module', () => {
  beforeEach(() => {
    resetDesignLibraryStore();
    resetProjectsStore();
  });

  it('renders the asset browser with filters, search and view toggles', () => {
    const html = renderRoute('/creative/design-library');

    expect(html).toContain('Design Library');
    expect(html).toContain('Sketches, swatches and references');
    expect(html).toContain('Upload asset');
    expect(html).toContain('aria-label="Search design assets"');
    expect(html).toContain('aria-label="Grid view"');
    expect(html).toContain('aria-label="List view"');
    expect(html).toContain('aria-label="Asset view"');
    expect(html).toContain('aria-label="Preview Velvet Noir · Look 04"');
    expect(html).toContain('Hand-embroidered bodice reference');
    for (const type of ['Sketch', 'Swatch', 'Reference', 'Lookbook']) {
      expect(html).toContain(type);
    }
    expect(html).toContain('aria-label="Preview design library state"');
  });
});

describe('Studio Help & Support module', () => {
  beforeEach(() => {
    resetSupportStore();
  });

  it('renders guides, shortcuts, FAQ and the support request form', () => {
    const html = renderRoute('/help-support');

    expect(html).toContain('Help &amp; Support');
    expect(html).toContain('Studio guides');
    expect(html).toContain('Your first week in Studio');
    expect(html).toContain('Keyboard shortcuts');
    expect(html).toContain('Ctrl / ⌘');
    expect(html).toContain('Frequently asked questions');
    expect(html).toContain(
      'What is the difference between Profile, Portfolio and Projects?',
    );
    expect(html).toContain('Request support');
    expect(html).toContain('Submit request');
    expect(html).toContain('Submitted requests');
    expect(html).toContain('No support requests yet');
    expect(html).toContain('aria-label="Preview help state"');
  });
});

describe('Studio route hygiene and navigation coverage', () => {
  beforeEach(() => {
    usePortfolioStore.getState().resetPortfolio();
  });

  it('canonicalizes legacy aliases onto their Studio modules', () => {
    expect(STUDIO_LEGACY_ALIASES['/profile-portfolio']).toBe('/profile');
    expect(STUDIO_LEGACY_ALIASES['/portfolio']).toBe('/portfolio/designs');
    expect(STUDIO_LEGACY_ALIASES['/me/profile']).toBe('/profile');
    expect(STUDIO_LEGACY_ALIASES['/me/portfolio']).toBe('/portfolio/designs');
    expect(STUDIO_LEGACY_ALIASES['/me/design-credits']).toBe(
      '/profile/credits',
    );
    expect(STUDIO_LEGACY_ALIASES['/me/achievements']).toBe('/profile');
    expect(STUDIO_LEGACY_ALIASES['/insights']).toBe('/rankings');
    expect(canonicalizeStudioPath('/insights')).toBe('/rankings');
    expect(canonicalizeStudioPath('/reports')).toBe('/reports');
    expect(canonicalizeStudioPath('/profile-portfolio')).toBe('/profile');
    expect(canonicalizeStudioPath('/portfolio')).toBe('/portfolio/designs');
    expect(
      canonicalizeStudioPath('/portfolio/portfolio-velvet-noir'),
    ).toBe('/portfolio/designs/portfolio-velvet-noir');
    expect(
      canonicalizeStudioPath('/portfolio/portfolio-velvet-noir/edit'),
    ).toBe('/portfolio/designs/portfolio-velvet-noir/edit');
    expect(canonicalizeStudioPath('/portfolio/designs/new')).toBe(
      '/portfolio/designs/new',
    );
    expect(canonicalizeStudioPath('/portfolio/collections')).toBe(
      '/portfolio/collections',
    );
    expect(canonicalizeStudioPath('/portfolio/insights')).toBe(
      '/portfolio/insights',
    );
    expect(canonicalizeStudioPath('/me/profile')).toBe('/profile');
    expect(canonicalizeStudioPath('/me/profile/edit')).toBe('/profile/edit');
    expect(canonicalizeStudioPath('/me/achievements')).toBe('/profile');
    expect(canonicalizeStudioPath('/me/design-credits')).toBe(
      '/profile/credits',
    );
    expect(canonicalizeStudioPath('/me/design-credits/requests/credit-1')).toBe(
      '/profile/credits/requests/credit-1',
    );
    expect(
      canonicalizeStudioPath('/me/portfolio/portfolio-velvet-noir/edit'),
    ).toBe('/portfolio/designs/portfolio-velvet-noir/edit');

    const insightsHtml = renderRoute('/insights');
    expect(insightsHtml).toContain('Rankings');
    expect(insightsHtml).toContain('Top designers');
    expect(renderRoute('/profile')).toContain('Designer biography');
    expect(renderRoute('/portfolio')).toContain('All Designs');
  });

  it('keeps every Studio route discoverable from the sidebar or command palette', () => {
    const sidebarHrefs = new Set([
      ...STUDIO_NAVIGATION.sections.flatMap((section) =>
        section.items.map((item) => item.to),
      ),
      ...STUDIO_NAVIGATION.footer.items.map((item) => item.to),
    ]);
    const paletteHrefs = new Set(COMMAND_ITEMS.map((item) => item.href));

    for (const route of STUDIO_ROUTES) {
      expect(
        sidebarHrefs.has(route.path) || paletteHrefs.has(route.path),
        `${route.path} should be reachable from navigation`,
      ).toBe(true);
      expect(paletteHrefs.has(route.path)).toBe(true);
    }
  });

  it('converts command palette actions and Me subpages into real targets', () => {
    const hrefs = COMMAND_ITEMS.map((item) => item.href);

    for (const href of [
      '/portfolio/designs/new',
      '/creative/design-library',
      '/team',
      '/creative/projects',
      '/me',
      '/profile',
      '/profile/credits',
      '/portfolio/designs',
      '/portfolio/collections',
      '/portfolio/insights',
      '/portfolio/designs/portfolio-velvet-noir',
      '/creative/styleboxes',
      '/publications',
      '/opportunities',
    ]) {
      expect(hrefs).toContain(href);
    }
    expect(hrefs).not.toContain('/profile-portfolio');
    expect(
      COMMAND_ITEMS.every(
        (item) => item.href.startsWith('/') && !item.href.includes('#'),
      ),
    ).toBe(true);
    expect(filterCommands('profile').map((item) => item.id)).toContain(
      'page-profile',
    );
    expect(filterCommands('portfolio insights').map((item) => item.id)).toContain(
      'page-portfolio-insights',
    );
    expect(filterCommands('projects').map((item) => item.id)).toContain(
      'page-projects',
    );
    expect(filterCommands('design library').map((item) => item.id)).toContain(
      'page-design-library',
    );
    expect(filterCommands('help & support').map((item) => item.id)).toContain(
      'page-help-support',
    );
  });

  it('derives universal search records from existing Studio datasets', () => {
    const ids = STUDIO_SEARCH_INDEX.map((item) => item.id);
    const byId = new Map(STUDIO_SEARCH_INDEX.map((item) => [item.id, item]));

    expect(ids).toContain('record-portfolio-portfolio-velvet-noir');
    expect(ids).toContain('record-project-project-maison-lumiere');
    expect(ids).toContain('record-asset-asset-velvet-look-04');
    expect(ids).toContain('record-publication-publication-atelier-noir');
    expect(ids).toContain('record-opportunity-opportunity-resort-capsules');
    expect(ids).toContain('record-team-team-lena-fischer');
    expect(ids).toContain('record-help-guide-getting-started');
    expect(byId.get('record-portfolio-portfolio-velvet-noir')?.href).toBe(
      '/portfolio/designs/portfolio-velvet-noir',
    );
    expect(byId.get('record-project-project-maison-lumiere')?.href).toBe(
      '/creative/projects',
    );
    expect(byId.get('record-asset-asset-velvet-look-04')?.href).toBe(
      '/creative/design-library',
    );
    expect(byId.get('record-help-guide-getting-started')?.href).toBe(
      '/help-support',
    );
    expect(
      STUDIO_SEARCH_INDEX.every((item) => item.group === 'Workspace records'),
    ).toBe(true);
  });

  it('replaces the legacy Me portfolio screens with the portfolio module', () => {
    const html = renderRoute('/me/portfolio');
    expect(html).toContain('Total projects');
    expect(html).toContain('href="/portfolio/designs/new"');
    expect(html).not.toContain('Create portfolio project');

    const profileHtml = renderRoute('/me/profile');
    expect(profileHtml).toContain('Designer biography');
    expect(profileHtml).toContain('Availability');
    expect(profileHtml).not.toContain('Portfolio projects');
  });
});
