import { CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  AppShell,
  buttonVariants,
  cn,
  findActiveNavItem,
  useAppPath,
} from '@adorzia/ui';

import {
  SPOTLIGHT_IDENTITY,
  SPOTLIGHT_NAVIGATION,
  SPOTLIGHT_SIDEBAR_STORAGE_KEY,
} from '../config/navigation';
import { SPOTLIGHT_EVENT, eventDrawerRecord } from '../data/mock';
import { useSpotlightDetailDrawer } from '../hooks/useSpotlightDetailDrawer';

/** Contextual top-bar indicator derived from the active navigation item. */
function SpotlightContextPill() {
  const path = useAppPath();
  const active = findActiveNavItem(SPOTLIGHT_NAVIGATION.sections, path);
  if (!active) return null;
  const Icon = active.icon;
  return (
    <div className="hidden min-w-0 items-center gap-2.5 rounded-button border border-border bg-input px-3.5 py-2 text-sm text-muted-foreground md:flex">
      {Icon ? (
        <Icon
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 shrink-0 text-accent"
        />
      ) : null}
      <span className="truncate">
        <span className="font-medium text-foreground">{active.label}</span>
        {active.description ? <span> · {active.description}</span> : null}
      </span>
    </div>
  );
}

function SpotlightTopBarActions() {
  const openDetail = useSpotlightDetailDrawer();

  return (
    <>
      <button
        type="button"
        onClick={() => openDetail(eventDrawerRecord(SPOTLIGHT_EVENT))}
        className={cn(
          buttonVariants({ variant: 'primary', size: 'sm' }),
          'hidden sm:inline-flex',
        )}
      >
        <CalendarDays aria-hidden="true" className="size-3.5" />
        Event details
      </button>
      <div className="ml-1 flex items-center gap-2 rounded-button border border-border bg-background/60 p-1 pr-3">
        <span
          aria-hidden="true"
          className="inline-flex size-8 items-center justify-center rounded-button bg-primary text-xs font-semibold text-primary-foreground"
        >
          EV
        </span>
        <span className="hidden flex-col leading-tight lg:flex">
          <span className="text-[13px] font-medium text-foreground">
            Event Office
          </span>
          <span className="text-[11px] text-muted-foreground">
            Spotlight producer
          </span>
        </span>
      </div>
    </>
  );
}

/**
 * Spotlight event workspace layout: shared AppShell configured with the
 * event-centric navigation, active stage pill and event details quick action.
 */
export function SpotlightLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell
      identity={SPOTLIGHT_IDENTITY}
      navigation={SPOTLIGHT_NAVIGATION}
      sidebarStorageKey={SPOTLIGHT_SIDEBAR_STORAGE_KEY}
      topbarCenter={<SpotlightContextPill />}
      topbarActions={<SpotlightTopBarActions />}
    >
      {children}
    </AppShell>
  );
}
