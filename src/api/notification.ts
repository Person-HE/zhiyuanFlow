import request from './request';
import type { NotificationVO, NotificationReadDTO } from '../types/notification';
import type { PaginatedResponse } from '../types/api';

export const notificationApi = {
  getNotifications: async (params?: { current?: number; pageSize?: number }): Promise<PaginatedResponse<NotificationVO>> => {
    return request.get('/client/notifications', { params });
  },

  markAsRead: async (notificationId: number): Promise<void> => {
    return request.post('/client/notifications/read', { notificationId } as NotificationReadDTO);
  },

  markAllAsRead: async (): Promise<void> => {
    return request.post('/client/notifications/read', { all: true } as NotificationReadDTO);
  },

  deleteNotification: async (notificationId: number): Promise<void> => {
    return request.delete(`/client/notifications/${notificationId}`);
  },
};
