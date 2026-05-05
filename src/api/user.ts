import request, { RequestConfig } from './request';
import type { UserBriefInfo, ChangePasswordRequest, ChangeEmailRequest, UpdateUserProfileRequest } from '../types/user';
import type { CircleListVO } from '../types/circle';
import type { PaginatedResponse } from '../types/api';

export const userApi = {
  getUserBriefInfo: async (userId: number): Promise<UserBriefInfo> => {
    return request.get(`/client/user/${userId}/brief`, { skipAuth: true } as RequestConfig);
  },

  updateProfile: async (data: UpdateUserProfileRequest): Promise<void> => {
    return request.put('/client/user/profile', data);
  },

  changePassword: async (data: ChangePasswordRequest): Promise<void> => {
    return request.put('/client/user/password', data);
  },

  changeEmail: async (data: ChangeEmailRequest): Promise<void> => {
    return request.put('/client/user/email', data);
  },

  getMyCircles: async (role?: string, current?: number, pageSize?: number): Promise<PaginatedResponse<CircleListVO>> => {
    return request.get('/client/user/circles', { params: { role, current, pageSize }, skipAuth: true } as RequestConfig);
  },
};
