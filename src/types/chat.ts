export interface ChatMessage {
  id: string;
  roomId?: string;
  sectionId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: 'text' | 'image';
  timestamp?: string;
  createdAt?: string;
  isAnonymous?: boolean;
  expiresAt?: string;
}

export interface ChatRoom {
  id: string;
  circleId: string;
  sectionId: string;
  name: string;
  type: 'public' | 'temp' | 'anonymous' | 'exclusive' | 'vip';
  participants: string[];
  lastMessage?: ChatMessage;
  createdAt: string;
}