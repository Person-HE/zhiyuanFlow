export type CircleType = 'normal' | 'emotion' | 'team' | 'business';

export type PostSectionType = 'normal' | 'help' | 'recruit' | 'anonymous';
export type ChatSectionType = 'public' | 'temp' | 'anonymous' | 'vip' | 'exclusive';

export interface PostSection {
  id: string;
  name: string;
  type: PostSectionType;
}

export interface ChatSection {
  id: string;
  name: string;
  type: ChatSectionType;
}

export interface Circle {
  id: string;
  name: string;
  avatar: string;
  coverImage?: string;
  description: string;
  type: CircleType;
  memberCount: number;
  postCount: number;
  tags: string[];
  postSections: PostSection[];
  chatSections: ChatSection[];
  createdAt: string;
  ownerId: string;
  ownerName?: string;
}

export interface CircleDetail extends Circle {
  isMember: boolean;
  memberRole: number;
  owner?: {
    id: string;
    username: string;
    avatar: string;
    tag: string;
  };
  announcements?: Announcement[];
  members?: CircleMemberWithCircleId[];
}

export interface CircleStats {
  memberCount: number;
  postCount: number;
  viewCount: number;
  weeklyViews: { date: string; count: number }[];
}

export interface Announcement {
  id: string;
  circleId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}

export interface CircleMemberWithCircleId {
  id?: string;
  circleId: string;
  userId: string;
  username: string;
  avatar: string;
  tag: string;
  bio?: string;
  email?: string;
  role: 'owner' | 'admin' | 'member' | 'vip';
  contribution: number;
  joinedAt: string;
  createdAt?: string;
}