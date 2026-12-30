import {
  BadgeCheck,
  Bell,
  CalendarClock,
  CheckCheck,
  CreditCard,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  DashboardCard,
  DashboardGrid,
  Link,
  MetricCard,
  PageShell,
  Tabs,
  cn,
} from '@adorzia/ui';

import type { NotificationKind } from '../components/navigation/data';
import {
  EditorialEmpty,
  IconMedallion,
  TextureSurface,
} from '../components/editorial';
import { STUDIO_ILLUSTRATIONS } from '../data/studioImagery';
import { useNotificationsStore } from '../stores/useNotificationsStore';

const KIND_META: Record<
  NotificationKind,
  { label: string; icon: LucideIcon; tone: string }
> = {
  review: {
    label: 'Reviews',
    icon: CalendarClock,
    tone: 'text-info-text',
  },
  collaboration: {
    label: 'Collaboration',
    icon: Users,
    tone: 'text-gold-text',
  },
  verification: {
    label: 'Verification',
    icon: BadgeCheck,
    tone: 'text-gold-text',
  },
  payout: {
    label: 'Payouts',
    icon: CreditCard,
    tone: 'text-success-text',
  },
};

type NotificationFilter = 'all' | 'unread' | NotificationKind;

/** Notifications: platform and workspace activity with read tracking. */
export function NotificationsPage() {
  const notifications = useNotificationsStore((state) => state.notifications);
  const setReadState = useNotificationsStore((state) => state.setReadState);
  const markAllRead = useNotificationsStore((state) => state.markAllRead);
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const unreadCount = notifications.filter(
    (notification) => notification.unread,
  ).length;

  const visibleNotifications = useMemo(() => {
    if (filter === 'all') return notifications;
    if (filter === 'unread') {
      return notifications.filter((notification) => notification.unread);
    }
    return notifications.filter((notification) => notification.kind === filter);
  }, [filter, notifications]);

  const tabs = [
    { id: 'all', label: 'All', badge: notifications.length },
    { id: 'unread', label: 'Unread', badge: unreadCount },
    ...(Object.keys(KIND_META) as NotificationKind[]).map((kind) => ({
      id: kind,
      label: KIND_META[kind].label,
      badge: notifications.filter((notification) => notification.kind === kind)
        .length,
    })),
  ];

  function markRead(id: string, unread: boolean) {
    setReadState(id, unread);
  }

  return (
    <PageShell title="Notifications" layout="wide" hideHeader>
      <div className="flex flex-col gap-5">
        <TextureSurface
          texture="silk"
          className="relative overflow-hidden px-5 py-4 sm:px-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-text">
                Inbox
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground">
                Notifications
              </h1>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                Platform and activity updates across reviews, collaborations,
                verification and payouts.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={unreadCount > 0 ? 'default' : 'muted'}>
                {unreadCount} unread
              </Badge>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={unreadCount === 0}
                onClick={markAllRead}
              >
                <CheckCheck aria-hidden="true" className="size-3.5" />
                Mark all as read
              </Button>
            </div>
          </div>
        </TextureSurface>
        <DashboardGrid>
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Unread updates"
            value={unreadCount}
            icon={<Bell aria-hidden="true" className="size-4" />}
            tone="primary"
            context="Needs your attention"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Total notifications"
            value={notifications.length}
            icon={<Bell aria-hidden="true" className="size-4" />}
            tone="info"
            context="Last 30 days"
          />
          <MetricCard
            className="sm:col-span-1 lg:col-span-4"
            label="Notification settings"
            value="Custom"
            icon={<Bell aria-hidden="true" className="size-4" />}
            tone="accent"
            context="Reviews, collaborations and payouts"
            footer={
              <Link
                to="/settings"
                className="text-xs font-medium text-link underline-offset-4 hover:underline"
              >
                Manage preferences
              </Link>
            }
          />

          <DashboardCard
            span={12}
            eyebrow="Inbox"
            title="Activity"
            description="Select a notification to mark it read or unread."
            actions={
              <Tabs
                ariaLabel="Filter notifications"
                value={filter}
                onChange={(value) => setFilter(value as NotificationFilter)}
                items={tabs}
              />
            }
          >
            {visibleNotifications.length === 0 ? (
              filter === 'unread' ? (
                <EditorialEmpty
                  compact
                  illustration={STUDIO_ILLUSTRATIONS.emptyNotifications}
                  title="You are all caught up"
                  description="No unread notifications. New activity will appear here when it arrives."
                />
              ) : (
                <EditorialEmpty
                  compact
                  illustration={STUDIO_ILLUSTRATIONS.emptyNotifications}
                  title="No notifications in this category"
                  description="Try another filter to see updates from across the Studio."
                />
              )
            ) : (
              <ul
                className="flex flex-col gap-2"
                aria-label="Notifications list"
              >
                {visibleNotifications.map((notification) => {
                  const meta = KIND_META[notification.kind];
                  const Icon = meta.icon;
                  return (
                    <li
                      key={notification.id}
                      className={cn(
                        'flex items-start gap-3 rounded-card border px-4 py-3 transition-colors',
                        notification.unread
                          ? 'border-primary/30 border-l-[3px] border-l-accent bg-primary/5'
                          : 'border-border bg-background/60',
                      )}
                    >
                      <span className="mt-0.5 shrink-0">
                        <IconMedallion
                          icon={Icon}
                          tone={
                            notification.kind === 'review'
                              ? 'info'
                              : notification.kind === 'payout'
                                ? 'success'
                                : 'accent'
                          }
                          size="md"
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={cn(
                              'text-sm text-foreground',
                              notification.unread
                                ? 'font-semibold'
                                : 'font-medium',
                            )}
                          >
                            {notification.title}
                          </p>
                          <Badge variant="muted">{meta.label}</Badge>
                          {notification.unread ? (
                            <span className="size-2 rounded-full bg-primary">
                              <span className="sr-only">Unread</span>
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {notification.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="text-[11px] text-muted-foreground">
                          {notification.time}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-[11px]"
                          onClick={() =>
                            markRead(notification.id, !notification.unread)
                          }
                        >
                          {notification.unread ? 'Mark read' : 'Mark unread'}
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </DashboardCard>
        </DashboardGrid>
      </div>
    </PageShell>
  );
}
