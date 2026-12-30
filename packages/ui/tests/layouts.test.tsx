import { Boxes, LayoutDashboard, Settings } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import {
  AppShell,
  AppSidebar,
  AppTopBar,
  BrowserRouter,
  buildBreadcrumbs,
  ContextualDrawer,
  isPathActive,
  matchRoute,
  normalizePath,
  PageHeader,
  PageShell,
  readSidebarCollapsed,
  resolveAppPath,
  resolveNavTrail,
  RouterProvider,
  SidebarFooter,
  SidebarNavItem,
  SidebarSection,
  SidebarTreeGroup,
  toBrowserPath,
  toHashPath,
  useAppDrawer,
  writeSidebarCollapsed,
  type AppIdentity,
  type AppNavigation,
} from '../src/index.js';

const IDENTITY: AppIdentity = {
  brand: 'ADORZIA',
  appName: 'Studio',
  workspaceLabel: 'Workspace',
  workspaceName: 'Maison Okafor',
  homePath: '/dashboard',
};

const NAVIGATION: AppNavigation = {
  defaultPath: '/dashboard',
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      variant: 'list',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          to: '/dashboard',
          icon: LayoutDashboard,
        },
      ],
    },
    {
      id: 'creative',
      title: 'Creative Workspace',
      variant: 'list',
      items: [
        {
          id: 'styleboxes',
          label: 'StyleBoxes',
          to: '/creative/styleboxes',
          icon: Boxes,
          children: [
            {
              id: 'stylebox-detail',
              label: 'Collection detail',
              to: '/creative/styleboxes/collection',
              defaultExpanded: true,
            },
          ],
        },
      ],
    },
  ],
  footer: {
    title: 'Preferences',
    items: [
      { id: 'settings', label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
};

describe('shared router utilities', () => {
  it('normalises route paths and hash hrefs', () => {
    expect(normalizePath('#/creative/styleboxes/')).toBe(
      '/creative/styleboxes',
    );
    expect(normalizePath('creative')).toBe('/creative');
    expect(normalizePath('')).toBe('/');
    expect(toHashPath('/creative/styleboxes')).toBe('#/creative/styleboxes');
    expect(toBrowserPath('creative/styleboxes/')).toBe('/creative/styleboxes');
    expect(resolveAppPath('/', '/dashboard')).toBe('/dashboard');
    expect(resolveAppPath('/profile', '/dashboard')).toBe('/profile');
  });

  it('detects nested active routes', () => {
    expect(isPathActive('/creative/styleboxes', '/creative/styleboxes')).toBe(
      true,
    );
    expect(
      isPathActive('/creative/styleboxes/collection', '/creative/styleboxes'),
    ).toBe(true);
    expect(
      isPathActive(
        '/creative/styleboxes/collection',
        '/creative/styleboxes',
        true,
      ),
    ).toBe(false);
    expect(isPathActive('/creative/styleboxes', '/creative/projects')).toBe(
      false,
    );
    expect(isPathActive('/creative/styleboxes', '/')).toBe(false);
  });

  it('matches exact routes, falls back to the deepest nested parent and root', () => {
    const routes = [
      { path: '/dashboard', id: 'dashboard' },
      { path: '/creative/styleboxes', id: 'styleboxes' },
      { path: '/', id: 'root' },
    ];
    expect(matchRoute(routes, '/creative/styleboxes')?.id).toBe('styleboxes');
    expect(matchRoute(routes, '/creative/styleboxes/collection')?.id).toBe(
      'styleboxes',
    );
    expect(matchRoute(routes, '/unknown')?.id).toBe('root');
    expect(matchRoute(routes.slice(0, 2), '/unknown')).toBeUndefined();
  });

  it('resolves nav trails and breadcrumbs from the hierarchy', () => {
    const resolution = resolveNavTrail(
      NAVIGATION.sections,
      '/creative/styleboxes/collection',
    );
    expect(resolution.section?.id).toBe('creative');
    expect(resolution.trail.map((item) => item.label)).toEqual([
      'StyleBoxes',
      'Collection detail',
    ]);

    const crumbs = buildBreadcrumbs(
      NAVIGATION.sections,
      '/creative/styleboxes/collection',
    );
    expect(crumbs).toEqual([
      { label: 'Creative Workspace' },
      { label: 'StyleBoxes', to: '/creative/styleboxes' },
      { label: 'Collection detail' },
    ]);
  });
});

describe('shared sidebar navigation', () => {
  it('renders sections, active state and the configured footer', () => {
    const html = renderToStaticMarkup(
      <AppSidebar
        identity={IDENTITY}
        navigation={NAVIGATION}
        activePath="/creative/styleboxes/collection"
        collapsed={false}
        open
        onClose={() => {}}
      />,
    );

    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('Overview');
    expect(html).toContain('Creative Workspace');
    expect(html).toContain('app-sidebar-scroll');
    expect(html).toContain('overflow-y-auto');
    expect(html).toContain('href="#/creative/styleboxes"');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('bg-nav-active');
    expect(html).toContain('Preferences');
    expect(html).toContain('href="#/settings"');
    expect(html).toContain('StyleBoxes');
    expect(html).toContain('Collection detail');
  });

  it('supports collapsed icon-only rows with tooltips', () => {
    const html = renderToStaticMarkup(
      <SidebarSection title="Overview" collapsed>
        <SidebarNavItem
          to="/dashboard"
          icon={LayoutDashboard}
          label="Dashboard"
          collapsed
        />
      </SidebarSection>,
    );

    expect(html).toContain('sr-only');
    expect(html).toContain('aria-label="Dashboard"');
    expect(html).toContain('aria-describedby="');
    expect(html).toContain('role="tooltip"');
    expect(html).not.toContain('flex-1 truncate');
  });

  it('renders configuration-driven footer links', () => {
    const html = renderToStaticMarkup(
      <SidebarFooter config={NAVIGATION.footer} activePath="/settings" />,
    );
    expect(html).toContain('<footer');
    expect(html).toContain('mt-auto');
    expect(html).toContain('Preferences');
    expect(html).toContain('href="#/settings"');
    expect(html).toContain('aria-current="page"');
  });

  it('renders nested tree groups with expandable children', () => {
    const html = renderToStaticMarkup(
      <SidebarTreeGroup
        item={NAVIGATION.sections[1]!.items[0]!}
        activePath="/creative/styleboxes/collection"
      />,
    );
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('Collection detail');
    expect(html).toContain('border-l border-border/70');
  });
});

describe('shared application shell', () => {
  it('renders clean browser-history hrefs with BrowserRouter', () => {
    const html = renderToStaticMarkup(
      <BrowserRouter defaultPath="/dashboard">
        <AppSidebar
          identity={IDENTITY}
          navigation={NAVIGATION}
          activePath="/creative/styleboxes/collection"
          collapsed={false}
          open
          onClose={() => {}}
        />
      </BrowserRouter>,
    );

    expect(html).toContain('href="/creative/styleboxes"');
    expect(html).toContain('href="/settings"');
    expect(html).not.toContain('href="#/');
  });

  it('renders fixed top nav, collapsible sidebar, scrollable main and no global footer', () => {
    const html = renderToStaticMarkup(
      <RouterProvider defaultPath="/dashboard">
        <AppShell identity={IDENTITY} navigation={NAVIGATION}>
          <PageShell title="Dashboard" description="Workspace overview">
            <p>Bento content</p>
          </PageShell>
        </AppShell>
      </RouterProvider>,
    );

    expect(html).toContain('<header');
    expect(html).toContain('h-[76px]');
    expect(html).toContain('aria-label="Toggle sidebar"');
    expect(html).toContain('aria-label="Collapse sidebar"');
    expect(html).toContain('translate-x-64');
    expect(html).toContain('ADORZIA');
    expect(html).toContain('Studio');
    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('data-app-main');
    expect(html).toContain('min-h-0 flex-1 overflow-y-auto');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Dashboard');
    expect(html).toContain('Bento content');
    expect(html).not.toContain('local development environment');
  });

  it('aligns the top-bar collapse handle with the expanded and collapsed sidebar boundary', () => {
    const expanded = renderToStaticMarkup(
      <AppTopBar
        identity={IDENTITY}
        sidebarOpen
        onToggleSidebar={() => {}}
        onToggleSidebarCollapsed={() => {}}
      />,
    );

    expect(expanded).toContain('aria-label="Collapse sidebar"');
    expect(expanded).toContain('translate-x-64');
    expect(expanded).toContain('transition-transform duration-200 ease-out');
    expect(expanded).toContain('aria-expanded="true"');
    expect(expanded).toContain('role="tooltip"');
    expect(expanded).toContain('aria-describedby="');

    const collapsed = renderToStaticMarkup(
      <AppTopBar
        identity={IDENTITY}
        sidebarOpen
        sidebarCollapsed
        onToggleSidebar={() => {}}
        onToggleSidebarCollapsed={() => {}}
      />,
    );

    expect(collapsed).toContain('aria-label="Expand sidebar"');
    expect(collapsed).toContain('translate-x-[72px]');
    expect(collapsed).toContain('lg:pl-[100px]');
    expect(collapsed).toContain('aria-expanded="false"');
    expect(collapsed).toContain('Expand sidebar');
  });

  it('derives contextual breadcrumbs and page actions in the page header', () => {
    const html = renderToStaticMarkup(
      <PageHeader
        title="StyleBoxes"
        breadcrumbs={[{ label: 'Creative Workspace' }, { label: 'StyleBoxes' }]}
        actions={<button type="button">New StyleBox</button>}
        meta={<span>12 total</span>}
      />,
    );

    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('Creative Workspace');
    expect(html).toContain('New StyleBox');
    expect(html).toContain('12 total');
  });

  it('supports page-specific layout overrides', () => {
    const html = renderToStaticMarkup(
      <PageShell
        title="Full-bleed board"
        layout="full"
        hideHeader
        contentClassName="board-grid"
      >
        <div>Board</div>
      </PageShell>,
    );

    expect(html).toContain('w-full');
    expect(html).toContain('board-grid');
    expect(html).not.toContain('aria-label="Breadcrumb"');
  });

  it('renders the optional contextual drawer when open', () => {
    const html = renderToStaticMarkup(
      <ContextualDrawer
        open
        onClose={() => {}}
        content={{
          title: 'Velvet Noir · Look 04',
          subtitle: 'Evening gown',
          content: <p>Drawer body</p>,
          footer: <button type="button">Open work</button>,
        }}
      />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('Velvet Noir · Look 04');
    expect(html).toContain('Drawer body');
    expect(html).toContain('Open work');
    expect(html).toContain('aria-label="Close drawer"');
  });

  it('exposes a drawer controller to pages inside the shell', () => {
    function DrawerProbe() {
      const { openDrawer } = useAppDrawer();
      return (
        <button
          type="button"
          onClick={() => openDrawer({ title: 'Details', content: null })}
        >
          Open details
        </button>
      );
    }

    const html = renderToStaticMarkup(
      <RouterProvider defaultPath="/dashboard">
        <AppShell identity={IDENTITY} navigation={NAVIGATION}>
          <DrawerProbe />
        </AppShell>
      </RouterProvider>,
    );
    expect(html).toContain('Open details');
  });
});

describe('sidebar preference persistence', () => {
  it('persists the collapsed preference per storage key', () => {
    const entries = new Map<string, string>();
    const storage = {
      getItem: (key: string) => entries.get(key) ?? null,
      setItem: (key: string, value: string) => {
        entries.set(key, value);
      },
    };

    expect(readSidebarCollapsed(storage, 'adorzia.studio.sidebar')).toBe(false);
    writeSidebarCollapsed(storage, true, 'adorzia.studio.sidebar');
    expect(entries.get('adorzia.studio.sidebar')).toBe('collapsed');
    expect(readSidebarCollapsed(storage, 'adorzia.studio.sidebar')).toBe(true);
    expect(readSidebarCollapsed(storage, 'adorzia.admin.sidebar')).toBe(false);
  });
});
