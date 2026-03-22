import type { PostType } from '../types/post';
import type { CircleType } from '../types/circle';

export const PostTypeMap = {
  toBackend: (type: string): number => {
    const map: Record<string, number> = {
      'normal': 0,
      'anonymous': 1,
      'help': 2,
      'recruit': 3
    };
    return map[type] ?? 0;
  },
  toFrontend: (type: number): PostType => {
    const map: Record<number, PostType> = {
      0: 'normal',
      1: 'anonymous',
      2: 'help',
      3: 'recruit'
    };
    return map[type] ?? 'normal';
  }
};

export const CircleTypeMap = {
  toBackend: (type: string): number => {
    const map: Record<string, number> = {
      'normal': 0,
      'emotion': 1,
      'team': 2,
      'business': 3
    };
    return map[type] ?? 0;
  },
  toFrontend: (type: number): CircleType => {
    const map: Record<number, CircleType> = {
      0: 'normal',
      1: 'emotion',
      2: 'team',
      3: 'business'
    };
    return map[type] ?? 'normal';
  }
};

export const MemberRoleMap = {
  toBackend: (role: string): number => {
    const map: Record<string, number> = {
      'member': 0,
      'admin': 1,
      'owner': 2,
      'vip': 3
    };
    return map[role] ?? 0;
  },
  toFrontend: (role: number): string => {
    const map: Record<number, string> = {
      0: 'member',
      1: 'admin',
      2: 'owner',
      3: 'vip'
    };
    return map[role] ?? 'member';
  }
};

export const NotificationTypeMap = {
  toBackend: (type: string): number => {
    const map: Record<string, number> = {
      'system': 0,
      'like': 1,
      'comment': 2,
      'follow': 3,
      'mention': 4,
      'application': 5,
      'announcement': 6,
      'hug': 1,
      'post': 1,
      'circle': 0
    };
    return map[type] ?? 0;
  },
  toFrontend: (type: number): string => {
    const map: Record<number, string> = {
      0: 'system',
      1: 'like',
      2: 'comment',
      3: 'follow',
      4: 'mention',
      5: 'application',
      6: 'announcement'
    };
    return map[type] ?? 'system';
  }
};

export const ChatSectionTypeMap = {
  toBackend: (type: string): number => {
    const map: Record<string, number> = {
      'public': 0,
      'temp': 1,
      'anonymous': 2,
      'exclusive': 3,
      'vip': 4
    };
    return map[type] ?? 0;
  },
  toFrontend: (type: number): string => {
    const map: Record<number, string> = {
      0: 'public',
      1: 'temp',
      2: 'anonymous',
      3: 'exclusive',
      4: 'vip'
    };
    return map[type] ?? 'public';
  }
};

export const PostSectionTypeMap = {
  toBackend: (type: string): number => {
    const map: Record<string, number> = {
      'normal': 0,
      'help': 1,
      'recruit': 2,
      'anonymous': 3
    };
    return map[type] ?? 0;
  },
  toFrontend: (type: number): string => {
    const map: Record<number, string> = {
      0: 'normal',
      1: 'help',
      2: 'recruit',
      3: 'anonymous'
    };
    return map[type] ?? 'normal';
  }
};
