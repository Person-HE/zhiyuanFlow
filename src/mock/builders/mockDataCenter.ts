import type { User } from '../../types/user';
import type { Circle, CircleMemberWithCircleId } from '../../types/circle';
import type { Post, Comment, Application } from '../../types/post';
import type { ChatMessage, ChatRoom } from '../../types/chat';
import type { Contact, PrivateMessage, Notification } from '../../types/message';
import type { MockDataModules } from '../../types/mock';
import { mockUsers, mockAdmins, mockCurrentUser, mockUserRelations, getUserById, getUserByUsername, getUserRelations } from '../data/users';
import { mockCircles, mockCircleMembers, getCircleById, getCirclesByType, getCircleMembers, getUserCircles } from '../data/circles';
import { mockPosts, mockApplications, getPostById, getPostsByCircleId, getPostsByType, getPostComments, getPostApplications } from '../data/posts';
import { mockChatMessages, mockChatRooms, getRoomMessages, getChatRoomById, getCircleChatRooms } from '../data/chats';
import { mockContacts, mockPrivateMessages, getPrivateMessages, getContactUnreadCount } from '../data/messages';
import { mockNotifications, getAllNotifications, getUnreadCount } from '../data/notifications';

// ============================================
// Mock数据中心
// 提供统一的数据访问接口
// ============================================

class MockDataCenter {
  private static instance: MockDataCenter;
  private initialized: boolean = false;

  private constructor() {}

  static getInstance(): MockDataCenter {
    if (!MockDataCenter.instance) {
      MockDataCenter.instance = new MockDataCenter();
    }
    return MockDataCenter.instance;
  }

  initialize(): void {
    if (this.initialized) return;
    console.log('[MockDataCenter] Initialized with mock data');
    this.initialized = true;
  }

  reset(): void {
    this.initialized = false;
    console.log('[MockDataCenter] Reset');
  }

  // 获取所有数据模块
  getAllData(): MockDataModules {
    return {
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
    };
  }

  // 用户相关
  getUsers(): User[] {
    return mockUsers;
  }

  getUserById(id: string): User | undefined {
    return getUserById(id);
  }

  getUserByUsername(username: string): User | undefined {
    return getUserByUsername(username);
  }

  getCurrentUser(): User {
    return mockCurrentUser;
  }

  getAdmins(): User[] {
    return mockAdmins;
  }

  // 圈子相关
  getCircles(): Circle[] {
    return mockCircles;
  }

  getCircleById(id: string): Circle | undefined {
    return getCircleById(id);
  }

  getCirclesByType(type: Circle['type']): Circle[] {
    return getCirclesByType(type);
  }

  getCircleMembers(circleId: string): CircleMemberWithCircleId[] {
    return getCircleMembers(circleId);
  }

  getUserCircles(userId: string): CircleMemberWithCircleId[] {
    return getUserCircles(userId) as CircleMemberWithCircleId[];
  }

  // 帖子相关
  getPosts(): Post[] {
    return mockPosts;
  }

  getPostById(id: string): Post | undefined {
    return getPostById(id);
  }

  getPostsByCircleId(circleId: string, sectionId?: string): Post[] {
    return getPostsByCircleId(circleId, sectionId);
  }

  getPostsByType(type: Post['type']): Post[] {
    return getPostsByType(type);
  }

  getPostComments(postId: string): Comment[] {
    return getPostComments(postId);
  }

  getPostApplications(postId: string): Application[] {
    return getPostApplications(postId);
  }

  // 聊天相关
  getChatRooms(): ChatRoom[] {
    return mockChatRooms;
  }

  getChatRoomById(roomId: string): ChatRoom | undefined {
    return getChatRoomById(roomId);
  }

  getCircleChatRooms(circleId: string): ChatRoom[] {
    return getCircleChatRooms(circleId);
  }

  getRoomMessages(roomId: string): ChatMessage[] {
    return getRoomMessages(roomId);
  }

  // 私信相关
  getContacts(): Contact[] {
    return mockContacts;
  }

  getPrivateMessages(userId: string, contactId: string): PrivateMessage[] {
    return getPrivateMessages(userId, contactId);
  }

  getContactUnreadCount(contactId: string): number {
    return getContactUnreadCount(contactId);
  }

  // 通知相关
  getNotifications(): Notification[] {
    return getAllNotifications();
  }

  getUnreadNotificationCount(): number {
    return getUnreadCount();
  }
}

export const mockDataCenter = MockDataCenter.getInstance();
export default MockDataCenter;
