export type PostType = 'normal' | 'anonymous' | 'help' | 'recruit';

export type { CommentVO as Comment } from './comment';

export interface PostVO {
  id: number;
  circleId: number;
  sectionId?: number;
  type: PostType;
  authorId: number;
  authorName: string;
  authorAvatar: string;
  title?: string;
  content: string;
  images: string[];
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  isPinned: boolean;
  isHot: boolean;
  isAnonymous: boolean;
  isLiked: boolean;
  isDisliked: boolean;
  createdAt: string;
}

export interface PostDetailVO extends PostVO {
  comments?: import('./comment').CommentVO[];
}

export interface HomePostVO {
  id: number;
  circleId: number;
  circleName: string;
  circleCoverImage?: string;
  type: PostType;
  authorId: number;
  authorName: string;
  authorAvatar: string;
  title?: string;
  content: string;
  images: string[];
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  isLiked: boolean;
  isDisliked: boolean;
  createdAt: string;
}

export interface PostCreateDTO {
  circleId: number;
  sectionId?: number;
  type: PostType;
  title?: string;
  content: string;
  images?: string[];
  isAnonymous?: boolean;
}

export interface PostInteractionDTO {
  postId: number;
  type: 'like' | 'dislike';
}

export interface InteractionResultVO {
  likeCount: number;
  dislikeCount: number;
  isLiked: boolean;
  isDisliked: boolean;
}

export interface PostApplyDTO {
  message: string;
}

export interface PostBestReplyDTO {
  commentId: number;
}

/** @deprecated Use PostVO instead */
export type Post = PostVO;
/** @deprecated Use PostCreateDTO instead */
export type CreatePostRequest = PostCreateDTO;
/** @deprecated Use PostApplyDTO instead */
export type ApplyRequest = PostApplyDTO;
/** @deprecated Use PostBestReplyDTO instead */
export type SetBestReplyRequest = PostBestReplyDTO;
