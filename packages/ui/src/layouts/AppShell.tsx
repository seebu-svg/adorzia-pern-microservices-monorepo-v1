import { useCallback, useMemo, useState, type ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { AppSidebar } from './AppSidebar.js';
import { AppTopBar } from './AppTopBar.js';
import { ContextualDrawer } from './ContextualDrawer.js';
import {
  AppShellContext,
  DrawerContext,
  type AppShellContextValue,
  type DrawerContextValue,
} from './context.js';
import { useRouter } from './router.js';
import {
  DEFAULT_SIDEBAR_STORAGE_KEY,
  useSidebarState,
} from './sidebar-preferences.js';
import type {
  AppIdentity,
  AppNavigation,
  ContextualDrawerContent,
} from './types.js';

export interface AppShellProps {
  identity: AppIdentity;
  navigation: AppNavigation;
  /** localStorage key used to persist the collapsed sidebar preference. */
  sidebarStorageKey?: string;
  /** Center slot for the fixed top navigation. */
  topbarCenter?: ReactNode;
  /** Right-aligned actions for the fixed top navigation. */
  topbarActions?: ReactNode;
  children: ReactNode;
}

/**
 * Shared application shell: fixed top navigation, collapsible left navigation
 * with a fixed footer, an independently scrolling main content region, and an
 * optional contextual right drawer. There is no global page footer.
 */
export function AppShell({
  identity,
  navigation,
  sidebarStorageKey = DEFAULT_SIDEBAR_STORAGE_KEY,
  topbarCenter,
  topbarActions,
  children,
}: AppShellProps) {
  const { path, navigate } = useRouter();
  const sidebar = useSidebarState(sidebarStorageKey);
  const { setOpen } = sidebar;
  const [drawerContent, setDrawerContent] =
    useState<ContextualDrawerContent | null>(null);

  const openDrawer = useCallback(
    (content: ContextualDrawerContent) => setDrawerContent(content),
    [],
  );
  const closeDrawer = useCallback(() => setDrawerContent(null), []);

  const handleSidebarNavigate = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      !window.matchMedia('(min-width: 1024px)').matches
    ) {
      setOpen(false);
    }
  }, [setOpen]);

  const shellValue = useMemo<AppShellContextValue>(
    () => ({ identity, navigation, path, navigate, sidebar }),
    [identity, navigation, path, navigate, sidebar],
  );
  const drawerValue = useMemo<DrawerContextValue>(
    () => ({ drawer: drawerContent, openDrawer, closeDrawer }),
    [drawerContent, openDrawer, closeDrawer],
  );

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground">
      <AppShellContext.Provider value={shellValue}>
        <DrawerContext.Provider value={drawerValue}>
          <AppTopBar
            identity={identity}
            sidebarOpen={sidebar.open}
            sidebarCollapsed={sidebar.collapsed}
            onToggleSidebar={sidebar.toggleOpen}
            onToggleSidebarCollapsed={sidebar.toggleCollapsed}
            center={topbarCenter}
            actions={topbarActions}
          />
          <AppSidebar
            identity={identity}
            navigation={navigation}
            activePath={path}
            collapsed={sidebar.collapsed}
            open={sidebar.open}
            onClose={() => setOpen(false)}
            onNavigate={handleSidebarNavigate}
          />
          <div
            className={cn(
              'flex h-screen flex-col pt-[76px] transition-[padding] duration-200 ease-out motion-reduce:transition-none',
              sidebar.open && (sidebar.collapsed ? 'lg:pl-[72px]' : 'lg:pl-64'),
            )}
          >
            <main
              data-app-main
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
            >
              {children}
            </main>
          </div>
          <ContextualDrawer
            open={drawerContent !== null}
            content={drawerContent}
            onClose={closeDrawer}
          />
        </DrawerContext.Provider>
      </AppShellContext.Provider>
    </div>
  );
}
