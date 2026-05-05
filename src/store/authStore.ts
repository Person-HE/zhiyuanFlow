import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/user';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  lastUpdated: number | null;
  isStale: boolean;
  login: (user: User, token: string, refreshToken: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      lastUpdated: null,
      isStale: false,

      login: (user, token, refreshToken) => {
        set({ user, token, refreshToken, isAuthenticated: true, lastUpdated: Date.now(), isStale: false });
        dataManager.set('user:current', { user, token, refreshToken });
        globalEventBus.emit('user:logged-in', { user, token, refreshToken, timestamp: Date.now() });
      },

      logout: () => {
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false, lastUpdated: null, isStale: false });
        dataManager.delete('user:current');
        globalEventBus.emit('user:logged-out', { timestamp: Date.now() });
      },

      updateUser: (userData) => {
        const state = get();
        if (state.user) {
          const updatedUser = { ...state.user, ...userData };
          set({ user: updatedUser, lastUpdated: Date.now(), isStale: false });
          dataManager.set('user:profile', updatedUser);
          globalEventBus.emit('user:updated', { user: updatedUser, timestamp: Date.now() });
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
    }),
    { name: 'auth-storage' }
  )
);

export function useAuthSync(): (() => void) | undefined {
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.updateUser);

  if (typeof window !== 'undefined') {
    const unsubscribeLoggedIn = globalEventBus.subscribe('user:logged-in', (data: any) => {
      if (data?.user && data?.token) {
        login(data.user, data.token, data.refreshToken || '');
      }
    });

    const unsubscribeLoggedOut = globalEventBus.subscribe('user:logged-out', () => {
      logout();
    });

    const unsubscribeUpdated = globalEventBus.subscribe('user:updated', (data: any) => {
      if (data?.user) {
        updateUser(data.user);
      }
    });

    return () => {
      unsubscribeLoggedIn();
      unsubscribeLoggedOut();
      unsubscribeUpdated();
    };
  }
  return undefined;
}
