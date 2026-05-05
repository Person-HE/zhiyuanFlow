import type { MemberRole } from './user';

export type CircleType = 'normal' | 'emotion' | 'team' | 'business';
export type SectionType = 'post' | 'chat';
export type MessageType = 'text' | 'image' | 'file';

export interface Section {
  id: number;
  circleId: number;
  name: string;
  type: SectionType;
  createdAt: string;
}

export interface Circle {
  id: number;
  name: string;
  coverImage?: string;
  description?: string;
  type: CircleType;
  tags: string[];
  memberCount: number;
  postCount: number;
  createdAt: string;
}

export interface CircleDetail extends Circle {
  ownerId: number;
  ownerName: string;
  weeklyViews: DailyViewVO[];
  isMember: boolean;
  memberRole?: MemberRole;
}

export interface DailyViewVO {
  date: string;
  count: number;
}

export interface CircleStats {
  memberCount: number;
  postCount: number;
  weeklyViews: DailyViewVO[];
}

export interface Announcement {
  id: number;
  circleId?: number;
  title: string;
  content: string;
  type?: number;
  priority?: number;
  isPinned: boolean;
  createdAt: string;
}

export interface ShareInfoVO {
  shareCode: string;
  shareLink: string;
  shareCount: number;
}

export interface CircleListVO {
  id: number;
  name: string;
  coverImage?: string;
  description?: string;
  type: CircleType;
  tags: string[];
  memberCount: number;
  postCount: number;
  createdAt: string;
}

export interface CircleDetailVO extends CircleListVO {
  ownerId: number;
  ownerName: string;
  weeklyViews: DailyViewVO[];
  isMember: boolean;
  memberRole?: MemberRole;
}

export interface SectionListVO {
  postSections: SectionVO[];
  chatSections: SectionVO[];
}

export interface SectionVO {
  id: number;
  circleId: number;
  name: string;
  type: SectionType;
}

export interface CircleCreateDTO {
  name: string;
  type: CircleType;
  description?: string;
  coverImage?: string;
  tags?: string[];
}

export interface CreateAnnouncementRequest {
  circleId: number;
  title: string;
  content: string;
  priority?: number;
  isPinned?: boolean;
}

export interface CircleMemberVO {
  id: number;
  userId: number;
  circleId: number;
  username: string;
  avatar: string;
  tag: string;
  role: MemberRole;
  contribution: number;
  joinedAt: string;
}

export interface CircleMemberWithCircleId {
  id: number;
  circleId: number;
  userId: number;
  username: string;
  avatar: string;
  tag: string;
  role: MemberRole;
  contribution: number;
  joinedAt: string;
}

export interface ChatRoom {
  id: number;
  circleId: number;
  sectionId: number;
  name: string;
  type: 'public' | 'temp' | 'anonymous' | 'exclusive';
  participants: number[];
  createdAt: string;
}
