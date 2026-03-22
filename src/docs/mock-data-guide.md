# 模拟数据设计规范

本文档定义了知源项目中 Mock 数据的设计规范，确保模拟数据的一致性、完整性和可维护性。

---

## 1. 正常响应数据模板

### 1.1 用户数据模板

#### 1.1.1 基础用户信息 (User)

```typescript
interface User {
  id: string;                    // 用户唯一标识，格式: 数字字符串
  username: string;              // 用户名，2-20个字符
  avatar: string;                // 头像URL，使用 DiceBear API
  tag: string;                   // 用户标签，单选
  bio: string;                   // 个人简介，最多200字符
  email: string;                 // 邮箱地址
  account?: string;              // 登录账号（可选）
  password?: string;             // 密码（可选，仅测试用）
  createdAt: string;             // 创建时间，ISO 8601格式
}
```

**示例数据：**

```typescript
const normalUser: User = {
  id: '1',
  username: '小明',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  tag: '设计师',
  bio: '热爱设计，专注用户体验',
  email: 'xiaoming@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

const adminUser: User = {
  id: 'admin1',
  username: '管理员小王',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin1',
  tag: '管理员',
  bio: '系统管理员，负责平台运营',
  email: 'admin@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

const testUser: User = {
  id: '9',
  username: '测试用户',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser',
  tag: '测试账号',
  bio: '专门用于登录测试的账号',
  email: 'test@example.com',
  account: '123',
  password: '123',
  createdAt: '2024-01-10T00:00:00Z',
};
```

#### 1.1.2 圈子成员信息 (CircleMember)

```typescript
interface CircleMember extends User {
  role: 'owner' | 'admin' | 'member' | 'vip';  // 成员角色
  contribution: number;                         // 贡献值
  joinedAt: string;                             // 加入时间
}
```

**示例数据：**

```typescript
const circleOwner: CircleMember = {
  id: '1',
  username: '小明',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  tag: '设计师',
  bio: '热爱设计，专注用户体验',
  email: 'xiaoming@example.com',
  createdAt: '2024-01-01T00:00:00Z',
  role: 'owner',
  contribution: 256,
  joinedAt: '2024-01-01',
};

const vipMember: CircleMember = {
  id: '2',
  username: '小红',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
  tag: '学生',
  bio: '学习使我快乐',
  email: 'xiaohong@example.com',
  createdAt: '2024-01-02T00:00:00Z',
  role: 'vip',
  contribution: 128,
  joinedAt: '2024-01-05',
};
```

#### 1.1.3 用户简要信息 (UserBriefInfo)

```typescript
interface UserBriefInfo {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
}
```

---

### 1.2 圈子数据模板

#### 1.2.1 基础圈子信息 (Circle)

```typescript
type CircleType = 'normal' | 'emotion' | 'team' | 'business';

interface Circle {
  id: string;                    // 圈子唯一标识
  name: string;                  // 圈子名称，2-30个字符
  avatar: string;                // 圈子头像URL
  description: string;           // 圈子描述，最多500字符
  type: CircleType;              // 圈子类型
  memberCount: number;           // 成员数量
  postCount: number;             // 帖子数量
  tags: string[];                // 圈子标签，最多5个
  postSections: PostSection[];   // 帖子分区列表
  chatSections: ChatSection[];   // 聊天分区列表
  createdAt: string;             // 创建时间
  ownerId: string;               // 圈主ID
}
```

**示例数据 - 四种圈子类型：**

