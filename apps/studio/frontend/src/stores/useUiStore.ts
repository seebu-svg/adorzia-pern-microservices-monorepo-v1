import type { ThemePreference } from '@adorzia/ui';
import { create } from 'zustand';

export type { ThemePreference };

interface UiState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  theme: ThemePreference;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setTheme: (theme: ThemePreference) => void;
}

/** Global client-side UI state (layout preferences only — server data lives in TanStack Query). */
export const useUiStore = create<UiState>()((set) => ({
  // Open by default on desktop workspaces; collapsed/closed on small viewports.
  sidebarOpen: typeof window === 'undefined' ? true : window.innerWidth >= 1024,
  sidebarCollapsed: false,
  theme: 'light',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toggleSidebarCollapsed: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setTheme: (theme) => set({ theme }),
}));
