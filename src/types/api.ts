export enum ApiErrorCode {
  SUCCESS = 0,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  VALIDATION_ERROR = 422,
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
  USER_NOT_FOUND = 1001,
  USER_ALREADY_EXISTS = 1002,
  INVALID_CREDENTIALS = 1003,
  EMAIL_ALREADY_REGISTERED = 1004,
  CIRCLE_NOT_FOUND = 2001,
  CIRCLE_ALREADY_EXISTS = 2002,
  NOT_CIRCLE_MEMBER = 2003,
  NOT_CIRCLE_OWNER = 2004,
  POST_NOT_FOUND = 3001,
  POST_CREATION_FAILED = 3002,
  MESSAGE_SEND_FAILED = 4001,
  CHAT_NOT_FOUND = 4002,
  FILE_UPLOAD_FAILED = 5001,
  FILE_TOO_LARGE = 5002,
  INVALID_FILE_TYPE = 5003,
}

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

export interface LoginRequest {
  account?: string;
  email?: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface UpdateProfileRequest {
  username?: string;
  bio?: string;
  email?: string;
  password?: string;
  avatar?: string;
  tag?: string;
}

export interface CreateCircleRequest {
  name: string;
  description: string;
  type: 'normal' | 'emotion' | 'team' | 'business';
  avatar?: string;
  tags?: string[];
}

export interface CircleFilterParams {
  type?: 'normal' | 'emotion' | 'team' | 'business';
  keyword?: string;
  tags?: string[];
  sortBy?: 'createdAt' | 'memberCount' | 'postCount';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface CreatePostRequest {
  circleId: string;
  sectionId: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
  content: string;
  images?: string[];
  tags?: string[];
}

export interface PostFilterParams {
  circleId?: string;
  sectionId?: string;
  type?: 'normal' | 'anonymous' | 'help' | 'recruit';
  authorId?: string;
  keyword?: string;
  tags?: string[];
  sortBy?: 'createdAt' | 'likes' | 'comments';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface SendMessageRequest {
  receiverId: string;
  content: string;
  type?: 'text' | 'image' | 'file';
}

export interface CreateAnnouncementRequest {
  circleId: string;
  title: string;
  content: string;
  isPinned?: boolean;
}

export interface CreateSectionRequest {
  circleId: string;
  name: string;
  type: 'normal' | 'help' | 'recruit' | 'anonymous' | 'public' | 'temp' | 'vip' | 'exclusive';
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
