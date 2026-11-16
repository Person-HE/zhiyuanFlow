# 数据流设计文档

本文档定义了知源项目的核心数据流设计，包括实体关系、数据依赖路径、更新触发条件和API调用流程。

---

## 1. 核心实体关系图

### 1.1 Mermaid ER图

```mermaid
erDiagram
    User ||--o{ Circle : "创建/拥有"
    User ||--o{ CircleMember : "加入圈子"
    Circle ||--o{ CircleMember : "包含成员"
    Circle ||--o{ Post : "包含帖子"
    Circle ||--o{ Announcement : "发布公告"
    Circle ||--o{ ChatRoom : "包含聊天室"
    Post ||--o{ Comment : "包含评论"
    Post ||--o{ Application : "招募申请"
    User ||--o{ Post : "发布"
    User ||--o{ Comment : "评论"
    User ||--o{ PrivateMessage : "发送私信"
    User ||--o{ Notification : "接收通知"
    
    User {
        string id PK
        string username
        string avatar
        string tag
        string bio
        string email
        string account
        string password
        string createdAt
    }
    
    Circle {
        string id PK
        string name
        string avatar
        string description
        string type
        int memberCount
        int postCount
        string[] tags
        PostSection[] postSections
        ChatSection[] chatSections
        string createdAt
        string ownerId FK
    }
    
    CircleMember {
        string id PK
        string circleId FK
        string userId FK
        string username
        string avatar
        string tag
        string role
        int contribution
        string joinedAt
    }
    
    Post {
        string id PK
        string circleId FK
        string sectionId FK
        string type
        string authorId FK
        string authorName
        string authorAvatar
        string content
        string[] images
        string[] tags
        int likes
        int dislikes
        int hugs
        boolean isPinned
        string createdAt
        string bestReplyId
    }
    
    Comment {
        string id PK
        string postId FK
        string parentId FK
        string authorId FK
        string authorName
        string authorAvatar
        string content
        string createdAt
        int likes
        boolean isBestReply
    }
    
    PrivateMessage {
        string id PK
        string senderId FK
        string receiverId FK
        string content
        string createdAt
        boolean isRead
    }
    
    Notification {
        string id PK
        string type
        string title
        string content
        string avatar
        string relatedId
        boolean isRead
        string createdAt
    }
    
    Announcement {
        string id PK
        string circleId FK
        string title
        string content
        boolean isPinned
        string createdAt
    }
    
    ChatRoom {
        string id PK
        string circleId FK
        string sectionId FK
        string name
        string type
        string[] participants
        string createdAt
    }
    
    Application {
        string id PK
        string postId FK
        string applicantId FK
        string applicantName
        string applicantAvatar
        string message
        string status
        string createdAt
    }
```

### 1.2 实体关系说明

| 实体 | 关联实体 | 关系类型 | 说明 |
|------|----------|----------|------|
| User | Circle | 1:N | 用户可创建多个圈子（ownerId） |
| User | CircleMember | 1:N | 用户可加入多个圈子 |
| User | Post | 1:N | 用户可发布多个帖子 |
| User | Comment | 1:N | 用户可发表多条评论 |
| User | PrivateMessage | 1:N | 用户可发送/接收多条私信 |
| User | Notification | 1:N | 用户可接收多条通知 |
| Circle | CircleMember | 1:N | 圈子包含多个成员 |
| Circle | Post | 1:N | 圈子包含多个帖子 |
| Circle | Announcement | 1:N | 圈子可发布多条公告 |
| Circle | ChatRoom | 1:N | 圈子可包含多个聊天室 |
| Post | Comment | 1:N | 帖子包含多条评论 |
| Post | Application | 1:N | 招募帖可包含多个申请 |

---

## 2. 数据依赖路径图

### 2.1 登录流程数据流

```mermaid
sequenceDiagram
    participant U as User
    participant V as Login.tsx
    participant A as authApi
    participant M as MockData
    participant S as authStore
    participant R as Router

    U->>V: 输入账号/邮箱 + 密码
    V->>V: 表单验证
    V->>A: authApi.login(data)
    A->>M: 查询用户数据
    M-->>A: 返回用户信息
    A-->>V: 返回 {user, token}
    V->>S: authStore.login(user, token)
    S->>S: 持久化存储 (localStorage)
    S-->>V: 状态更新完成
    V->>R: 路由跳转至首页
    R-->>U: 显示首页内容
```

