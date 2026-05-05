import type { User } from '../../types/user';

export const mockUsers: User[] = [
  {
    id: 1,
    username: '小明',
    email: 'xiaoming@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    bio: '热爱设计，专注用户体验，追求极致用户体验',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 2,
    username: '小红',
    email: 'xiaohong@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    tag: '学生',
    bio: '学习使我快乐，专注前端技术',
    createdAt: '2024-01-02T00:00:00Z',
  },
  {
    id: 3,
    username: '张三',
    email: 'zhangsan@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发',
    bio: 'React/Vue开发者，专注前端工程化',
    createdAt: '2024-01-03T00:00:00Z',
  },
  {
    id: 4,
    username: '李四',
    email: 'lisi@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    tag: '产品经理',
    bio: '关注用户需求，擅长需求分析',
    createdAt: '2024-01-04T00:00:00Z',
  },
  {
    id: 5,
    username: '王五',
    email: 'wangwu@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    tag: '运营',
    bio: '数据驱动增长，用户运营专家',
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 6,
    username: '赵六',
    email: 'zhaoliu@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    tag: '后端开发',
    bio: 'Java/Python开发者，专注分布式系统',
    createdAt: '2024-01-06T00:00:00Z',
  },
  {
    id: 7,
    username: '钱七',
    email: 'qianqi@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    tag: 'UI设计师',
    bio: '追求极致视觉，注重细节',
    createdAt: '2024-01-07T00:00:00Z',
  },
  {
    id: 8,
    username: '孙八',
    email: 'sunba@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba',
    tag: '测试工程师',
    bio: '质量保证，自动化测试专家',
    createdAt: '2024-01-08T00:00:00Z',
  },
  {
    id: 9,
    username: '测试用户',
    email: 'testuser@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser',
    tag: '测试',
    bio: '用于测试审核页面功能的测试账号',
    createdAt: '2024-03-01T00:00:00Z',
  },
];

export const mockAdmins: User[] = [
  {
    id: 100,
    username: '管理员小王',
    email: 'admin@example.com',
    status: 'normal',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin1',
    tag: '管理员',
    bio: '系统管理员，负责平台运营',
    createdAt: '2024-01-01T00:00:00Z',
  },
];

export const mockCurrentUser = mockUsers[0];

export interface UserRelation {
  userId: number;
  followers: number[];
  following: number[];
  friends: number[];
}

export const mockUserRelations: UserRelation[] = [
  { userId: 1, followers: [2, 3, 4], following: [2, 5], friends: [2] },
  { userId: 2, followers: [1, 5], following: [1, 3], friends: [1] },
  { userId: 3, followers: [1, 2], following: [4, 6], friends: [] },
  { userId: 4, followers: [3], following: [3, 5], friends: [] },
  { userId: 5, followers: [1, 4], following: [1], friends: [] },
];

export function getUserById(id: number): User | undefined {
  return mockUsers.find(u => u.id === id);
}

export function getUserByUsername(username: string): User | undefined {
  return mockUsers.find(u => u.username === username);
}

export function getUserRelations(userId: number): UserRelation | undefined {
  return mockUserRelations.find(r => r.userId === userId);
}