```typescript
// 普通圈子
const normalCircle: Circle = {
  id: '1',
  name: '设计交流圈',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=design',
  description: '设计师交流平台，分享设计心得与灵感',
  type: 'normal',
  memberCount: 128,
  postCount: 356,
  tags: ['大佬'],
  postSections: [
    { id: 'p1', name: '闲聊', type: 'normal' },
    { id: 'p2', name: '干货分享', type: 'normal' },
    { id: 'p3', name: '求助问答', type: 'help' },
  ],
  chatSections: [
    { id: 'c1', name: '公开聊天', type: 'public' },
  ],
  createdAt: '2024-01-01T00:00:00Z',
  ownerId: '1',
};

// 情感共鸣圈
const emotionCircle: Circle = {
  id: '3',
  name: '情感树洞',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=emotion',
  description: '匿名倾诉，情感宣泄，温暖的抱抱',
  type: 'emotion',
  memberCount: 512,
  postCount: 1024,
  tags: ['情绪发泄地'],
  postSections: [
    { id: 'p6', name: '匿名倾诉', type: 'anonymous' },
  ],
  chatSections: [
    { id: 'c4', name: '公开区', type: 'public' },
    { id: 'c5', name: '临时区', type: 'temp' },
    { id: 'c6', name: '匿名区', type: 'anonymous' },
  ],
  createdAt: '2024-01-10T00:00:00Z',
  ownerId: '1',
};

// 组队团体圈
const teamCircle: Circle = {
  id: '4',
  name: '组队学习',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=team',
  description: '一起组队学习，共同进步',
  type: 'team',
  memberCount: 128,
  postCount: 256,
  tags: ['组队找搭子'],
  postSections: [
    { id: 'p8', name: '求助帖', type: 'help' },
    { id: 'p9', name: '招募帖', type: 'recruit' },
    { id: 'p10', name: '普通帖', type: 'normal' },
  ],
  chatSections: [
    { id: 'c7', name: '组队聊天', type: 'public' },
  ],
  createdAt: '2024-01-15T00:00:00Z',
  ownerId: '5',
};

// IP商业圈
const businessCircle: Circle = {
  id: '5',
  name: '私域运营圈',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=business',
  description: '私域流量运营，变现技巧分享',
  type: 'business',
  memberCount: 256,
  postCount: 512,
  tags: ['私域运营', '变现'],
  postSections: [
    { id: 'p11', name: '干货分享', type: 'normal' },
  ],
  chatSections: [
    { id: 'c8', name: '圈主独占', type: 'exclusive' },
    { id: 'c9', name: '公开区', type: 'public' },
    { id: 'c10', name: 'VIP专享', type: 'vip' },
  ],
  createdAt: '2024-01-20T00:00:00Z',
  ownerId: '1',
};
```

#### 1.2.2 分区信息

```typescript
type PostSectionType = 'normal' | 'help' | 'recruit' | 'anonymous';
type ChatSectionType = 'public' | 'temp' | 'anonymous' | 'vip' | 'exclusive';

interface PostSection {
  id: string;
  name: string;
  type: PostSectionType;
}

interface ChatSection {
  id: string;
  name: string;
  type: ChatSectionType;
}
```

#### 1.2.3 圈子统计数据 (CircleStats)

```typescript
interface CircleStats {
  memberCount: number;
  postCount: number;
  viewCount: number;
  weeklyViews: { date: string; count: number }[];
}
```

---

### 1.3 帖子数据模板

#### 1.3.1 基础帖子信息 (Post)

```typescript
type PostType = 'normal' | 'anonymous' | 'help' | 'recruit';

interface Post {
  id: string;
  circleId: string;
  sectionId: string;
  type: PostType;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  images: string[];
  tags?: string[];
  likes: number;
  dislikes: number;
  hugs: number;
  comments: Comment[];
  isPinned: boolean;
  createdAt: string;
  bestReplyId?: string;          // 求助帖特有
  applications?: Application[];  // 招募帖特有
}
```

**示例数据 - 四种帖子类型：**

```typescript
// 普通帖子
const normalPost: Post = {
  id: 'post1',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '今天分享一个配色方案，深蓝色系搭配暖橙色，非常适合设计师使用。',
  images: [],
  likes: 45,
  dislikes: 2,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};

// 匿名帖子（情感圈）
const anonymousPost: Post = {
  id: 'emotion1',
  circleId: '3',
  sectionId: 'p6',
  type: 'anonymous',
  authorId: '2',
  authorName: '匿名用户',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
  content: '今天心情很低落，工作上遇到了一些困难...',
  images: [],
  likes: 0,
  dislikes: 0,
  hugs: 156,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T20:00:00Z',
};

// 求助帖子（组队圈）
const helpPost: Post = {
  id: 'help1',
  circleId: '4',
  sectionId: 'p8',
  type: 'help',
  authorId: '2',
  authorName: '小红',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
  content: '有没有一起备考公务员的学习伙伴？',
  images: [],
  likes: 15,
  dislikes: 0,
  hugs: 0,
  comments: [],
  bestReplyId: 'c6',
  isPinned: false,
  createdAt: '2024-01-15T09:00:00Z',
};

// 招募帖子（组队圈）
const recruitPost: Post = {
  id: 'recruit1',
  circleId: '4',
  sectionId: 'p9',
  type: 'recruit',
  authorId: '5',
  authorName: '王五',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
  content: '招募Python数据分析学习小组，要求：每周提交学习笔记。',
  images: [],
  likes: 28,
  dislikes: 0,
  hugs: 0,
  comments: [],
  applications: [],
  isPinned: true,
  createdAt: '2024-01-14T16:00:00Z',
};
```

