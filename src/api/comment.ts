import request from './request';
import type { CommentVO, CommentCreateDTO, CommentInteractionDTO } from '../types/comment';
import type { PaginatedResponse } from '../types/api';

export const commentApi = {
  getComments: async (postId: number, params?: { page?: number; size?: number; parentCommentId?: number }): Promise<PaginatedResponse<CommentVO>> => {
    return request.get('/client/comments', { params: { postId, ...params } });
  },

  createComment: async (data: CommentCreateDTO): Promise<CommentVO> => {
    return request.post('/client/comments', data);
  },

  deleteComment: async (commentId: number): Promise<void> => {
    return request.delete(`/client/comments/${commentId}`);
  },

  likeComment: async (commentId: number): Promise<void> => {
    return request.post(`/client/comments/${commentId}/like`);
  },

  dislikeComment: async (commentId: number): Promise<void> => {
    return request.post(`/client/comments/${commentId}/dislike`);
  },

  interactComment: async (commentId: number, data: CommentInteractionDTO): Promise<void> => {
    return request.post(`/client/comments/${commentId}/interaction`, data);
  },
};
