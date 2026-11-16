import { useState, useCallback, useRef, useEffect } from 'react';
import { ApiError, RequestConfig } from '../api/request';
import { PaginatedResponse, PaginationParams } from '../types/api';

interface UseApiOptions<T, P> {
  immediate?: boolean;
  initialData?: T;
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
  onFinally?: () => void;
  requestConfig?: RequestConfig;
  transform?: (data: T) => any;
  debounce?: number;
  throttle?: number;
}

interface UseApiReturn<T, P> {
  data: T | undefined;
  error: ApiError | null;
  loading: boolean;
  execute: (params?: P) => Promise<T | undefined>;
  reset: () => void;
  abort: () => void;
}

function useApi<T, P = void>(
  apiFn: (params: P) => Promise<T>,
  options?: UseApiOptions<T, P>
): UseApiReturn<T, P> {
  const [data, setData] = useState<T | undefined>(options?.initialData);
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const throttleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastThrottleTimeRef = useRef<number>(0);

  const execute = useCallback(
    async (params?: P): Promise<T | undefined> => {
      if (options?.debounce) {
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        return new Promise((resolve) => {
          debounceTimerRef.current = setTimeout(async () => {
            const result = await execute(params);
            resolve(result);
          }, options.debounce);
        });
      }

      if (options?.throttle) {
        const now = Date.now();
        const timeSinceLastCall = now - lastThrottleTimeRef.current;
        if (timeSinceLastCall < options.throttle) {
          return undefined;
        }
        lastThrottleTimeRef.current = now;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const result = await apiFn(params as P);
        const transformedData = options?.transform ? options.transform(result) : result;
        setData(transformedData);
        options?.onSuccess?.(transformedData);
        return transformedData;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        options?.onError?.(apiError);
        return undefined;
      } finally {
        setLoading(false);
        options?.onFinally?.();
      }
    },
    [apiFn, options]
  );

  const reset = useCallback(() => {
    setData(options?.initialData);
    setError(null);
    setLoading(false);
  }, [options?.initialData]);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (options?.immediate) {
      execute(undefined as P);
    }
    return () => {
      abort();
    };
  }, [options?.immediate, execute, abort]);

  return {
    data,
    error,
    loading,
    execute,
    reset,
    abort,
  };
}

interface UsePaginationOptions<T> extends UseApiOptions<PaginatedResponse<T>, PaginationParams> {
  defaultPageSize?: number;
}

interface UsePaginationReturn<T> {
  data: T[];
  loading: boolean;
  error: ApiError | null;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
  refresh: () => void;
}

function usePagination<T>(
  apiFn: (params: PaginationParams) => Promise<PaginatedResponse<T>>,
  options?: UsePaginationOptions<T>
): UsePaginationReturn<T> {
  const pageSize = options?.defaultPageSize ?? 10;
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(
    async (targetPage: number) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const result = await apiFn({ page: targetPage, pageSize });
        const list = result.data?.list ?? [];
        const pagination = result.data?.pagination;

        setData(list);
        setPage(targetPage);
        setTotal(pagination?.total ?? 0);
        setTotalPages(pagination?.totalPages ?? 0);

        options?.onSuccess?.(result);
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        options?.onError?.(apiError);
      } finally {
        setLoading(false);
        options?.onFinally?.();
      }
    },
    [apiFn, pageSize, options]
  );

  const nextPage = useCallback(() => {
    if (page < totalPages) {
      fetchData(page + 1);
    }
  }, [page, totalPages, fetchData]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      fetchData(page - 1);
    }
  }, [page, fetchData]);

  const goToPage = useCallback(
    (targetPage: number) => {
      if (targetPage >= 1 && targetPage <= totalPages) {
        fetchData(targetPage);
      }
    },
    [totalPages, fetchData]
  );

  const refresh = useCallback(() => {
    fetchData(page);
  }, [page, fetchData]);

  useEffect(() => {
    if (options?.immediate !== false) {
      fetchData(1);
    }
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData, options?.immediate]);

  return {
    data,
    loading,
    error,
    page,
    pageSize,
    total,
    totalPages,
    hasMore: page < totalPages,
    nextPage,
    prevPage,
    goToPage,
    refresh,
  };
}

interface UseRetryOptions<T, P> extends UseApiOptions<T, P> {
  maxRetries?: number;
  retryDelay?: number;
  shouldRetry?: (error: ApiError, attempt: number) => boolean;
}

