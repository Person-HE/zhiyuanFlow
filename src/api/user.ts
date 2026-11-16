import type { User, UserBriefInfo, CircleMember } from '../types/user';
import type { CircleMemberWithCircleId } from '../types/circle';
import { mockUsers, mockMembers, mockCircles } from '../mock/data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface UpdateProfileData {
  username?: string;
  bio?: string;
  email?: string;
  password?: string;
  avatar?: string;
  tag?: string;
}

interface UserCirclesParams {
  role?: 'created' | 'joined' | 'all';
  pageNum?: number;
  pageSize?: number;
}

export const userApi = {
  getUserProfile: async (userId?: string): Promise<User> => {
    await delay(300);
    const currentUserId = userId || '1';
    const user = mockUsers.find(u => u.id === currentUserId);
    if (!user) {
      return mockUsers[0];
    }
    return user;
  },

  updateUserProfile: async (data: UpdateProfileData, userId?: string): Promise<User> => {
    await delay(500);
    const currentUserId = userId || '1';
    const userIndex = mockUsers.findIndex(u => u.id === currentUserId);
    if (userIndex >= 0) {
      Object.assign(mockUsers[userIndex], data);
      return mockUsers[userIndex];
    }
    Object.assign(mockUsers[0], data);
    return mockUsers[0];
  },

  getUserBriefInfo: async (userId: string): Promise<UserBriefInfo> => {
    await delay(200);
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('用户不存在');
    }
    return {
      id: user.id,
      username: user.username,
      avatar: user.avatar,
      tag: user.tag,
    };
  },

  getMyCircles: async (params?: UserCirclesParams): Promise<CircleMember[] | CircleMemberWithCircleId[]> => {
    await delay(400);
    const currentUserId = '1';
    const { role = 'all' } = params || {};
    const user = mockUsers.find(u => u.id === currentUserId) || mockUsers[0];
    
    if (role === 'created') {
      const createdCircles = mockCircles.filter(c => c.ownerId === currentUserId);
      return createdCircles.map(circle => ({
        ...user,
        role: 'owner' as const,
        contribution: 256,
        joinedAt: circle.createdAt,
      }));
    }
    
    if (role === 'joined') {
      return mockMembers.filter(m => m.userId === currentUserId && m.role !== 'owner');
    }
    
    const createdCircles = mockCircles.filter(c => c.ownerId === currentUserId);
    const joinedMembers = mockMembers.filter(m => m.userId === currentUserId && m.role !== 'owner');
    return [
      ...createdCircles.map(circle => ({
        circleId: circle.id,
        userId: currentUserId,
        username: user.username,
        avatar: user.avatar,
        tag: user.tag,
        role: 'owner' as const,
        contribution: 256,
        joinedAt: circle.createdAt,
      })),
      ...joinedMembers,
    ];
  },

  getMyCreatedCircles: async (userId?: string): Promise<CircleMember[]> => {
    await delay(400);
    const currentUserId = userId || '1';
    const createdCircles = mockCircles.filter(c => c.ownerId === currentUserId);
    const user = mockUsers.find(u => u.id === currentUserId) || mockUsers[0];
    return createdCircles.map(circle => ({
      ...user,
      role: 'owner' as const,
      contribution: 256,
      joinedAt: circle.createdAt,
    }));
  },

  getMyJoinedCircles: async (userId?: string): Promise<CircleMemberWithCircleId[]> => {
    await delay(400);
    const currentUserId = userId || '1';
    return mockMembers.filter(m => m.userId === currentUserId && m.role !== 'owner');
  },
};
