import { mockNotifications } from '../mock/data';
import type { Notification } from '../types/message';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface NotificationQueryParams {
  type?: string;
  page?: number;
  pageNum?: number;
  pageSize?: number;
}

interface MarkReadData {
  ids?: string[];
  all?: boolean;
}

function getAllNotifications(): Notification[] {
  return [...mockNotifications].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

function getNotificationsByType(type: Notification['type']): Notification[] {
  return mockNotifications.filter(n => n.type === type);
}

export const notificationApi = {
  getNotifications: async (params?: NotificationQueryParams): Promise<{ list: Notification[]; total: number; unreadCount: number }> => {
    await delay(300);
    const { type = 'all', page = 1, pageSize = 20 } = params || {};

    let notifications: Notification[];
    if (type === 'all') {
      notifications = getAllNotifications();
    } else {
      const postTypes: Notification['type'][] = ['like', 'comment', 'post', 'hug'];
      const circleTypes: Notification['type'][] = ['circle', 'application'];
      let filterTypes: Notification['type'][] = [];

      switch (type) {
        case 'post':
          filterTypes = postTypes;
          break;
        case 'circle':
          filterTypes = circleTypes;
          break;
        case 'system':
          filterTypes = ['system'];
          break;
        default:
          filterTypes = [type as Notification['type']];
      }

      notifications = mockNotifications.filter(n => filterTypes.includes(n.type));
      notifications = [...notifications].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    
    const total = notifications.length;
    const unreadCount = mockNotifications.filter(n => !n.isRead).length;

    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    notifications = notifications.slice(start, end);

    return { list: notifications, total, unreadCount };
  },

  markAsRead: async (data: MarkReadData): Promise<void> => {
    await delay(200);
    
    if (data.all) {
      mockNotifications.forEach(n => {
        n.isRead = true;
      });
    } else if (data.ids && data.ids.length > 0) {
      data.ids.forEach(id => {
        const notification = mockNotifications.find(n => n.id === id);
        if (notification) {
          notification.isRead = true;
        }
      });
    }
  },

  markSingleAsRead: async (notificationId: string): Promise<void> => {
    await delay(200);
    const notification = mockNotifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
    }
  },

  markAllAsRead: async (): Promise<void> => {
    await delay(300);
    mockNotifications.forEach(n => {
      n.isRead = true;
    });
  },

  deleteNotification: async (notificationId: string): Promise<void> => {
    await delay(200);
    const index = mockNotifications.findIndex(n => n.id === notificationId);
    if (index > -1) {
      mockNotifications.splice(index, 1);
    }
  },

  getUnreadCount: async (): Promise<number> => {
    await delay(100);
    return mockNotifications.filter(n => !n.isRead).length;
  },
};