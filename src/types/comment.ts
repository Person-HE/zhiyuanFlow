export interface CommentVO {
  id: number;
  postId: number;
  parentCommentId?: number;
  replyToId?: number;
  replyToName?: string;
  authorId: number;
  authorName: string;
  authorAvatar: string;
  content: string;
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  isBest: boolean;
  isLiked: boolean;
  isDisliked: boolean;
  createdAt: string;
  replies?: CommentVO[];
}

export interface CommentCreateDTO {
  postId: number;
  content: string;
  parentCommentId?: number;
  replyToId?: number;
}

export interface CommentInteractionDTO {
  type: 'like' | 'dislike';
}
