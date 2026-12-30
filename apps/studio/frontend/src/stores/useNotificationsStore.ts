import { create } from 'zustand';

import {
  MOCK_NOTIFICATIONS,
  type StudioNotification,
} from '../components/navigation/data';
import { readStoredValue, writeStoredValue } from './persistence';

/** Browser-storage key for persisted notification read state. */
export const NOTIFICATIONS_STORAGE_KEY = 'adorzia.studio.notifications';

function seedNotifications(): StudioNotification[] {
  return MOCK_NOTIFICATIONS.map((notification) => ({ ...notification }));
}

function isNotificationList(value: unknown): value is StudioNotification[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'unread' in item,
    )
  );
}

interface NotificationsState {
  notifications: StudioNotification[];
  setReadState: (id: string, unread: boolean) => void;
  markAllRead: () => void;
  resetNotifications: () => void;
}

function persist(notifications: StudioNotification[]): void {
  writeStoredValue(NOTIFICATIONS_STORAGE_KEY, notifications);
}

/**
 * Shared notification read state. Sidebar badge, top-bar menu and the
 * Notifications page all derive their unread count from this store, and the
 * state survives reloads through localStorage.
 */
export const useNotificationsStore = create<NotificationsState>()((set) => ({
  notifications: readStoredValue(
    NOTIFICATIONS_STORAGE_KEY,
    seedNotifications(),
    isNotificationList,
  ),
  setReadState: (id, unread) =>
    set((state) => {
      const notifications = state.notifications.map((notification) =>
        notification.id === id ? { ...notification, unread } : notification,
      );
      persist(notifications);
      return { notifications };
    }),
  markAllRead: () =>
    set((state) => {
      const notifications = state.notifications.map((notification) => ({
        ...notification,
        unread: false,
      }));
      persist(notifications);
      return { notifications };
    }),
  resetNotifications: () =>
    set(() => {
      const notifications = seedNotifications();
      persist(notifications);
      return { notifications };
    }),
}));

/** Restores the seeded notifications (used by tests and reset actions). */
export function resetNotificationsStore(): void {
  useNotificationsStore.setState({ notifications: seedNotifications() });
}

/** Number of unread notifications in the given state snapshot. */
export function countUnread(
  notifications: readonly StudioNotification[],
): number {
  return notifications.filter((notification) => notification.unread).length;
}

/** Live unread notification count for badges and menu triggers. */
export function useUnreadNotificationCount(): number {
  return useNotificationsStore((state) => countUnread(state.notifications));
}
