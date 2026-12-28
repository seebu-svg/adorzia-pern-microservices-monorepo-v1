import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { App } from '../src/app/App';

describe('Admin workspace layout', () => {
  it('renders the control center overview inside the shared shell without a global page footer', () => {
    const html = renderToStaticMarkup(<App />);

    expect(html).toContain('data-app-main');
    expect(html).toContain('min-h-0 flex-1 overflow-y-auto');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('Control center');
    expect(html).toContain('Governance');
    expect(html).toContain('Ecosystem');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('href="#/audit-logs"');
    expect(html).not.toContain('local development environment');
    expect(html).not.toContain('Frontend port');
  });

  it('renders hierarchical navigation, active state, breadcrumbs and inspection triggers for nested routes', () => {
    const html = renderToStaticMarkup(
      <App initialPath="/governance/verification/designers" />,
    );

    expect(html).toContain('href="#/governance/verification/designers"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Verification');
    expect(html).toContain('Designer verification');
    expect(html).toContain('Inspect designer Amara Okafor');
    expect(html).toContain('mx-auto w-full max-w-[1400px]');
  });

  it('renders moderation reports with severity and status data', () => {
    const html = renderToStaticMarkup(
      <App initialPath="/governance/moderation/reports" />,
    );

    expect(html).toContain('Moderation reports');
    expect(html).toContain(
      'Inspect report Suspected counterfeit capsule listing',
    );
    expect(html).toContain('Triaging');
    expect(html).toContain('href="#/governance/moderation/reports"');
  });

  it('auto-expands the active monitoring group and renders platform health rows', () => {
    const html = renderToStaticMarkup(
      <App initialPath="/ecosystem/monitoring/platform" />,
    );

    expect(html).toContain('Platform health');
    expect(html).toContain('Inspect service Spotlight service');
    expect(html).toContain('Degraded');
    expect(html).toContain('href="#/ecosystem/monitoring/platform"');
  });

  it('renders the audit log table from the sidebar footer', () => {
    const html = renderToStaticMarkup(<App initialPath="/audit-logs" />);

    expect(html).toContain('Audit Logs');
    expect(html).toContain(
      'Inspect audit entry Approved designer verification',
    );
    expect(html).toContain('href="#/audit-logs"');
    expect(html).toContain('aria-current="page"');
  });

  it('applies page-specific layout overrides for centred settings pages', () => {
    const html = renderToStaticMarkup(<App initialPath="/settings" />);

    expect(html).toContain('mx-auto w-full max-w-6xl');
    expect(html).toContain('Save changes');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('href="#/settings"');
  });

  it('renders a not-found scaffold for unknown routes', () => {
    const html = renderToStaticMarkup(<App initialPath="/does-not-exist" />);

    expect(html).toContain('Page not found');
    expect(html).toContain('Back to Overview');
  });
});
