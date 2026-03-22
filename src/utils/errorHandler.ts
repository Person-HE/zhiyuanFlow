import { ApiErrorCode } from '../types/api';

export interface ApiError {
  code: number;
  message: string;
  errors?: Record<string, string[]>;
}

export const ErrorMessageMap: Record<number, string> = {
  [ApiErrorCode.BAD_REQUEST]: '请求参数错误',
  [ApiErrorCode.UNAUTHORIZED]: '登录已过期，请重新登录',
  [ApiErrorCode.FORBIDDEN]: '您没有权限执行此操作',
  [ApiErrorCode.NOT_FOUND]: '请求的资源不存在',
  [ApiErrorCode.CONFLICT]: '资源冲突，请刷新后重试',
  [ApiErrorCode.VALIDATION_ERROR]: '参数验证失败',
  [ApiErrorCode.INTERNAL_ERROR]: '服务器内部错误，请稍后重试',
  [ApiErrorCode.SERVICE_UNAVAILABLE]: '服务暂不可用，请稍后重试',
  [ApiErrorCode.USER_NOT_FOUND]: '用户不存在',
  [ApiErrorCode.USER_ALREADY_EXISTS]: '用户已存在',
  [ApiErrorCode.INVALID_CREDENTIALS]: '账号或密码错误',
  [ApiErrorCode.EMAIL_ALREADY_REGISTERED]: '该邮箱已被注册',
  [ApiErrorCode.CIRCLE_NOT_FOUND]: '圈子不存在',
  [ApiErrorCode.CIRCLE_ALREADY_EXISTS]: '圈子已存在',
  [ApiErrorCode.NOT_CIRCLE_MEMBER]: '您不是该圈子的成员',
  [ApiErrorCode.NOT_CIRCLE_OWNER]: '您不是该圈子的圈主',
  [ApiErrorCode.POST_NOT_FOUND]: '帖子不存在',
  [ApiErrorCode.POST_CREATION_FAILED]: '帖子创建失败',
  [ApiErrorCode.MESSAGE_SEND_FAILED]: '消息发送失败',
  [ApiErrorCode.CHAT_NOT_FOUND]: '聊天室不存在',
  [ApiErrorCode.FILE_UPLOAD_FAILED]: '文件上传失败',
  [ApiErrorCode.FILE_TOO_LARGE]: '文件大小超出限制',
  [ApiErrorCode.INVALID_FILE_TYPE]: '不支持的文件类型'
};

export function handleApiError(error: ApiError): string {
  if (error.errors && Object.keys(error.errors).length > 0) {
    const firstError = Object.values(error.errors)[0];
    if (firstError && firstError.length > 0) {
      return firstError[0];
    }
  }

  if (ErrorMessageMap[error.code]) {
    return ErrorMessageMap[error.code];
  }

  return error.message || '操作失败，请稍后重试';
}

export function isAuthError(code: number): boolean {
  return code === ApiErrorCode.UNAUTHORIZED || code === ApiErrorCode.FORBIDDEN;
}

export function isValidationError(code: number): boolean {
  return code === ApiErrorCode.BAD_REQUEST || code === ApiErrorCode.VALIDATION_ERROR;
}

export function isNotFoundError(code: number): boolean {
  return code === ApiErrorCode.NOT_FOUND;
}

export function isServerError(code: number): boolean {
  return code >= 500;
}

export function getErrorAction(code: number): 'redirect' | 'retry' | 'none' {
  if (code === ApiErrorCode.UNAUTHORIZED) {
    return 'redirect';
  }
  if (isServerError(code) || code === ApiErrorCode.SERVICE_UNAVAILABLE) {
    return 'retry';
  }
  return 'none';
}
