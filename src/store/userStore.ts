import { create } from 'zustand';
import type { User, UserBriefInfo } from '../types/user';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface UserState {
  currentUser: User | null;
  userCardData: UserBriefInfo | null;
  lastUpdated: number | null;
  isStale: boolean;
  setCurrentUser: (user: User | null) => void;
  setUserCardData: (data: UserBriefInfo | null) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const useUserStore = create<UserState>((set, get) => ({
  currentUser: null,
  userCardData: null,
  lastUpdated: null,
  isStale: false,

  setCurrentUser: (user) => {
    set({ currentUser: user, lastUpdated: Date.now(), isStale: false });
    if (user) {
      dataManager.set('user:profile', user);
    } else {
      dataManager.delete('user:profile');
    }
  },

  setUserCardData: (data) => {
    set({ userCardData: data, lastUpdated: Date.now(), isStale: false });
    if (data) {
      dataManager.set('user:card', data);
    }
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

export function useUserSync(): (() => void) | undefined {
  const setCurrentUser = useUserStore((state) => state.setCurrentUser);

  if (typeof window !== 'undefined') {
    const unsubscribeUpdated = globalEventBus.subscribe('user:updated', (data: any) => {
      if (data?.user) {
        setCurrentUser(data.user);
      }
    });

    return () => {
      unsubscribeUpdated();
    };
  }
  return undefined;
}
