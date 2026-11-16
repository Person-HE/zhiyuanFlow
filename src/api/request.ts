import axios, { AxiosInstance, AxiosRequestConfig, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/authStore';

export interface ApiError {
  code: number;
  message: string;
  details?: Record<string, string[]>;
  timestamp: number;
}

export interface RequestConfig extends AxiosRequestConfig {
  timeout?: number;
  timeoutMessage?: string;
  retryConfig?: RetryConfig;
  requestId?: string;
  skipAuth?: boolean;
}

export interface RetryConfig {
  maxRetries: number;
  retryDelay: number;
  retryCondition?: (error: any) => boolean;
}

export interface CancelToken {
  id: string;
  cancel: (message?: string) => void;
}

export interface RequestState {
  pending: Set<string>;
  completed: Set<string>;
  failed: Set<string>;
}

const DEFAULT_TIMEOUT = 10000;
const DEFAULT_MAX_RETRIES = 3;
const DEFAULT_RETRY_DELAY = 1000;

const requestState: RequestState = {
  pending: new Set<string>(),
  completed: new Set<string>(),
  failed: new Set<string>(),
};

const cancelTokens: Map<string, CancelToken> = new Map();
const pendingRequests: Map<string, AbortController> = new Map();

let requestCounter = 0;

function generateRequestId(): string {
  return `req_${Date.now()}_${++requestCounter}`;
}

function handleApiError(error: any): ApiError {
  const timestamp = Date.now();

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<any>;
    const response = axiosError.response;

    if (response) {
      const data = response.data as any;
      return {
        code: response.status,
        message: data?.message || axiosError.message || '请求失败',
        details: data?.details || data?.errors,
        timestamp,
      };
    }

    if (axiosError.code === 'ECONNABORTED' || axiosError.message.includes('timeout')) {
      return {
        code: 408,
        message: axiosError.message || '请求超时',
        timestamp,
      };
    }

    if (axiosError.message === 'canceled' || axiosError.name === 'CanceledError') {
      return {
        code: 499,
        message: '请求已取消',
        timestamp,
      };
    }

    return {
      code: 0,
      message: axiosError.message || '网络错误',
      timestamp,
    };
  }

  if (error instanceof Error) {
    return {
      code: 0,
      message: error.message,
      timestamp,
    };
  }

  return {
    code: -1,
    message: '未知错误',
    timestamp,
  };
}

function defaultRetryCondition(error: any): boolean {
  const apiError = handleApiError(error);
  return (
    apiError.code === 0 ||
    apiError.code === 408 ||
    apiError.code === 429 ||
    apiError.code === 503 ||
    apiError.code === 502 ||
    apiError.code === 504
  );
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createCancelToken(): CancelToken {
  const id = generateRequestId();
  const controller = new AbortController();
  const cancelToken: CancelToken = {
    id,
    cancel: (message?: string) => {
      controller.abort(message);
      cancelTokens.delete(id);
    },
  };
  cancelTokens.set(id, cancelToken);
  pendingRequests.set(id, controller);
  return cancelToken;
}

function cancelAllRequests(message?: string): void {
  pendingRequests.forEach((controller, id) => {
    controller.abort(message);
    requestState.pending.delete(id);
  });
  pendingRequests.clear();
  cancelTokens.clear();
}

function cancelRequest(requestId: string, message?: string): void {
  const controller = pendingRequests.get(requestId);
  if (controller) {
    controller.abort(message);
    pendingRequests.delete(requestId);
    requestState.pending.delete(requestId);
  }
  cancelTokens.delete(requestId);
}

function getPendingRequests(): string[] {
  return Array.from(requestState.pending);
}

function addPendingRequest(requestId: string): void {
  requestState.pending.add(requestId);
  requestState.completed.delete(requestId);
  requestState.failed.delete(requestId);
}

function completeRequest(requestId: string, success: boolean): void {
  requestState.pending.delete(requestId);
  if (success) {
    requestState.completed.add(requestId);
  } else {
    requestState.failed.add(requestId);
  }
  pendingRequests.delete(requestId);
}

const request: AxiosInstance = axios.create({
  baseURL: '/api/v1',
  timeout: DEFAULT_TIMEOUT,
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const customConfig = config as InternalAxiosRequestConfig & RequestConfig;
    const requestId = customConfig.requestId || generateRequestId();
    config.headers['X-Request-Id'] = requestId;
    config.headers['X-Request-Timestamp'] = Date.now().toString();

    if (!customConfig.skipAuth) {
      const token = useAuthStore.getState().token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    addPendingRequest(requestId);

    const controller = new AbortController();
    config.signal = controller.signal;
    pendingRequests.set(requestId, controller);

    return config;
  },
  (error) => Promise.reject(error)
);

request.interceptors.response.use(
  (response) => {
    const requestId = response.config.headers['X-Request-Id'] as string;
    if (requestId) {
      completeRequest(requestId, true);
    }
    return response.data;
  },
  async (error: AxiosError) => {
    const config = error.config as InternalAxiosRequestConfig & RequestConfig;
    const requestId = config?.headers?.['X-Request-Id'] as string;

    if (requestId) {
      completeRequest(requestId, false);
    }

    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }

    const retryConfig = config?.retryConfig;
    if (retryConfig && retryConfig.maxRetries > 0) {
      const retryCount = (config as any).__retryCount || 0;
      const shouldRetry = retryConfig.retryCondition
        ? retryConfig.retryCondition(error)
        : defaultRetryCondition(error);

      if (shouldRetry && retryCount < retryConfig.maxRetries) {
        (config as any).__retryCount = retryCount + 1;
        await sleep(retryConfig.retryDelay);
        return request(config);
      }
    }

    const apiError = handleApiError(error);
    console.error('[API Error]', {
      requestId,
      ...apiError,
      url: config?.url,
      method: config?.method,
    });

    return Promise.reject(apiError);
  }
);

async function requestWithRetry<T = any>(
  config: RequestConfig
): Promise<T> {
  const retryConfig: RetryConfig = {
    maxRetries: config.retryConfig?.maxRetries ?? DEFAULT_MAX_RETRIES,
    retryDelay: config.retryConfig?.retryDelay ?? DEFAULT_RETRY_DELAY,
    retryCondition: config.retryConfig?.retryCondition,
  };

  const finalConfig: RequestConfig = {
    ...config,
    timeout: config.timeout ?? DEFAULT_TIMEOUT,
    retryConfig,
  };

  return request(finalConfig);
}

export {
  request,
  requestWithRetry,
  createCancelToken,
  cancelAllRequests,
  cancelRequest,
  getPendingRequests,
  handleApiError,
  requestState,
  DEFAULT_TIMEOUT,
  DEFAULT_MAX_RETRIES,
  DEFAULT_RETRY_DELAY,
};

export default request;
