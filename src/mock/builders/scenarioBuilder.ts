import type { Circle } from '../../types/circle';
import type { PostVO } from '../../types/post';
import type { CommentVO } from '../../types/comment';
import type { ChatMessageVO } from '../../types/chat';
import type { PrivateMessageVO } from '../../types/message';
import type { MockDataModules, NormalFlowData, EdgeCaseData } from '../../types/mock';
import { mockUsers, mockAdmins } from '../data/users';
import { mockCircles, mockCircleMembers } from '../data/circles';
import { mockPosts } from '../data/posts';
import { mockChatMessages } from '../data/chats';
import { mockPrivateMessages, mockContacts } from '../data/messages';
import { mockNotifications } from '../data/notifications';
import { PostGenerator } from '../generators/postGenerator';

export class ScenarioBuilder {
  static buildNormalFlow(): NormalFlowData {
    return {
      users: mockUsers,
      circles: mockCircles as Circle[],
      posts: mockPosts as PostVO[],
      chatMessages: mockChatMessages,
      privateMessages: mockPrivateMessages as PrivateMessageVO[],
    };
  }

  static buildEmptyData(): EdgeCaseData {
    return {
      emptyPosts: [],
      longContentPosts: [],
      specialCharPosts: [],
    };
  }

  static buildEdgeCases(): {
    emptyData: { posts: PostVO[]; comments: CommentVO[] };
    longContent: { posts: PostVO[] };
    specialChars: { posts: PostVO[] };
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

  static buildPermissionTest(): {
    guest: MockDataModules;
    user: MockDataModules;
    admin: MockDataModules;
    owner: MockDataModules;
  } {
    const guestData: MockDataModules = {
      users: mockUsers,
      circles: mockCircles as Circle[],
      circleMembers: [],
      posts: mockPosts as PostVO[],
      comments: [],
      applications: [],
      chatMessages: [],
      contacts: [],
      privateMessages: [],
      notifications: [],
    };

    const userData: MockDataModules = {
      users: mockUsers,
      circles: mockCircles as Circle[],
      circleMembers: mockCircleMembers.filter(m => m.role === 'member'),
      posts: mockPosts as PostVO[],
      comments: [],
      applications: [],
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages.filter(
        msg => msg.senderId === 1 || msg.receiverId === 1
      ),
      notifications: mockNotifications as any,
    };

    const adminData: MockDataModules = {
      users: [...mockUsers, ...mockAdmins],
      circles: mockCircles as Circle[],
      circleMembers: mockCircleMembers.filter(m => m.role === 'admin' || m.role === 'owner'),
      posts: mockPosts as PostVO[],
      comments: [],
      applications: [],
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages,
      notifications: mockNotifications as any,
    };

    const ownerData: MockDataModules = {
      users: [...mockUsers, ...mockAdmins],
      circles: mockCircles as Circle[],
      circleMembers: mockCircleMembers.filter(m => m.role === 'owner'),
      posts: mockPosts as PostVO[],
      comments: [],
      applications: [],
      chatMessages: mockChatMessages,
      contacts: mockContacts,
      privateMessages: mockPrivateMessages,
      notifications: mockNotifications as any,
    };

    return {
      guest: guestData,
      user: userData,
      admin: adminData,
      owner: ownerData,
    };
  }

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
        circles: mockCircles.slice(0, 2) as Circle[],
        circleMembers: mockCircleMembers.slice(0, 5),
        posts: mockPosts.slice(0, 3) as PostVO[],
        comments: [],
        applications: [],
        chatMessages: [],
        contacts: [],
        privateMessages: [],
        notifications: [],
      },
      complete: {
        users: mockUsers,
        circles: mockCircles as Circle[],
        circleMembers: mockCircleMembers,
        posts: mockPosts as PostVO[],
        comments: [],
        applications: [],
        chatMessages: mockChatMessages,
        contacts: mockContacts,
        privateMessages: mockPrivateMessages,
        notifications: mockNotifications as any,
      },
    };
  }
}
