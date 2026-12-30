import { PanelLeft, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useId, type ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { Link } from './router.js';
import { Tooltip } from './Tooltip.js';
import type { AppIdentity } from './types.js';

/** Shared trigger styling for top-navigation icon buttons. */
export const NAV_ICON_BUTTON =
  'relative inline-flex size-10 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export interface AppTopBarProps {
  identity: AppIdentity;
  sidebarOpen: boolean;
  /** Whether the desktop sidebar is collapsed to its icon rail. */
  sidebarCollapsed?: boolean;
  onToggleSidebar: () => void;
  /** Collapses or expands the desktop sidebar from its boundary handle. */
  onToggleSidebarCollapsed?: () => void;
  /** Center slot: search, command trigger, or contextual controls. */
  center?: ReactNode;
  /** Right-aligned actions: menus, notifications, account. */
  actions?: ReactNode;
}

/** Fixed application top navigation shared by every workspace app. */
export function AppTopBar({
  identity,
  sidebarOpen,
  sidebarCollapsed = false,
  onToggleSidebar,
  onToggleSidebarCollapsed,
  center,
  actions,
}: AppTopBarProps) {
  const collapseTooltipId = useId();
  const collapseLabel = sidebarCollapsed
    ? 'Expand sidebar'
    : 'Collapse sidebar';

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[76px] w-full border-b border-border bg-topbar/95 backdrop-blur supports-[backdrop-filter]:bg-topbar/85">
      {sidebarOpen && onToggleSidebarCollapsed ? (
        <div
          className={cn(
            'pointer-events-none absolute inset-y-0 left-0 z-10 hidden items-center transition-transform duration-200 ease-out motion-reduce:transition-none lg:flex',
            sidebarCollapsed ? 'translate-x-[72px]' : 'translate-x-64',
          )}
        >
          <Tooltip
            id={collapseTooltipId}
            content={collapseLabel}
            side="bottom"
            className="pointer-events-auto -translate-x-1/2"
          >
            <button
              type="button"
              onClick={onToggleSidebarCollapsed}
              aria-label={collapseLabel}
              aria-describedby={collapseTooltipId}
              aria-expanded={!sidebarCollapsed}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-topbar text-muted-foreground shadow-sm transition-colors duration-150 hover:border-accent/60 hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-[18px]"
                />
              ) : (
                <PanelLeftClose
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-[18px]"
                />
              )}
            </button>
          </Tooltip>
        </div>
      ) : null}
      <div
        className={cn(
          'flex h-full w-full items-center gap-3 px-4 transition-[padding] duration-200 ease-out sm:gap-4 sm:px-6 motion-reduce:transition-none',
          sidebarOpen && sidebarCollapsed && 'lg:pl-[100px]',
        )}
      >
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            aria-pressed={sidebarOpen}
            className={cn(
              NAV_ICON_BUTTON,
              sidebarOpen && 'bg-background text-foreground',
            )}
          >
            <PanelLeft aria-hidden="true" className="size-5" />
          </button>
          <Link
            to={identity.homePath}
            aria-label={`${identity.brand} ${identity.appName} home`}
            className="group flex flex-col rounded-sm leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="font-logo text-[19px] font-semibold leading-none tracking-[0.14em] text-foreground transition-colors group-hover:text-link sm:text-[21px]">
              {identity.brand}
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase leading-none tracking-[0.42em] text-muted-foreground sm:text-[10px]">
              {identity.appName}
            </span>
          </Link>
        </div>

        <div className="flex min-w-0 flex-1 justify-center px-1 sm:px-2">
          {center}
        </div>

        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
          {actions}
        </div>
      </div>
    </header>
  );
}
