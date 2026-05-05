import { globalEventBus, DataEventType } from './eventBus';
import { dataManager } from './dataManager';

const apiTriggers: Record<string, DataEventType[]> = {
  'auth/login': ['user:logged-in'],
  'auth/logout': ['user:logged-out'],
  'user/updateProfile': ['user:updated'],
  'circle/create': ['circle:created'],
  'circle/join': ['circle:joined'],
  'circle/leave': ['circle:left'],
  'post/create': ['post:created'],
  'post/delete': ['post:deleted'],
  'post/interact': ['post:interacted'],
  'post/comment': ['post:commented'],
  'message/send': ['message:received'],
  'notification/read': ['notification:read'],
};

interface ConflictResolution {
  strategy: 'last-write-wins' | 'first-write-wins' | 'merge';
  resolver?: (local: any, remote: any) => any;
}

interface SyncStatus {
  lastSyncTime: number;
  isSyncing: boolean;
  pendingUpdates: string[];
  errors: Array<{ key: string; error: Error; timestamp: number }>;
}

interface PendingUpdate {
  key: string;
  updater: () => void;
  scheduledTime: number;
}

class DataSyncManager {
  private debounceTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();
  private throttleLastRun: Map<string, number> = new Map();
  private throttleTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();
  private syncStatus: SyncStatus = {
    lastSyncTime: 0,
    isSyncing: false,
    pendingUpdates: [],
    errors: [],
  };
  private pendingUpdatesMap: Map<string, PendingUpdate> = new Map();
  private isInitialized: boolean = false;
  private unsubscribers: Array<() => void> = [];

  init(): void {
    if (this.isInitialized) {
      return;
    }

    this.setupEventListeners();
    this.isInitialized = true;
    this.syncStatus.lastSyncTime = Date.now();
  }

  destroy(): void {
    this.debounceTimers.forEach((timer) => clearTimeout(timer));
    this.debounceTimers.clear();

    this.throttleTimers.forEach((timer) => clearTimeout(timer));
    this.throttleTimers.clear();

    this.throttleLastRun.clear();
    this.pendingUpdatesMap.clear();
    this.syncStatus.pendingUpdates = [];

    this.unsubscribers.forEach((unsub) => unsub());
    this.unsubscribers = [];

    this.isInitialized = false;
  }

  private setupEventListeners(): void {
    const events: DataEventType[] = [
      'user:updated',
      'user:logged-in',
      'user:logged-out',
      'circle:created',
      'circle:updated',
      'circle:joined',
      'circle:left',
      'post:created',
      'post:updated',
      'post:deleted',
      'post:interacted',
      'post:commented',
      'message:received',
      'message:read',
      'notification:received',
      'notification:read',
    ];

    events.forEach((event) => {
      const unsubscribe = globalEventBus.subscribe(event, (data) => {
        this.handleDataEvent(event, data);
      });
      this.unsubscribers.push(unsubscribe);
    });
  }

  private handleDataEvent(event: DataEventType, data: any): void {
    this.syncStatus.lastSyncTime = Date.now();

    const cacheKey = this.getCacheKeyFromEvent(event);
    if (cacheKey && data) {
      dataManager.set(cacheKey, data);
    }
  }

  private getCacheKeyFromEvent(event: DataEventType): string | null {
    const eventToCacheKey: Partial<Record<DataEventType, string>> = {
      'user:updated': 'user:profile',
      'user:logged-in': 'user:current',
      'circle:created': 'circles:list',
      'circle:updated': 'circles:list',
      'circle:joined': 'circles:joined',
      'circle:left': 'circles:joined',
      'post:created': 'posts:list',
      'post:updated': 'posts:list',
      'post:deleted': 'posts:list',
    };

    return eventToCacheKey[event] || null;
  }

  triggerRelatedUpdates(apiEndpoint: string, responseData: any): void {
    const events = apiTriggers[apiEndpoint];
    if (!events || events.length === 0) {
      return;
    }

    this.syncStatus.isSyncing = true;

    events.forEach((event) => {
      globalEventBus.emit(event, {
        endpoint: apiEndpoint,
        response: responseData,
        timestamp: Date.now(),
      });
    });

    this.syncStatus.isSyncing = false;
    this.syncStatus.lastSyncTime = Date.now();
  }

