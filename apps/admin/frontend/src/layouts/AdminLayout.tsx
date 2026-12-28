import { ShieldAlert } from 'lucide-react';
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
  ADMIN_IDENTITY,
  ADMIN_NAVIGATION,
  ADMIN_SIDEBAR_STORAGE_KEY,
} from '../config/navigation';
import { ADMIN_VERIFICATION_QUEUE, verificationDrawerRecord } from '../data/mock';
import { useAdminInspectorDrawer } from '../hooks/useAdminInspectorDrawer';

/** Contextual top-bar indicator derived from the active navigation item. */
function AdminContextPill() {
  const path = useAppPath();
  const active = findActiveNavItem(ADMIN_NAVIGATION.sections, path);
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

function AdminTopBarActions() {
  const openInspector = useAdminInspectorDrawer();
  const nextReview = ADMIN_VERIFICATION_QUEUE.find(
    (record) => record.status === 'pending',
  );

  return (
    <>
      <Link
        to="/governance/verification/queue"
        className={cn(
          buttonVariants({ variant: 'primary', size: 'sm' }),
          'hidden sm:inline-flex',
        )}
      >
        <ShieldAlert aria-hidden="true" className="size-3.5" />
        Review queue
      </Link>
      {nextReview ? (
        <button
          type="button"
          onClick={() => openInspector(verificationDrawerRecord(nextReview))}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          Inspect next
        </button>
      ) : null}
      <div className="ml-1 flex items-center gap-2 rounded-button border border-border bg-background/60 p-1 pr-3">
        <span
          aria-hidden="true"
          className="inline-flex size-8 items-center justify-center rounded-button bg-primary text-xs font-semibold text-primary-foreground"
        >
          PA
        </span>
        <span className="hidden flex-col leading-tight lg:flex">
          <span className="text-[13px] font-medium text-foreground">
            Nadia Haddad
          </span>
          <span className="text-[11px] text-muted-foreground">
            Platform Admin
          </span>
        </span>
      </div>
    </>
  );
}

/**
 * Admin ecosystem control center layout: shared AppShell configured with the
 * grouped hierarchical navigation, contextual top-bar pill and inspection
 * quick actions.
 */
export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell
      identity={ADMIN_IDENTITY}
      navigation={ADMIN_NAVIGATION}
      sidebarStorageKey={ADMIN_SIDEBAR_STORAGE_KEY}
      topbarCenter={<AdminContextPill />}
      topbarActions={<AdminTopBarActions />}
    >
      {children}
    </AppShell>
  );
}
