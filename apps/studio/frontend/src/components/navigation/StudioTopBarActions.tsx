import { Search } from 'lucide-react';
import { NAV_ICON_BUTTON, cn } from '@adorzia/ui';

import { AccountMenu } from './AccountMenu';
import { HelpMenu } from './HelpMenu';
import { MessagesMenu } from './MessagesMenu';
import { NotificationsMenu } from './NotificationsMenu';

export interface StudioTopBarActionsProps {
  onOpenSearch: () => void;
}

/** Right-hand Studio top-navigation actions rendered into the shared shell. */
export function StudioTopBarActions({
  onOpenSearch,
}: StudioTopBarActionsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Search Studio"
        className={cn(NAV_ICON_BUTTON, 'md:hidden')}
      >
        <Search aria-hidden="true" className="size-[18px]" />
      </button>
      <div className="hidden sm:block">
        <MessagesMenu />
      </div>
      <NotificationsMenu />
      <div className="hidden xl:block">
        <HelpMenu />
      </div>
      <div
        className="mx-0.5 hidden h-7 w-px bg-border lg:block"
        aria-hidden="true"
      />
      <AccountMenu />
    </>
  );
}
