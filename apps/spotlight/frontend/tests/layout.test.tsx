import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';

describe('Spotlight workspace layout', () => {
  it('renders the event overview inside the shared shell without a global page footer', () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('data-app-main');
    expect(html).toContain('min-h-0 flex-1 overflow-y-auto');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('Competition stages');
    expect(html).toContain('aria-label="Competition stage tracker"');
    expect(html).toContain('href="#/overview"');
    expect(html).not.toContain('local development environment');
    expect(html).not.toContain('Frontend port');
  });

  it('renders the judging stage with the stage board, active nav state, breadcrumbs and drawer triggers', () => {
    const html = renderToStaticMarkup(<App initialPath="/stages/judging" />);

    expect(html).toContain('aria-label="Competition stage board"');
    expect(html).toContain('Judging column');
    expect(html).toContain('Open entry Kora Vow');
    expect(html).toContain('Open judge Dr. Maren Lund');
    expect(html).toContain('Open event details');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('href="#/stages/judging"');
  });

  it('renders early competition stages with the full-width board override', () => {
    const html = renderToStaticMarkup(
      <App initialPath="/stages/applications" />,
    );

    expect(html).toContain('Applications column');
    expect(html).toContain('Open entry Tanned by Time');
    expect(html).not.toContain('mx-auto w-full max-w-[1400px]');
    expect(html).not.toContain('mx-auto w-full max-w-6xl');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Competition stages');
  });

  it('renders the event profile with the contextual event details trigger', () => {
    const html = renderToStaticMarkup(<App initialPath="/event" />);

    expect(html).toContain('Event profile');
    expect(html).toContain('The Future of Craft');
    expect(html).toContain('Open event details panel');
    expect(html).toContain('Stage windows');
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
    expect(html).toContain('Contact event support');
  });

  it('renders a not-found scaffold for unknown routes', () => {
    const html = renderToStaticMarkup(<App initialPath="/does-not-exist" />);

    expect(html).toContain('Page not found');
    expect(html).toContain('Back to Overview');
  });
});
