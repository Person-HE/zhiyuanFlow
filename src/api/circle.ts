import type { Circle, CircleStats, Announcement, CircleDetail } from '../types/circle';
import { CircleTypeMap } from '../utils/typeMapper';
import {
  mockCircles,
  mockCircleStats,
  getCircleById,
  getAnnouncementsByCircleId,
  getMembersByCircleId,
} from '../mock/data';

interface CircleFilter {
  type?: number;
  keyword?: string;
  pageNum?: number;
  pageSize?: number;
}

interface CircleDetailParams {
  include?: 'announcements' | 'members' | 'none';
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const circleApi = {
  getCircleList: async (params?: CircleFilter): Promise<Circle[]> => {
    await delay(400);
    let circles = [...mockCircles];
    
    if (params?.type !== undefined) {
      const targetType = CircleTypeMap.toFrontend(params.type);
      circles = circles.filter(c => c.type === targetType);
    }
    
    if (params?.keyword) {
      const keyword = params.keyword.toLowerCase();
      circles = circles.filter(c => 
        c.name.toLowerCase().includes(keyword) ||
        c.description.toLowerCase().includes(keyword)
      );
    }
    
    return circles;
  },

  getCircleDetail: async (circleId: string, params?: CircleDetailParams): Promise<CircleDetail> => {
    await delay(300);
    const circle = getCircleById(circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }
    
    const result: CircleDetail = {
      ...circle,
      isMember: true,
      memberRole: 0,
      owner: {
        id: circle.ownerId,
        username: '圈主',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=owner',
        tag: '圈主',
      },
    };
    
    if (params?.include === 'announcements') {
      result.announcements = getAnnouncementsByCircleId(circleId);
    }
    
    if (params?.include === 'members') {
      result.members = getMembersByCircleId(circleId);
    }
    
    return result;
  },

  getCircleStats: async (circleId: string): Promise<CircleStats> => {
    await delay(300);
    return mockCircleStats;
  },

  joinCircle: async (circleId: string): Promise<void> => {
    await delay(500);
    const circle = getCircleById(circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }
    circle.memberCount += 1;
  },

  leaveCircle: async (circleId: string): Promise<void> => {
    await delay(500);
    const circle = getCircleById(circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }
    circle.memberCount = Math.max(0, circle.memberCount - 1);
  },

  createCircle: async (data: { name: string; type: number; description?: string; coverImage?: string }): Promise<Circle> => {
    await delay(600);
    const typeMap: Record<number, 'normal' | 'emotion' | 'team' | 'business'> = {
      0: 'normal',
      1: 'emotion',
      2: 'team',
      3: 'business'
    };
    const newCircle: Circle = {
      id: `${mockCircles.length + 1}`,
      name: data.name,
      avatar: data.coverImage || `https://api.dicebear.com/7.x/identicon/svg?seed=${Date.now()}`,
      coverImage: data.coverImage,
      description: data.description || '',
      type: typeMap[data.type] || 'normal',
      memberCount: 1,
      postCount: 0,
      tags: [],
      postSections: [{ id: 'p1', name: '默认分区', type: 'normal' }],
      chatSections: [{ id: 'c1', name: '公开聊天', type: 'public' }],
      createdAt: new Date().toISOString(),
      ownerId: '1',
    };
    mockCircles.push(newCircle);
    return newCircle;
  },

  getAnnouncements: async (circleId: string): Promise<Announcement[]> => {
    await delay(300);
    return getAnnouncementsByCircleId(circleId);
  },

  getCircleMembers: async (circleId: string, params?: { role?: number; pageNum?: number; pageSize?: number }) => {
    await delay(400);
    return getMembersByCircleId(circleId);
  },
};
