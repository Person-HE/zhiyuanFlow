import request from './request';
import type {
  Announcement,
  SectionVO,
  CreateAnnouncementRequest,
} from '../types/circle';

interface SectionCreateDTO {
  circleId: number;
  name: string;
  type: 'post' | 'chat';
}

export const adminApi = {
  removeMember: async (circleId: number, memberId: number): Promise<void> => {
    return request.delete(`/client/circles/${circleId}/member/${memberId}`);
  },

  createAnnouncement: async (data: CreateAnnouncementRequest): Promise<Announcement> => {
    return request.post('/client/announcement', data);
  },

  deleteAnnouncement: async (announcementId: number): Promise<void> => {
    return request.delete(`/client/announcement/${announcementId}`);
  },

  togglePinAnnouncement: async (announcementId: number): Promise<void> => {
    return request.post(`/client/announcement/${announcementId}/pin`);
  },

  createPostSection: async (circleId: number, name: string): Promise<SectionVO> => {
    return request.post('/client/section', { circleId, name, type: 'post' } as SectionCreateDTO);
  },

  createChatSection: async (circleId: number, name: string): Promise<SectionVO> => {
    return request.post('/client/section', { circleId, name, type: 'chat' } as SectionCreateDTO);
  },

  deleteSection: async (sectionId: number): Promise<void> => {
    return request.delete(`/client/section/${sectionId}`);
  },
};
