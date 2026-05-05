import { create } from 'zustand';
import type { Post } from '../types/post';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface PostState {
  posts: Post[];
  currentPost: Post | null;
  loading: boolean;
  lastUpdated: number | null;
  isStale: boolean;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  setCurrentPost: (post: Post | null) => void;
  setLoading: (loading: boolean) => void;
  likePost: (postId: string) => void;
  unlikePost: (postId: string) => void;
  addComment: (postId: string, comment: any) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const usePostStore = create<PostState>((set, get) => ({
  posts: [],
  currentPost: null,
  loading: false,
  lastUpdated: null,
  isStale: false,

  setPosts: (posts) => {
    set({ posts, lastUpdated: Date.now(), isStale: false });
    dataManager.set('posts:list', posts);
  },

  addPost: (post) => {
    set((state) => ({ posts: [post, ...state.posts], lastUpdated: Date.now(), isStale: false }));
    dataManager.set('posts:list', get().posts);
    globalEventBus.emit('post:created', { post, timestamp: Date.now() });
  },

  updatePost: (postId, updates) => {
    set((state) => ({
      posts: state.posts.map((p) => (p.id === postId ? { ...p, ...updates } : p)),
      currentPost:
        state.currentPost?.id === postId
          ? { ...state.currentPost, ...updates }
          : state.currentPost,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('posts:list', get().posts);
    globalEventBus.emit('post:updated', { postId, updates, timestamp: Date.now() });
  },

  deletePost: (postId) => {
    set((state) => ({
      posts: state.posts.filter((p) => p.id !== postId),
      currentPost: state.currentPost?.id === postId ? null : state.currentPost,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('posts:list', get().posts);
    globalEventBus.emit('post:deleted', { postId, timestamp: Date.now() });
  },

  setCurrentPost: (post) => {
    set({ currentPost: post, lastUpdated: Date.now(), isStale: false });
    if (post) {
      dataManager.set('post:current', post);
    }
  },

  setLoading: (loading) => set({ loading }),

  likePost: (postId) => {
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, likeCount: (p.likeCount || 0) + 1, isLiked: true } : p
      ),
      currentPost:
        state.currentPost?.id === postId
          ? { ...state.currentPost, likeCount: (state.currentPost.likeCount || 0) + 1, isLiked: true }
          : state.currentPost,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    globalEventBus.emit('post:liked', { postId, timestamp: Date.now() });
  },

  unlikePost: (postId) => {
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, likeCount: Math.max((p.likeCount || 0) - 1, 0), isLiked: false }
          : p
      ),
      currentPost:
        state.currentPost?.id === postId
          ? {
              ...state.currentPost,
              likeCount: Math.max((state.currentPost.likeCount || 0) - 1, 0),
              isLiked: false,
            }
          : state.currentPost,
      lastUpdated: Date.now(),
      isStale: false,
    }));
  },

  addComment: (postId, comment) => {
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, commentCount: (p.commentCount || 0) + 1 }
          : p
      ),
      currentPost:
        state.currentPost?.id === postId
          ? {
              ...state.currentPost,
              commentCount: (state.currentPost.commentCount || 0) + 1,
            }
          : state.currentPost,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    globalEventBus.emit('post:commented', { postId, comment, timestamp: Date.now() });
  },

  refresh: async () => {
    set({ isStale: false, lastUpdated: Date.now() });
  },

  checkStale: () => {
    const state = get();
    if (!state.lastUpdated) return true;
    const isStale = Date.now() - state.lastUpdated > STALE_THRESHOLD;
    if (isStale !== state.isStale) {
      set({ isStale });
    }
    return isStale;
  },
}));

export function usePostSync(): (() => void) | undefined {
  const addPost = usePostStore((state) => state.addPost);
  const updatePost = usePostStore((state) => state.updatePost);
  const deletePost = usePostStore((state) => state.deletePost);
  const likePost = usePostStore((state) => state.likePost);
  const addComment = usePostStore((state) => state.addComment);

  if (typeof window !== 'undefined') {
    const unsubscribeCreated = globalEventBus.subscribe('post:created', (data: any) => {
      if (data?.post) {
        addPost(data.post);
      }
    });

    const unsubscribeUpdated = globalEventBus.subscribe('post:updated', (data: any) => {
      if (data?.postId && data?.updates) {
        updatePost(data.postId, data.updates);
      }
    });

    const unsubscribeDeleted = globalEventBus.subscribe('post:deleted', (data: any) => {
      if (data?.postId) {
        deletePost(data.postId);
      }
    });

    const unsubscribeLiked = globalEventBus.subscribe('post:liked', (data: any) => {
      if (data?.postId) {
        likePost(data.postId);
      }
    });

    const unsubscribeCommented = globalEventBus.subscribe('post:commented', (data: any) => {
      if (data?.postId && data?.comment) {
        addComment(data.postId, data.comment);
      }
    });

    return () => {
      unsubscribeCreated();
      unsubscribeUpdated();
      unsubscribeDeleted();
      unsubscribeLiked();
      unsubscribeCommented();
    };
  }
  return undefined;
}
