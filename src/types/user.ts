export type UserStatus = 'normal' | 'banned' | 'deleted';
export type MemberRole = 'member' | 'admin' | 'owner';

export interface User {
  id: number;
  username: string;
  email: string;
  status: UserStatus;
  avatar: string;
  tag: string;
  bio: string;
  phone?: string;
  createdAt: string;
}

export interface UserBriefInfo {
  id: number;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ChangeEmailRequest {
  newEmail: string;
  code: string;
}

export interface UpdateUserProfileRequest {
  username?: string;
  bio?: string;
  tag?: string;
}
