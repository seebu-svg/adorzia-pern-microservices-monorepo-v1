import { create } from 'zustand';

export type ThemePreference = 'system' | 'light' | 'dark';

interface UiState {
  sidebarOpen: boolean;
  theme: ThemePreference;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: ThemePreference) => void;
}

/** Global client-side UI state (layout preferences only — server data lives in TanStack Query). */
export const useUiStore = create<UiState>()((set) => ({
  sidebarOpen: false,
  theme: 'system',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setTheme: (theme) => set({ theme }),
}));
