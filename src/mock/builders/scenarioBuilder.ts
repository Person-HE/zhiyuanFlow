import type { User, CircleMember } from '../../types/user';
import type { Circle } from '../../types/circle';
import type { Post, Comment } from '../../types/post';
import type { ChatMessage } from '../../types/chat';
import type { PrivateMessage } from '../../types/message';
import type { MockDataModules, NormalFlowData, EdgeCaseData } from '../../types/mock';
import { mockUsers, mockAdmins } from '../data/users';
import { mockCircles, mockCircleMembers } from '../data/circles';
import { mockPosts, mockApplications } from '../data/posts';
import { mockChatMessages } from '../data/chats';
import { mockPrivateMessages, mockContacts } from '../data/messages';
import { mockNotifications } from '../data/notifications';
import { PostGenerator } from '../generators/postGenerator';

// ============================================
// 场景构建器
// 用于快速构建特定测试场景
// ============================================

export class ScenarioBuilder {
  // 构建正常用户旅程场景
  static buildNormalFlow(): NormalFlowData {
    return {
      users: mockUsers,
      circles: mockCircles,
      posts: mockPosts,
      chatMessages: mockChatMessages,
      privateMessages: mockPrivateMessages,
    };
  }

  // 构建空数据场景
  static buildEmptyData(): EdgeCaseData {
    return {
      emptyPosts: [],
      longContentPosts: [],
      specialCharPosts: [],
    };
  }

  // 构建边界情况场景
  static buildEdgeCases(): {
    emptyData: { posts: Post[]; comments: Comment[] };
    longContent: { posts: Post[] };
    specialChars: { posts: Post[] };
  } {
    const longContentPosts = PostGenerator.generate({
      count: 3,
      type: 'normal',
      withComments: true,
    }).map(post => ({
      ...post,
      content: '这是一段非常非常长的帖子内容。'.repeat(50),
    }));

    const specialCharPosts = PostGenerator.generate({
      count: 3,
      type: 'normal',
    }).map(post => ({
      ...post,
      content: '特殊字符测试：!@#$%^&*()_+-=[]{}|;:\'",./<>?`~àèìòù',
    }));

    return {
      emptyData: { posts: [], comments: [] },
      longContent: { posts: longContentPosts },
      specialChars: { posts: specialCharPosts },
    };
  }

  // 构建权限测试场景
  static buildPermissionTest(): {
    guest: MockDataModules;
    user: MockDataModules;
    admin: MockDataModules;
    owner: MockDataModules;
  } {
    const guestData: MockDataModules = {
      users: mockUsers,
      circles: mockCircles,
      circleMembers: [],
      posts: mockPosts,
      comments: [],
      applications: [],
      chatMessages: [],
      contacts: [],
      privateMessages: [],
      notifications: [],
    };

    const userData: MockDataModules = {
      users: mockUsers,
      circles: mockCircles,
      circleMembers: mockCircleMembers.filter(m => m.role === 'member'),
      posts: mockPosts,
      comments: [],
      applications: [],
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages.filter(
        msg => msg.senderId === '1' || msg.receiverId === '1'
      ),
      notifications: mockNotifications,
    };

    const adminData: MockDataModules = {
      users: [...mockUsers, ...mockAdmins],
      circles: mockCircles,
      circleMembers: mockCircleMembers.filter(m => m.role === 'admin' || m.role === 'owner'),
      posts: mockPosts,
      comments: [],
      applications: mockApplications,
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages,
      notifications: mockNotifications,
    };

    const ownerData: MockDataModules = {
      users: [...mockUsers, ...mockAdmins],
      circles: mockCircles,
      circleMembers: mockCircleMembers.filter(m => m.role === 'owner'),
      posts: mockPosts,
      comments: [],
      applications: mockApplications,
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages,
      notifications: mockNotifications,
    };

    return {
      guest: guestData,
      user: userData,
      admin: adminData,
      owner: ownerData,
    };
  }

  // 构建加载状态场景
  static buildLoadingState(): {
    initial: MockDataModules;
    partial: MockDataModules;
    complete: MockDataModules;
  } {
    return {
      initial: {
        users: [],
        circles: [],
        circleMembers: [],
        posts: [],
        comments: [],
        applications: [],
        chatMessages: [],
        contacts: [],
        privateMessages: [],
        notifications: [],
      },
      partial: {
        users: mockUsers.slice(0, 3),
        circles: mockCircles.slice(0, 2),
        circleMembers: mockCircleMembers.slice(0, 5),
        posts: mockPosts.slice(0, 3),
        comments: [],
        applications: [],
        chatMessages: [],
        contacts: [],
        privateMessages: [],
        notifications: [],
      },
      complete: {
        users: mockUsers,
        circles: mockCircles,
        circleMembers: mockCircleMembers,
        posts: mockPosts,
        comments: [],
        applications: mockApplications,
        chatMessages: mockChatMessages,
        contacts: mockContacts,
        privateMessages: mockPrivateMessages,
        notifications: mockNotifications,
      },
    };
  }
}
