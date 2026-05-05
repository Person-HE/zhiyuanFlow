import { create } from 'zustand';
import type { ChatMessageVO } from '../types/chat';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface ChatState {
  messages: Record<string, ChatMessageVO[]>;
  currentSectionId: number | null;
  currentCircleId: number | null;
  lastUpdated: number | null;
  isStale: boolean;
  addMessage: (sectionId: string, message: ChatMessageVO) => void;
  setMessages: (sectionId: string, messages: ChatMessageVO[]) => void;
  setCurrentSectionId: (sectionId: number | null) => void;
  setCurrentCircleId: (circleId: number | null) => void;
  clearExpiredMessages: (sectionId: string) => void;
  markMessageAsRead: (sectionId: string, messageId: number) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const useChatStore = create<ChatState>((set, get) => ({
  messages: {},
  currentSectionId: null,
  currentCircleId: null,
  lastUpdated: null,
  isStale: false,

  addMessage: (sectionId, message) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [sectionId]: [...(state.messages[sectionId] || []), message],
      },
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`chat:${sectionId}`, get().messages[sectionId] || []);
    globalEventBus.emit('message:received', { sectionId, message, timestamp: Date.now() });
  },

  setMessages: (sectionId, messages) => {
    set((state) => ({
      messages: { ...state.messages, [sectionId]: messages },
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`chat:${sectionId}`, messages);
  },

  setCurrentSectionId: (sectionId) => {
    set({ currentSectionId: sectionId, lastUpdated: Date.now(), isStale: false });
  },

  setCurrentCircleId: (circleId) => {
    set({ currentCircleId: circleId, lastUpdated: Date.now(), isStale: false });
  },

  clearExpiredMessages: (sectionId) => {
    set((state) => ({
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`chat:${sectionId}`, get().messages[sectionId] || []);
  },

  markMessageAsRead: (sectionId, messageId) => {
    set((state) => ({
      messages: {
        ...state.messages,
        [sectionId]: (state.messages[sectionId] || []).map((m) =>
          m.id === messageId ? { ...m, isRead: true } as ChatMessageVO & { isRead: boolean } : m
        ),
      },
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set(`chat:${sectionId}`, get().messages[sectionId] || []);
    globalEventBus.emit('message:read', { sectionId, messageId, timestamp: Date.now() });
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

export function useChatSync(): (() => void) | undefined {
  const addMessage = useChatStore((state) => state.addMessage);
  const markMessageAsRead = useChatStore((state) => state.markMessageAsRead);

  if (typeof window !== 'undefined') {
    const unsubscribeReceived = globalEventBus.subscribe('message:received', (data: any) => {
      if (data?.sectionId && data?.message) {
        addMessage(data.sectionId, data.message);
      }
    });

    const unsubscribeRead = globalEventBus.subscribe('message:read', (data: any) => {
      if (data?.sectionId && data?.messageId) {
        markMessageAsRead(data.sectionId, data.messageId);
      }
    });

    return () => {
      unsubscribeReceived();
      unsubscribeRead();
    };
  }
  return undefined;
}
