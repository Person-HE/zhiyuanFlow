import { create } from 'zustand';
import { globalEventBus, DataEventType } from './eventBus';
import { ApiErrorCode, ErrorResponse } from '../types/api';

interface GlobalNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  timestamp: number;
}

interface SyncError {
  operation: string;
  error: string;
  timestamp: number;
}

interface SyncMonitor {
  isOnline: boolean;
  lastSyncTime: number | null;
  pendingOperations: number;
  syncErrors: SyncError[];
}

interface NotificationState {
  notifications: GlobalNotification[];
  syncMonitor: SyncMonitor;
  addNotification: (notification: Omit<GlobalNotification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  updateSyncMonitor: (updates: Partial<SyncMonitor>) => void;
  addSyncError: (operation: string, error: string) => void;
  clearSyncErrors: () => void;
}

const dataChangeNotifications: Partial<Record<DataEventType, { type: GlobalNotification['type']; title: string; message: string }>> = {
  'user:logged-in': { type: 'success', title: '登录成功', message: '欢迎回来！' },
  'user:logged-out': { type: 'info', title: '已登出', message: '您已安全退出' },
  'user:updated': { type: 'success', title: '更新成功', message: '个人信息已更新' },
  'circle:created': { type: 'success', title: '创建成功', message: '圈子已创建' },
  'circle:updated': { type: 'success', title: '更新成功', message: '圈子信息已更新' },
  'circle:joined': { type: 'success', title: '加入成功', message: '您已加入圈子' },
  'circle:left': { type: 'info', title: '已退出', message: '您已退出圈子' },
  'post:created': { type: 'success', title: '发布成功', message: '帖子已发布' },
  'post:updated': { type: 'success', title: '更新成功', message: '帖子已更新' },
  'post:deleted': { type: 'warning', title: '删除成功', message: '帖子已删除' },
  'post:interacted': { type: 'success', title: '互动成功', message: '操作成功' },
  'post:commented': { type: 'success', title: '评论成功', message: '评论已发布' },
  'message:received': { type: 'info', title: '新消息', message: '您收到了一条新消息' },
  'message:read': { type: 'info', title: '消息已读', message: '消息已标记为已读' },
  'notification:received': { type: 'info', title: '新通知', message: '您有一条新通知' },
  'notification:read': { type: 'info', title: '通知已读', message: '通知已标记为已读' },
};

const errorMessageMap: Record<number, string> = {
  [ApiErrorCode.BAD_REQUEST]: '请求参数错误',
  [ApiErrorCode.UNAUTHORIZED]: '请先登录',
  [ApiErrorCode.FORBIDDEN]: '没有权限执行此操作',
  [ApiErrorCode.NOT_FOUND]: '请求的资源不存在',
  [ApiErrorCode.CONFLICT]: '资源冲突，请刷新后重试',
  [ApiErrorCode.VALIDATION_ERROR]: '数据验证失败',
  [ApiErrorCode.INTERNAL_ERROR]: '服务器内部错误',
  [ApiErrorCode.SERVICE_UNAVAILABLE]: '服务暂时不可用',
  [ApiErrorCode.USER_NOT_FOUND]: '用户不存在',
  [ApiErrorCode.USER_ALREADY_EXISTS]: '用户已存在',
  [ApiErrorCode.INVALID_CREDENTIALS]: '账号或密码错误',
  [ApiErrorCode.EMAIL_ALREADY_REGISTERED]: '邮箱已被注册',
  [ApiErrorCode.CIRCLE_NOT_FOUND]: '圈子不存在',
  [ApiErrorCode.CIRCLE_ALREADY_EXISTS]: '圈子已存在',
  [ApiErrorCode.NOT_CIRCLE_MEMBER]: '您不是该圈子成员',
  [ApiErrorCode.NOT_CIRCLE_OWNER]: '您不是该圈子管理员',
  [ApiErrorCode.POST_NOT_FOUND]: '帖子不存在',
  [ApiErrorCode.POST_CREATION_FAILED]: '帖子创建失败',
  [ApiErrorCode.MESSAGE_SEND_FAILED]: '消息发送失败',
  [ApiErrorCode.CHAT_NOT_FOUND]: '会话不存在',
  [ApiErrorCode.FILE_UPLOAD_FAILED]: '文件上传失败',
  [ApiErrorCode.FILE_TOO_LARGE]: '文件大小超出限制',
  [ApiErrorCode.INVALID_FILE_TYPE]: '不支持的文件类型',
};

const generateId = (): string => {
  return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const useGlobalNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  syncMonitor: {
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    lastSyncTime: null,
    pendingOperations: 0,
    syncErrors: [],
  },

  addNotification: (notification) => {
    const id = generateId();
    const newNotification: GlobalNotification = {
      ...notification,
      id,
      timestamp: Date.now(),
      duration: notification.duration ?? 3000,
    };

    set((state) => ({
      notifications: [...state.notifications, newNotification],
    }));

    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, newNotification.duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },

  clearAll: () => {
    set({ notifications: [] });
  },

  updateSyncMonitor: (updates) => {
    set((state) => ({
      syncMonitor: { ...state.syncMonitor, ...updates },
    }));
  },

  addSyncError: (operation, error) => {
    set((state) => ({
      syncMonitor: {
        ...state.syncMonitor,
        syncErrors: [
          ...state.syncMonitor.syncErrors.slice(-49),
          { operation, error, timestamp: Date.now() },
        ],
      },
    }));
  },

  clearSyncErrors: () => {
    set((state) => ({
      syncMonitor: { ...state.syncMonitor, syncErrors: [] },
    }));
  },
}));

