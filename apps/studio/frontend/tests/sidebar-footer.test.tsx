import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { AppSidebar, RouterProvider, SidebarFooter } from '@adorzia/ui';

import {
  STUDIO_IDENTITY,
  STUDIO_NAVIGATION,
} from '../src/components/navigation/sidebarNav';

describe('Studio sidebar footer', () => {
  it('renders a bottom-anchored Preferences section with both navigation items', () => {
    const html = renderToStaticMarkup(
      <RouterProvider>
        <SidebarFooter config={STUDIO_NAVIGATION.footer} activePath="/settings" />
      </RouterProvider>,
    );

    expect(html).toContain('<footer');
    expect(html).toContain('mt-auto');
    expect(html).toContain('border-t border-border');
    expect(html).toContain('Preferences');
    expect(html).toContain('href="#/settings"');
    expect(html).toContain('href="#/help-support"');
    expect(html).toContain('Settings');
    expect(html).toContain('Help &amp; Support');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('h-10');
    expect(html).toContain('size-[18px]');
    expect(html).toContain('text-[13px]');
    expect(html).toContain('font-medium');
  });

  it('collapses to icon-only rows with labelled tooltips wired via aria-describedby', () => {
    const html = renderToStaticMarkup(
      <RouterProvider>
        <SidebarFooter config={STUDIO_NAVIGATION.footer} collapsed />
      </RouterProvider>,
    );

    expect(html).toContain('sr-only');
    expect(html).toContain('w-10');
    expect(html).toContain('aria-label="Settings"');
    expect(html).toContain('aria-label="Help &amp; Support"');
    expect(html).toContain('aria-describedby="');
    expect(html).toContain('role="tooltip"');
    expect(html).not.toContain('flex-1 truncate');
  });

  it('mounts the footer inside the shared bottom-anchored workspace sidebar', () => {
    const html = renderToStaticMarkup(
      <RouterProvider>
        <AppSidebar
          identity={STUDIO_IDENTITY}
          navigation={STUDIO_NAVIGATION}
          activePath="/dashboard"
          collapsed={false}
          open
          onClose={() => {}}
          onToggleCollapsed={() => {}}
        />
      </RouterProvider>,
    );

    expect(html).toContain('aria-label="Workspace navigation"');
    expect(html).toContain('<footer');
    expect(html).toContain('Preferences');
  });
});
