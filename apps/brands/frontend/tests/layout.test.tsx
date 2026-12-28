import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';

describe('Brands workspace layout', () => {
  it('renders the business overview inside the shared shell without a global page footer', () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('data-app-main');
    expect(html).toContain('min-h-0 flex-1 overflow-y-auto');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('Active creative projects');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('href="#/overview"');
    expect(html).not.toContain('local development environment');
    expect(html).not.toContain('Frontend port');
  });

  it('renders the project board with a full-width layout, active nav state and drawer triggers', () => {
    const html = renderToStaticMarkup(<App initialPath="/projects/board" />);

    expect(html).toContain('aria-label="Project board columns"');
    expect(html).toContain('Brief column');
    expect(html).toContain('Open project Resort Capsule 27');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Projects');
    expect(html).toContain('href="#/projects/board"');
  });

  it('renders the projects data table with inspect drawer actions', () => {
    const html = renderToStaticMarkup(<App initialPath="/projects" />);

    expect(html).toContain('All projects');
    expect(html).toContain('Inspect project Resort Capsule 27');
    expect(html).toContain('Progress');
    expect(html).toContain('New project');
    expect(html).toContain('href="#/projects"');
    expect(html).toContain('aria-current="page"');
  });

  it('renders designer profiles with talent drawer triggers', () => {
    const html = renderToStaticMarkup(<App initialPath="/talent/profiles" />);

    expect(html).toContain('Designer profiles');
    expect(html).toContain('Open designer profile for Amara Okafor');
    expect(html).toContain('Available');
    expect(html).toContain('aria-label="Verified designer"');
  });

  it('applies page-specific layout overrides for centred settings pages', () => {
    const html = renderToStaticMarkup(<App initialPath="/settings" />);

    expect(html).toContain('mx-auto w-full max-w-6xl');
    expect(html).toContain('Save changes');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('href="#/settings"');
  });

  it('renders support resources on the Help & Support route', () => {
    const html = renderToStaticMarkup(<App initialPath="/help-support" />);

    expect(html).toContain('Help &amp; Support');
    expect(html).toContain('Contact brand support');
  });

  it('renders a not-found scaffold for unknown routes', () => {
    const html = renderToStaticMarkup(<App initialPath="/does-not-exist" />);

    expect(html).toContain('Page not found');
    expect(html).toContain('Back to Overview');
  });
});
