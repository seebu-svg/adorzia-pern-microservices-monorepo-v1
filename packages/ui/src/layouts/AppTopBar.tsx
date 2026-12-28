import { PanelLeft } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '../utils/cn.js';
import { Link } from './router.js';
import type { AppIdentity } from './types.js';

/** Shared trigger styling for top-navigation icon buttons. */
export const NAV_ICON_BUTTON =
  'relative inline-flex size-10 shrink-0 items-center justify-center rounded-button text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export interface AppTopBarProps {
  identity: AppIdentity;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  /** Center slot — search, command trigger, or contextual controls. */
  center?: ReactNode;
  /** Right-aligned actions — menus, notifications, account. */
  actions?: ReactNode;
}

/** Fixed application top navigation shared by every workspace app. */
export function AppTopBar({
  identity,
  sidebarOpen,
  onToggleSidebar,
  center,
  actions,
}: AppTopBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[76px] w-full border-b border-border bg-topbar/95 backdrop-blur supports-[backdrop-filter]:bg-topbar/85">
      <div className="flex h-full w-full items-center gap-3 px-4 sm:gap-4 sm:px-6">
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