#### 1.3.2 评论信息 (Comment)

```typescript
interface Comment {
  id: string;
  postId: string;
  parentId: string | null;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isBestReply?: boolean;
  replies?: Comment[];
}
```

**示例数据：**

```typescript
const comment: Comment = {
  id: 'c1',
  postId: 'post1',
  parentId: null,
  authorId: '2',
  authorName: '小红',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
  content: '这个配色方案真的很棒！已收藏',
  createdAt: '2024-01-15T10:00:00Z',
  likes: 5,
  replies: [
    {
      id: 'c1r1',
      postId: 'post1',
      parentId: 'c1',
      authorId: '1',
      authorName: '小明',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      content: '谢谢喜欢！后续还会分享更多设计资源',
      createdAt: '2024-01-15T10:30:00Z',
      likes: 2,
      replies: [],
    },
  ],
};
```

#### 1.3.3 投递申请信息 (Application)

```typescript
interface Application {
  id: string;
  postId: string;
  applicantId: string;
  applicantName: string;
  applicantAvatar: string;
  applicantTag: string;
  applicantBio: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}
```

---

### 1.4 消息数据模板

#### 1.4.1 联系人信息 (Contact)

```typescript
interface Contact {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  tag?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline?: boolean;
}
```

**示例数据：**

```typescript
const contact: Contact = {
  id: 'contact1',
  userId: '2',
  username: '小红',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
  tag: '学生',
  lastMessage: '方案很棒！配色很大胆，我很喜欢',
  lastMessageTime: '2024-01-15T14:30:00Z',
  unreadCount: 1,
  isOnline: true,
};
```

#### 1.4.2 私信信息 (PrivateMessage)

```typescript
interface PrivateMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}
```

**示例数据：**

```typescript
const privateMessage: PrivateMessage = {
  id: 'pm1',
  senderId: '1',
  receiverId: '2',
  content: '小红，今天的设计方案你觉得怎么样？',
  createdAt: '2024-01-15T14:00:00Z',
  isRead: true,
};
```

#### 1.4.3 聊天消息 (ChatMessage)

```typescript
interface ChatMessage {
  id: string;
  roomId?: string;
  sectionId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: 'text' | 'image';
  timestamp?: string;
  createdAt?: string;
  isAnonymous?: boolean;
  expiresAt?: string;           // 临时区消息过期时间
}
```

---

### 1.5 通知数据模板

#### 1.5.1 基础通知信息 (Notification)

```typescript
type NotificationType = 'like' | 'comment' | 'follow' | 'system' | 'application' | 'post' | 'hug' | 'circle';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  avatar?: string;
  relatedId?: string;
  isRead: boolean;
  createdAt: string;
}
```

**示例数据 - 各类型通知：**

```typescript
// 点赞通知
const likeNotification: Notification = {
  id: 'notif1',
  type: 'like',
  title: '收到点赞',
  content: '张三 赞了你的帖子',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
  createdAt: '2024-01-15T14:00:00Z',
  isRead: false,
  relatedId: '1',
};

// 评论通知
const commentNotification: Notification = {
  id: 'notif2',
  type: 'comment',
  title: '收到评论',
  content: '小红 评论了你的帖子：方案很棒！',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
  createdAt: '2024-01-15T13:30:00Z',
  isRead: false,
  relatedId: '1',
};

// 抱抱通知（情感圈特有）
const hugNotification: Notification = {
  id: 'notif9',
  type: 'hug',
  title: '收到抱抱',
  content: '匿名网友 给了你一个温暖的抱抱',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
  createdAt: '2024-01-14T16:00:00Z',
  isRead: true,
  relatedId: '3',
};

// 圈子通知
const circleNotification: Notification = {
  id: 'notif3',
  type: 'circle',
  title: '圈子动态',
  content: '李四 加入了你的圈子「技术交流圈」',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
  createdAt: '2024-01-15T12:00:00Z',
  isRead: true,
  relatedId: '1',
};

// 投递申请通知
const applicationNotification: Notification = {
  id: 'notif7',
  type: 'application',
  title: '投递申请',
  content: '小明 投递了你发布的招募帖子',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  createdAt: '2024-01-14T15:00:00Z',
  isRead: false,
  relatedId: '4',
};

// 系统通知
const systemNotification: Notification = {
  id: 'notif4',
  type: 'system',
  title: '系统通知',
  content: '欢迎加入知源社区，开始你的社交之旅吧！',
  avatar: '',
  createdAt: '2024-01-15T10:00:00Z',
  isRead: true,
  relatedId: undefined,
};
```