**数据流向说明：**
1. 用户输入 → 视图层验证
2. 视图层 → API层请求
3. API层 → 数据层查询
4. 数据层 → API层响应
5. API层 → Store层状态更新
6. Store层 → 持久化存储
7. 视图层 → 路由跳转

### 2.2 圈子操作数据流

```mermaid
sequenceDiagram
    participant U as User
    participant V as CircleSquare/CircleDetail
    participant A as circleApi
    participant M as MockData
    participant S as circleStore
    participant N as notificationStore

    rect rgb(200, 220, 240)
        Note over U,N: 获取圈子列表
        U->>V: 进入圈子广场
        V->>A: circleApi.getCircleList()
        A->>M: 查询圈子数据
        M-->>A: 返回圈子列表
        A-->>V: 返回 Circle[]
        V->>S: circleStore.setCircles(circles)
    end

    rect rgb(220, 240, 200)
        Note over U,N: 加入圈子
        U->>V: 点击加入圈子
        V->>A: circleApi.joinCircle(circleId)
        A->>M: 更新成员数量
        M-->>A: 返回成功
        A-->>V: 操作成功
        V->>S: 更新圈子状态
        V->>N: 添加系统通知
    end

    rect rgb(240, 220, 200)
        Note over U,N: 创建圈子
        U->>V: 填写圈子信息
        V->>A: circleApi.createCircle(data)
        A->>M: 创建新圈子
        M-->>A: 返回新圈子
        A-->>V: 返回 Circle
        V->>S: circleStore.setCurrentCircle(circle)
    end
```

**数据依赖关系：**
- 直接依赖：circleApi → mockCircles
- 间接依赖：circleStore → circleApi → mockCircles
- 状态更新：circleStore.setCircles() → 视图重渲染

### 2.3 帖子操作数据流

```mermaid
sequenceDiagram
    participant U as User
    participant V as PostSection/PostEditor
    participant A as postApi
    participant M as MockData
    participant P as postStore
    participant N as notificationStore

    rect rgb(200, 220, 240)
        Note over U,N: 获取帖子列表
        U->>V: 进入帖子分区
        V->>A: postApi.getPosts(circleId, sectionId)
        A->>M: 查询帖子数据
        M-->>A: 返回 Post[]
        A-->>V: 返回帖子列表
        V->>P: postStore.setPosts(posts)
    end

    rect rgb(220, 240, 200)
        Note over U,N: 发布帖子
        U->>V: 填写帖子内容
        V->>V: 表单验证
        V->>A: postApi.createPost(data)
        A->>M: 创建新帖子
        M-->>A: 返回新帖子
        A-->>V: 返回 Post
        V->>P: postStore.addPost(post)
        V->>N: 可能触发通知
    end

    rect rgb(240, 220, 200)
        Note over U,N: 点赞/评论
        U->>V: 点击点赞/评论
        V->>A: postApi.likePost(postId)
        A->>M: 更新点赞数
        M-->>A: 返回更新后帖子
        A-->>V: 返回 Post
        V->>P: postStore.updatePost(postId, updates)
    end
```

**数据依赖关系：**
- 直接依赖：postApi → mockPosts
- 间接依赖：postStore → postApi → mockPosts
- 级联更新：帖子更新 → 圈子postCount更新

### 2.4 消息操作数据流

```mermaid
sequenceDiagram
    participant U as User
    participant V as DirectMessage/Notification
    participant A as messageApi
    participant M as MockData
    participant S as notificationStore

    rect rgb(200, 220, 240)
        Note over U,S: 获取联系人列表
        U->>V: 进入私信页面
        V->>A: messageApi.getContacts()
        A->>M: 查询联系人
        M-->>A: 返回 Contact[]
        A-->>V: 返回联系人列表
        V->>S: notificationStore.setContacts(contacts)
    end

    rect rgb(220, 240, 200)
        Note over U,S: 发送私信
        U->>V: 输入消息内容
        V->>A: messageApi.sendMessage(data)
        A->>M: 创建新消息
        M-->>A: 返回 PrivateMessage
        A-->>V: 返回消息
        V->>S: notificationStore.addPrivateMessage(userId, message)
    end

    rect rgb(240, 220, 200)
        Note over U,S: 获取通知
        U->>V: 进入通知页面
        V->>A: messageApi.getNotifications(type)
        A->>M: 查询通知
        M-->>A: 返回 Notification[]
        A-->>V: 返回通知列表
        V->>S: notificationStore.setNotifications(notifications)
    end
```

