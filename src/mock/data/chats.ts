import type { ChatMessage, ChatRoom } from '../../types/chat';

export { type ChatRoom };

// ============================================
// 聊天数据模块
// 包含：聊天室、聊天消息
// 关联关系：
//   - circleId -> circles.ts 中的圈子ID
//   - sectionId -> circles.ts 中圈子的 chatSections ID
//   - participants -> users.ts 中的用户ID数组
//   - senderId -> users.ts 中的用户ID
// ============================================

export const mockChatRooms: ChatRoom[] = [
  {
    id: 'room1',
    circleId: '1',
    sectionId: 'c1',
    name: '设计交流圈-公开聊天',
    type: 'public',
    participants: ['1', '2', '3', '7'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'room2',
    circleId: '1',
    sectionId: 'c2',
    name: '设计交流圈-设计讨论',
    type: 'public',
    participants: ['1', '7'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'room3',
    circleId: '2',
    sectionId: 'c3',
    name: '前端技术栈-技术交流',
    type: 'public',
    participants: ['1', '3', '6', '8'],
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 'room4',
    circleId: '3',
    sectionId: 'c4',
    name: '情感树洞-公开区',
    type: 'public',
    participants: ['1', '2', '4', '5'],
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'room5',
    circleId: '3',
    sectionId: 'c5',
    name: '情感树洞-临时区',
    type: 'temp',
    participants: ['1', '2'],
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'room6',
    circleId: '3',
    sectionId: 'c6',
    name: '情感树洞-匿名区',
    type: 'anonymous',
    participants: ['1', '2', '4', '5'],
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'room7',
    circleId: '4',
    sectionId: 'c7',
    name: '组队学习-组队聊天',
    type: 'public',
    participants: ['1', '2', '4', '5'],
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'room8',
    circleId: '5',
    sectionId: 'c9',
    name: 'VIP商业圈-圈主独占',
    type: 'exclusive',
    participants: ['1'],
    createdAt: '2024-01-20T00:00:00Z',
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg1',
    circleId: '1',
    sectionId: 'c1',
    roomId: 'room1',
    senderId: '1',
    senderName: '小明',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '大家好，今天分享一个配色方案',
    type: 'text',
    createdAt: '2024-01-15T09:00:00Z',
  },
  {
    id: 'msg2',
    circleId: '1',
    sectionId: 'c1',
    roomId: 'room1',
    senderId: '2',
    senderName: '小红',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '配色方案很棒！已收藏',
    type: 'text',
    createdAt: '2024-01-15T09:05:00Z',
  },
  {
    id: 'msg3',
    circleId: '1',
    sectionId: 'c1',
    roomId: 'room1',
    senderId: '7',
    senderName: '钱七',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    content: '请问这个配色方案适合移动端吗？',
    type: 'text',
    createdAt: '2024-01-15T09:10:00Z',
  },
  {
    id: 'msg4',
    circleId: '1',
    sectionId: 'c1',
    roomId: 'room1',
    senderId: '1',
    senderName: '小明',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '适合的，我已经在多个移动端项目中使用过了',
    type: 'text',
    createdAt: '2024-01-15T09:15:00Z',
  },
  {
    id: 'msg5',
    circleId: '2',
    sectionId: 'c3',
    roomId: 'room3',
    senderId: '3',
    senderName: '张三',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    content: '有没有人了解React 18的Concurrent Mode？',
    type: 'text',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'msg6',
    circleId: '2',
    sectionId: 'c3',
    roomId: 'room3',
    senderId: '6',
    senderName: '赵六',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    content: '我最近在研究，startTransition很好用',
    type: 'text',
    createdAt: '2024-01-15T10:05:00Z',
  },
  {
    id: 'msg7',
    circleId: '3',
    sectionId: 'c4',
    roomId: 'room4',
    senderId: '2',
    senderName: '小红',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '今天心情不错，分享一个好消息',
    type: 'text',
    createdAt: '2024-01-15T11:00:00Z',
  },
  {
    id: 'msg8',
    circleId: '3',
    sectionId: 'c4',
    roomId: 'room4',
    senderId: '4',
    senderName: '李四',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    content: '恭喜恭喜！什么好消息呀？',
    type: 'text',
    createdAt: '2024-01-15T11:05:00Z',
  },
];

export function getRoomMessages(roomId: string): ChatMessage[] {
  return mockChatMessages.filter(m => m.roomId === roomId);
}

export function getChatRoomById(roomId: string): ChatRoom | undefined {
  return mockChatRooms.find(r => r.id === roomId);
}

export function getCircleChatRooms(circleId: string): ChatRoom[] {
  return mockChatRooms.filter(r => r.circleId === circleId);
}