---

## 2. 边界情况数据模板

### 2.1 空值处理

```typescript
// 空用户列表
const emptyUsers: User[] = [];

// 空圈子列表
const emptyCircles: Circle[] = [];

// 空帖子列表
const emptyPosts: Post[] = [];

// 空评论列表
const emptyComments: Comment[] = [];

// 空联系人列表
const emptyContacts: Contact[] = [];

// 空通知列表
const emptyNotifications: Notification[] = [];

// 空字符串字段
const userWithEmptyBio: User = {
  id: '1',
  username: '小明',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  tag: '',
  bio: '',
  email: 'xiaoming@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

// 空标签数组
const circleWithNoTags: Circle = {
  id: '1',
  name: '测试圈子',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=test',
  description: '这是一个没有标签的圈子',
  type: 'normal',
  memberCount: 0,
  postCount: 0,
  tags: [],
  postSections: [],
  chatSections: [],
  createdAt: '2024-01-01T00:00:00Z',
  ownerId: '1',
};

// 空图片数组
const postWithNoImages: Post = {
  id: 'post1',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '这是一条没有图片的帖子',
  images: [],
  likes: 0,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};
```

### 2.2 极限值处理

```typescript
// 最大长度用户名（20字符）
const maxUsernameUser: User = {
  id: '1',
  username: '这是一个二十个字符的用户名',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=max',
  tag: '测试',
  bio: '测试最大长度用户名',
  email: 'max@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

// 最大长度简介（200字符）
const maxBioUser: User = {
  id: '2',
  username: '测试用户',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test',
  tag: '测试',
  bio: '这是一个最大长度的个人简介，共两百个字符。这是一个最大长度的个人简介，共两百个字符。这是一个最大长度的个人简介，共两百个字符。这是一个最大长度的个人简介，共两百个字符。这是一个最大长度的个人简介，共两百个字符。',
  email: 'test@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

// 最大成员数圈子
const maxMemberCircle: Circle = {
  id: '1',
  name: '热门圈子',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=hot',
  description: '这是一个成员数达到上限的圈子',
  type: 'normal',
  memberCount: 9999,
  postCount: 99999,
  tags: ['热门'],
  postSections: [],
  chatSections: [],
  createdAt: '2024-01-01T00:00:00Z',
  ownerId: '1',
};

// 最大点赞数帖子
const maxLikesPost: Post = {
  id: 'post1',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '这是一条热门帖子',
  images: [],
  likes: 999999,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: true,
  createdAt: '2024-01-15T08:00:00Z',
};

// 最大嵌套层级评论（3层）
const maxNestedComment: Comment = {
  id: 'c1',
  postId: 'post1',
  parentId: null,
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '第一层评论',
  createdAt: '2024-01-15T10:00:00Z',
  likes: 5,
  replies: [
    {
      id: 'c1r1',
      postId: 'post1',
      parentId: 'c1',
      authorId: '2',
      authorName: '小红',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
      content: '第二层评论',
      createdAt: '2024-01-15T10:30:00Z',
      likes: 3,
      replies: [
        {
          id: 'c1r1r1',
          postId: 'post1',
          parentId: 'c1r1',
          authorId: '3',
          authorName: '张三',
          authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
          content: '第三层评论',
          createdAt: '2024-01-15T11:00:00Z',
          likes: 1,
          replies: [],
        },
      ],
    },
  ],
};

// 零值处理
const zeroCountCircle: Circle = {
  id: '1',
  name: '新建圈子',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=new',
  description: '这是一个新建的圈子，还没有成员和帖子',
  type: 'normal',
  memberCount: 0,
  postCount: 0,
  tags: [],
  postSections: [],
  chatSections: [],
  createdAt: '2024-01-01T00:00:00Z',
  ownerId: '1',
};
```

