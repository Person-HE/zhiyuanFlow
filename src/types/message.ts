export interface Contact {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  tag?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline?: boolean;
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export type NotificationType = 'like' | 'comment' | 'follow' | 'system' | 'application' | 'post' | 'hug' | 'circle';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  avatar?: string;
  relatedId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface CommentNotification extends Notification {
  type: 'comment';
  postId: string;
  commentId: string;
  parentCommentId?: string;
}

export interface LikeNotification extends Notification {
  type: 'like';
  postId?: string;
  commentId?: string;
}

export interface FollowNotification extends Notification {
  type: 'follow';
  userId: string;
}

export interface ApplicationNotification extends Notification {
  type: 'application';
  postId: string;
  applicantId: string;
}