export type MemberRole = 'owner' | 'vip' | 'member';

export interface User {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  email: string;
  account?: string;
  password?: string;
  createdAt: string;
}

export interface CircleMember extends User {
  role: MemberRole;
  contribution: number;
  joinedAt: string;
}

export interface UserBriefInfo {
  id: string;
  username: string;
  avatar: string;
  tag: string;
}