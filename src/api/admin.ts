import type { CircleMember } from '../types/user';
import type { CircleMemberWithCircleId, Circle, Announcement, PostSection, ChatSection, CircleStats, PostSectionType, ChatSectionType } from '../types/circle';
import type { Post, Application } from '../types/post';
import {
  mockCircles,
  mockMembers,
  mockAnnouncements,
  mockPosts,
  mockCircleStats,
  getCircleById,
  getMembersByCircleId,
  getAnnouncementsByCircleId,
} from '../mock/data';

interface AnnouncementData {
  title: string;
  content: string;
  isPinned?: boolean;
}

interface SectionData {
  name: string;
  type: number;
  category?: 'post' | 'chat';
  sortOrder?: number;
}

interface AuditData {
  applicationId: string;
  status: 1 | 2;
  reason?: string;
}

interface UpdatePostData {
  pinned?: boolean;
  status?: number;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const adminApi = {
  getCircleStats: async (circleId: string): Promise<CircleStats> => {
    await delay(400);
    return {
      ...mockCircleStats,
    };
  },

  getMemberList: async (circleId: string, params?: { keyword?: string; role?: number; status?: number; pageNum?: number; pageSize?: number }): Promise<CircleMemberWithCircleId[]> => {
    await delay(400);
    return getMembersByCircleId(circleId);
  },

  removeMember: async (memberId: string): Promise<void> => {
    await delay(400);
    const memberIndex = mockMembers.findIndex(m => m.id === memberId);
    if (memberIndex > -1) {
      const member = mockMembers[memberIndex];
      mockMembers.splice(memberIndex, 1);
      const circle = getCircleById(member.circleId);
      if (circle) {
        circle.memberCount = Math.max(0, circle.memberCount - 1);
      }
    }
  },

  deleteCircle: async (circleId: string): Promise<void> => {
    await delay(500);
    const circleIndex = mockCircles.findIndex(c => c.id === circleId);
    if (circleIndex > -1) {
      mockCircles.splice(circleIndex, 1);
    }
  },

  getPosts: async (params: { circleId: string; keyword?: string; type?: number; status?: number; pageNum?: number; pageSize?: number }): Promise<Post[]> => {
    await delay(400);
    const { getPostsByCircleId } = await import('../mock/data');
    return getPostsByCircleId(params.circleId);
  },

  getAllPosts: async (circleId: string): Promise<Post[]> => {
    await delay(400);
    const { getPostsByCircleId } = await import('../mock/data');
    return getPostsByCircleId(circleId);
  },

  updatePost: async (postId: string, data: UpdatePostData): Promise<void> => {
    await delay(300);
    const post = mockPosts.find(p => p.id === postId);
    if (post) {
      if (data.pinned !== undefined) {
        post.isPinned = data.pinned;
      }
    }
  },

  pinPost: async (postId: string): Promise<void> => {
    await delay(300);
    const post = mockPosts.find(p => p.id === postId);
    if (post) {
      post.isPinned = !post.isPinned;
    }
  },

  deletePost: async (postId: string): Promise<void> => {
    await delay(400);
    const postIndex = mockPosts.findIndex(p => p.id === postId);
    if (postIndex > -1) {
      const post = mockPosts[postIndex];
      mockPosts.splice(postIndex, 1);
      const circle = getCircleById(post.circleId);
      if (circle) {
        circle.postCount = Math.max(0, circle.postCount - 1);
      }
    }
  },

  getAnnouncements: async (circleId: string, params?: { pageNum?: number; pageSize?: number }): Promise<Announcement[]> => {
    await delay(400);
    return getAnnouncementsByCircleId(circleId);
  },

  createAnnouncement: async (data: { circleId: string; title: string; content: string }): Promise<Announcement> => {
    await delay(500);
    const newAnnouncement: Announcement = {
      id: `a${Date.now()}`,
      circleId: data.circleId,
      title: data.title,
      content: data.content,
      isPinned: false,
      createdAt: new Date().toISOString(),
    };
    mockAnnouncements.push(newAnnouncement);
    return newAnnouncement;
  },

  updateAnnouncement: async (id: string, data: Partial<AnnouncementData>): Promise<Announcement> => {
    await delay(400);
    const announcement = mockAnnouncements.find(a => a.id === id);
    if (!announcement) {
      throw new Error('公告不存在');
    }
    Object.assign(announcement, data);
    return announcement;
  },

  deleteAnnouncement: async (id: string): Promise<void> => {
    await delay(400);
    const index = mockAnnouncements.findIndex(a => a.id === id);
    if (index > -1) {
      mockAnnouncements.splice(index, 1);
    }
  },

  pinAnnouncement: async (id: string): Promise<void> => {
    await delay(300);
    const announcement = mockAnnouncements.find(a => a.id === id);
    if (announcement) {
      announcement.isPinned = !announcement.isPinned;
    }
  },

  getSections: async (circleId: string, params?: { type?: 'post' | 'chat' | 'all' }): Promise<{ postSections: PostSection[]; chatSections: ChatSection[] }> => {
    await delay(300);
    const circle = getCircleById(circleId);
    const { type = 'all' } = params || {};
    
    return {
      postSections: type === 'chat' ? [] : (circle?.postSections || []),
      chatSections: type === 'post' ? [] : (circle?.chatSections || []),
    };
  },

  getPostSections: async (circleId: string): Promise<PostSection[]> => {
    await delay(300);
    const circle = getCircleById(circleId);
    return circle?.postSections || [];
  },

  getChatSections: async (circleId: string): Promise<ChatSection[]> => {
    await delay(300);
    const circle = getCircleById(circleId);
    return circle?.chatSections || [];
  },

  createSection: async (data: { circleId: string; name: string; type: number; sortOrder?: number }): Promise<PostSection | ChatSection> => {
    await delay(400);
    const circle = getCircleById(data.circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }

    if (data.type === 0) {
      const newSection: PostSection = {
        id: `p${Date.now()}`,
        name: data.name,
        type: 'normal',
      };
      circle.postSections.push(newSection);
      return newSection;
    } else {
      const newSection: ChatSection = {
        id: `c${Date.now()}`,
        name: data.name,
        type: 'public',
      };
      circle.chatSections.push(newSection);
      return newSection;
    }
  },

  createPostSection: async (circleId: string, data: { name: string; type: string }): Promise<PostSection> => {
    await delay(400);
    const circle = getCircleById(circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }

    const newSection: PostSection = {
      id: `p${Date.now()}`,
      name: data.name,
      type: data.type as PostSectionType,
    };

    circle.postSections.push(newSection);
    return newSection;
  },

  createChatSection: async (circleId: string, data: { name: string; type: string }): Promise<ChatSection> => {
    await delay(400);
    const circle = getCircleById(circleId);
    if (!circle) {
      throw new Error('圈子不存在');
    }

    const newSection: ChatSection = {
      id: `c${Date.now()}`,
      name: data.name,
      type: data.type as ChatSectionType,
    };

    circle.chatSections.push(newSection);
    return newSection;
  },

  deleteSection: async (id: string): Promise<void> => {
    await delay(400);
    for (const circle of mockCircles) {
      const postIndex = circle.postSections.findIndex(s => s.id === id);
      if (postIndex > -1) {
        circle.postSections.splice(postIndex, 1);
        return;
      }
      const chatIndex = circle.chatSections.findIndex(s => s.id === id);
      if (chatIndex > -1) {
        circle.chatSections.splice(chatIndex, 1);
        return;
      }
    }
  },

  deletePostSection: async (sectionId: string): Promise<void> => {
    await delay(400);
    for (const circle of mockCircles) {
      const index = circle.postSections.findIndex(s => s.id === sectionId);
      if (index > -1) {
        circle.postSections.splice(index, 1);
        return;
      }
    }
  },

  deleteChatSection: async (sectionId: string): Promise<void> => {
    await delay(400);
    for (const circle of mockCircles) {
      const index = circle.chatSections.findIndex(s => s.id === sectionId);
      if (index > -1) {
        circle.chatSections.splice(index, 1);
        return;
      }
    }
  },

  getApplications: async (params: { circleId: string; status?: number; pageNum?: number; pageSize?: number }): Promise<Application[]> => {
    await delay(400);
    return [];
  },

  auditApplication: async (data: AuditData): Promise<void> => {
    await delay(400);
  },
};
