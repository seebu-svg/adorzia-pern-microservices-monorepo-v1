import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  AppShell,
  Link,
  buttonVariants,
  cn,
  findActiveNavItem,
  useAppPath,
} from '@adorzia/ui';

import {
  BRANDS_IDENTITY,
  BRANDS_NAVIGATION,
  BRANDS_SIDEBAR_STORAGE_KEY,
} from '../config/navigation';

/** Contextual top-bar indicator derived from the active navigation item. */
function BrandsContextPill() {
  const path = useAppPath();
  const active = findActiveNavItem(BRANDS_NAVIGATION.sections, path);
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

function BrandsTopBarActions() {
  return (
    <>
      <Link
        to="/recruitment/briefs"
        className={cn(
          buttonVariants({ variant: 'primary', size: 'sm' }),
          'hidden sm:inline-flex',
        )}
      >
        <Plus aria-hidden="true" className="size-3.5" />
        New brief
      </Link>
      <div className="ml-1 flex items-center gap-2 rounded-button border border-border bg-background/60 p-1 pr-3">
        <span
          aria-hidden="true"
          className="inline-flex size-8 items-center justify-center rounded-button bg-primary text-xs font-semibold text-primary-foreground"
        >
          LF
        </span>
        <span className="hidden flex-col leading-tight lg:flex">
          <span className="text-[13px] font-medium text-foreground">
            Lena Fischer
          </span>
          <span className="text-[11px] text-muted-foreground">
            Brand Director
          </span>
        </span>
      </div>
    </>
  );
}

/**
 * Brands business workspace layout: shared AppShell configured with the Brands
 * navigation, contextual top-bar pill and recruitment quick action.
 */
export function BrandsLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell
      identity={BRANDS_IDENTITY}
      navigation={BRANDS_NAVIGATION}
      sidebarStorageKey={BRANDS_SIDEBAR_STORAGE_KEY}
      topbarCenter={<BrandsContextPill />}
      topbarActions={<BrandsTopBarActions />}
    >
      {children}
    </AppShell>
  );
}