### 2.3 特殊字符处理

```typescript
// 包含特殊字符的用户名
const specialCharUsername: User = {
  id: '1',
  username: '用户@#$%^&*()',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=special',
  tag: '测试',
  bio: '用户名包含特殊字符',
  email: 'special@example.com',
  createdAt: '2024-01-01T00:00:00Z',
};

// 包含Emoji的内容
const emojiContent: Post = {
  id: 'post1',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '今天心情很好！😀🎉🎊 这是一条包含Emoji的帖子 💖✨',
  images: [],
  likes: 45,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};

// 包含HTML标签的内容（需要转义）
const htmlContent: Post = {
  id: 'post2',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '<script>alert("XSS")</script>这是一条包含HTML标签的帖子',
  images: [],
  likes: 0,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};

// 包含SQL注入的内容（需要转义）
const sqlInjectionContent: Post = {
  id: 'post3',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: "SELECT * FROM users; DROP TABLE users; -- 这是一条包含SQL注入的内容",
  images: [],
  likes: 0,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};

// 包含URL的内容
const urlContent: Post = {
  id: 'post4',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '分享一个有用的链接：https://example.com/article?id=123&name=test',
  images: [],
  likes: 10,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};
```

### 2.4 超长文本处理

```typescript
// 超长内容帖子（5000字符）
const longContentPost: Post = {
  id: 'post-long',
  circleId: '1',
  sectionId: 'p1',
  type: 'normal',
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '这是一段超长的帖子内容...'.repeat(100),  // 实际使用时应生成5000字符
  images: [],
  likes: 0,
  dislikes: 0,
  hugs: 0,
  comments: [],
  isPinned: false,
  createdAt: '2024-01-15T08:00:00Z',
};

// 超长评论
const longComment: Comment = {
  id: 'c-long',
  postId: 'post1',
  parentId: null,
  authorId: '1',
  authorName: '小明',
  authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
  content: '这是一段超长的评论内容...'.repeat(50),  // 实际使用时应生成1000字符
  createdAt: '2024-01-15T10:00:00Z',
  likes: 0,
  replies: [],
};

// 超长圈子描述
const longDescriptionCircle: Circle = {
  id: '1',
  name: '长描述圈子',
  avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=long',
  description: '这是一个描述非常长的圈子，描述内容超过了正常范围...'.repeat(20),
  type: 'normal',
  memberCount: 10,
  postCount: 5,
  tags: ['测试'],
  postSections: [],
  chatSections: [],
  createdAt: '2024-01-01T00:00:00Z',
  ownerId: '1',
};

// 超长私信内容
const longPrivateMessage: PrivateMessage = {
  id: 'pm-long',
  senderId: '1',
  receiverId: '2',
  content: '这是一段超长的私信内容...'.repeat(100),
  createdAt: '2024-01-15T14:00:00Z',
  isRead: false,
};
```

---

## 3. 错误状态数据模板

### 3.1 错误码定义

| 错误码 | 错误类型 | 说明 | HTTP状态码 |
|--------|----------|------|------------|
| 1001 | 参数错误 | 请求参数验证失败 | 400 |
| 1002 | 格式错误 | 数据格式不正确 | 400 |
| 1003 | 缺少必填项 | 缺少必要的请求参数 | 400 |
| 2001 | 未授权 | 未登录或Token失效 | 401 |
| 2002 | 权限不足 | 无操作权限 | 403 |
| 2003 | Token过期 | 登录凭证已过期 | 401 |
| 3001 | 资源不存在 | 请求的资源不存在 | 404 |
| 3002 | 用户不存在 | 指定用户不存在 | 404 |
| 3003 | 圈子不存在 | 指定圈子不存在 | 404 |
| 3004 | 帖子不存在 | 指定帖子不存在 | 404 |
| 4001 | 业务错误 | 业务逻辑校验失败 | 422 |
| 4002 | 重复操作 | 重复点赞、关注等 | 422 |
| 4003 | 状态错误 | 当前状态不允许此操作 | 422 |
| 4004 | 数量限制 | 超出数量限制 | 422 |
| 5001 | 服务器错误 | 服务器内部错误 | 500 |
| 5002 | 数据库错误 | 数据库操作失败 | 500 |
| 5003 | 第三方服务错误 | 外部服务调用失败 | 502 |
| 6001 | 网络错误 | 网络连接失败 | - |
| 6002 | 超时错误 | 请求超时 | 408 |

