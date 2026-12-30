import {
  BadgeCheck,
  Bell,
  CalendarClock,
  CreditCard,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { cn, Link } from '@adorzia/ui';

import {
  countUnread,
  useNotificationsStore,
} from '../../stores/useNotificationsStore';
import { NavigationDropdown } from './NavigationDropdown';
import type { NotificationKind } from './data';
import { NAV_ICON_BUTTON } from './styles';

const KIND_ICONS: Record<NotificationKind, { icon: LucideIcon; tone: string }> =
  {
    review: { icon: CalendarClock, tone: 'text-info-text' },
    collaboration: { icon: Users, tone: 'text-gold-text' },
    verification: { icon: BadgeCheck, tone: 'text-gold-text' },
    payout: { icon: CreditCard, tone: 'text-success-text' },
  };

/** Notifications dropdown with unread indicator and activity feed. */
export function NotificationsMenu() {
  const notifications = useNotificationsStore((state) => state.notifications);
  const unreadCount = countUnread(notifications);

  return (
    <NavigationDropdown
      label="Notifications"
      align="right"
      panelClassName="w-[min(23rem,calc(100vw-2rem))]"
      trigger={({ open, toggle, triggerId, panelId }) => (
        <button
          id={triggerId}
          type="button"
          onClick={toggle}
          aria-label={`Notifications (${unreadCount} unread)`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className={cn(
            NAV_ICON_BUTTON,
            open && 'bg-background text-foreground',
          )}
        >
          <Bell aria-hidden="true" className="size-[18px]" />
          {unreadCount > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground ring-2 ring-topbar">
              {unreadCount}
            </span>
          ) : null}
        </button>
      )}
    >
      {({ close }) => (
        <div>
          <div className="flex items-center justify-between gap-2 px-2.5 pb-2 pt-1.5">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Notifications
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {unreadCount} new updates
              </p>
            </div>
            <span className="rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-text">
              Activity
            </span>
          </div>

          <ul
            className="flex flex-col gap-0.5"
            aria-label="Recent notifications"
          >
            {notifications.map((notification) => {
              const { icon: Icon, tone } = KIND_ICONS[notification.kind];
              return (
                <li key={notification.id}>
                  <Link
                    to="/notifications"
                    onClick={close}
                    className={cn(
                      'flex gap-3 rounded-button p-2.5 transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      notification.unread && 'bg-background/60',
                    )}
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border bg-card">
                      <Icon aria-hidden="true" className={cn('size-4', tone)} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            'text-sm text-foreground',
                            notification.unread
                              ? 'font-semibold'
                              : 'font-medium',
                          )}
                        >
                          {notification.title}
                        </span>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {notification.time}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                        {notification.description}
                      </span>
                    </span>
                    {notification.unread ? (
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                        <span className="sr-only">Unread</span>
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-1 border-t border-border pt-1">
            <Link
              to="/notifications"
              onClick={close}
              className="flex items-center justify-between rounded-button px-3 py-2 text-xs font-medium text-link transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </NavigationDropdown>
  );
}
