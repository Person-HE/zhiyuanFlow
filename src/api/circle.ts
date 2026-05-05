import request, { RequestConfig } from './request';
import type {
  CircleListVO,
  CircleDetailVO,
  SectionListVO,
  ShareInfoVO,
  CircleCreateDTO,
  CircleMemberVO,
  CircleStats,
  Announcement,
} from '../types/circle';
import type { PaginatedResponse } from '../types/api';

interface CircleInfoDTO {
  keyword?: string;
  type?: string;
  page?: number;
  size?: number;
}

export const circleApi = {
  getCircles: async (data?: CircleInfoDTO): Promise<PaginatedResponse<CircleListVO>> => {
    return request.post('/client/circles/list', data, { skipAuth: true } as RequestConfig);
  },

  createCircle: async (data: CircleCreateDTO): Promise<CircleDetailVO> => {
    return request.post('/client/circles', data);
  },

  joinCircle: async (circleId: number): Promise<void> => {
    return request.post(`/client/circles/${circleId}/join`);
  },

  leaveCircle: async (circleId: number): Promise<void> => {
    return request.delete(`/client/circles/${circleId}/quit`);
  },

  deleteCircle: async (circleId: number): Promise<void> => {
    return request.delete(`/client/circles/${circleId}`);
  },

  getMembers: async (circleId: number, params?: { page?: number; size?: number }): Promise<PaginatedResponse<CircleMemberVO>> => {
    return request.get(`/client/circles/${circleId}/members`, { params, skipAuth: true } as RequestConfig);
  },

  getAnnouncements: async (circleId: number): Promise<Announcement[]> => {
    return request.get(`/client/circles/${circleId}/announcements`, { skipAuth: true } as RequestConfig);
  },

  getSections: async (circleId: number): Promise<SectionListVO> => {
    return request.get(`/client/circles/${circleId}/sections`, { skipAuth: true } as RequestConfig);
  },

  searchCircles: async (keyword: string): Promise<CircleListVO[]> => {
    return request.get('/client/circles/search', { params: { keyword }, skipAuth: true } as RequestConfig);
  },

  getShareInfo: async (circleId: number): Promise<ShareInfoVO> => {
    return request.get(`/client/circles/${circleId}/share`, { skipAuth: true } as RequestConfig);
  },

  getCircleStats: async (circleId: number): Promise<CircleStats> => {
    return request.get(`/client/circles/${circleId}/stats`);
  },
};