function showErrorNotification(error: ErrorResponse | Error): void {
  const store = useGlobalNotificationStore.getState();
  let title = '错误';
  let message = '发生未知错误';

  if (error instanceof Error) {
    title = '请求失败';
    message = error.message || '网络请求失败，请检查网络连接';
  } else if (error && typeof error === 'object' && 'code' in error) {
    const apiError = error as ErrorResponse;
    title = '操作失败';
    message = errorMessageMap[apiError.code] || apiError.message || '操作失败，请稍后重试';
  }

  store.addNotification({
    type: 'error',
    title,
    message,
    duration: 5000,
  });
}

function setupNetworkMonitor(): void {
  if (typeof window === 'undefined') return;

  const store = useGlobalNotificationStore.getState();

  const handleOnline = () => {
    store.updateSyncMonitor({ isOnline: true });
    store.addNotification({
      type: 'success',
      title: '网络已恢复',
      message: '您的网络连接已恢复',
    });
  };

  const handleOffline = () => {
    store.updateSyncMonitor({ isOnline: false });
    store.addNotification({
      type: 'warning',
      title: '网络已断开',
      message: '请检查您的网络连接',
      duration: 0,
    });
  };

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  store.updateSyncMonitor({ isOnline: navigator.onLine });
}

function setupSyncMonitor(): void {
  if (typeof window === 'undefined') return;

  const store = useGlobalNotificationStore.getState();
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
    globalEventBus.subscribe(event, () => {
      store.updateSyncMonitor({ lastSyncTime: Date.now() });
    });
  });
}

function setupDataChangeNotifications(): void {
  if (typeof window === 'undefined') return;

  const store = useGlobalNotificationStore.getState();

  Object.entries(dataChangeNotifications).forEach(([event, config]) => {
    if (config) {
      globalEventBus.subscribe(event as DataEventType, () => {
        store.addNotification({
          type: config.type,
          title: config.title,
          message: config.message,
        });
      });
    }
  });
}

let isInitialized = false;

function initializeGlobalNotification(): void {
  if (isInitialized) return;

  setupNetworkMonitor();
  setupSyncMonitor();
  setupDataChangeNotifications();

  isInitialized = true;
}

function useGlobalNotification() {
  const { addNotification } = useGlobalNotificationStore();

  return {
    success: (title: string, message: string, duration?: number) => {
      addNotification({ type: 'success', title, message, duration });
    },
    error: (title: string, message: string, duration?: number) => {
      addNotification({ type: 'error', title, message, duration: duration ?? 5000 });
    },
    warning: (title: string, message: string, duration?: number) => {
      addNotification({ type: 'warning', title, message, duration });
    },
    info: (title: string, message: string, duration?: number) => {
      addNotification({ type: 'info', title, message, duration });
    },
  };
}

export type { GlobalNotification, SyncMonitor, SyncError, NotificationState };
export {
  showErrorNotification,
  setupNetworkMonitor,
  setupSyncMonitor,
  setupDataChangeNotifications,
  initializeGlobalNotification,
  useGlobalNotification,
  errorMessageMap,
  dataChangeNotifications,
};