**数据依赖关系：**
- 直接依赖：messageApi → mockContacts/mockPrivateMessages/mockNotifications
- 间接依赖：notificationStore → messageApi → Mock数据
- 双向绑定：联系人列表 ↔ 私信记录

---

## 3. 数据更新触发条件

### 3.1 用户数据更新触发条件

| 触发场景 | 触发条件 | 更新字段 | 影响范围 |
|----------|----------|----------|----------|
| 用户登录 | 账号/邮箱+密码验证通过 | user, token, isAuthenticated | authStore |
| 用户注册 | 新用户创建成功 | user, token, isAuthenticated | authStore |
| 用户登出 | 主动登出操作 | user=null, token=null, isAuthenticated=false | authStore |
| 修改资料 | 用户更新个人信息 | username, avatar, tag, bio | authStore.user, userStore.currentUser |
| 加入圈子 | 成功加入圈子 | contribution, joinedAt | CircleMember |
| 发布帖子 | 成功发布帖子 | contribution += 1 | CircleMember.contribution |

### 3.2 圈子数据更新触发条件

| 触发场景 | 触发条件 | 更新字段 | 影响范围 |
|----------|----------|----------|----------|
| 创建圈子 | 用户创建新圈子 | 新增Circle记录 | circleStore.circles |
| 加入圈子 | 用户加入成功 | memberCount += 1 | Circle.memberCount |
| 退出圈子 | 用户退出成功 | memberCount -= 1 | Circle.memberCount |
| 发布帖子 | 圈子内有新帖子 | postCount += 1 | Circle.postCount |
| 删除帖子 | 帖子被删除 | postCount -= 1 | Circle.postCount |
| 发布公告 | 管理员发布公告 | 新增Announcement | Circle.announcements |
| 创建分区 | 管理员创建分区 | 新增PostSection/ChatSection | Circle.postSections/chatSections |

### 3.3 帖子数据更新触发条件

| 触发场景 | 触发条件 | 更新字段 | 影响范围 |
|----------|----------|----------|----------|
| 发布帖子 | 用户提交新帖子 | 新增Post记录 | postStore.posts |
| 删除帖子 | 作者/管理员删除 | 移除Post记录 | postStore.posts |
| 点赞帖子 | 用户点击点赞 | likes += 1 | Post.likes |
| 拉踩帖子 | 用户点击拉踩 | dislikes += 1 | Post.dislikes |
| 抱抱帖子 | 情感圈用户点击 | hugs += 1 | Post.hugs |
| 发表评论 | 用户评论帖子 | comments数组新增 | Post.comments |
| 删除评论 | 用户删除评论 | comments数组移除 | Post.comments |
| 点赞评论 | 用户点赞评论 | comment.likes += 1 | Comment.likes |
| 最佳回复 | 作者标记最佳 | bestReplyId, isBestReply | Post.bestReplyId, Comment.isBestReply |
| 置顶帖子 | 管理员置顶 | isPinned = true | Post.isPinned |
| 投递申请 | 用户申请招募帖 | applications数组新增 | Post.applications |

### 3.4 消息数据更新触发条件

| 触发场景 | 触发条件 | 更新字段 | 影响范围 |
|----------|----------|----------|----------|
| 发送私信 | 用户发送消息 | 新增PrivateMessage | notificationStore.privateMessages |
| 已读私信 | 用户查看消息 | isRead = true | PrivateMessage.isRead |
| 全部已读 | 用户标记全部已读 | isRead = true (批量) | PrivateMessage.isRead |
| 收到通知 | 系统触发通知 | 新增Notification | notificationStore.notifications |
| 已读通知 | 用户查看通知 | isRead = true | Notification.isRead |
| 全部已读通知 | 用户标记全部已读 | isRead = true (批量) | Notification.isRead |
| 更新联系人 | 新消息到达 | lastMessage, lastMessageTime, unreadCount | Contact |

---

## 4. 直接依赖与间接依赖关系

### 4.1 依赖关系总览图

