import { create } from 'zustand';
import type { Notification } from '@/types';
import { mockNotifications } from '@/lib/mockData';

interface NotificationStore {
  notifications: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (n: Omit<Notification, 'id' | 'created_at'>) => void;
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.is_read).length,

  markRead: (id) =>
    set(state => {
      const notifications = state.notifications.map(n =>
        n.id === id ? { ...n, is_read: true } : n
      );
      return { notifications, unreadCount: notifications.filter(n => !n.is_read).length };
    }),

  markAllRead: () =>
    set(state => ({
      notifications: state.notifications.map(n => ({ ...n, is_read: true })),
      unreadCount: 0,
    })),

  addNotification: (n) =>
    set(state => {
      const notification: Notification = {
        ...n,
        id: `notif-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      const notifications = [notification, ...state.notifications];
      return { notifications, unreadCount: state.unreadCount + 1 };
    }),
}));
