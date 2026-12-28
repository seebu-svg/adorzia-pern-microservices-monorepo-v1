import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';

import { cn } from '../utils/cn.js';
import { isPathActive } from './router.js';
import {
  SidebarFooter,
  SidebarNavItem,
  SidebarSection,
  SidebarTileNavItem,
  SidebarTreeGroup,
} from './sidebar-parts.js';
import type { AppIdentity, AppNavigation } from './types.js';

const SIDEBAR_ACTION_CLASS =
  'inline-flex size-8 items-center justify-center rounded-button text-muted-foreground transition-colors duration-150 hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

export interface AppSidebarProps {
  identity: AppIdentity;
  navigation: AppNavigation;
  activePath: string;
  collapsed: boolean;
  open: boolean;
  onClose: () => void;
  onToggleCollapsed: () => void;
  onNavigate?: (to: string) => void;
}

/**
 * Collapsible, independently scrolling left navigation with a fixed footer.
 * Renders as a fixed rail on desktop and an overlay drawer on mobile.
 */
export function AppSidebar({
  identity,
  navigation,
  activePath,
  collapsed,
  open,
  onClose,
  onToggleCollapsed,
  onNavigate,
}: AppSidebarProps) {
  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 top-[76px] z-20 bg-black/30 backdrop-blur-[1px] animate-[backdrop-enter_140ms_ease-out] lg:hidden"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        aria-label="Workspace navigation"
        className={cn(
          'fixed bottom-0 left-0 top-[76px] z-30 flex flex-col border-r border-border bg-sidebar text-foreground shadow-card-hover transition-[width] duration-200 ease-out animate-[sidebar-enter_180ms_ease-out] motion-reduce:transition-none lg:shadow-none',
          collapsed ? 'w-[72px]' : 'w-64',
        )}
      >
        {collapsed ? (
          <div className="flex shrink-0 flex-col items-center gap-2 pb-2 pt-4">
            <span
              aria-hidden="true"
              className="inline-flex size-9 items-center justify-center rounded-button bg-white p-1 ring-1 ring-accent/50"
            >
              <img
                src="/adorzia-icon.svg"
                alt=""
                width={28}
                height={28}
                draggable={false}
                className="size-full object-contain"
              />
            </span>
            <button
              type="button"
              onClick={onToggleCollapsed}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className={SIDEBAR_ACTION_CLASS}
            >
              <PanelLeftOpen
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-[18px]"
              />
            </button>
          </div>
        ) : (
          <div className="flex shrink-0 items-center justify-between gap-2 px-4 pb-2 pt-4">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                {identity.workspaceLabel}
              </p>
              <p className="mt-1 truncate font-sans text-base font-semibold tracking-tight text-foreground">
                {identity.workspaceName}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onToggleCollapsed}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className={cn(SIDEBAR_ACTION_CLASS, 'hidden lg:inline-flex')}
              >
                <PanelLeftClose
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-[18px]"
                />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className={cn(SIDEBAR_ACTION_CLASS, 'lg:hidden')}
              >
                <X
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-[18px]"
                />
              </button>
            </div>
          </div>
        )}

        <div
          className={cn(
            'app-sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain py-3',
            collapsed ? 'px-4' : 'px-3',
          )}
        >
          <div className={cn('flex flex-col', collapsed ? 'gap-3' : 'gap-5')}>
            {navigation.sections.map((section) => (
              <SidebarSection
                key={section.id}
                title={section.title}
                collapsed={collapsed}
                layout={section.variant ?? 'list'}
              >
                {section.items.map((item) =>
                  section.variant === 'tree' || item.children !== undefined ? (
                    <SidebarTreeGroup
                      key={item.id}
                      item={item}
                      activePath={activePath}
                      collapsed={collapsed}
                      onNavigate={onNavigate}
                    />
                  ) : section.variant === 'tiles' ? (
                    <SidebarTileNavItem
                      key={item.id}
                      to={item.to}
                      icon={item.icon}
                      label={item.label}
                      active={isPathActive(activePath, item.to)}
                      collapsed={collapsed}
                      onNavigate={onNavigate}
                    />
                  ) : (
                    <SidebarNavItem
                      key={item.id}
                      to={item.to}
                      icon={item.icon}
                      label={item.label}
                      count={item.badge}
                      active={isPathActive(activePath, item.to)}
                      collapsed={collapsed}
                      onNavigate={onNavigate}
                    />
                  ),
                )}
              </SidebarSection>
            ))}
          </div>
        </div>

        <SidebarFooter
          config={navigation.footer}
          collapsed={collapsed}
          activePath={activePath}
          onNavigate={onNavigate}
        />
      </aside>
    </>
  );
}