```mermaid
graph TB
    subgraph "视图层 Views"
        V1[Login.tsx]
        V2[CircleSquare.tsx]
        V3[CircleDetail.tsx]
        V4[PostSection.tsx]
        V5[DirectMessage.tsx]
        V6[Notification.tsx]
    end

    subgraph "状态管理层 Store"
        S1[authStore]
        S2[circleStore]
        S3[postStore]
        S4[notificationStore]
        S5[chatStore]
        S6[userStore]
    end

    subgraph "API层"
        A1[authApi]
        A2[circleApi]
        A3[postApi]
        A4[messageApi]
        A5[chatApi]
        A6[notificationApi]
    end

    subgraph "数据层"
        M1[mockUsers]
        M2[mockCircles]
        M3[mockPosts]
        M4[mockPrivateMessages]
        M5[mockNotifications]
        M6[mockChats]
    end

    V1 --> S1
    V1 --> A1
    V2 --> S2
    V2 --> A2
    V3 --> S2
    V3 --> A2
    V4 --> S3
    V4 --> A3
    V5 --> S4
    V5 --> A4
    V6 --> S4
    V6 --> A4

    S1 -.-> A1
    S2 -.-> A2
    S3 -.-> A3
    S4 -.-> A4
    S5 -.-> A5

    A1 --> M1
    A2 --> M2
    A3 --> M3
    A4 --> M4
    A4 --> M5
    A5 --> M6

    style V1 fill:#e1f5fe
    style V2 fill:#e1f5fe
    style V3 fill:#e1f5fe
    style V4 fill:#e1f5fe
    style V5 fill:#e1f5fe
    style V6 fill:#e1f5fe
    style S1 fill:#fff3e0
    style S2 fill:#fff3e0
    style S3 fill:#fff3e0
    style S4 fill:#fff3e0
    style S5 fill:#fff3e0
    style S6 fill:#fff3e0
    style A1 fill:#e8f5e9
    style A2 fill:#e8f5e9
    style A3 fill:#e8f5e9
    style A4 fill:#e8f5e9
    style A5 fill:#e8f5e9
    style A6 fill:#e8f5e9
    style M1 fill:#fce4ec
    style M2 fill:#fce4ec
    style M3 fill:#fce4ec
    style M4 fill:#fce4ec
    style M5 fill:#fce4ec
    style M6 fill:#fce4ec
```

### 4.2 直接依赖关系表

| 源模块 | 目标模块 | 依赖类型 | 说明 |
|--------|----------|----------|------|
| Views | Store | 直接 | 视图层直接调用Store方法更新状态 |
| Views | API | 直接 | 视图层直接调用API方法获取数据 |
| API | MockData | 直接 | API层直接操作Mock数据 |
| Store | - | 独立 | Store层独立管理状态，不直接依赖API |
| request.ts | authStore | 直接 | 请求拦截器读取token |

### 4.3 间接依赖关系表

| 源模块 | 目标模块 | 依赖路径 | 说明 |
|--------|----------|----------|------|
| Views | MockData | Views → API → MockData | 视图层通过API间接访问数据 |
| Store | MockData | Store ← Views → API → MockData | Store通过视图层API调用间接更新 |
| authStore | request.ts | authStore ← request.ts | 请求拦截器读取认证状态 |
| postStore | circleStore | postStore ← Views → circleStore | 帖子更新可能触发圈子统计更新 |
| notificationStore | postStore | notificationStore ← Views → postStore | 帖子操作可能触发通知 |

### 4.4 数据流向分类

**单向数据流：**
```
用户操作 → Views → API → MockData → API响应 → Store更新 → Views重渲染
```

**双向数据绑定：**
```
Views ↔ Store (通过Zustand状态管理)
```

**跨模块数据同步：**
```
Post操作 → Circle统计更新
User操作 → Notification生成
Message发送 → Contact更新
```

---

## 5. API调用流程

### 5.1 请求发起流程

```mermaid
sequenceDiagram
    participant V as View Component
    participant A as API Module
    participant R as request.ts
    participant I as Interceptor
    participant S as authStore
    participant B as Backend/Mock

    V->>A: 调用API方法
    A->>R: 发起axios请求
    R->>I: 请求拦截器
    I->>S: 获取token
    S-->>I: 返回token
    I->>I: 设置Authorization Header
    I->>B: 发送请求
    B-->>R: 返回响应
    R->>I: 响应拦截器
    alt 成功响应
        I->>I: 提取response.data
        I-->>A: 返回数据
        A-->>V: 返回结果
    else 401错误
        I->>S: authStore.logout()
        I-->>A: 抛出错误
        A-->>V: 错误处理
    else 其他错误
        I-->>A: 抛出错误
        A-->>V: 错误处理
    end
```

### 5.2 参数传递规范

#### 5.2.1 请求参数结构

| 参数类型 | 传递方式 | 示例 |
|----------|----------|------|
| 路径参数 | URL路径 | `/api/v1/circles/{circleId}` |
| 查询参数 | URL查询字符串 | `?type=normal&keyword=技术` |
| 请求体 | JSON Body | `{ username, email, password }` |
| 认证信息 | Header | `Authorization: Bearer {token}` |

