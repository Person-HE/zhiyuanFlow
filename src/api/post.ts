import type { Post, Comment, Application } from '../types/post';
import { createSuccessResponse, createPaginatedResponse, createErrorResponse, delay } from '../types/mock';
import { PostTypeMap } from '../utils/typeMapper';
import {
  mockPosts,
  getPostsByCircleId,
  getPostById,
} from '../mock/data';

interface CreatePostData {
  circleId: string;
  sectionId?: string;
  type?: number;
  title?: string;
  content: string;
  images?: string[];
  tags?: string[];
  isAnonymous?: boolean;
}

interface PostQueryParams {
  scope?: 'all' | 'hot' | 'my';
  circleId?: string;
  sectionId?: string;
  type?: number;
  pageNum?: number;
  pageSize?: number;
}

interface InteractionData {
  type: 'like' | 'dislike' | 'hug';
}

interface CommentData {
  postId: string;
  content: string;
  parentId?: string;
  isAnonymous?: boolean;
}

interface ApplyData {
  postId: string;
  name: string;
  phone: string;
  email: string;
  resume?: string;
}

export const postApi = {
  getPosts: async (params?: PostQueryParams) => {
    await delay(400);
    const { scope = 'all', circleId, sectionId, type, pageNum = 1, pageSize = 10 } = params || {};
    
    let posts = [...mockPosts];
    
    if (scope === 'hot') {
      posts = posts
        .filter(p => (p.likes || 0) > 20 || (p.hugs || 0) > 10)
        .sort((a, b) => ((b.likes || 0) + (b.hugs || 0)) - ((a.likes || 0) + (a.hugs || 0)));
    } else if (scope === 'my') {
      posts = posts.filter(p => p.authorId === '1');
    } else if (circleId) {
      posts = getPostsByCircleId(circleId, sectionId);
    }
    
    if (type !== undefined) {
      posts = posts.filter(p => p.type === PostTypeMap.toFrontend(type));
    }
    
    return createPaginatedResponse(posts, pageNum, pageSize);
  },

  getPostsByCircleId: async (circleId: string): Promise<Post[]> => {
    await delay(400);
    const posts = getPostsByCircleId(circleId);
    return createSuccessResponse(posts).data;
  },

  getPostDetail: async (postId: string) => {
    await delay(300);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    return createSuccessResponse(post);
  },

  createPost: async (data: CreatePostData) => {
    await delay(500);
    const newPost: Post = {
      id: `post_${Date.now()}`,
      circleId: data.circleId,
      sectionId: data.sectionId || '',
      type: PostTypeMap.toFrontend(data.type ?? 0),
      title: data.title || '',
      authorId: '1',
      authorName: '小明',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      content: data.content,
      images: data.images || [],
      tags: data.tags || [],
      likes: 0,
      dislikes: 0,
      hugs: 0,
      commentCount: 0,
      viewCount: 0,
      comments: [],
      isPinned: false,
      isLiked: false,
      isDisliked: false,
      isHugged: false,
      createdAt: new Date().toISOString(),
    };
    mockPosts.push(newPost);
    return createSuccessResponse(newPost);
  },

  deletePost: async (postId: string) => {
    await delay(400);
    const postIndex = mockPosts.findIndex(p => p.id === postId);
    if (postIndex === -1) {
      return createErrorResponse(404, '帖子不存在');
    }
    mockPosts.splice(postIndex, 1);
    return createSuccessResponse({ success: true });
  },

  interaction: async (postId: string, data: InteractionData) => {
    await delay(300);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    
    const countKey = data.type === 'like' ? 'likes' : data.type === 'dislike' ? 'dislikes' : 'hugs';
    post[countKey] = (post[countKey] || 0) + 1;
    
    return createSuccessResponse({
      likeCount: post.likes || 0,
      dislikeCount: post.dislikes || 0,
      hugCount: post.hugs || 0,
      isLiked: data.type === 'like',
      isDisliked: data.type === 'dislike',
      isHugged: data.type === 'hug',
    });
  },

  likePost: async (postId: string) => {
    return postApi.interaction(postId, { type: 'like' });
  },

  dislikePost: async (postId: string) => {
    return postApi.interaction(postId, { type: 'dislike' });
  },

  hugPost: async (postId: string) => {
    return postApi.interaction(postId, { type: 'hug' });
  },

  createComment: async (data: CommentData) => {
    await delay(400);
    const post = getPostById(data.postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId: data.postId,
      parentId: data.parentId || null,
      authorId: '1',
      authorName: '小明',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      content: data.content,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    post.comments.push(newComment);
    return createSuccessResponse(newComment);
  },

  commentPost: async (postId: string, content: string, parentId?: string) => {
    return postApi.createComment({ postId, content, parentId });
  },

  deleteComment: async (commentId: string) => {
    await delay(300);
    for (const post of mockPosts) {
      const commentIndex = post.comments.findIndex(c => c.id === commentId);
      if (commentIndex !== -1) {
        post.comments.splice(commentIndex, 1);
        return createSuccessResponse({ success: true });
      }
    }
    return createErrorResponse(404, '评论不存在');
  },

  deleteCommentByPostId: async (postId: string, commentId: string) => {
    await delay(300);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    const commentIndex = post.comments.findIndex(c => c.id === commentId);
    if (commentIndex === -1) {
      return createErrorResponse(404, '评论不存在');
    }
    post.comments.splice(commentIndex, 1);
    return createSuccessResponse({ success: true });
  },

  commentInteraction: async (commentId: string, data: InteractionData) => {
    await delay(300);
    for (const post of mockPosts) {
      const comment = post.comments.find(c => c.id === commentId);
      if (comment) {
        comment.likes = (comment.likes || 0) + 1;
        return createSuccessResponse(comment);
      }
    }
    return createErrorResponse(404, '评论不存在');
  },

  likeComment: async (postId: string, commentId: string) => {
    return postApi.commentInteraction(commentId, { type: 'like' });
  },

  markBestReply: async (postId: string, replyId: string) => {
    await delay(400);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    post.bestReplyId = replyId;
    const comment = post.comments.find(c => c.id === replyId);
    if (comment) {
      comment.isBestReply = true;
    }
    return createSuccessResponse(post);
  },

  apply: async (data: ApplyData) => {
    await delay(500);
    const post = getPostById(data.postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    const newApplication: Application = {
      id: `app_${Date.now()}`,
      postId: data.postId,
      applicantId: '1',
      applicantName: data.name,
      applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      applicantTag: '用户',
      applicantBio: data.resume || '',
      message: `联系方式: ${data.phone}, ${data.email}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    if (!post.applications) {
      post.applications = [];
    }
    post.applications.push(newApplication);
    return createSuccessResponse(newApplication);
  },

  submitApplication: async (postId: string, data: { message: string }) => {
    await delay(500);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    const newApplication: Application = {
      id: `app_${Date.now()}`,
      postId,
      applicantId: '1',
      applicantName: '小明',
      applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      applicantTag: '用户',
      applicantBio: '这是我的简介',
      message: data.message,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    if (!post.applications) {
      post.applications = [];
    }
    post.applications.push(newApplication);
    return createSuccessResponse(newApplication);
  },

  pinPost: async (postId: string) => {
    await delay(300);
    const post = getPostById(postId);
    if (!post) {
      return createErrorResponse(404, '帖子不存在');
    }
    post.isPinned = true;
    return createSuccessResponse(post);
  },

  getMyPosts: async (circleId?: string) => {
    await delay(400);
    const currentUserId = '1';
    let posts = mockPosts.filter(p => p.authorId === currentUserId);
    if (circleId) {
      posts = posts.filter(p => p.circleId === circleId);
    }
    return createSuccessResponse(posts);
  },

  getHotPosts: async () => {
    await delay(400);
    const posts = mockPosts
      .filter(p => (p.likes || 0) > 20 || (p.hugs || 0) > 10)
      .sort((a, b) => ((b.likes || 0) + (b.hugs || 0)) - ((a.likes || 0) + (a.hugs || 0)))
      .slice(0, 5);
    return createSuccessResponse(posts);
  },

  getRealtimePosts: async () => {
    await delay(300);
    const posts = mockPosts
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);
    return createSuccessResponse(posts);
  },

  getPostsPaginated: async (circleId: string, page: number = 1, pageSize: number = 10) => {
    await delay(400);
    let posts = getPostsByCircleId(circleId);
    return createPaginatedResponse(posts, page, pageSize);
  },
};
