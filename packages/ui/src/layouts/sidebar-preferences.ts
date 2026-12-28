import { useCallback, useEffect, useMemo, useState } from 'react';

import type { SidebarState } from './types.js';

export interface SidebarStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const DEFAULT_SIDEBAR_STORAGE_KEY = 'adorzia.sidebar';
const DESKTOP_QUERY = '(min-width: 1024px)';

export function readSidebarCollapsed(
  storage: SidebarStorage | undefined,
  storageKey: string = DEFAULT_SIDEBAR_STORAGE_KEY,
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(storageKey) === 'collapsed';
  } catch {
    return false;
  }
}

export function writeSidebarCollapsed(
  storage: SidebarStorage | undefined,
  collapsed: boolean,
  storageKey: string = DEFAULT_SIDEBAR_STORAGE_KEY,
): void {
  if (!storage) return;
  try {
    storage.setItem(storageKey, collapsed ? 'collapsed' : 'expanded');
  } catch {
    // Preference persistence is best-effort (private mode, quota, etc.).
  }
}

function readDomStorage(): SidebarStorage | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.localStorage;
}

function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return true;
  if (typeof window.matchMedia !== 'function') return true;
  return window.matchMedia(DESKTOP_QUERY).matches;
}

/**
 * Persistent sidebar state shared across the workspace apps.
 * Collapsed preference is stored per-app under `storageKey`; the open state
 * defaults to open on desktop and closed (overlay) on smaller viewports.
 */
export function useSidebarState(
  storageKey: string = DEFAULT_SIDEBAR_STORAGE_KEY,
  options?: { defaultOpen?: boolean },
): SidebarState {
  const [open, setOpenState] = useState<boolean>(
    () => options?.defaultOpen ?? isDesktopViewport(),
  );
  const [collapsed, setCollapsedState] = useState<boolean>(() =>
    readSidebarCollapsed(readDomStorage(), storageKey),
  );

  useEffect(() => {
    writeSidebarCollapsed(readDomStorage(), collapsed, storageKey);
  }, [collapsed, storageKey]);

  const setOpen = useCallback((next: boolean) => setOpenState(next), []);
  const toggleOpen = useCallback(() => setOpenState((prev) => !prev), []);
  const setCollapsed = useCallback((next: boolean) => setCollapsedState(next), []);
  const toggleCollapsed = useCallback(
    () => setCollapsedState((prev) => !prev),
    [],
  );

  return useMemo<SidebarState>(
    () => ({
      open,
      collapsed,
      setOpen,
      toggleOpen,
      setCollapsed,
      toggleCollapsed,
    }),
    [open, collapsed, setOpen, toggleOpen, setCollapsed, toggleCollapsed],
  );
}
