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

  createSection: async (data: SectionCreateDTO): Promise<SectionVO> => {
    return request.post('/client/section', data);
  },

  deleteSection: async (sectionId: number): Promise<void> => {
    return request.delete(`/client/section/${sectionId}`);
  },
};