#### 5.2.2 各API参数传递示例

**认证API (authApi)**
```typescript
// 登录
authApi.login({
  account: 'user001',      // 账号（可选）
  email: 'user@example.com', // 邮箱（可选）
  password: '******'       // 密码（必填）
})

// 注册
authApi.register({
  username: '新用户',
  email: 'new@example.com',
  password: '******'
})
```

**圈子API (circleApi)**
```typescript
// 获取圈子列表
circleApi.getCircleList({
  type: 'normal',          // 圈子类型（可选）
  tags: ['技术', '学习'],   // 标签筛选（可选）
  keyword: '前端'          // 关键词搜索（可选）
})

// 创建圈子
circleApi.createCircle({
  name: '前端技术圈',
  description: '前端技术交流',
  type: 'normal',
  tags: ['技术', '前端']
})
```

**帖子API (postApi)**
```typescript
// 获取帖子列表
postApi.getPosts(circleId, sectionId, type)

// 创建帖子
postApi.createPost({
  circleId: 'circle_001',
  sectionId: 'section_001',
  type: 'normal',
  content: '帖子内容',
  images: ['url1', 'url2'],
  tags: ['标签1', '标签2']
})

// 评论帖子
postApi.commentPost(postId, '评论内容', parentId)
```

**消息API (messageApi)**
```typescript
// 发送私信
messageApi.sendMessage({
  receiverId: 'user_002',
  content: '消息内容'
})

// 获取消息历史
messageApi.getMessages(contactId, page)

// 获取通知
messageApi.getNotifications(type) // type可选
```

### 5.3 响应处理规范

#### 5.3.1 响应数据结构

**成功响应**
```typescript
interface SuccessResponse<T> {
  data: T;
  message?: string;
  code?: number;
}
```

**分页响应**
```typescript
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
```

**错误响应**
```typescript
interface ErrorResponse {
  code: number;
  message: string;
  details?: string;
}
```

#### 5.3.2 响应处理流程

```mermaid
flowchart TD
    A[API响应] --> B{响应状态}
    B -->|成功| C[提取response.data]
    C --> D[更新Store]
    D --> E[视图重渲染]
    B -->|401错误| F[清除认证状态]
    F --> G[跳转登录页]
    B -->|其他错误| H[错误处理]
    H --> I[显示错误提示]
    I --> J[用户重试/取消]
```

#### 5.3.3 各模块响应处理示例

**认证模块**
```typescript
// Login.tsx
const handleLogin = async (data: LoginData) => {
  try {
    const { user, token } = await authApi.login(data);
    authStore.login(user, token);
    navigate('/');
  } catch (error) {
    showToast(error.message);
  }
};
```

**圈子模块**
```typescript
// CircleSquare.tsx
const loadCircles = async () => {
  circleStore.setLoading(true);
  try {
    const circles = await circleApi.getCircleList(filter);
    circleStore.setCircles(circles);
  } catch (error) {
    showToast('加载圈子失败');
  } finally {
    circleStore.setLoading(false);
  }
};
```

**帖子模块**
```typescript
// PostSection.tsx
const handleCreatePost = async (data: CreatePostData) => {
  try {
    const { data: newPost } = await postApi.createPost(data);
    postStore.addPost(newPost);
    showToast('发布成功');
  } catch (error) {
    showToast('发布失败');
  }
};
```

**消息模块**
```typescript
// DirectMessage.tsx
const handleSendMessage = async (content: string) => {
  try {
    const message = await messageApi.sendMessage({
      receiverId: currentContact.id,
      content
    });
    notificationStore.addPrivateMessage(currentContact.id, message);
  } catch (error) {
    showToast('发送失败');
  }
};
```

---

## 6. 状态管理架构

### 6.1 Store架构图

```mermaid
graph LR
    subgraph "Zustand Stores"
        AS[authStore]
        CS[circleStore]
        PS[postStore]
        NS[notificationStore]
        ChS[chatStore]
        US[userStore]
    end

    subgraph "持久化存储"
        LS[localStorage]
    end

    AS -->|persist| LS
    AS -->|user, token| CS
    AS -->|userId| PS
    AS -->|userId| NS
    
    CS -->|currentCircle| PS
    PS -->|posts| NS
    NS -->|notifications| AS

    style AS fill:#bbdefb
    style CS fill:#c8e6c9
    style PS fill:#fff9c4
    style NS fill:#f8bbd9
    style ChS fill:#e1bee7
    style US fill:#ffccbc
```

