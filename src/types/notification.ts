export type NotificationType = 'like' | 'comment' | 'follow' | 'system' | 'application' | 'post' | 'hug' | 'circle' | 'message';

export interface NotificationVO {
  id: number;
  type: number;
  title: string;
  content?: string;
  sourceId?: number;
  sourceType?: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationReadDTO {
  notificationId?: number;
  all?: boolean;
}
