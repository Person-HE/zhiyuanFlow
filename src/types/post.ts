export type PostType = 'normal' | 'anonymous' | 'help' | 'recruit';

export interface Comment {
  id: string;
  postId: string;
  parentId: string | null;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isBestReply?: boolean;
  replies?: Comment[];
}

export interface Application {
  id: string;
  postId: string;
  applicantId: string;
  applicantName: string;
  applicantAvatar: string;
  applicantTag: string;
  applicantBio: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Post {
  id: string;
  circleId: string;
  circleName?: string;
  sectionId: string;
  type: PostType;
  title?: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  images: string[];
  tags?: string[];
  likes: number;
  dislikes: number;
  hugs: number;
  commentCount?: number;
  viewCount?: number;
  comments: Comment[];
  isPinned: boolean;
  isHot?: boolean;
  isLiked?: boolean;
  isDisliked?: boolean;
  isHugged?: boolean;
  createdAt: string;
  bestReplyId?: string;
  applications?: Application[];
}

export interface CommentOperationLog {
  id: string;
  postId: string;
  commentId?: string;
  userId: string;
  action: 'create' | 'delete' | 'like' | 'best';
  targetUserId?: string;
  content?: string;
  createdAt: string;
}