import type { NotificationVO } from '../../types/notification';

export interface MockNotification extends NotificationVO {
  avatar: string;
  relatedId?: number;
}

export const mockNotifications: MockNotification[] = [
  {
    id: 1,
    type: 0,
    title: '收到点赞',
    content: '张三 赞了你的帖子',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    createdAt: '2024-01-15T14:00:00Z',
    isRead: false,
    sourceId: 1,
    relatedId: 1,
  },
  {
    id: 2,
    type: 1,
    title: '收到评论',
    content: '小红 评论了你的帖子：方案很棒！',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    createdAt: '2024-01-15T13:30:00Z',
    isRead: false,
    sourceId: 1,
    relatedId: 1,
  },
  {
    id: 3,
    type: 6,
    title: '帖子动态',
    content: '王五 赞了你的帖子「如何高效学习」',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    createdAt: '2024-01-15T09:00:00Z',
    isRead: true,
    sourceId: 2,
    relatedId: 2,
  },
  {
    id: 4,
    type: 1,
    title: '收到回复',
    content: '赵六 回复了你的评论：确实很实用',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    createdAt: '2024-01-14T18:00:00Z',
    isRead: true,
    sourceId: 3,
    relatedId: 3,
  },
  {
    id: 5,
    type: 7,
    title: '收到抱抱',
    content: '匿名网友 给了你一个温暖的抱抱',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
    createdAt: '2024-01-14T16:00:00Z',
    isRead: true,
    sourceId: 3,
    relatedId: 3,
  },
  {
    id: 6,
    type: 2,
    title: '新增关注',
    content: '小红 关注了你',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    createdAt: '2024-01-14T10:00:00Z',
    isRead: false,
    sourceId: 2,
    relatedId: 2,
  },
  {
    id: 7,
    type: 2,
    title: '新增关注',
    content: '张三 关注了你',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    createdAt: '2024-01-13T15:00:00Z',
    isRead: true,
    sourceId: 3,
    relatedId: 3,
  },
  {
    id: 8,
    type: 8,
    title: '圈子动态',
    content: '李四 加入了你的圈子「技术交流圈」',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    createdAt: '2024-01-15T12:00:00Z',
    isRead: true,
    sourceId: 1,
    relatedId: 1,
  },
  {
    id: 9,
    type: 5,
    title: '投递申请',
    content: '小明 投递了你发布的招募帖子',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    createdAt: '2024-01-14T15:00:00Z',
    isRead: false,
    sourceId: 4,
    relatedId: 4,
  },
  {
    id: 10,
    type: 3,
    title: '系统通知',
    content: '欢迎加入知源社区，开始你的社交之旅吧！',
    avatar: '',
    createdAt: '2024-01-15T10:00:00Z',
    isRead: true,
  },
  {
    id: 11,
    type: 3,
    title: '系统维护',
    content: '系统将于今晚12点进行维护，预计持续1小时',
    avatar: '',
    createdAt: '2024-01-13T10:00:00Z',
    isRead: true,
  },
];

export function getNotificationsByType(type: number): MockNotification[] {
  return mockNotifications.filter(n => n.type === type);
}

export function getUnreadCount(): number {
  return mockNotifications.filter(n => !n.isRead).length;
}

export function getAllNotifications(): MockNotification[] {
  return [...mockNotifications].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getNotificationsByCategory(category: 'post' | 'circle' | 'system'): MockNotification[] {
  const postTypes = [0, 1, 6, 7];
  const circleTypes = [8, 5];

  switch (category) {
    case 'post':
      return mockNotifications.filter(n => postTypes.includes(n.type));
    case 'circle':
      return mockNotifications.filter(n => circleTypes.includes(n.type));
    case 'system':
      return mockNotifications.filter(n => n.type === 3);
    default:
      return mockNotifications;
  }
}
