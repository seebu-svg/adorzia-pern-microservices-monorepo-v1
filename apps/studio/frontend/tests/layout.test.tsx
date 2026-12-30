import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';
import { STUDIO_STYLEBOXES } from '../src/data/mock';

describe('Studio workspace layout', () => {
  it('renders the bento dashboard inside the shared shell without a global page footer', () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('data-app-main');
    expect(html).toContain('min-h-0 flex-1 overflow-y-auto');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain(
      'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12',
    );
    expect(html).toContain('Apprentice');
    expect(html).toContain('StyleBoxes');
    expect(html).not.toContain('local development environment');
    expect(html).not.toContain('Frontend port');
  });

  it('renders nested creative routes with active nav state, breadcrumbs and drawer triggers', () => {
    const firstStyleBox = STUDIO_STYLEBOXES[0]!;
    const html = renderToStaticMarkup(
      <App initialPath="/creative/styleboxes" />,
    );

    expect(html).toContain('href="/creative/styleboxes"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Creative');
    expect(html).toContain('New StyleBox');
    expect(html).toContain(`Open details for ${firstStyleBox.title}`);
    expect(html).toContain(firstStyleBox.title);
  });

  it('applies page-specific layout overrides for centred settings pages', () => {
    const html = renderToStaticMarkup(<App initialPath="/settings" />);

    expect(html).toContain('mx-auto w-full max-w-6xl');
    expect(html).toContain('Save changes');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('href="/settings"');
  });

  it('renders support resources on the Help & Support route', () => {
    const html = renderToStaticMarkup(<App initialPath="/help-support" />);

    expect(html).toContain('Help &amp; Support');
    expect(html).toContain('Studio guides');
    expect(html).toContain('Keyboard shortcuts');
    expect(html).toContain('Frequently asked questions');
    expect(html).toContain('Request support');
  });

  it('renders a not-found scaffold for unknown routes', () => {
    const html = renderToStaticMarkup(<App initialPath="/does-not-exist" />);

    expect(html).toContain('Page not found');
    expect(html).toContain('Back to Dashboard');
  });

  it('renders the Keycloak sign-in entry point at /login', () => {
    const html = renderToStaticMarkup(<App initialPath="/login" />);

    expect(html).toContain('Sign in to Adorzia Studio');
    expect(html).toContain('Continue to sign in');
  });
});
