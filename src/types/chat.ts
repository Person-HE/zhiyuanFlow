export type ChatMessageType = 'text' | 'image' | 'file';

export interface ChatMessageVO {
  id: number;
  circleId: number;
  sectionId: number;
  senderId: number;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: ChatMessageType;
  isAnonymous: boolean;
  createdAt: string;
}

export interface ChatSectionVO {
  id: number;
  circleId: number;
  name: string;
  type: 'chat';
  createdAt: string;
}

export interface ChatMessageDTO {
  sectionId: number;
  content: string;
  type?: ChatMessageType;
  isAnonymous?: boolean;
}
