import type { ChatMessage } from '../types/chat';
import type { ChatSection } from '../types/circle';
import {
  mockChatMessages,
  getChatMessagesBySectionId,
} from '../mock/data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface ChatQueryParams {
  sectionId?: string;
  pageNum?: number;
  pageSize?: number;
}

interface SendMessageData {
  sectionId: string;
  content: string;
}

export const chatApi = {
  getChat: async (circleId: string, params?: ChatQueryParams): Promise<ChatSection[] | ChatMessage[]> => {
    await delay(300);
    const { sectionId, pageNum = 1, pageSize = 20 } = params || {};
    
    if (!sectionId) {
      const { mockCircles } = await import('../mock/data');
      const circle = mockCircles.find(c => c.id === circleId);
      if (!circle) {
        throw new Error('圈子不存在');
      }
      return circle.chatSections;
    }
    
    return getChatMessagesBySectionId(sectionId);
  },

  getChatSections: async (circleId: string): Promise<ChatSection[]> => {
    await delay(300);
    const { mockCircles } = await import('../mock/data');
    const circle = mockCircles.find(c => c.id === circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }
    return circle.chatSections;
  },

  getChatHistory: async (sectionId: string): Promise<ChatMessage[]> => {
    await delay(400);
    return getChatMessagesBySectionId(sectionId);
  },

  sendMessage: async (data: SendMessageData): Promise<ChatMessage> => {
    await delay(300);
    const newMessage: ChatMessage = {
      id: `m${Date.now()}`,
      sectionId: data.sectionId,
      senderId: '1',
      senderName: '小明',
      senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      content: data.content,
      type: 'text',
      createdAt: new Date().toISOString(),
    };
    mockChatMessages.push(newMessage);
    return newMessage;
  },

  sendChatMessage: async (sectionId: string, content: string, type: string = 'text'): Promise<ChatMessage> => {
    return chatApi.sendMessage({ sectionId, content });
  },
};
