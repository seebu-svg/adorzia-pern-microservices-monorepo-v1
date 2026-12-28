import { CircleUserRound, LayoutDashboard } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  AppSidebar,
  RouterProvider,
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
    <RouterProvider initialPath={activePath}>
      <AppSidebar
        identity={STUDIO_IDENTITY}
        navigation={STUDIO_NAVIGATION}
        activePath={activePath}
        collapsed={collapsed}
        open
        onClose={() => {}}
        onToggleCollapsed={() => {}}
      />
    </RouterProvider>,
  );
}

describe('Studio main sidebar navigation', () => {
  it('renders every section and navigation item in the required hierarchy', () => {
    const html = renderSidebar();

    expect(html).toContain('<aside');
    expect(html).toContain('aria-label="Workspace navigation"');
    for (const title of ['Overview', 'Create', 'Connect', 'Grow']) {
      expect(html).toContain(title);
    }
    for (const label of [
      'Dashboard',
      'StyleBoxes',
      'Projects',
      'Portfolio',
      'Opportunities',
      'Team',
      'Me',
      'Progression',
      'Earnings',
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain('Preferences');
    expect(html).toContain('app-sidebar-scroll');
    expect(html).toContain('overflow-y-auto');
  });

  it('renders the designer-centric groups as list rows linking to the mapped routes', () => {
    const html = renderSidebar();

    expect(html).not.toContain('grid grid-cols-3');
    for (const href of [
      'href="#/dashboard"',
      'href="#/creative/styleboxes"',
      'href="#/creative/projects"',
      'href="#/me/portfolio"',
      'href="#/opportunities"',
      'href="#/team"',
      'href="#/me"',
      'href="#/insights"',
      'href="#/earnings"',
    ]) {
      expect(html).toContain(href);
    }
  });

  it('highlights the active route with Deep Burgundy and a gold accent', () => {
    const html = renderSidebar('/dashboard');

    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain('bg-nav-active');
    expect(html).toContain('bg-accent');
    expect(html).toContain('href="#/dashboard"');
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
    expect(resolution.section?.id).toBe('create');
    expect(buildBreadcrumbs(STUDIO_NAVIGATION.sections, '/creative/styleboxes')).toEqual([
      { label: 'Create' },
      { label: 'StyleBoxes' },
    ]);
  });

  it('keeps Studio navigation configuration and storage key stable', () => {
    expect(STUDIO_SIDEBAR_STORAGE_KEY).toBe('adorzia.studio.sidebar');
    expect(STUDIO_NAVIGATION.defaultPath).toBe('/dashboard');
    expect(STUDIO_IDENTITY.workspaceName).toBe('Maison Okafor');
    expect(STUDIO_NAVIGATION.sections.map((section) => section.items.length)).toEqual([
      1, 3, 2, 3,
    ]);
    expect(STUDIO_NAVIGATION.sections.map((section) => section.id)).toEqual([
      'overview',
      'create',
      'connect',
      'grow',
    ]);
    expect(
      STUDIO_NAVIGATION.sections.every((section) => section.variant === 'list'),
    ).toBe(true);
    expect(STUDIO_NAVIGATION.footer.title).toBe('Preferences');
    expect(STUDIO_NAVIGATION.footer.items.map((item) => item.label)).toEqual([
      'Settings',
      'Help & Support',
    ]);
  });

  it('supports collapsed mode with icon-only rows, tooltips and hidden headings', () => {
    const html = renderToStaticMarkup(
      <RouterProvider>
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
      </RouterProvider>,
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
      <RouterProvider>
        <SidebarSection title="Personal Workspace" collapsed>
          <SidebarTileNavItem
            to="/profile"
            icon={CircleUserRound}
            label="Profile"
            collapsed
          />
        </SidebarSection>
      </RouterProvider>,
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
    expect(html).toContain('aria-label="Expand sidebar"');
    expect(html).toContain('sr-only');
  });
});
