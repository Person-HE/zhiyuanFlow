import request, { RequestConfig } from './request';
import type { MessageContactVO, PrivateMessageVO, PrivateMessageDTO, MessageReadDTO } from '../types/message';
import type { PaginatedResponse } from '../types/api';

export const messageApi = {
  getContacts: async (): Promise<MessageContactVO[]> => {
    return request.get('/client/messages/contacts');
  },

  getChatHistory: async (userId: number, params?: { page?: number; size?: number }): Promise<PaginatedResponse<PrivateMessageVO>> => {
    return request.get(`/client/messages/history/${userId}`, { params });
  },

  sendMessage: async (data: PrivateMessageDTO): Promise<PrivateMessageVO> => {
    return request.post('/client/messages', data);
  },

  markMessagesAsRead: async (data: MessageReadDTO): Promise<void> => {
    return request.post('/client/messages/read', data);
  },

  getUnreadCount: async (userId: number): Promise<number> => {
    return request.get(`/client/messages/unread/${userId}`);
  },
};
