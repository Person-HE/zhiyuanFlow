import type { User } from '../types/user';
import { mockUsers } from '../mock/data';

interface LoginData {
  email?: string;
  password: string;
  account?: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresIn?: number;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authApi = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    await delay(500);
    
    let user: User | undefined;
    
    if (data.account) {
      user = mockUsers.find(u => u.account === data.account && u.password === data.password);
      if (!user) {
        throw new Error('账号或密码错误');
      }
    } 
    else if (data.email) {
      user = mockUsers.find(u => u.email === data.email && u.password === data.password);
      if (!user) {
        throw new Error('邮箱或密码错误');
      }
    }
    else {
      throw new Error('请提供账号或邮箱');
    }
    
    return {
      user,
      token: `mock-token-${user.id}`,
      refreshToken: `mock-refresh-token-${user.id}`,
      expiresIn: 7200,
    };
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await delay(500);
    
    if (data.confirmPassword && data.password !== data.confirmPassword) {
      throw new Error('两次密码不一致');
    }
    
    const newUser: User = {
      id: `${mockUsers.length + 1}`,
      username: data.username,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
      tag: '新用户',
      bio: '',
      email: data.email,
      createdAt: new Date().toISOString(),
    };
    return {
      user: newUser,
      token: `mock-token-${newUser.id}`,
      refreshToken: `mock-refresh-token-${newUser.id}`,
      expiresIn: 7200,
    };
  },

  logout: async (): Promise<void> => {
    await delay(300);
  },

  getCurrentUser: async (): Promise<User> => {
    await delay(300);
    return mockUsers[0];
  },
};
