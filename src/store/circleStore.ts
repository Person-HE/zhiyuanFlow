import { create } from 'zustand';
import type { Circle, CircleStats, PostSection, ChatSection } from '../types/circle';
import { globalEventBus } from './eventBus';
import { dataSyncManager } from './dataSync';
import { dataManager } from './dataManager';

interface CircleState {
  circles: Circle[];
  currentCircle: Circle | null;
  circleStats: CircleStats | null;
  postSections: PostSection[];
  chatSections: ChatSection[];
  lastUpdated: number | null;
  isStale: boolean;
  setCircles: (circles: Circle[]) => void;
  setCurrentCircle: (circle: Circle | null) => void;
  setCircleStats: (stats: CircleStats | null) => void;
  setPostSections: (sections: PostSection[]) => void;
  setChatSections: (sections: ChatSection[]) => void;
  addCircle: (circle: Circle) => void;
  updateCircle: (circleId: string, updates: Partial<Circle>) => void;
  removeCircle: (circleId: string) => void;
  refresh: () => Promise<void>;
  checkStale: () => boolean;
}

const STALE_THRESHOLD = 5 * 60 * 1000;

export const useCircleStore = create<CircleState>((set, get) => ({
  circles: [],
  currentCircle: null,
  circleStats: null,
  postSections: [],
  chatSections: [],
  lastUpdated: null,
  isStale: false,

  setCircles: (circles) => {
    set({ circles, lastUpdated: Date.now(), isStale: false });
    dataManager.set('circles:list', circles);
  },

  setCurrentCircle: (circle) => {
    set({ currentCircle: circle, lastUpdated: Date.now(), isStale: false });
    if (circle) {
      dataManager.set('circle:current', circle);
    }
  },

  setCircleStats: (stats) => {
    set({ circleStats: stats, lastUpdated: Date.now(), isStale: false });
  },

  setPostSections: (sections) => {
    set({ postSections: sections, lastUpdated: Date.now(), isStale: false });
  },

  setChatSections: (sections) => {
    set({ chatSections: sections, lastUpdated: Date.now(), isStale: false });
  },

  addCircle: (circle) => {
    set((state) => ({
      circles: [...state.circles, circle],
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('circles:list', get().circles);
    globalEventBus.emit('circle:created', { circle, timestamp: Date.now() });
  },

  updateCircle: (circleId, updates) => {
    set((state) => ({
      circles: state.circles.map((c) =>
        c.id === circleId ? { ...c, ...updates } : c
      ),
      currentCircle:
        state.currentCircle?.id === circleId
          ? { ...state.currentCircle, ...updates }
          : state.currentCircle,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('circles:list', get().circles);
    globalEventBus.emit('circle:updated', { circleId, updates, timestamp: Date.now() });
  },

  removeCircle: (circleId) => {
    set((state) => ({
      circles: state.circles.filter((c) => c.id !== circleId),
      currentCircle:
        state.currentCircle?.id === circleId ? null : state.currentCircle,
      lastUpdated: Date.now(),
      isStale: false,
    }));
    dataManager.set('circles:list', get().circles);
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

export function useCircleSync(): (() => void) | undefined {
  const setCircles = useCircleStore((state) => state.setCircles);
  const addCircle = useCircleStore((state) => state.addCircle);
  const updateCircle = useCircleStore((state) => state.updateCircle);

  if (typeof window !== 'undefined') {
    const unsubscribeCreated = globalEventBus.subscribe('circle:created', (data: any) => {
      if (data?.circle) {
        addCircle(data.circle);
      }
    });

    const unsubscribeUpdated = globalEventBus.subscribe('circle:updated', (data: any) => {
      if (data?.circleId && data?.updates) {
        updateCircle(data.circleId, data.updates);
      }
    });

    const unsubscribeJoined = globalEventBus.subscribe('circle:joined', (data: any) => {
      if (data?.circle) {
        addCircle(data.circle);
      }
    });

    const unsubscribeLeft = globalEventBus.subscribe('circle:left', (data: any) => {
      if (data?.circleId) {
        const circles = useCircleStore.getState().circles;
        setCircles(circles.filter((c) => c.id !== data.circleId));
      }
    });

    return () => {
      unsubscribeCreated();
      unsubscribeUpdated();
      unsubscribeJoined();
      unsubscribeLeft();
    };
  }
  return undefined;
}
