import type { ComponentType, ReactNode } from 'react';

/**
 * Structural icon contract matching Lucide icons without coupling the shared
 * package to a particular icon implementation.
 */
export type NavIcon = ComponentType<{
  className?: string;
  strokeWidth?: number;
  'aria-hidden'?: boolean | 'true' | 'false';
}>;

export type NavSectionVariant = 'list' | 'tiles' | 'tree';

export interface NavItem {
  id: string;
  label: string;
  /** App-relative route path, e.g. "/creative/styleboxes". */
  to: string;
  icon?: NavIcon;
  /** Optional count or short label rendered as a pill beside the item. */
  badge?: string | number;
  /** Short description used for tooltips and search. */
  description?: string;
  /** Nested routes — parents stay active while a descendant is active. */
  children?: readonly NavItem[];
  /** Tree groups can render expanded before they contain the active route. */
  defaultExpanded?: boolean;
}

export interface NavSection {
  id: string;
  title: string;
  variant?: NavSectionVariant;
  items: readonly NavItem[];
}

export interface SidebarFooterLink {
  id: string;
  label: string;
  to: string;
  icon?: NavIcon;
}

export interface SidebarFooterConfig {
  title: string;
  items: readonly SidebarFooterLink[];
}

export interface AppNavigation {
  /** Route path shown when the app loads without a hash. */
  defaultPath: string;
  sections: readonly NavSection[];
  footer: SidebarFooterConfig;
}

export interface AppIdentity {
  /** Uppercase brand wordmark, e.g. "ADORZIA". */
  brand: string;
  /** Product name shown under the wordmark, e.g. "Studio". */
  appName: string;
  /** Label above the workspace name in the sidebar, e.g. "Workspace". */
  workspaceLabel: string;
  workspaceName: string;
  /** Route path the brand wordmark links to. */
  homePath: string;
}

export interface BreadcrumbItem {
  label: string;
  /** When set, the breadcrumb links to this route path. */
  to?: string;
}

/** Content width / layout override for a page shell. */
export type ContentLayout = 'centered' | 'wide' | 'full';

export interface ContextualDrawerContent {
  title: string;
  subtitle?: string;
  description?: string;
  width?: 'sm' | 'md' | 'lg';
  content: ReactNode;
  footer?: ReactNode;
}

export interface SidebarState {
  /** Whether the sidebar is currently shown (mobile overlay or desktop rail). */
  open: boolean;
  /** Whether the desktop sidebar is collapsed to an icon rail. */
  collapsed: boolean;
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  setCollapsed: (collapsed: boolean) => void;
  toggleCollapsed: () => void;
}