  debouncedUpdate(key: string, updater: () => void, delay: number): void {
    const existingTimer = this.debounceTimers.get(key);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    this.addToPendingUpdates(key, updater);

    const timer = setTimeout(() => {
      this.executeUpdate(key);
      this.debounceTimers.delete(key);
    }, delay);

    this.debounceTimers.set(key, timer);
  }

  throttledUpdate(key: string, updater: () => void, limit: number): void {
    const now = Date.now();
    const lastRun = this.throttleLastRun.get(key) || 0;

    if (now - lastRun >= limit) {
      this.executeUpdate(key, updater);
      this.throttleLastRun.set(key, now);
    } else {
      this.addToPendingUpdates(key, updater);

      if (!this.throttleTimers.has(key)) {
        const remainingTime = limit - (now - lastRun);
        const timer = setTimeout(() => {
          const pendingUpdate = this.pendingUpdatesMap.get(key);
          if (pendingUpdate) {
            this.executeUpdate(key, pendingUpdate.updater);
          }
          this.throttleTimers.delete(key);
        }, remainingTime);

        this.throttleTimers.set(key, timer);
      }
    }
  }

  private addToPendingUpdates(key: string, updater: () => void): void {
    this.pendingUpdatesMap.set(key, {
      key,
      updater,
      scheduledTime: Date.now(),
    });

    if (!this.syncStatus.pendingUpdates.includes(key)) {
      this.syncStatus.pendingUpdates.push(key);
    }
  }

  private executeUpdate(key: string, updater?: () => void): void {
    const update = updater || this.pendingUpdatesMap.get(key)?.updater;

    if (update) {
      try {
        update();

        const index = this.syncStatus.pendingUpdates.indexOf(key);
        if (index > -1) {
          this.syncStatus.pendingUpdates.splice(index, 1);
        }
        this.pendingUpdatesMap.delete(key);
      } catch (error) {
        this.recordError(key, error as Error);
      }
    }
  }

  private recordError(key: string, error: Error): void {
    this.syncStatus.errors.push({
      key,
      error,
      timestamp: Date.now(),
    });

    if (this.syncStatus.errors.length > 50) {
      this.syncStatus.errors.shift();
    }
  }

  resolveConflict(
    key: string,
    localData: any,
    remoteData: any,
    resolution: ConflictResolution
  ): any {
    switch (resolution.strategy) {
      case 'last-write-wins':
        return remoteData;

      case 'first-write-wins':
        return localData;

      case 'merge':
        if (resolution.resolver) {
          try {
            return resolution.resolver(localData, remoteData);
          } catch (error) {
            console.error(`Conflict resolver error for key "${key}":`, error);
            return remoteData;
          }
        }
        return this.defaultMerge(localData, remoteData);

      default:
        return remoteData;
    }
  }

  private defaultMerge(local: any, remote: any): any {
    if (typeof local !== 'object' || local === null) {
      return remote;
    }
    if (typeof remote !== 'object' || remote === null) {
      return local;
    }

    if (Array.isArray(local) && Array.isArray(remote)) {
      const merged = [...local];
      remote.forEach((item, index) => {
        if (!merged.includes(item)) {
          merged.push(item);
        }
      });
      return merged;
    }

    const merged = { ...local };
    for (const key in remote) {
      if (Object.prototype.hasOwnProperty.call(remote, key)) {
        if (
          typeof merged[key] === 'object' &&
          merged[key] !== null &&
          typeof remote[key] === 'object' &&
          remote[key] !== null &&
          !Array.isArray(merged[key]) &&
          !Array.isArray(remote[key])
        ) {
          merged[key] = this.defaultMerge(merged[key], remote[key]);
        } else {
          merged[key] = remote[key];
        }
      }
    }
    return merged;
  }

  getSyncStatus(): SyncStatus {
    return {
      ...this.syncStatus,
      pendingUpdates: [...this.syncStatus.pendingUpdates],
      errors: [...this.syncStatus.errors],
    };
  }

  clearErrors(): void {
    this.syncStatus.errors = [];
  }

  getLastSyncTime(): number {
    return this.syncStatus.lastSyncTime;
  }

  isSyncing(): boolean {
    return this.syncStatus.isSyncing;
  }

  getPendingUpdateCount(): number {
    return this.syncStatus.pendingUpdates.length;
  }
}

const dataSyncManager = new DataSyncManager();

export { dataSyncManager, DataSyncManager };
export type { ConflictResolution, SyncStatus };
