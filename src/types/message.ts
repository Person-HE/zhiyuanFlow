export type MessageContentType = 'text' | 'image' | 'file';

export interface MessageContactVO {
  id: number;
  userId: number;
  username: string;
  avatar: string;
  tag?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline?: boolean;
}

export interface PrivateMessageVO {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  type: MessageContentType;
  isRead: boolean;
  createdAt: string;
}

export interface PrivateMessageDTO {
  receiverId: number;
  content: string;
  type?: MessageContentType;
}

export interface MessageReadDTO {
  all?: boolean;
  contactId?: string;
}
