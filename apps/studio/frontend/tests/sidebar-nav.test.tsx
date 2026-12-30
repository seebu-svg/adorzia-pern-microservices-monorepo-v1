import { CircleUserRound, LayoutDashboard } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  AppSidebar,
  BrowserRouter,
  SidebarNavItem,
  SidebarSection,
  SidebarTileNavItem,
  buildBreadcrumbs,
  isPathActive,
  resolveNavTrail,
} from '@adorzia/ui';

import {
  STUDIO_IDENTITY,
  STUDIO_NAVIGATION,
  STUDIO_SIDEBAR_STORAGE_KEY,
} from '../src/components/navigation/sidebarNav';

function renderSidebar(activePath = '/dashboard', collapsed = false) {
  return renderToStaticMarkup(
    <BrowserRouter initialPath={activePath}>
      <AppSidebar
        identity={STUDIO_IDENTITY}
        navigation={STUDIO_NAVIGATION}
        activePath={activePath}
        collapsed={collapsed}
        open
        onClose={() => {}}
      />
    </BrowserRouter>,
  );
}

describe('Studio main sidebar navigation', () => {
  it('renders every section and navigation item in the required hierarchy', () => {
    const html = renderSidebar();

    expect(html).toContain('<aside');
    expect(html).toContain('aria-label="Workspace navigation"');
    for (const title of ['Workspace', 'Creative', 'Career', 'Account']) {
      expect(html).toContain(title);
    }
    for (const label of [
      'Dashboard',
      'Me',
      'Profile',
      'Portfolio',
      'Team',
      'StyleBoxes',
      'Publications',
      'Projects',
      'Design Library',
      'Opportunities',
      'Job Portal',
      'Earnings',
      'Rankings',
      'Notifications',
      'Settings',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).not.toContain('Profile &amp; Portfolio');
    expect(html).toContain('Preferences');
    expect(html).toContain('app-sidebar-scroll');
    expect(html).toContain('overflow-y-auto');
  });

  it('renders the designer-centric groups as list rows linking to the mapped routes', () => {
    const html = renderSidebar();

    expect(html).not.toContain('grid grid-cols-3');
    for (const href of [
      'href="/dashboard"',
      'href="/me"',
      'href="/profile"',
      'href="/portfolio"',
      'href="/team"',
      'href="/creative/styleboxes"',
      'href="/creative/projects"',
      'href="/creative/design-library"',
      'href="/publications"',
      'href="/opportunities"',
      'href="/jobs"',
      'href="/earnings"',
      'href="/rankings"',
      'href="/notifications"',
      'href="/settings"',
    ]) {
      expect(html).toContain(href);
    }
  });

  it('highlights the active route with Deep Burgundy and a gold accent', () => {
    const html = renderSidebar('/dashboard');

    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain('bg-nav-active');
    expect(html).toContain('bg-accent');
    expect(html).toContain('href="/dashboard"');
  });

  it('keeps parent sections active for nested child routes', () => {
    expect(isPathActive('/creative/styleboxes', '/creative/styleboxes')).toBe(
      true,
    );
    expect(
      isPathActive('/creative/styleboxes/atelier-noir', '/creative/styleboxes'),
    ).toBe(true);
    const nestedHtml = renderSidebar('/creative/styleboxes/atelier-noir');
    expect(nestedHtml).toContain('aria-label="Workspace navigation"');
    expect(nestedHtml).toContain('aria-current="page"');

    const resolution = resolveNavTrail(
      STUDIO_NAVIGATION.sections,
      '/creative/styleboxes',
    );
    expect(resolution.section?.id).toBe('creative');
    expect(
      buildBreadcrumbs(STUDIO_NAVIGATION.sections, '/creative/styleboxes'),
    ).toEqual([{ label: 'Creative' }, { label: 'StyleBoxes' }]);
  });

  it('keeps Studio navigation configuration and storage key stable', () => {
    expect(STUDIO_SIDEBAR_STORAGE_KEY).toBe('adorzia.studio.sidebar');
    expect(STUDIO_NAVIGATION.defaultPath).toBe('/dashboard');
    expect(STUDIO_IDENTITY.workspaceName).toBe('Maison Okafor');
    expect(
      STUDIO_NAVIGATION.sections.map((section) => section.items.length),
    ).toEqual([5, 4, 4, 2]);
    expect(STUDIO_NAVIGATION.sections.map((section) => section.id)).toEqual([
      'workspace',
      'creative',
      'career',
      'account',
    ]);
    expect(
      STUDIO_NAVIGATION.sections.every((section) => section.variant === 'list'),
    ).toBe(true);
    expect(STUDIO_NAVIGATION.footer.title).toBe('Preferences');
    expect(STUDIO_NAVIGATION.footer.items.map((item) => item.label)).toEqual([
      'Help & Support',
    ]);
    const labels = STUDIO_NAVIGATION.sections.flatMap((section) =>
      section.items.map((item) => item.label),
    );
    expect(labels).toEqual([
      'Dashboard',
      'Me',
      'Profile',
      'Portfolio',
      'Team',
      'StyleBoxes',
      'Publications',
      'Projects',
      'Design Library',
      'Opportunities',
      'Job Portal',
      'Earnings',
      'Rankings',
      'Notifications',
      'Settings',
    ]);
  });

  it('keeps the Portfolio tree active for nested child routes and breadcrumbs', () => {
    for (const [route, expected, href] of [
      ['/portfolio/designs', 'All Designs', '/portfolio/designs'],
      [
        '/portfolio/designs/portfolio-velvet-noir/edit',
        'All Designs',
        '/portfolio/designs',
      ],
      ['/portfolio/collections', 'Collections', '/portfolio/collections'],
      ['/portfolio/insights', 'Portfolio Insights', '/portfolio/insights'],
    ] as const) {
      const resolution = resolveNavTrail(STUDIO_NAVIGATION.sections, route);
      expect(resolution.section?.id).toBe('workspace');
      expect(resolution.trail.map((item) => item.label)).toEqual([
        'Portfolio',
        expected,
      ]);
      const crumbs = buildBreadcrumbs(STUDIO_NAVIGATION.sections, route);
      expect(crumbs.map((crumb) => crumb.label)).toEqual([
        'Workspace',
        'Portfolio',
        expected,
      ]);
      const html = renderSidebar(route);
      expect(html).toContain(expected);
      expect(html).toContain(`href="${href}"`);
      expect(html).toContain('aria-current="page"');
    }
  });

  it('supports collapsed mode with icon-only rows, tooltips and hidden headings', () => {
    const html = renderToStaticMarkup(
      <BrowserRouter>
        <div>
          <SidebarSection title="Overview" collapsed>
            <SidebarNavItem
              to="/dashboard"
              icon={LayoutDashboard}
              label="Dashboard"
              collapsed
            />
          </SidebarSection>
          <SidebarSection title="Personal Workspace" collapsed>
            <SidebarTileNavItem
              to="/profile"
              icon={CircleUserRound}
              label="Profile"
              collapsed
            />
          </SidebarSection>
        </div>
      </BrowserRouter>,
    );

    expect(html).toContain('sr-only');
    expect(html).toContain('aria-label="Dashboard"');
    expect(html).toContain('aria-label="Profile"');
    expect(html).toContain('aria-describedby="');
    expect(html).toContain('role="tooltip"');
    expect(html).not.toContain('flex-1 truncate');
  });

  it('renders collapsed section dividers and standalone collapsed tiles with tooltips', () => {
    const html = renderToStaticMarkup(
      <BrowserRouter>
        <SidebarSection title="Personal Workspace" collapsed>
          <SidebarTileNavItem
            to="/profile"
            icon={CircleUserRound}
            label="Profile"
            collapsed
          />
        </SidebarSection>
      </BrowserRouter>,
    );

    expect(html).toContain('border-t border-border/70');
    expect(html).toContain('aria-label="Profile"');
    expect(html).toContain('aria-describedby="');
    expect(html).toContain('role="tooltip"');
    expect(html).toContain('size-10');
  });

  it('renders the collapsed Studio sidebar as an icon rail', () => {
    const html = renderSidebar('/dashboard', true);

    expect(html).toContain('w-[72px]');
    expect(html).toContain('adorzia-icon.svg');
    expect(html).toContain('sr-only');
    expect(html).not.toContain('aria-label="Expand sidebar"');
    expect(html).not.toContain('aria-label="Collapse sidebar"');
  });
});
