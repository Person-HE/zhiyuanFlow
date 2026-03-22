export interface CacheOptions {
  ttl: number;
  staleWhileRevalidate: boolean;
}

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

export interface FetchOptions extends Partial<CacheOptions> {
  forceRefresh?: boolean;
}

export interface DataRequest {
  key: string;
  fetcher: () => Promise<unknown>;
  options?: FetchOptions;
}

interface VersionInfo {
  version: string;
  timestamp: number;
}

const DEFAULT_TTL = 5 * 60 * 1000;
const DEFAULT_CACHE_OPTIONS: CacheOptions = {
  ttl: DEFAULT_TTL,
  staleWhileRevalidate: true,
};

class DataManagerClass {
  private cache: Map<string, CacheEntry<unknown>> = new Map();
  private versions: Map<string, VersionInfo> = new Map();
  private pendingRequests: Map<string, Promise<unknown>> = new Map();

  async fetch<T>(key: string, fetcher: () => Promise<T>, options?: FetchOptions): Promise<T> {
    const mergedOptions: FetchOptions = {
      ...DEFAULT_CACHE_OPTIONS,
      ...options,
    };

    if (mergedOptions.forceRefresh) {
      return this.executeAndCache(key, fetcher, mergedOptions);
    }

    const cachedEntry = this.cache.get(key) as CacheEntry<T> | undefined;

    if (cachedEntry) {
      const isEntryExpired = this.isCacheEntryExpired(cachedEntry);

      if (!isEntryExpired) {
        return cachedEntry.data;
      }

      if (mergedOptions.staleWhileRevalidate) {
        this.revalidateInBackground(key, fetcher, mergedOptions);
        return cachedEntry.data;
      }
    }

    const pendingRequest = this.pendingRequests.get(key);
    if (pendingRequest) {
      return pendingRequest as Promise<T>;
    }

    return this.executeAndCache(key, fetcher, mergedOptions);
  }

  async fetchMultiple<T>(requests: DataRequest[]): Promise<Record<string, T>> {
    const results: Record<string, T> = {};
    const promises = requests.map(async (request) => {
      const result = await this.fetch<T>(
        request.key,
        request.fetcher as () => Promise<T>,
        request.options
      );
      results[request.key] = result;
    });

    await Promise.all(promises);
    return results;
  }

  prefetch(keys: string[]): void {
    keys.forEach((key) => {
      const cachedEntry = this.cache.get(key);
      if (cachedEntry && !this.isCacheEntryExpired(cachedEntry)) {
        return;
      }
    });
  }

  private async executeAndCache<T>(
    key: string,
    fetcher: () => Promise<T>,
    options: FetchOptions
  ): Promise<T> {
    const promise = fetcher();
    this.pendingRequests.set(key, promise);

    try {
      const data = await promise;
      const ttl = options.ttl ?? DEFAULT_TTL;

      this.cache.set(key, {
        data,
        timestamp: Date.now(),
        ttl,
      });

      return data;
    } finally {
      this.pendingRequests.delete(key);
    }
  }

  private revalidateInBackground<T>(
    key: string,
    fetcher: () => Promise<T>,
    options: FetchOptions
  ): void {
    if (this.pendingRequests.has(key)) {
      return;
    }

    this.executeAndCache(key, fetcher, options).catch(() => {
      // Silently handle background revalidation errors
    });
  }

  private isCacheEntryExpired<T>(entry: CacheEntry<T>): boolean {
    return Date.now() - entry.timestamp > entry.ttl;
  }

  isExpired(key: string): boolean {
    const cachedEntry = this.cache.get(key);
    if (!cachedEntry) {
      return true;
    }
    return this.isCacheEntryExpired(cachedEntry);
  }

  clearExpired(): void {
    const keysToDelete: string[] = [];

    this.cache.forEach((entry, key) => {
      if (this.isCacheEntryExpired(entry)) {
        keysToDelete.push(key);
      }
    });

    keysToDelete.forEach((key) => {
      this.cache.delete(key);
      this.versions.delete(key);
    });
  }

  clearAll(): void {
    this.cache.clear();
    this.versions.clear();
    this.pendingRequests.clear();
  }

  validateVersion(key: string, version: string): boolean {
    const versionInfo = this.versions.get(key);
    if (!versionInfo) {
      return false;
    }
    return versionInfo.version === version;
  }

  updateVersion(key: string, version: string): void {
    this.versions.set(key, {
      version,
      timestamp: Date.now(),
    });
  }

  getVersion(key: string): string | undefined {
    return this.versions.get(key)?.version;
  }

  removeVersion(key: string): void {
    this.versions.delete(key);
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  has(key: string): boolean {
    return this.cache.has(key) && !this.isExpired(key);
  }

  get<T>(key: string): T | undefined {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined;
    if (!entry || this.isCacheEntryExpired(entry)) {
      return undefined;
    }
    return entry.data;
  }

  set<T>(key: string, data: T, options?: Partial<CacheOptions>): void {
    const ttl = options?.ttl ?? DEFAULT_TTL;
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }

  delete(key: string): boolean {
    const deleted = this.cache.delete(key);
    this.versions.delete(key);
    return deleted;
  }
}

export const dataManager = new DataManagerClass();

export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func.apply(this, args);
      timeoutId = null;
    }, wait);
  };
}

export function throttle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  let lastArgs: Parameters<T> | null = null;

  return function (this: unknown, ...args: Parameters<T>): void {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;

      setTimeout(() => {
        inThrottle = false;
        if (lastArgs) {
          func.apply(this, lastArgs);
          lastArgs = null;
        }
      }, limit);
    } else {
      lastArgs = args;
    }
  };
}

export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item)) as T;
  }

  if (obj instanceof Map) {
    const clonedMap = new Map();
    obj.forEach((value, key) => {
      clonedMap.set(deepClone(key), deepClone(value));
    });
    return clonedMap as T;
  }

  if (obj instanceof Set) {
    const clonedSet = new Set();
    obj.forEach((value) => {
      clonedSet.add(deepClone(value));
    });
    return clonedSet as T;
  }

  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags) as T;
  }

  if (typeof obj === 'object') {
    const clonedObj = {} as T;
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        (clonedObj as Record<string, unknown>)[key] = deepClone(
          (obj as Record<string, unknown>)[key]
        );
      }
    }
    return clonedObj;
  }

  return obj;
}

export type DataManager = InstanceType<typeof DataManagerClass>;
