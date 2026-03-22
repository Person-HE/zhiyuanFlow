import type { Contact, PrivateMessage, Notification } from '../types/message';
import {
  mockContacts,
  mockPrivateMessages,
  mockNotifications,
  getPrivateMessages,
  getNotificationsByUserId,
} from '../mock/data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface MessageQueryParams {
  contactId?: string;
  pageNum?: number;
  pageSize?: number;
}

interface SendMessageData {
  receiverId: string;
  content: string;
}

interface MarkReadData {
  contactId?: string;
  all?: boolean;
}

export const messageApi = {
  getMessages: async (params?: MessageQueryParams): Promise<Contact[] | PrivateMessage[]> => {
    await delay(400);
    const { contactId, pageNum = 1, pageSize = 20 } = params || {};
    
    if (!contactId) {
      return mockContacts;
    }
    
    return getPrivateMessages('1', contactId);
  },

  getContacts: async (): Promise<Contact[]> => {
    await delay(400);
    return mockContacts;
  },

  getChatHistory: async (userId: string, currentUserId: string = '1'): Promise<PrivateMessage[]> => {
    await delay(400);
    return getPrivateMessages(currentUserId, userId);
  },

  sendMessage: async (data: SendMessageData, currentUserId: string = '1'): Promise<PrivateMessage> => {
    await delay(300);
    const newMessage: PrivateMessage = {
      id: `pm${Date.now()}`,
      senderId: currentUserId,
      receiverId: data.receiverId,
      content: data.content,
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    mockPrivateMessages.push(newMessage);
    return newMessage;
  },

  markAsRead: async (data: MarkReadData, currentUserId: string = '1'): Promise<void> => {
    await delay(300);
    
    if (data.all) {
      mockPrivateMessages.forEach(m => {
        if (m.receiverId === currentUserId) {
          m.isRead = true;
        }
      });
    } else if (data.contactId) {
      mockPrivateMessages.forEach(m => {
        if (m.senderId === data.contactId && m.receiverId === currentUserId) {
          m.isRead = true;
        }
      });
    }
  },

  markMessagesAsRead: async (userId: string, currentUserId: string = '1'): Promise<void> => {
    await delay(300);
    mockPrivateMessages.forEach(m => {
      if (m.senderId === userId && m.receiverId === currentUserId) {
        m.isRead = true;
      }
    });
  },

  markAllAsRead: async (currentUserId: string = '1'): Promise<void> => {
    await delay(300);
    mockPrivateMessages.forEach(m => {
      if (m.receiverId === currentUserId) {
        m.isRead = true;
      }
    });
  },

  getNotifications: async (type?: string): Promise<Notification[]> => {
    await delay(400);
    const currentUserId = '1';
    return getNotificationsByUserId(currentUserId, type);
  },

  markNotificationAsRead: async (id: string): Promise<void> => {
    await delay(300);
    const notification = mockNotifications.find(n => n.id === id);
    if (notification) {
      notification.isRead = true;
    }
  },

  markAllNotificationsAsRead: async (): Promise<void> => {
    await delay(300);
    mockNotifications.forEach(n => {
      n.isRead = true;
    });
  },
};
