import type { User } from '../types/user';
import type { Circle, CircleMemberWithCircleId, CircleStats } from '../types/circle';
import type { PostVO, PostDetailVO } from '../types/post';
import type { ChatMessageVO } from '../types/chat';
import type { MessageContactVO, PrivateMessageVO } from '../types/message';
import type { CommentVO } from '../types/comment';
import type { NotificationVO } from '../types/notification';

// ============================================
// 统一API响应格式
// ============================================

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
  requestId: string;
}

export interface PaginatedResponse<T> {
  code: number;
  message: string;
  data: {
    list: T[];
    pagination: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
  };
  timestamp: number;
  requestId: string;
}

export interface ErrorResponse {
  code: number;
  message: string;
  errors?: Record<string, string[]>;
  timestamp: number;
  requestId: string;
}

// ============================================
// 数据模块接口
// ============================================

export interface MockDataModules {
  users: User[];
  circles: Circle[];
  circleMembers: CircleMemberWithCircleId[];
  posts: PostVO[];
  comments: CommentVO[];
  applications: PostDetailVO[];
  chatMessages: ChatMessageVO[];
  contacts: MessageContactVO[];
  privateMessages: PrivateMessageVO[];
  notifications: NotificationVO[];
}

// ============================================
// 数据生成器接口
// ============================================

export interface UserGeneratorOptions {
  count?: number;
  withAvatar?: boolean;
  withBio?: boolean;
  role?: 'user' | 'admin' | 'owner';
  excludeIds?: string[];
}

export interface PostGeneratorOptions {
  count?: number;
  type?: 'normal' | 'anonymous' | 'help' | 'recruit';
  circleId?: string;
  authorId?: string;
  withComments?: boolean;
  withLikes?: boolean;
}

export interface MessageGeneratorOptions {
  count?: number;
  senderId?: string;
  receiverId?: string;
  read?: boolean;
}

// ============================================
// 场景构建器接口
// ============================================

export interface NormalFlowData {
  users: User[];
  circles: Circle[];
  posts: PostVO[];
  chatMessages: ChatMessageVO[];
  privateMessages: PrivateMessageVO[];
}

export interface EdgeCaseData {
  emptyPosts: PostVO[];
  longContentPosts: PostVO[];
  specialCharPosts: PostVO[];
}

export interface PermissionTestData {
  guestAccessible: MockDataModules;
  userAccessible: MockDataModules;
  adminAccessible: MockDataModules;
  ownerAccessible: MockDataModules;
}

// ============================================
// 工具函数
// ============================================

export function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function createSuccessResponse<T>(data: T): ApiResponse<T> {
  return {
    code: 0,
    message: 'success',
    data,
    timestamp: Date.now(),
    requestId: generateRequestId(),
  };
}

export function createPaginatedResponse<T>(
  list: T[],
  page: number,
  pageSize: number
): PaginatedResponse<T> {
  return {
    code: 0,
    message: 'success',
    data: {
      list,
      pagination: {
        page,
        pageSize,
        total: list.length,
        totalPages: Math.ceil(list.length / pageSize),
      },
    },
    timestamp: Date.now(),
    requestId: generateRequestId(),
  };
}

export function createErrorResponse(code: number, message: string): ErrorResponse {
  return {
    code,
    message,
    timestamp: Date.now(),
    requestId: generateRequestId(),
  };
}