### 6.2 Store状态定义

| Store | 状态 | 类型 | 说明 |
|-------|------|------|------|
| authStore | user | User \| null | 当前登录用户 |
| authStore | token | string \| null | 认证令牌 |
| authStore | isAuthenticated | boolean | 认证状态 |
| circleStore | circles | Circle[] | 圈子列表 |
| circleStore | currentCircle | Circle \| null | 当前圈子 |
| circleStore | circleStats | CircleStats \| null | 圈子统计 |
| postStore | posts | Post[] | 帖子列表 |
| postStore | currentPost | Post \| null | 当前帖子 |
| postStore | loading | boolean | 加载状态 |
| notificationStore | notifications | Notification[] | 通知列表 |
| notificationStore | contacts | Contact[] | 联系人列表 |
| notificationStore | privateMessages | Record<string, PrivateMessage[]> | 私信记录 |
| notificationStore | unreadCount | number | 未读数量 |
| chatStore | messages | Record<string, ChatMessage[]> | 聊天消息 |
| chatStore | currentSectionId | string \| null | 当前聊天区ID |
| userStore | currentUser | User \| null | 当前查看用户 |
| userStore | userCardData | UserBriefInfo \| null | 用户卡片数据 |

---

## 7. 数据一致性保证

### 7.1 数据同步策略

| 场景 | 策略 | 实现方式 |
|------|------|----------|
| 页面加载 | 懒加载 | 进入页面时请求数据 |
| 数据更新 | 立即更新 | API成功后立即更新Store |
| 跨模块同步 | 事件驱动 | 通过Store方法触发更新 |
| 离线数据 | 本地持久化 | localStorage存储关键数据 |

### 7.2 数据校验规则

| 数据类型 | 校验规则 | 校验时机 |
|----------|----------|----------|
| 用户输入 | 前端表单验证 | 提交前 |
| API请求 | 参数类型检查 | API方法内 |
| API响应 | 响应结构验证 | 响应拦截器 |
| Store更新 | 类型安全检查 | TypeScript编译时 |

---

## 8. 错误处理机制

### 8.1 错误类型定义

| 错误类型 | 错误码 | 处理方式 |
|----------|--------|----------|
| 认证错误 | 401 | 清除状态，跳转登录 |
| 权限错误 | 403 | 提示无权限 |
| 资源不存在 | 404 | 提示资源不存在 |
| 服务器错误 | 500 | 提示服务器异常 |
| 网络错误 | - | 提示网络异常 |
| 业务错误 | - | 显示具体错误信息 |

### 8.2 错误处理流程

```mermaid
flowchart TD
    A[API调用] --> B{请求结果}
    B -->|成功| C[正常处理]
    B -->|失败| D{错误类型}
    D -->|401| E[清除认证状态]
    E --> F[跳转登录页]
    D -->|网络错误| G[显示网络错误提示]
    D -->|业务错误| H[显示业务错误提示]
    D -->|其他错误| I[显示通用错误提示]
    G --> J[用户重试]
    H --> J
    I --> J
```

---

## 9. 附录

### 9.1 文件路径索引

| 模块 | 类型定义 | API | Store |
|------|----------|-----|-------|
| 用户 | [types/user.ts](../types/user.ts) | [api/user.ts](../api/user.ts) | [store/userStore.ts](../store/userStore.ts) |
| 认证 | [types/user.ts](../types/user.ts) | [api/auth.ts](../api/auth.ts) | [store/authStore.ts](../store/authStore.ts) |
| 圈子 | [types/circle.ts](../types/circle.ts) | [api/circle.ts](../api/circle.ts) | [store/circleStore.ts](../store/circleStore.ts) |
| 帖子 | [types/post.ts](../types/post.ts) | [api/post.ts](../api/post.ts) | [store/postStore.ts](../store/postStore.ts) |
| 消息 | [types/message.ts](../types/message.ts) | [api/message.ts](../api/message.ts) | [store/notificationStore.ts](../store/notificationStore.ts) |
| 聊天 | [types/chat.ts](../types/chat.ts) | [api/chat.ts](../api/chat.ts) | [store/chatStore.ts](../store/chatStore.ts) |

### 9.2 相关文档

- [架构和设计文档](../../docs/架构和设计文档.md)
- [API集成系统规范](../../.trae/specs/api-integration-system/spec.md)
- [Mock数据重构规范](../../.trae/specs/mock-data-refactor/spec.md)

---

*文档版本: 1.0*
*最后更新: 2026-03-22*