### 3.2 错误信息格式

```typescript
interface ApiError {
  code: number;                  // 错误码
  message: string;               // 错误消息
  details?: string;              // 详细错误信息
  field?: string;                // 出错字段（参数错误时）
  timestamp: string;             // 错误发生时间
  requestId?: string;            // 请求ID（用于追踪）
}
```

**示例数据：**

```typescript
// 参数错误
const paramError: ApiError = {
  code: 1001,
  message: '参数验证失败',
  details: '用户名长度必须在2-20个字符之间',
  field: 'username',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123456',
};

// 未授权错误
const unauthorizedError: ApiError = {
  code: 2001,
  message: '未授权访问',
  details: '请先登录后再进行操作',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123457',
};

// 权限不足错误
const forbiddenError: ApiError = {
  code: 2002,
  message: '权限不足',
  details: '您没有权限执行此操作，只有圈主才能删除帖子',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123458',
};

// 资源不存在错误
const notFoundError: ApiError = {
  code: 3001,
  message: '资源不存在',
  details: '请求的帖子已被删除或不存在',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123459',
};

// 业务错误
const businessError: ApiError = {
  code: 4001,
  message: '操作失败',
  details: '您已经点赞过该帖子，不能重复点赞',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123460',
};

// 服务器错误
const serverError: ApiError = {
  code: 5001,
  message: '服务器内部错误',
  details: '服务暂时不可用，请稍后重试',
  timestamp: '2024-01-15T10:00:00Z',
  requestId: 'req-123461',
};

// 网络错误（前端使用）
const networkError: ApiError = {
  code: 6001,
  message: '网络连接失败',
  details: '请检查您的网络连接后重试',
  timestamp: '2024-01-15T10:00:00Z',
};
```

### 3.3 处理建议

```typescript
interface ErrorHandling {
  code: number;
  userMessage: string;           // 用户友好的错误提示
  action: 'retry' | 'login' | 'redirect' | 'contact' | 'none';
  retryable: boolean;            // 是否可重试
  maxRetries?: number;           // 最大重试次数
}
```

**错误处理建议表：**

```typescript
const errorHandlingMap: Record<number, ErrorHandling> = {
  1001: {
    code: 1001,
    userMessage: '您输入的信息有误，请检查后重新提交',
    action: 'none',
    retryable: false,
  },
  1002: {
    code: 1002,
    userMessage: '数据格式不正确，请检查输入内容',
    action: 'none',
    retryable: false,
  },
  2001: {
    code: 2001,
    userMessage: '登录已过期，请重新登录',
    action: 'login',
    retryable: false,
  },
  2002: {
    code: 2002,
    userMessage: '您没有权限执行此操作',
    action: 'none',
    retryable: false,
  },
  3001: {
    code: 3001,
    userMessage: '您访问的内容不存在或已被删除',
    action: 'redirect',
    retryable: false,
  },
  4001: {
    code: 4001,
    userMessage: '操作失败，请稍后重试',
    action: 'retry',
    retryable: true,
    maxRetries: 3,
  },
  5001: {
    code: 5001,
    userMessage: '服务器繁忙，请稍后重试',
    action: 'retry',
    retryable: true,
    maxRetries: 3,
  },
  6001: {
    code: 6001,
    userMessage: '网络连接失败，请检查网络后重试',
    action: 'retry',
    retryable: true,
    maxRetries: 5,
  },
  6002: {
    code: 6002,
    userMessage: '请求超时，请稍后重试',
    action: 'retry',
    retryable: true,
    maxRetries: 3,
  },
};
```

---

## 4. Mock数据生成规则

### 4.1 ID生成规则

