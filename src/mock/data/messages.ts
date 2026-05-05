import type { Contact, PrivateMessage } from '../../types/message';

// ============================================
// 私信数据模块
// 包含：联系人列表、私信消息记录
// 关联关系：
//   - userId -> users.ts 中的用户ID
//   - senderId/receiverId -> users.ts 中的用户ID
// ============================================

export const mockContacts: Contact[] = [
  {
    id: 'contact1',
    userId: '1',
    contactUserId: '2',
    username: '小红',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    tag: '学生',
    lastMessage: '私信功能支持实时聊天，你可以发送消息给任何联系人',
    lastMessageTime: '2024-01-15T16:15:00Z',
    unreadCount: 1,
    isOnline: true,
  },
  {
    id: 'contact2',
    userId: '1',
    contactUserId: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发',
    lastMessage: '我正在研究React 18的新特性，有兴趣一起讨论吗？',
    lastMessageTime: '2024-01-15T17:10:00Z',
    unreadCount: 1,
    isOnline: false,
  },
  {
    id: 'contact3',
    userId: '1',
    contactUserId: '4',
    username: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    tag: '产品经理',
    lastMessage: '这个需求我来处理',
    lastMessageTime: '2024-01-15T12:00:00Z',
    unreadCount: 0,
    isOnline: true,
  },
  {
    id: 'contact4',
    userId: '1',
    contactUserId: '5',
    username: '王五',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    tag: '运营',
    lastMessage: '活动方案已发送',
    lastMessageTime: '2024-01-14T18:00:00Z',
    unreadCount: 0,
    isOnline: false,
  },
];

export const mockPrivateMessages: PrivateMessage[] = [
  {
    id: 'pm1',
    senderId: '1',
    receiverId: '2',
    content: '小红，今天的设计方案你觉得怎么样？',
    type: 'text',
    createdAt: '2024-01-15T14:00:00Z',
    isRead: true,
  },
  {
    id: 'pm2',
    senderId: '2',
    receiverId: '1',
    content: '方案很棒！配色很大胆，我很喜欢',
    type: 'text',
    createdAt: '2024-01-15T14:30:00Z',
    isRead: true,
  },
  {
    id: 'pm3',
    senderId: '1',
    receiverId: '2',
    content: '谢谢，那我们就开始执行吧',
    type: 'text',
    createdAt: '2024-01-15T15:00:00Z',
    isRead: true,
  },
  {
    id: 'pm4',
    senderId: '2',
    receiverId: '1',
    content: '好的，我们一起加油！',
    type: 'text',
    createdAt: '2024-01-15T15:30:00Z',
    isRead: true,
  },
  {
    id: 'pm5',
    senderId: '1',
    receiverId: '3',
    content: '张三，React 18的新特性你研究得怎么样了？',
    type: 'text',
    createdAt: '2024-01-15T13:00:00Z',
    isRead: true,
  },
  {
    id: 'pm6',
    senderId: '3',
    receiverId: '1',
    content: '正在学习Concurrent Mode，确实很强',
    type: 'text',
    createdAt: '2024-01-15T13:30:00Z',
    isRead: true,
  },
  {
    id: 'pm7',
    senderId: '1',
    receiverId: '3',
    content: '有空可以分享一下吗？',
    type: 'text',
    createdAt: '2024-01-15T14:00:00Z',
    isRead: true,
  },
  {
    id: 'pm8',
    senderId: '3',
    receiverId: '1',
    content: 'React 18的新特性很有意思',
    type: 'text',
    createdAt: '2024-01-15T14:20:00Z',
    isRead: false,
  },
  {
    id: 'pm9',
    senderId: '4',
    receiverId: '1',
    content: '小明，那个产品需求有些问题',
    type: 'text',
    createdAt: '2024-01-15T11:00:00Z',
    isRead: true,
  },
  {
    id: 'pm10',
    senderId: '1',
    receiverId: '4',
    content: '具体是什么问题？',
    type: 'text',
    createdAt: '2024-01-15T11:30:00Z',
    isRead: true,
  },
  {
    id: 'pm11',
    senderId: '4',
    receiverId: '1',
    content: '用户画像有些偏差，我重新调整一下',
    type: 'text',
    createdAt: '2024-01-15T11:45:00Z',
    isRead: true,
  },
  {
    id: 'pm12',
    senderId: '4',
    receiverId: '1',
    content: '这个需求我来处理',
    type: 'text',
    createdAt: '2024-01-15T12:00:00Z',
    isRead: false,
  },
  {
    id: 'pm-test-1',
    senderId: '9',
    receiverId: '2',
    content: '你好小红，我是测试用户',
    type: 'text',
    createdAt: '2024-01-15T16:00:00Z',
    isRead: true,
  },
  {
    id: 'pm-test-2',
    senderId: '2',
    receiverId: '9',
    content: '你好测试用户！有什么可以帮你的吗？',
    type: 'text',
    createdAt: '2024-01-15T16:05:00Z',
    isRead: true,
  },
  {
    id: 'pm-test-3',
    senderId: '9',
    receiverId: '2',
    content: '我想了解一下项目的私信功能',
    type: 'text',
    createdAt: '2024-01-15T16:10:00Z',
    isRead: true,
  },
  {
    id: 'pm-test-4',
    senderId: '2',
    receiverId: '9',
    content: '私信功能支持实时聊天，你可以发送消息给任何联系人',
    type: 'text',
    createdAt: '2024-01-15T16:15:00Z',
    isRead: false,
  },
  {
    id: 'pm-test-5',
    senderId: '3',
    receiverId: '9',
    content: '测试用户你好，我是张三',
    type: 'text',
    createdAt: '2024-01-15T17:00:00Z',
    isRead: true,
  },
  {
    id: 'pm-test-6',
    senderId: '9',
    receiverId: '3',
    content: '张三你好！很高兴认识你',
    type: 'text',
    createdAt: '2024-01-15T17:05:00Z',
    isRead: true,
  },
  {
    id: 'pm-test-7',
    senderId: '3',
    receiverId: '9',
    content: '我正在研究React 18的新特性，有兴趣一起讨论吗？',
    type: 'text',
    createdAt: '2024-01-15T17:10:00Z',
    isRead: false,
  },
];

export function getPrivateMessages(userId: string, contactId: string): PrivateMessage[] {
  return mockPrivateMessages.filter(
    msg => (msg.senderId === userId && msg.receiverId === contactId) ||
           (msg.senderId === contactId && msg.receiverId === userId)
  ).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export function getContactUnreadCount(contactId: string): number {
  const contact = mockContacts.find(c => c.contactUserId === contactId || c.userId === contactId);
  return contact?.unreadCount || 0;
}
