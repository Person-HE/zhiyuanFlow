import request, { RequestConfig } from './request';
import type { ChatMessageVO, ChatMessageDTO, ChatSectionVO } from '../types/chat';
import type { PaginatedResponse } from '../types/api';

export const chatApi = {
  getChatSections: async (circleId: number): Promise<ChatSectionVO[]> => {
    return request.get(`/circles/${circleId}/chat/sections`, { skipAuth: true } as RequestConfig);
  },

  getChatHistory: async (circleId: number, sectionId: number, params?: { pageNum?: number; pageSize?: number }): Promise<PaginatedResponse<ChatMessageVO>> => {
    return request.get(`/circles/${circleId}/chat/sections/${sectionId}/messages`, { params, skipAuth: true } as RequestConfig);
  },

  sendMessage: async (circleId: number, data: ChatMessageDTO): Promise<ChatMessageVO> => {
    return request.post(`/circles/${circleId}/chat/messages`, data);
  },

  recallMessage: async (circleId: number, messageId: number): Promise<void> => {
    return request.put(`/circles/${circleId}/chat/messages/${messageId}/recall`);
  },
};
