import type { User } from '../../types/user';
import type { Circle, CircleMemberWithCircleId } from '../../types/circle';
import type { PostVO } from '../../types/post';
import type { ChatMessageVO } from '../../types/chat';
import type { MessageContactVO, PrivateMessageVO } from '../../types/message';
import type { MockDataModules } from '../../types/mock';
import type { MockNotification } from '../data/notifications';
import type { MockPost, MockComment } from '../data/posts';
import type { MockCircle } from '../data/circles';
import { mockUsers, mockAdmins, mockCurrentUser, mockUserRelations, getUserById, getUserByUsername, getUserRelations } from '../data/users';
import { mockCircles, mockCircleMembers, getCircleById, getCirclesByType, getCircleMembers, getUserCircles } from '../data/circles';
import { mockPosts, getPostById, getPostsByCircleId, getPostsByType, getPostComments } from '../data/posts';
import { mockChatMessages, mockChatRooms, getRoomMessages, getChatRoomById, getCircleChatRooms } from '../data/chats';
import { mockContacts, mockPrivateMessages, getPrivateMessages, getContactUnreadCount } from '../data/messages';
import { mockNotifications, getAllNotifications, getUnreadCount } from '../data/notifications';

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

  getAllData(): MockDataModules {
    return {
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
    };
  }

  getUsers(): User[] {
    return mockUsers;
  }

  getUserById(id: number): User | undefined {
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

  getCircles(): MockCircle[] {
    return mockCircles;
  }

  getCircleById(id: number): MockCircle | undefined {
    return getCircleById(id);
  }

  getCirclesByType(type: Circle['type']): MockCircle[] {
    return getCirclesByType(type);
  }

  getCircleMembers(circleId: number): CircleMemberWithCircleId[] {
    return getCircleMembers(circleId);
  }

  getUserCircles(userId: number): CircleMemberWithCircleId[] {
    return getUserCircles(userId) as CircleMemberWithCircleId[];
  }

  getPosts(): MockPost[] {
    return mockPosts;
  }

  getPostById(id: number): MockPost | undefined {
    return getPostById(id);
  }

  getPostsByCircleId(circleId: number, sectionId?: number): MockPost[] {
    return getPostsByCircleId(circleId, sectionId);
  }

  getPostsByType(type: PostVO['type']): MockPost[] {
    return getPostsByType(type);
  }

  getPostComments(postId: number): MockComment[] {
    return getPostComments(postId);
  }

  getChatRooms() {
    return mockChatRooms;
  }

  getChatRoomById(roomId: number) {
    return getChatRoomById(roomId);
  }

  getCircleChatRooms(circleId: number) {
    return getCircleChatRooms(circleId);
  }

  getRoomMessages(roomId: number): ChatMessageVO[] {
    return getRoomMessages(roomId);
  }

  getContacts(): MessageContactVO[] {
    return mockContacts;
  }

  getPrivateMessages(userId: number, contactId: number): PrivateMessageVO[] {
    return getPrivateMessages(userId, contactId);
  }

  getContactUnreadCount(contactId: number): number {
    return getContactUnreadCount(contactId);
  }

  getNotifications(): MockNotification[] {
    return getAllNotifications();
  }

  getUnreadNotificationCount(): number {
    return getUnreadCount();
  }
}

export const mockDataCenter = MockDataCenter.getInstance();
export default MockDataCenter;