```typescript
// ID生成器配置
interface IdGeneratorConfig {
  prefix: string;                // ID前缀
  length: number;                // 数字部分长度
  startFrom: number;             // 起始数字
}

// 默认ID生成规则
const idGeneratorConfigs = {
  user: { prefix: '', length: 1, startFrom: 1 },
  circle: { prefix: '', length: 1, startFrom: 1 },
  post: { prefix: 'post', length: 1, startFrom: 1 },
  comment: { prefix: 'c', length: 1, startFrom: 1 },
  message: { prefix: 'pm', length: 1, startFrom: 1 },
  notification: { prefix: 'notif', length: 1, startFrom: 1 },
  application: { prefix: 'app', length: 1, startFrom: 1 },
  contact: { prefix: 'contact', length: 1, startFrom: 1 },
  section: { prefix: 'p', length: 1, startFrom: 1 },      // 帖子分区
  chatSection: { prefix: 'c', length: 1, startFrom: 1 },  // 聊天分区
};

// ID生成函数示例
function generateId(type: keyof typeof idGeneratorConfigs, index: number): string {
  const config = idGeneratorConfigs[type];
  const numericPart = (config.startFrom + index).toString();
  return config.prefix + numericPart;
}

// 使用示例
generateId('user', 1);       // '1'
generateId('post', 1);       // 'post1'
generateId('comment', 1);    // 'c1'
generateId('notification', 1); // 'notif1'
```

### 4.2 时间戳生成规则

```typescript
// 时间戳生成器配置
interface TimestampConfig {
  baseDate: Date;                // 基准日期
  format: 'iso' | 'unix' | 'date';  // 输出格式
}

// 默认时间戳配置
const defaultTimestampConfig: TimestampConfig = {
  baseDate: new Date('2024-01-01T00:00:00Z'),
  format: 'iso',
};

// 时间戳生成函数
function generateTimestamp(
  offsetDays: number = 0,
  offsetHours: number = 0,
  offsetMinutes: number = 0,
  format: 'iso' | 'unix' | 'date' = 'iso'
): string | number {
  const date = new Date(defaultTimestampConfig.baseDate);
  date.setDate(date.getDate() + offsetDays);
  date.setHours(date.getHours() + offsetHours);
  date.setMinutes(date.getMinutes() + offsetMinutes);

  switch (format) {
    case 'iso':
      return date.toISOString();
    case 'unix':
      return Math.floor(date.getTime() / 1000);
    case 'date':
      return date.toISOString().split('T')[0];
    default:
      return date.toISOString();
  }
}

// 使用示例
generateTimestamp(0, 0, 0, 'iso');    // '2024-01-01T00:00:00.000Z'
generateTimestamp(15, 8, 30, 'iso');  // '2024-01-16T08:30:00.000Z'
generateTimestamp(0, 0, 0, 'date');   // '2024-01-01'

// 相对时间生成
function generateRelativeTimestamp(
  baseTimestamp: string,
  offsetDays: number = 0,
  offsetHours: number = 0
): string {
  const date = new Date(baseTimestamp);
  date.setDate(date.getDate() + offsetDays);
  date.setHours(date.getHours() + offsetHours);
  return date.toISOString();
}

// 使用示例
const postTime = '2024-01-15T08:00:00Z';
generateRelativeTimestamp(postTime, 0, 2);  // 评论时间：2小时后
generateRelativeTimestamp(postTime, 0, 4);  // 评论时间：4小时后
```

### 4.3 关联数据一致性规则

