import { createContext, useContext } from 'react';

import type {
  AppIdentity,
  AppNavigation,
  ContextualDrawerContent,
  SidebarState,
} from './types.js';
import type { NavigateOptions } from './router.js';

export interface AppShellContextValue {
  identity: AppIdentity;
  navigation: AppNavigation;
  path: string;
  navigate: (to: string, options?: NavigateOptions) => void;
  sidebar: SidebarState;
}

export const AppShellContext = createContext<AppShellContextValue | null>(null);

export function useAppShell(): AppShellContextValue {
  const value = useContext(AppShellContext);
  if (!value) {
    throw new Error('useAppShell must be used within an AppShell');
  }
  return value;
}

export interface DrawerContextValue {
  drawer: ContextualDrawerContent | null;
  openDrawer: (content: ContextualDrawerContent) => void;
  closeDrawer: () => void;
}

export const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useAppDrawer(): DrawerContextValue {
  const value = useContext(DrawerContext);
  if (!value) {
    throw new Error('useAppDrawer must be used within an AppShell');
  }
  return value;
}

/** The sidebar controller for the enclosing AppShell. */
export function useSidebar(): SidebarState {
  return useAppShell().sidebar;
}
