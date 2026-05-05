import request, { RequestConfig } from './request';
import type { User } from '../types/user';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

interface RefreshData {
  refreshToken: string;
}

export const authApi = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    return request.post('/auth/login', data);
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    return request.post('/auth/register', data);
  },

  logout: async (): Promise<void> => {
    return request.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<User> => {
    return request.get('/auth/me');
  },

  refresh: async (data: RefreshData): Promise<AuthResponse> => {
    return request.post('/auth/refresh', data);
  },

  sendEmailCode: async (email: string): Promise<void> => {
    return request.post(`/auth/send-code`, null, { params: { email } });
  },

  verifyEmailCode: async (email: string, code: string): Promise<void> => {
    return request.post(`/auth/verify-code`, null, { params: { email, code } });
  },
};