function useRetry<T, P>(
  apiFn: (params: P) => Promise<T>,
  options?: UseRetryOptions<T, P>
): UseApiReturn<T, P> & { retry: () => void; retryCount: number } {
  const [data, setData] = useState<T | undefined>(options?.initialData);
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const lastParamsRef = useRef<P | undefined>();

  const maxRetries = options?.maxRetries ?? 3;
  const retryDelay = options?.retryDelay ?? 1000;

  const execute = useCallback(
    async (params?: P): Promise<T | undefined> => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      lastParamsRef.current = params;
      setLoading(true);
      setError(null);

      let attempt = 0;
      let lastError: ApiError | null = null;

      while (attempt <= maxRetries) {
        try {
          const result = await apiFn(params as P);
          const transformedData = options?.transform ? options.transform(result) : result;
          setData(transformedData);
          setRetryCount(attempt);
          options?.onSuccess?.(transformedData);
          setLoading(false);
          return transformedData;
        } catch (err) {
          lastError = err as ApiError;
          attempt++;

          if (attempt <= maxRetries) {
            const shouldRetry = options?.shouldRetry
              ? options.shouldRetry(lastError, attempt)
              : true;

            if (!shouldRetry) {
              break;
            }

            await new Promise((resolve) => setTimeout(resolve, retryDelay));
          }
        }
      }

      setError(lastError);
      setRetryCount(attempt);
      options?.onError?.(lastError!);
      setLoading(false);
      return undefined;
    },
    [apiFn, maxRetries, retryDelay, options]
  );

  const reset = useCallback(() => {
    setData(options?.initialData);
    setError(null);
    setLoading(false);
    setRetryCount(0);
  }, [options?.initialData]);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  const retry = useCallback(() => {
    setRetryCount(0);
    execute(lastParamsRef.current);
  }, [execute]);

  useEffect(() => {
    if (options?.immediate) {
      execute(undefined as P);
    }
    return () => {
      abort();
    };
  }, [options?.immediate, execute, abort]);

  return {
    data,
    error,
    loading,
    execute,
    reset,
    abort,
    retry,
    retryCount,
  };
}

function useParallel<T extends Record<string, any>>(
  requests: Record<string, () => Promise<any>>,
  options?: UseApiOptions<T, void>
): UseApiReturn<T, void> & { results: Partial<T> } {
  const [data, setData] = useState<T | undefined>(options?.initialData);
  const [results, setResults] = useState<Partial<T>>({});
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const execute = useCallback(async (): Promise<T | undefined> => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);
    setResults({});

    try {
      const keys = Object.keys(requests);
      const promises = keys.map((key) => requests[key]());

      const settledResults = await Promise.allSettled(promises);

      const newResults: Partial<T> = {};
      let firstError: ApiError | null = null;

      settledResults.forEach((result, index) => {
        const key = keys[index];
        if (result.status === 'fulfilled') {
          newResults[key as keyof T] = result.value;
        } else {
          if (!firstError) {
            firstError = result.reason as ApiError;
          }
        }
      });

      setResults(newResults);
      setData(newResults as T);

      if (firstError) {
        setError(firstError);
        options?.onError?.(firstError);
      } else {
        options?.onSuccess?.(newResults as T);
      }

      return newResults as T;
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      options?.onError?.(apiError);
      return undefined;
    } finally {
      setLoading(false);
      options?.onFinally?.();
    }
  }, [requests, options]);

  const reset = useCallback(() => {
    setData(options?.initialData);
    setResults({});
    setError(null);
    setLoading(false);
  }, [options?.initialData]);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (options?.immediate) {
      execute();
    }
    return () => {
      abort();
    };
  }, [options?.immediate, execute, abort]);

  return {
    data,
    error,
    loading,
    execute,
    reset,
    abort,
    results,
  };
}

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const apiCache = new Map<string, CacheEntry<any>>();

function useCachedApi<T, P>(
  apiFn: (params: P) => Promise<T>,
  cacheKey: string | ((params: P) => string),
  options?: UseApiOptions<T, P> & { ttl?: number }
): UseApiReturn<T, P> {
  const [data, setData] = useState<T | undefined>(options?.initialData);
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const ttl = options?.ttl ?? 5 * 60 * 1000;

  const getCacheKey = useCallback(
    (params: P): string => {
      return typeof cacheKey === 'function' ? cacheKey(params) : cacheKey;
    },
    [cacheKey]
  );

  const execute = useCallback(
    async (params?: P): Promise<T | undefined> => {
      const key = getCacheKey(params as P);
      const cached = apiCache.get(key);

      if (cached && Date.now() - cached.timestamp < ttl) {
        setData(cached.data);
        options?.onSuccess?.(cached.data);
        return cached.data;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      setError(null);

      try {
        const result = await apiFn(params as P);
        const transformedData = options?.transform ? options.transform(result) : result;

        apiCache.set(key, {
          data: transformedData,
          timestamp: Date.now(),
        });

        setData(transformedData);
        options?.onSuccess?.(transformedData);
        return transformedData;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        options?.onError?.(apiError);
        return undefined;
      } finally {
        setLoading(false);
        options?.onFinally?.();
      }
    },
    [apiFn, getCacheKey, ttl, options]
  );

  const reset = useCallback(() => {
    setData(options?.initialData);
    setError(null);
    setLoading(false);
  }, [options?.initialData]);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (options?.immediate) {
      execute(undefined as P);
    }
    return () => {
      abort();
    };
  }, [options?.immediate, execute, abort]);

  return {
    data,
    error,
    loading,
    execute,
    reset,
    abort,
  };
}

export {
  useApi,
  usePagination,
  useRetry,
  useParallel,
  useCachedApi,
};

export type {
  UseApiOptions,
  UseApiReturn,
  UsePaginationOptions,
  UsePaginationReturn,
  UseRetryOptions,
};
