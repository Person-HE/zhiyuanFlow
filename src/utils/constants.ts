export const CIRCLE_TYPES = {
  NORMAL: 'normal',
  EMOTION: 'emotion',
  TEAM: 'team',
  BUSINESS: 'business',
} as const;

export const CIRCLE_TYPE_LABELS = {
  [CIRCLE_TYPES.NORMAL]: '普通圈子',
  [CIRCLE_TYPES.EMOTION]: '情感共鸣圈',
  [CIRCLE_TYPES.TEAM]: '组队团体圈',
  [CIRCLE_TYPES.BUSINESS]: 'IP商业圈',
};

export const POST_TYPES = {
  NORMAL: 'normal',
  ANONYMOUS: 'anonymous',
  HELP: 'help',
  RECRUIT: 'recruit',
} as const;

export const POST_TYPE_LABELS = {
  [POST_TYPES.NORMAL]: '普通帖',
  [POST_TYPES.ANONYMOUS]: '匿名帖',
  [POST_TYPES.HELP]: '求助帖',
  [POST_TYPES.RECRUIT]: '招募帖',
};

export const CHAT_SECTION_TYPES = {
  PUBLIC: 'public',
  TEMP: 'temp',
  ANONYMOUS: 'anonymous',
  VIP: 'vip',
  EXCLUSIVE: 'exclusive',
} as const;

export const CHAT_SECTION_LABELS = {
  [CHAT_SECTION_TYPES.PUBLIC]: '公开区',
  [CHAT_SECTION_TYPES.TEMP]: '临时区',
  [CHAT_SECTION_TYPES.ANONYMOUS]: '匿名区',
  [CHAT_SECTION_TYPES.VIP]: 'VIP专享区',
  [CHAT_SECTION_TYPES.EXCLUSIVE]: '圈主独占区',
};

export const MEMBER_ROLES = {
  OWNER: 'owner',
  VIP: 'vip',
  MEMBER: 'member',
} as const;

export const MEMBER_ROLE_LABELS = {
  [MEMBER_ROLES.OWNER]: '圈主',
  [MEMBER_ROLES.VIP]: 'VIP学员',
  [MEMBER_ROLES.MEMBER]: '普通学员',
};

export const NOTIFICATION_TYPES = {
  POST: 'post',
  COMMENT: 'comment',
  SYSTEM: 'system',
  APPLICATION: 'application',
} as const;