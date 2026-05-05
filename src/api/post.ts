import request, { RequestConfig } from './request';
import type {
  PostVO,
  PostCreateDTO,
  InteractionResultVO,
  PostApplyDTO,
  PostBestReplyDTO,
} from '../types/post';
import type { PostInteractionDTO } from '../types/post';
import type { PaginatedResponse } from '../types/api';

export const postApi = {
  getHotPosts: async (): Promise<PostVO[]> => {
    return request.get('/client/posts/hot', { skipAuth: true } as RequestConfig);
  },

  getRealtimePosts: async (): Promise<PostVO[]> => {
    return request.get('/client/posts/realtime', { skipAuth: true } as RequestConfig);
  },

  getPosts: async (params: { circleId: number; sectionId?: number; type?: string; page?: number; size?: number }): Promise<PaginatedResponse<PostVO>> => {
    return request.get('/client/posts/list', { params, skipAuth: true } as RequestConfig);
  },

  getPostById: async (postId: number): Promise<PostVO> => {
    return request.get(`/client/posts/${postId}`, { skipAuth: true } as RequestConfig);
  },

  createPost: async (data: PostCreateDTO): Promise<PostVO> => {
    return request.post('/client/posts', data);
  },

  deletePost: async (postId: number): Promise<void> => {
    return request.delete(`/client/posts/${postId}`);
  },

  interactPost: async (postId: number, data: PostInteractionDTO): Promise<InteractionResultVO> => {
    return request.post(`/client/posts/${postId}/interaction`, data);
  },

  applyPost: async (postId: number, data: PostApplyDTO): Promise<void> => {
    return request.post(`/client/posts/${postId}/apply`, data);
  },

  setBestReply: async (postId: number, data: PostBestReplyDTO): Promise<void> => {
    return request.post(`/client/posts/${postId}/best-reply`, data);
  },

  pinPost: async (postId: number): Promise<void> => {
    return request.post(`/client/posts/${postId}/pin`);
  },

  getPersonalPosts: async (circleId: number): Promise<PostVO[]> => {
    return request.get(`/client/posts/${circleId}/personal`);
  },

  searchPosts: async (keyword: string): Promise<PostVO[]> => {
    return request.get('/client/posts/search', { params: { keyword }, skipAuth: true } as RequestConfig);
  },

  getPostShare: async (postId: number): Promise<PostVO> => {
    return request.get(`/client/posts/${postId}/share`, { skipAuth: true } as RequestConfig);
  },
};
