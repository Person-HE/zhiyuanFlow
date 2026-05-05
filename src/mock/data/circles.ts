import type { Circle, CircleMemberWithCircleId, CircleStats, ChatRoom } from '../../types/circle';
import type { Section } from '../../types/circle';

export interface MockCircle extends Circle {
  avatar: string;
  ownerId: number;
  postSections: MockPostSection[];
  chatSections: MockChatSection[];
}

export interface MockPostSection {
  id: number;
  name: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
}

export interface MockChatSection {
  id: number;
  name: string;
  type: 'public' | 'temp' | 'anonymous' | 'exclusive';
}

export const mockCircles: MockCircle[] = [
  {
    id: 1,
    name: '设计交流圈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=design',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=design',
    description: '设计师交流平台，分享设计心得与灵感',
    type: 'normal',
    memberCount: 128,
    postCount: 356,
    tags: ['大佬'],
    postSections: [
      { id: 1, name: '闲聊', type: 'normal' },
      { id: 2, name: '干货分享', type: 'normal' },
      { id: 3, name: '求助问答', type: 'help' },
    ],
    chatSections: [
      { id: 1, name: '公开聊天', type: 'public' },
      { id: 2, name: '设计讨论', type: 'public' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    ownerId: 1,
  },
  {
    id: 2,
    name: '前端技术栈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=frontend',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=frontend',
    description: '前端开发技术交流，React/Vue/Angular',
    type: 'normal',
    memberCount: 256,
    postCount: 512,
    tags: ['大佬'],
    postSections: [
      { id: 4, name: '技术分享', type: 'normal' },
      { id: 5, name: '问题求助', type: 'help' },
    ],
    chatSections: [
      { id: 3, name: '技术交流', type: 'public' },
    ],
    createdAt: '2024-01-05T00:00:00Z',
    ownerId: 3,
  },
  {
    id: 3,
    name: '情感树洞',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=emotion',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=emotion',
    description: '匿名倾诉，情感宣泄，温暖的抱抱',
    type: 'emotion',
    memberCount: 512,
    postCount: 1024,
    tags: ['情绪发泄地'],
    postSections: [
      { id: 6, name: '匿名倾诉', type: 'anonymous' },
      { id: 7, name: '温暖抱抱', type: 'anonymous' },
    ],
    chatSections: [
      { id: 4, name: '公开区', type: 'public' },
      { id: 5, name: '临时区', type: 'temp' },
      { id: 6, name: '匿名区', type: 'anonymous' },
    ],
    createdAt: '2024-01-10T00:00:00Z',
    ownerId: 1,
  },
  {
    id: 4,
    name: '组队学习',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=team',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=team',
    description: '一起组队学习，共同进步，求助与招募',
    type: 'team',
    memberCount: 128,
    postCount: 256,
    tags: ['组队找搭子'],
    postSections: [
      { id: 8, name: '求助帖', type: 'help' },
      { id: 9, name: '招募帖', type: 'recruit' },
      { id: 10, name: '普通帖', type: 'normal' },
    ],
    chatSections: [
      { id: 7, name: '组队聊天', type: 'public' },
      { id: 8, name: '学习讨论', type: 'public' },
    ],
    createdAt: '2024-01-15T00:00:00Z',
    ownerId: 1,
  },
  {
    id: 5,
    name: 'VIP商业圈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=business',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=business',
    description: '商业知识分享，VIP专属社群',
    type: 'business',
    memberCount: 64,
    postCount: 128,
    tags: ['赚钱'],
    postSections: [
      { id: 11, name: '干货区', type: 'normal' },
      { id: 12, name: '案例分享', type: 'normal' },
    ],
    chatSections: [
      { id: 9, name: '圈主独占', type: 'exclusive' },
      { id: 10, name: '公开区', type: 'public' },
    ],
    createdAt: '2024-01-20T00:00:00Z',
    ownerId: 4,
  },
];

export const mockCircleMembers: CircleMemberWithCircleId[] = [
  { id: 101, circleId: 1, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'owner', contribution: 100, joinedAt: '2024-01-01T00:00:00Z' },
  { id: 102, circleId: 1, userId: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', tag: '学生', role: 'admin', contribution: 80, joinedAt: '2024-01-02T00:00:00Z' },
  { id: 103, circleId: 1, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发', role: 'member', contribution: 60, joinedAt: '2024-01-03T00:00:00Z' },
  { id: 104, circleId: 1, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', role: 'member', contribution: 40, joinedAt: '2024-01-04T00:00:00Z' },
  { id: 105, circleId: 1, userId: 7, username: '钱七', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi', tag: 'UI设计师', role: 'member', contribution: 20, joinedAt: '2024-01-07T00:00:00Z' },
  { id: 106, circleId: 2, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发', role: 'owner', contribution: 100, joinedAt: '2024-01-05T00:00:00Z' },
  { id: 107, circleId: 2, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'admin', contribution: 70, joinedAt: '2024-01-06T00:00:00Z' },
  { id: 108, circleId: 2, userId: 6, username: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', tag: '全栈开发', role: 'member', contribution: 50, joinedAt: '2024-01-06T00:00:00Z' },
  { id: 109, circleId: 2, userId: 8, username: '孙八', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba', tag: '测试工程师', role: 'member', contribution: 30, joinedAt: '2024-01-08T00:00:00Z' },
  { id: 110, circleId: 3, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'owner', contribution: 100, joinedAt: '2024-01-10T00:00:00Z' },
  { id: 111, circleId: 3, userId: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', tag: '学生', role: 'member', contribution: 90, joinedAt: '2024-01-11T00:00:00Z' },
  { id: 112, circleId: 3, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', role: 'member', contribution: 80, joinedAt: '2024-01-12T00:00:00Z' },
  { id: 113, circleId: 3, userId: 5, username: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu', tag: '运营', role: 'member', contribution: 70, joinedAt: '2024-01-13T00:00:00Z' },
  { id: 114, circleId: 4, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'owner', contribution: 100, joinedAt: '2024-01-15T00:00:00Z' },
  { id: 115, circleId: 4, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发', role: 'admin', contribution: 80, joinedAt: '2024-01-16T00:00:00Z' },
  { id: 116, circleId: 4, userId: 6, username: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', tag: '全栈开发', role: 'member', contribution: 60, joinedAt: '2024-01-17T00:00:00Z' },
  { id: 117, circleId: 4, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', role: 'member', contribution: 40, joinedAt: '2024-01-18T00:00:00Z' },
  { id: 118, circleId: 5, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', role: 'owner', contribution: 100, joinedAt: '2024-01-20T00:00:00Z' },
  { id: 119, circleId: 5, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'admin', contribution: 90, joinedAt: '2024-01-21T00:00:00Z' },
  { id: 120, circleId: 5, userId: 8, username: '孙八', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba', tag: '测试工程师', role: 'member', contribution: 50, joinedAt: '2024-01-22T00:00:00Z' },
];

export function getCircleById(id: number): MockCircle | undefined {
  return mockCircles.find(c => c.id === id);
}

export function getCirclesByType(type: MockCircle['type']): MockCircle[] {
  return mockCircles.filter(c => c.type === type);
}

export function getCircleMembers(circleId: number): CircleMemberWithCircleId[] {
  return mockCircleMembers.filter(m => m.circleId === circleId);
}

export function getUserCircles(userId: number): CircleMemberWithCircleId[] {
  return mockCircleMembers.filter(m => m.userId === userId);
}

export function getCirclePostSections(circleId: number): MockPostSection[] {
  const circle = getCircleById(circleId);
  return circle?.postSections || [];
}

export function getCircleChatSections(circleId: number): MockChatSection[] {
  const circle = getCircleById(circleId);
  return circle?.chatSections || [];
}
