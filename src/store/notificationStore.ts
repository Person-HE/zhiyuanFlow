import { create } from 'zustand';
import type { NotificationVO } from '../types/notification';
import type { MessageContactVO, PrivateMessageVO } from '../types/message';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface NotificationState {
  notifications: NotificationVO[];
  contacts: MessageContactVO[];
  privateMessages: Record<string, PrivateMessageVO[]>;
  unreadCount: number;
  lastUpdated: number | null;
  isStale: boolean;
  setNotifications: (notifications: NotificationVO[]) => void;
  addNotification: (notification: NotificationVO) => void;
  markAsRead: (id: number) => void;
  markAllAsRead: () => void;
  setContacts: (contacts: MessageContactVO[]) => void;
  addPrivateMessage: (userId: string, message: PrivateMessageVO) => void;
  setPrivateMessages: (userId: string, messages: PrivateMessageVO[]) => void;
  setUnreadCount: (count: number) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  contacts: [],
  privateMessages: {},
  unreadCount: 0,
  lastUpdated: null,
  isStale: false,

  setNotifications: (notifications) => {
    set({ notifications, lastUpdated: Date.now(), isStale: false });
    dataManager.set('notifications:list', notifications);
  },

  addNotification: (notification) => {
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: state.unreadCount + (notification.isRead ? 0 : 1),
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('notifications:list', get().notifications);
    globalEventBus.emit('notification:received', { notification, timestamp: Date.now() });
  },

  markAsRead: (id) => {
    set((state) => {
      const notification = state.notifications.find((n) => n.id === id);
      const wasUnread = notification && !notification.isRead;
      return {
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        ),
        unreadCount: wasUnread ? Math.max(state.unreadCount - 1, 0) : state.unreadCount,
        lastUpdated: Date.now(),
        isStale: false,
      };
    });
    dataManager.set('notifications:list', get().notifications);
    globalEventBus.emit('notification:read', { id, timestamp: Date.now() });
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('notifications:list', get().notifications);
  },

  setContacts: (contacts) => {
    set({ contacts, lastUpdated: Date.now(), isStale: false });
    dataManager.set('contacts:list', contacts);
  },

  addPrivateMessage: (userId, message) => {
    set((state) => ({
      privateMessages: {
        ...state.privateMessages,
        [userId]: [...(state.privateMessages[userId] || []), message],
      },
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`messages:${userId}`, get().privateMessages[userId] || []);
  },

  setPrivateMessages: (userId, messages) => {
    set((state) => ({
      privateMessages: { ...state.privateMessages, [userId]: messages },
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`messages:${userId}`, messages);
  },

  setUnreadCount: (count) => {
    set({ unreadCount: count, lastUpdated: Date.now(), isStale: false });
  },

  refresh: async () => {
    set({ isStale: false, lastUpdated: Date.now() });
  },

  checkStale: () => {
    const state = get();
    if (!state.lastUpdated) return true;
    const isStale = Date.now() - state.lastUpdated > STALE_THRESHOLD;
    if (isStale !== state.isStale) {
      set({ isStale });
    }
    return isStale;
  },
}));

export function useNotificationSync(): (() => void) | undefined {
  const addNotification = useNotificationStore((state) => state.addNotification);
  const markAsRead = useNotificationStore((state) => state.markAsRead);

  if (typeof window !== 'undefined') {
    const unsubscribeReceived = globalEventBus.subscribe(
      'notification:received',
      (data: any) => {
        if (data?.notification) {
          addNotification(data.notification);
        }
      }
    );

    const unsubscribeRead = globalEventBus.subscribe('notification:read', (data: any) => {
      if (data?.id) {
        markAsRead(data.id);
      }
    });

    return () => {
      unsubscribeReceived();
      unsubscribeRead();
    };
  }
  return undefined;
}