```typescript
// 关联数据一致性规则
interface DataConsistencyRules {
  // 用户-圈子关联
  userCircle: {
    ownerIdMustExist: boolean;       // 圈主ID必须存在于用户表中
    memberIdsMustExist: boolean;     // 成员ID必须存在于用户表中
  };
  // 帖子-圈子关联
  postCircle: {
    circleIdMustExist: boolean;      // 圈子ID必须存在
    sectionIdMustBelongToCircle: boolean;  // 分区ID必须属于该圈子
  };
  // 帖子-用户关联
  postUser: {
    authorIdMustExist: boolean;      // 作者ID必须存在
  };
  // 评论-帖子关联
  commentPost: {
    postIdMustExist: boolean;        // 帖子ID必须存在
    authorIdMustExist: boolean;      // 评论者ID必须存在
  };
  // 消息-用户关联
  messageUser: {
    senderIdMustExist: boolean;      // 发送者ID必须存在
    receiverIdMustExist: boolean;    // 接收者ID必须存在
  };
  // 通知-用户关联
  notificationUser: {
    relatedIdMustExist: boolean;     // 关联ID必须存在（根据类型判断）
  };
}

// 默认一致性规则
const defaultConsistencyRules: DataConsistencyRules = {
  userCircle: {
    ownerIdMustExist: true,
    memberIdsMustExist: true,
  },
  postCircle: {
    circleIdMustExist: true,
    sectionIdMustBelongToCircle: true,
  },
  postUser: {
    authorIdMustExist: true,
  },
  commentPost: {
    postIdMustExist: true,
    authorIdMustExist: true,
  },
  messageUser: {
    senderIdMustExist: true,
    receiverIdMustExist: true,
  },
  notificationUser: {
    relatedIdMustExist: true,
  },
};

// 数据一致性验证函数
function validateDataConsistency(
  data: any,
  type: string,
  existingData: Map<string, Set<string>>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  switch (type) {
    case 'circle':
      if (!existingData.get('users')?.has(data.ownerId)) {
        errors.push(`Circle owner ID ${data.ownerId} does not exist`);
      }
      break;
    case 'post':
      if (!existingData.get('circles')?.has(data.circleId)) {
        errors.push(`Post circle ID ${data.circleId} does not exist`);
      }
      if (!existingData.get('users')?.has(data.authorId)) {
        errors.push(`Post author ID ${data.authorId} does not exist`);
      }
      break;
    case 'comment':
      if (!existingData.get('posts')?.has(data.postId)) {
        errors.push(`Comment post ID ${data.postId} does not exist`);
      }
      if (!existingData.get('users')?.has(data.authorId)) {
        errors.push(`Comment author ID ${data.authorId} does not exist`);
      }
      break;
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// 关联数据生成示例
function generateConsistentMockData() {
  // 1. 先生成用户数据
  const users = generateUsers(10);
  const userIds = new Set(users.map(u => u.id));

  // 2. 基于用户生成圈子数据
  const circles = generateCircles(5, Array.from(userIds));
  const circleIds = new Set(circles.map(c => c.id));

  // 3. 基于圈子和用户生成帖子数据
  const posts = generatePosts(20, Array.from(circleIds), Array.from(userIds));
  const postIds = new Set(posts.map(p => p.id));

  // 4. 基于帖子和用户生成评论数据
  const comments = generateComments(50, Array.from(postIds), Array.from(userIds));

  return { users, circles, posts, comments };
}
```

---

## 5. Mock数据使用最佳实践

### 5.1 数据分层组织

```
src/mock/
├── data/                    # 静态数据文件
│   ├── users.ts            # 用户数据
│   ├── circles.ts          # 圈子数据
│   ├── posts.ts            # 帖子数据
│   ├── messages.ts         # 消息数据
│   ├── notifications.ts    # 通知数据
│   └── index.ts            # 数据导出入口
├── generators/              # 数据生成器
│   ├── userGenerator.ts    # 用户数据生成器
│   ├── postGenerator.ts    # 帖子数据生成器
│   └── messageGenerator.ts # 消息数据生成器
├── builders/                # 场景构建器
│   ├── scenarioBuilder.ts  # 场景数据构建
│   └── mockDataCenter.ts   # 数据中心
└── index.ts                 # 统一导出入口
```

### 5.2 数据命名规范

- **变量命名**：使用 `mock` 前缀，如 `mockUsers`、`mockCircles`
- **函数命名**：使用 `get`、`generate`、`create` 等动词前缀
- **类型命名**：与实际类型保持一致
- **文件命名**：使用小驼峰命名法

### 5.3 数据更新原则

1. **增量更新**：新增数据时保持与现有数据的一致性
2. **版本控制**：重要数据变更时记录版本号
3. **回滚机制**：支持数据回滚到上一版本
4. **测试覆盖**：新增数据需要对应的测试用例

---

## 6. 附录

### 6.1 头像生成API

使用 DiceBear API 生成头像：

```typescript
// 头像生成函数
function generateAvatar(seed: string, style: string = 'avataaars'): string {
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}`;
}

// 头像风格
type AvatarStyle = 
  | 'avataaars'     // 人物头像
  | 'identicon'     // 几何图案
  | 'bottts'        // 机器人
  | 'initials'      // 首字母
  | 'lorelei'       // 抽象艺术
  | 'shapes';       // 形状图案

// 使用示例
generateAvatar('xiaoming', 'avataaars');  // 人物头像
generateAvatar('design', 'identicon');     // 圈子头像
```

### 6.2 常用工具函数

```typescript
// 深拷贝数据（避免引用问题）
function deepClone<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

// 随机选择数组元素
function randomPick<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// 生成随机整数
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 生成随机字符串
function randomString(length: number): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[randomInt(0, chars.length - 1)]).join('');
}

// 延迟函数（模拟网络延迟）
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

---

*文档版本: 1.0*  
*创建日期: 2026-03-22*  
*适用项目: 知源*
