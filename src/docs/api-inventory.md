# API 接口清单文档

> 本文档包含所有9个模块的API接口详细信息
> 
> 基础路径: `/api/v1`
> 
> 认证方式: Bearer Token (Authorization: Bearer {token})

---

## 目录

1. [认证模块 (authApi)](#1-认证模块-authapi)
2. [用户模块 (userApi)](#2-用户模块-userapi)
3. [圈子模块 (circleApi)](#3-圈子模块-circleapi)
4. [帖子模块 (postApi)](#4-帖子模块-postapi)
5. [聊天模块 (chatApi)](#5-聊天模块-chatapi)
6. [私信模块 (messageApi)](#6-私信模块-messageapi)
7. [通知模块 (notificationApi)](#7-通知模块-notificationapi)
8. [管理模块 (adminApi)](#8-管理模块-adminapi)
9. [上传模块 (uploadApi)](#9-上传模块-uploadapi)

---

## 1. 认证模块 (authApi)

### 1.1 用户登录

| 属性 | 值 |
|------|-----|
| 接口名称 | login |
| 请求方法 | POST |
| URL路径 | /auth/login |
| 认证方式 | 公开 |
| 所属模块 | 认证模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| account | string | 否 | - | 账号（与email二选一） |
| email | string | 否 | 邮箱格式 | 邮箱（与account二选一） |
| password | string | 是 | 最少6位 | 密码 |

**响应结构:**

```typescript
interface AuthResponse {
  user: User;
  token: string;
}

interface User {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  email: string;
  createdAt: string;
}
```

---

### 1.2 用户注册

| 属性 | 值 |
|------|-----|
| 接口名称 | register |
| 请求方法 | POST |
| URL路径 | /auth/register |
| 认证方式 | 公开 |
| 所属模块 | 认证模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| username | string | 是 | 非空 | 用户名 |
| email | string | 是 | 邮箱格式 | 邮箱地址 |
| password | string | 是 | 最少6位 | 密码 |

**响应结构:**

```typescript
interface AuthResponse {
  user: User;
  token: string;
}
```

---

### 1.3 用户登出

| 属性 | 值 |
|------|-----|
| 接口名称 | logout |
| 请求方法 | POST |
| URL路径 | /auth/logout |
| 认证方式 | 需要登录 |
| 所属模块 | 认证模块 |

**请求参数:** 无

**响应结构:**

```typescript
void
```

---

### 1.4 获取当前用户

| 属性 | 值 |
|------|-----|
| 接口名称 | getCurrentUser |
| 请求方法 | GET |
| URL路径 | /auth/me |
| 认证方式 | 需要登录 |
| 所属模块 | 认证模块 |

**请求参数:** 无

**响应结构:**

```typescript
interface User {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  email: string;
  createdAt: string;
}
```

---

## 2. 用户模块 (userApi)

### 2.1 获取用户资料

| 属性 | 值 |
|------|-----|
| 接口名称 | getUserProfile |
| 请求方法 | GET |
| URL路径 | /user/profile |
| 认证方式 | 需要登录 |
| 所属模块 | 用户模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 否 | - | 用户ID（可选，不传则获取当前用户） |

**响应结构:**

```typescript
interface User {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  email: string;
  createdAt: string;
}
```

---

### 2.2 更新用户资料

| 属性 | 值 |
|------|-----|
| 接口名称 | updateUserProfile |
| 请求方法 | PUT |
| URL路径 | /user/profile |
| 认证方式 | 需要登录 |
| 所属模块 | 用户模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| username | string | 否 | 非空 | 用户名 |
| bio | string | 否 | 最大200字 | 个人简介 |
| email | string | 否 | 邮箱格式 | 邮箱地址 |
| password | string | 否 | 最少6位 | 新密码 |
| avatar | string | 否 | URL格式 | 头像URL |
| tag | string | 否 | 最大20字 | 用户标签 |

**响应结构:**

```typescript
interface User {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  email: string;
  createdAt: string;
}
```

---

### 2.3 获取用户简要信息

| 属性 | 值 |
|------|-----|
| 接口名称 | getUserBriefInfo |
| 请求方法 | GET |
| URL路径 | /user/brief/:userId |
| 认证方式 | 需要登录 |
| 所属模块 | 用户模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 是 | 非空 | 用户ID（路径参数） |

**响应结构:**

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

### 2.4 获取我创建的圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | getMyCreatedCircles |
| 请求方法 | GET |
| URL路径 | /user/circles/created |
| 认证方式 | 需要登录 |
| 所属模块 | 用户模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 否 | - | 用户ID（可选） |

**响应结构:**

```typescript
interface CircleMember {
  id: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  role: 'owner' | 'admin' | 'member';
  contribution: number;
  joinedAt: string;
}
```

---

### 2.5 获取我加入的圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | getMyJoinedCircles |
| 请求方法 | GET |
| URL路径 | /user/circles/joined |
| 认证方式 | 需要登录 |
| 所属模块 | 用户模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 否 | - | 用户ID（可选） |

**响应结构:**

```typescript
interface CircleMemberWithCircleId extends CircleMember {
  circleId: string;
  circleName: string;
  circleAvatar: string;
}
```

---

## 3. 圈子模块 (circleApi)

### 3.1 获取圈子列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getCircleList |
| 请求方法 | GET |
| URL路径 | /circles |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| type | string | 否 | 枚举值 | 圈子类型 |
| tags | string[] | 否 | - | 标签筛选 |
| keyword | string | 否 | - | 搜索关键词 |

**响应结构:**

```typescript
interface Circle {
  id: string;
  name: string;
  avatar: string;
  description: string;
  type: 'normal' | 'emotion' | 'help' | 'recruit';
  memberCount: number;
  postCount: number;
  tags: string[];
  postSections: PostSection[];
  chatSections: ChatSection[];
  createdAt: string;
  ownerId: string;
}
```

---

### 3.2 获取圈子详情

| 属性 | 值 |
|------|-----|
| 接口名称 | getCircleDetail |
| 请求方法 | GET |
| URL路径 | /circles/:circleId |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface Circle {
  id: string;
  name: string;
  avatar: string;
  description: string;
  type: 'normal' | 'emotion' | 'help' | 'recruit';
  memberCount: number;
  postCount: number;
  tags: string[];
  postSections: PostSection[];
  chatSections: ChatSection[];
  createdAt: string;
  ownerId: string;
}
```

---

### 3.3 获取圈子统计数据

| 属性 | 值 |
|------|-----|
| 接口名称 | getCircleStats |
| 请求方法 | GET |
| URL路径 | /circles/:circleId/stats |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface CircleStats {
  totalMembers: number;
  totalPosts: number;
  totalComments: number;
  activeMembers: number;
  weeklyPosts: number;
  weeklyComments: number;
}
```

---

### 3.4 加入圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | joinCircle |
| 请求方法 | POST |
| URL路径 | /circles/:circleId/join |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 3.5 退出圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | leaveCircle |
| 请求方法 | POST |
| URL路径 | /circles/:circleId/leave |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 3.6 创建圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | createCircle |
| 请求方法 | POST |
| URL路径 | /circles |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| name | string | 是 | 非空，最大50字 | 圈子名称 |
| avatar | string | 否 | URL格式 | 圈子头像 |
| description | string | 否 | 最大500字 | 圈子描述 |
| type | string | 是 | 枚举: normal/emotion/help/recruit | 圈子类型 |
| tags | string[] | 否 | 最多5个标签 | 圈子标签 |
| postSections | PostSection[] | 否 | - | 帖子分区配置 |
| chatSections | ChatSection[] | 否 | - | 聊天分区配置 |

**响应结构:**

```typescript
interface Circle {
  id: string;
  name: string;
  avatar: string;
  description: string;
  type: string;
  memberCount: number;
  postCount: number;
  tags: string[];
  postSections: PostSection[];
  chatSections: ChatSection[];
  createdAt: string;
  ownerId: string;
}
```

---

### 3.7 获取圈子公告

| 属性 | 值 |
|------|-----|
| 接口名称 | getAnnouncements |
| 请求方法 | GET |
| URL路径 | /circles/:circleId/announcements |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface Announcement {
  id: string;
  circleId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}
```

---

### 3.8 获取圈子成员

| 属性 | 值 |
|------|-----|
| 接口名称 | getCircleMembers |
| 请求方法 | GET |
| URL路径 | /circles/:circleId/members |
| 认证方式 | 需要登录 |
| 所属模块 | 圈子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface CircleMemberWithCircleId {
  id: string;
  userId: string;
  circleId: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  role: 'owner' | 'admin' | 'member';
  contribution: number;
  joinedAt: string;
}
```

---

## 4. 帖子模块 (postApi)

### 4.1 获取帖子列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getPosts |
| 请求方法 | GET |
| URL路径 | /posts |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID |
| sectionId | string | 否 | - | 分区ID |
| type | string | 否 | 枚举: normal/anonymous/help/recruit | 帖子类型 |

**响应结构:**

```typescript
interface Post {
  id: string;
  circleId: string;
  sectionId: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  images: string[];
  tags: string[];
  likes: number;
  dislikes: number;
  hugs: number;
  comments: Comment[];
  isPinned: boolean;
  createdAt: string;
  bestReplyId?: string;
  applications?: Application[];
}
```

---

### 4.2 根据圈子ID获取帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | getPostsByCircleId |
| 请求方法 | GET |
| URL路径 | /circles/:circleId/posts |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
Post[]
```

---

### 4.3 获取帖子详情

| 属性 | 值 |
|------|-----|
| 接口名称 | getPostDetail |
| 请求方法 | GET |
| URL路径 | /posts/:postId |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.4 创建帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | createPost |
| 请求方法 | POST |
| URL路径 | /posts |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID |
| sectionId | string | 是 | 非空 | 分区ID |
| type | string | 是 | 枚举: normal/anonymous/help/recruit | 帖子类型 |
| content | string | 是 | 非空，最大10000字 | 帖子内容 |
| images | string[] | 否 | 最多9张 | 图片URL数组 |
| tags | string[] | 否 | 最多5个 | 标签数组 |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.5 点赞帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | likePost |
| 请求方法 | POST |
| URL路径 | /posts/:postId/like |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.6 拉踩帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | dislikePost |
| 请求方法 | POST |
| URL路径 | /posts/:postId/dislike |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.7 抱抱帖子（情感圈）

| 属性 | 值 |
|------|-----|
| 接口名称 | hugPost |
| 请求方法 | POST |
| URL路径 | /posts/:postId/hug |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.8 评论帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | commentPost |
| 请求方法 | POST |
| URL路径 | /posts/:postId/comments |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |
| content | string | 是 | 非空，最大1000字 | 评论内容 |
| parentId | string | 否 | - | 父评论ID（回复评论时） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Comment
```

---

### 4.9 删除评论

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteComment |
| 请求方法 | DELETE |
| URL路径 | /posts/:postId/comments/:commentId |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |
| commentId | string | 是 | 非空 | 评论ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: { success: true }
```

---

### 4.10 点赞评论

| 属性 | 值 |
|------|-----|
| 接口名称 | likeComment |
| 请求方法 | POST |
| URL路径 | /posts/:postId/comments/:commentId/like |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |
| commentId | string | 是 | 非空 | 评论ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Comment
```

---

### 4.11 标记最佳回复

| 属性 | 值 |
|------|-----|
| 接口名称 | markBestReply |
| 请求方法 | POST |
| URL路径 | /posts/:postId/best-reply |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |
| replyId | string | 是 | 非空 | 回复ID |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.12 投递申请（招募帖）

| 属性 | 值 |
|------|-----|
| 接口名称 | submitApplication |
| 请求方法 | POST |
| URL路径 | /posts/:postId/apply |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |
| message | string | 是 | 非空，最大500字 | 申请留言 |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Application
```

---

### 4.13 置顶帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | pinPost |
| 请求方法 | POST |
| URL路径 | /posts/:postId/pin |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post
```

---

### 4.14 删除帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | deletePost |
| 请求方法 | DELETE |
| URL路径 | /posts/:postId |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: { success: true }
```

---

### 4.15 获取我的帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | getMyPosts |
| 请求方法 | GET |
| URL路径 | /posts/my |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID |

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post[]
```

---

### 4.16 获取热门帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | getHotPosts |
| 请求方法 | GET |
| URL路径 | /posts/hot |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:** 无

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post[]
```

---

### 4.17 获取实时帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | getRealtimePosts |
| 请求方法 | GET |
| URL路径 | /posts/realtime |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:** 无

**响应结构:**

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
// data: Post[]
```

---

### 4.18 分页获取帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | getPostsPaginated |
| 请求方法 | GET |
| URL路径 | /posts/paginated |
| 认证方式 | 需要登录 |
| 所属模块 | 帖子模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID |
| page | number | 否 | 默认1，最小1 | 页码 |
| pageSize | number | 否 | 默认10，最小1，最大50 | 每页数量 |

**响应结构:**

```typescript
interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
```

---

## 5. 聊天模块 (chatApi)

### 5.1 获取聊天分区列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getChatSections |
| 请求方法 | GET |
| URL路径 | /circles/:circleId/chat-sections |
| 认证方式 | 需要登录 |
| 所属模块 | 聊天模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface ChatSection {
  id: string;
  name: string;
  type: 'public' | 'private';
}
```

---

### 5.2 获取聊天历史

| 属性 | 值 |
|------|-----|
| 接口名称 | getChatHistory |
| 请求方法 | GET |
| URL路径 | /chat/:sectionId/history |
| 认证方式 | 需要登录 |
| 所属模块 | 聊天模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| sectionId | string | 是 | 非空 | 分区ID（路径参数） |

**响应结构:**

```typescript
interface ChatMessage {
  id: string;
  sectionId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: 'text' | 'image';
  createdAt: string;
}
```

---

### 5.3 发送消息

| 属性 | 值 |
|------|-----|
| 接口名称 | sendMessage |
| 请求方法 | POST |
| URL路径 | /chat/:sectionId/messages |
| 认证方式 | 需要登录 |
| 所属模块 | 聊天模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| sectionId | string | 是 | 非空 | 分区ID（路径参数） |
| content | string | 是 | 非空 | 消息内容 |
| type | string | 否 | 枚举: text/image，默认text | 消息类型 |

**响应结构:**

```typescript
interface ChatMessage {
  id: string;
  sectionId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  type: 'text' | 'image';
  createdAt: string;
}
```

---

## 6. 私信模块 (messageApi)

### 6.1 获取联系人列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getContacts |
| 请求方法 | GET |
| URL路径 | /messages/contacts |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:** 无

**响应结构:**

```typescript
interface Contact {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  tag: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
}
```

---

### 6.2 获取聊天历史

| 属性 | 值 |
|------|-----|
| 接口名称 | getChatHistory |
| 请求方法 | GET |
| URL路径 | /messages/history/:userId |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 是 | 非空 | 对方用户ID（路径参数） |
| currentUserId | string | 否 | - | 当前用户ID |

**响应结构:**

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

---

### 6.3 获取消息列表（分页）

| 属性 | 值 |
|------|-----|
| 接口名称 | getMessages |
| 请求方法 | GET |
| URL路径 | /messages/:contactId |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| contactId | string | 是 | 非空 | 联系人ID（路径参数） |
| page | number | 否 | 默认1 | 页码 |

**响应结构:**

```typescript
interface MessagesResponse {
  list: PrivateMessage[];
  hasMore: boolean;
}
```

---

### 6.4 发送私信

| 属性 | 值 |
|------|-----|
| 接口名称 | sendMessage |
| 请求方法 | POST |
| URL路径 | /messages |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| receiverId | string | 是 | 非空 | 接收者ID |
| content | string | 是 | 非空，最大1000字 | 消息内容 |

**响应结构:**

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

---

### 6.5 标记消息已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markMessagesAsRead |
| 请求方法 | POST |
| URL路径 | /messages/read/:userId |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| userId | string | 是 | 非空 | 对方用户ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 6.6 标记所有消息已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markAllAsRead |
| 请求方法 | POST |
| URL路径 | /messages/read-all |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:** 无

**响应结构:**

```typescript
void
```

---

### 6.7 获取通知列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getNotifications |
| 请求方法 | GET |
| URL路径 | /messages/notifications |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| type | string | 否 | - | 通知类型 |

**响应结构:**

```typescript
interface Notification {
  id: string;
  type: 'like' | 'comment' | 'post' | 'hug' | 'circle' | 'application' | 'system';
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any>;
}
```

---

### 6.8 标记通知已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markNotificationAsRead |
| 请求方法 | POST |
| URL路径 | /messages/notifications/:id/read |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 通知ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 6.9 标记所有通知已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markAllNotificationsAsRead |
| 请求方法 | POST |
| URL路径 | /messages/notifications/read-all |
| 认证方式 | 需要登录 |
| 所属模块 | 私信模块 |

**请求参数:** 无

**响应结构:**

```typescript
void
```

---

## 7. 通知模块 (notificationApi)

### 7.1 获取通知列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getNotifications |
| 请求方法 | GET |
| URL路径 | /notifications |
| 认证方式 | 需要登录 |
| 所属模块 | 通知模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| type | string | 否 | 枚举: all/post/circle/system，默认all | 通知类型 |
| page | number | 否 | 默认1，最小1 | 页码 |
| pageSize | number | 否 | 默认20，最小1，最大50 | 每页数量 |

**响应结构:**

```typescript
interface NotificationsResponse {
  list: Notification[];
  total: number;
}

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'post' | 'hug' | 'circle' | 'application' | 'system';
  title: string;
  content: string;
  isRead: boolean;
  createdAt: string;
  data?: Record<string, any>;
}
```

---

### 7.2 标记通知已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markAsRead |
| 请求方法 | POST |
| URL路径 | /notifications/:notificationId/read |
| 认证方式 | 需要登录 |
| 所属模块 | 通知模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| notificationId | string | 是 | 非空 | 通知ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 7.3 标记所有通知已读

| 属性 | 值 |
|------|-----|
| 接口名称 | markAllAsRead |
| 请求方法 | POST |
| URL路径 | /notifications/read-all |
| 认证方式 | 需要登录 |
| 所属模块 | 通知模块 |

**请求参数:** 无

**响应结构:**

```typescript
void
```

---

### 7.4 删除通知

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteNotification |
| 请求方法 | DELETE |
| URL路径 | /notifications/:notificationId |
| 认证方式 | 需要登录 |
| 所属模块 | 通知模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| notificationId | string | 是 | 非空 | 通知ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 7.5 获取未读通知数量

| 属性 | 值 |
|------|-----|
| 接口名称 | getUnreadCount |
| 请求方法 | GET |
| URL路径 | /notifications/unread-count |
| 认证方式 | 需要登录 |
| 所属模块 | 通知模块 |

**请求参数:** 无

**响应结构:**

```typescript
number
```

---

## 8. 管理模块 (adminApi)

### 8.1 获取圈子统计数据

| 属性 | 值 |
|------|-----|
| 接口名称 | getCircleStats |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/stats |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface CircleStats {
  totalMembers: number;
  totalPosts: number;
  totalComments: number;
  activeMembers: number;
  weeklyPosts: number;
  weeklyComments: number;
}
```

---

### 8.2 获取成员列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getMemberList |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/members |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface CircleMemberWithCircleId {
  id: string;
  userId: string;
  circleId: string;
  username: string;
  avatar: string;
  tag: string;
  bio: string;
  role: 'owner' | 'admin' | 'member';
  contribution: number;
  joinedAt: string;
}
```

---

### 8.3 踢出成员

| 属性 | 值 |
|------|-----|
| 接口名称 | removeMember |
| 请求方法 | DELETE |
| URL路径 | /admin/circles/:circleId/members/:userId |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |
| userId | string | 是 | 非空 | 用户ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.4 获取所有帖子（管理用）

| 属性 | 值 |
|------|-----|
| 接口名称 | getAllPosts |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/posts |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
Post[]
```

---

### 8.5 置顶帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | pinPost |
| 请求方法 | POST |
| URL路径 | /admin/posts/:postId/pin |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.6 删除帖子

| 属性 | 值 |
|------|-----|
| 接口名称 | deletePost |
| 请求方法 | DELETE |
| URL路径 | /admin/posts/:postId |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| postId | string | 是 | 非空 | 帖子ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.7 删除圈子

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteCircle |
| 请求方法 | DELETE |
| URL路径 | /admin/circles/:circleId |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.8 获取公告列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getAnnouncements |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/announcements |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface Announcement {
  id: string;
  circleId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}
```

---

### 8.9 发布公告

| 属性 | 值 |
|------|-----|
| 接口名称 | createAnnouncement |
| 请求方法 | POST |
| URL路径 | /admin/circles/:circleId/announcements |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |
| title | string | 是 | 非空，最大100字 | 公告标题 |
| content | string | 是 | 非空，最大5000字 | 公告内容 |
| isPinned | boolean | 否 | 默认false | 是否置顶 |

**响应结构:**

```typescript
interface Announcement {
  id: string;
  circleId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}
```

---

### 8.10 更新公告

| 属性 | 值 |
|------|-----|
| 接口名称 | updateAnnouncement |
| 请求方法 | PUT |
| URL路径 | /admin/announcements/:id |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 公告ID（路径参数） |
| title | string | 否 | 非空，最大100字 | 公告标题 |
| content | string | 否 | 非空，最大5000字 | 公告内容 |
| isPinned | boolean | 否 | - | 是否置顶 |

**响应结构:**

```typescript
interface Announcement {
  id: string;
  circleId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}
```

---

### 8.11 删除公告

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteAnnouncement |
| 请求方法 | DELETE |
| URL路径 | /admin/announcements/:id |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 公告ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.12 置顶/取消置顶公告

| 属性 | 值 |
|------|-----|
| 接口名称 | pinAnnouncement |
| 请求方法 | POST |
| URL路径 | /admin/announcements/:id/pin |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 公告ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.13 获取帖子分区列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getPostSections |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/post-sections |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface PostSection {
  id: string;
  name: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
}
```

---

### 8.14 获取聊天分区列表

| 属性 | 值 |
|------|-----|
| 接口名称 | getChatSections |
| 请求方法 | GET |
| URL路径 | /admin/circles/:circleId/chat-sections |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |

**响应结构:**

```typescript
interface ChatSection {
  id: string;
  name: string;
  type: 'public' | 'private';
}
```

---

### 8.15 创建帖子分区

| 属性 | 值 |
|------|-----|
| 接口名称 | createPostSection |
| 请求方法 | POST |
| URL路径 | /admin/circles/:circleId/post-sections |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |
| name | string | 是 | 非空，最大50字 | 分区名称 |
| type | string | 是 | 枚举: normal/anonymous/help/recruit | 分区类型 |

**响应结构:**

```typescript
interface PostSection {
  id: string;
  name: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
}
```

---

### 8.16 创建聊天分区

| 属性 | 值 |
|------|-----|
| 接口名称 | createChatSection |
| 请求方法 | POST |
| URL路径 | /admin/circles/:circleId/chat-sections |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |
| name | string | 是 | 非空，最大50字 | 分区名称 |
| type | string | 是 | 枚举: public/private | 分区类型 |

**响应结构:**

```typescript
interface ChatSection {
  id: string;
  name: string;
  type: 'public' | 'private';
}
```

---

### 8.17 删除帖子分区

| 属性 | 值 |
|------|-----|
| 接口名称 | deletePostSection |
| 请求方法 | DELETE |
| URL路径 | /admin/post-sections/:sectionId |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| sectionId | string | 是 | 非空 | 分区ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.18 删除聊天分区

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteChatSection |
| 请求方法 | DELETE |
| URL路径 | /admin/chat-sections/:sectionId |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| sectionId | string | 是 | 非空 | 分区ID（路径参数） |

**响应结构:**

```typescript
void
```

---

### 8.19 创建分区（通用）

| 属性 | 值 |
|------|-----|
| 接口名称 | createSection |
| 请求方法 | POST |
| URL路径 | /admin/circles/:circleId/sections |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | 非空 | 圈子ID（路径参数） |
| name | string | 是 | 非空，最大50字 | 分区名称 |
| type | string | 是 | 枚举值 | 分区类型 |
| category | string | 是 | 枚举: post/chat | 分区类别 |

**响应结构:**

```typescript
interface Section {
  id: string;
  name: string;
  type: string;
}
```

---

### 8.20 更新分区

| 属性 | 值 |
|------|-----|
| 接口名称 | updateSection |
| 请求方法 | PUT |
| URL路径 | /admin/sections/:id |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 分区ID（路径参数） |
| name | string | 否 | 非空，最大50字 | 分区名称 |
| type | string | 否 | 枚举值 | 分区类型 |
| category | string | 否 | 枚举: post/chat | 分区类别 |

**响应结构:**

```typescript
interface Section {
  id: string;
  name: string;
  type: string;
}
```

---

### 8.21 删除分区（通用）

| 属性 | 值 |
|------|-----|
| 接口名称 | deleteSection |
| 请求方法 | DELETE |
| URL路径 | /admin/sections/:id |
| 认证方式 | 需要登录（管理员权限） |
| 所属模块 | 管理模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| id | string | 是 | 非空 | 分区ID（路径参数） |

**响应结构:**

```typescript
void
```

---

## 9. 上传模块 (uploadApi)

### 9.1 上传单张图片

| 属性 | 值 |
|------|-----|
| 接口名称 | uploadImage |
| 请求方法 | POST |
| URL路径 | /upload/image |
| 认证方式 | 需要登录 |
| 所属模块 | 上传模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| file | File | 是 | 图片格式: jpg/png/gif/webp，最大10MB | 图片文件 |

**响应结构:**

```typescript
interface UploadResponse {
  url: string;
  filename: string;
  size: number;
}
```

---

### 9.2 上传头像

| 属性 | 值 |
|------|-----|
| 接口名称 | uploadAvatar |
| 请求方法 | POST |
| URL路径 | /upload/avatar |
| 认证方式 | 需要登录 |
| 所属模块 | 上传模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| file | File | 是 | 图片格式: jpg/png，最大5MB，建议正方形 | 头像文件 |

**响应结构:**

```typescript
interface UploadResponse {
  url: string;
  filename: string;
  size: number;
}
```

---

### 9.3 批量上传图片

| 属性 | 值 |
|------|-----|
| 接口名称 | uploadImages |
| 请求方法 | POST |
| URL路径 | /upload/images |
| 认证方式 | 需要登录 |
| 所属模块 | 上传模块 |

**请求参数:**

| 参数名 | 类型 | 必填 | 验证规则 | 说明 |
|--------|------|------|----------|------|
| files | File[] | 是 | 图片格式: jpg/png/gif/webp，每个最大10MB，最多9张 | 图片文件数组 |

**响应结构:**

```typescript
interface UploadResponse {
  url: string;
  filename: string;
  size: number;
}
// 返回 UploadResponse[]
```

---

## 附录

### A. 通用响应格式

#### 成功响应

```typescript
interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
}
```

#### 分页响应

```typescript
interface PaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}
```

#### 错误响应

```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: number;
    message: string;
  };
}
```

### B. HTTP状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 201 | 资源创建成功 |
| 400 | 请求参数错误 |
| 401 | 未授权（未登录或token过期） |
| 403 | 禁止访问（权限不足） |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### C. 认证方式

所有需要认证的接口都需要在请求头中携带Bearer Token：

```
Authorization: Bearer {token}
```

Token在用户登录成功后获取，存储在客户端本地存储中。

### D. 接口统计

| 模块 | 接口数量 |
|------|----------|
| 认证模块 (authApi) | 4 |
| 用户模块 (userApi) | 5 |
| 圈子模块 (circleApi) | 8 |
| 帖子模块 (postApi) | 18 |
| 聊天模块 (chatApi) | 3 |
| 私信模块 (messageApi) | 9 |
| 通知模块 (notificationApi) | 5 |
| 管理模块 (adminApi) | 21 |
| 上传模块 (uploadApi) | 3 |
| **总计** | **76** |

---

> 文档版本: 1.0.0
> 
> 最后更新: 2026-03-22
