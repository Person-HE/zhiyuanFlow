import type { Notification } from '../../types/message';

// ============================================
// 通知数据模块
// 分类：帖子类(like/comment/hug/post)、圈子类(circle/application)、系统类(system)
// ============================================

// Mock专用的Notification类型 - 扩展了基础Notification类型
export interface MockNotification extends Notification {
  avatar: string;
  relatedId?: string;
}

export const mockNotifications: MockNotification[] = [
  // ========== 帖子类通知 ==========
  {
    id: 'notif1',
    type: 'like',
    title: '收到点赞',
    content: '张三 赞了你的帖子',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    createdAt: '2024-01-15T14:00:00Z',
    isRead: false,
    sourceId: '1',
    relatedId: '1', // 圈子ID
  },
  {
    id: 'notif2',
    type: 'comment',
    title: '收到评论',
    content: '小红 评论了你的帖子：方案很棒！',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    createdAt: '2024-01-15T13:30:00Z',
    isRead: false,
    sourceId: '1',
    relatedId: '1',
  },
  {
    id: 'notif5',
    type: 'post',
    title: '帖子动态',
    content: '王五 赞了你的帖子「如何高效学习」',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    createdAt: '2024-01-15T09:00:00Z',
    isRead: true,
    sourceId: '2',
    relatedId: '2',
  },
  {
    id: 'notif6',
    type: 'comment',
    title: '收到回复',
    content: '赵六 回复了你的评论：确实很实用',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    createdAt: '2024-01-14T18:00:00Z',
    isRead: true,
    sourceId: '3',
    relatedId: '3',
  },
  {
    id: 'notif9',
    type: 'hug',
    title: '收到抱抱',
    content: '匿名网友 给了你一个温暖的抱抱',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
    createdAt: '2024-01-14T16:00:00Z',
    isRead: true,
    sourceId: '3',
    relatedId: '3',
  },
  {
    id: 'notif10',
    type: 'follow',
    title: '新增关注',
    content: '小红 关注了你',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    createdAt: '2024-01-14T10:00:00Z',
    isRead: false,
    sourceId: '2',
    relatedId: '2',
  },
  {
    id: 'notif11',
    type: 'follow',
    title: '新增关注',
    content: '张三 关注了你',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    createdAt: '2024-01-13T15:00:00Z',
    isRead: true,
    sourceId: '3',
    relatedId: '3',
  },
  // ========== 圈子类通知 ==========
  {
    id: 'notif3',
    type: 'circle',
    title: '圈子动态',
    content: '李四 加入了你的圈子「技术交流圈」',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    createdAt: '2024-01-15T12:00:00Z',
    isRead: true,
    sourceId: '1',
    relatedId: '1',
  },
  {
    id: 'notif7',
    type: 'application',
    title: '投递申请',
    content: '小明 投递了你发布的招募帖子',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    createdAt: '2024-01-14T15:00:00Z',
    isRead: false,
    sourceId: '4',
    relatedId: '4',
  },
  // ========== 系统类通知 ==========
  {
    id: 'notif4',
    type: 'system',
    title: '系统通知',
    content: '欢迎加入知源社区，开始你的社交之旅吧！',
    avatar: '',
    createdAt: '2024-01-15T10:00:00Z',
    isRead: true,
  },
  {
    id: 'notif8',
    type: 'system',
    title: '系统维护',
    content: '系统将于今晚12点进行维护，预计持续1小时',
    avatar: '',
    createdAt: '2024-01-13T10:00:00Z',
    isRead: true,
  },
];

// 根据类型获取通知
export function getNotificationsByType(type: MockNotification['type']): MockNotification[] {
  return mockNotifications.filter(n => n.type === type);
}

// 获取未读通知数
export function getUnreadCount(): number {
  return mockNotifications.filter(n => !n.isRead).length;
}

// 获取所有通知（按时间倒序）
export function getAllNotifications(): MockNotification[] {
  return [...mockNotifications].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

// 获取分类后的通知
export function getNotificationsByCategory(category: 'post' | 'circle' | 'system'): MockNotification[] {
  const postTypes = ['like', 'comment', 'post', 'hug'];
  const circleTypes = ['circle', 'application'];
  
  switch (category) {
    case 'post':
      return mockNotifications.filter(n => postTypes.includes(n.type));
    case 'circle':
      return mockNotifications.filter(n => circleTypes.includes(n.type));
    case 'system':
      return mockNotifications.filter(n => n.type === 'system');
    default:
      return mockNotifications;
  }
}
