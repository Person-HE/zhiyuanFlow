# 知源后端 API 文档

> 版本：v3.0.0  
> 更新日期：2026-04-07  
> 状态：与前端页面功能对齐

---

## 文档说明

本文档描述知源社区平台的所有后端 API 接口，**完全对齐前端页面功能需求**。

### 重要约定

1. **枚举类型**：所有枚举字段在 JSON 中以 `string` 类型传输，与前端 TypeScript 类型保持一致
2. **ID 传输**：所有 ID 字段（bigint）在 JSON 中以 `string` 类型传输，防止前端精度丢失
3. **时间格式**：统一使用 ISO 8601 格式，如 `2026-04-07T13:00:00Z`
4. **认证方式**：除标注"无需认证"的接口外，所有接口需在请求头中携带 JWT Token：
   ```
   Authorization: Bearer <token>
   ```

### 通用响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1711084800000,
  "requestId": "req-abc-001"
}
```

### 通用分页响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "list": [],
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "total": 100,
      "totalPages": 5
    }
  }
}
```

---

## 目录

1. [认证模块](#1-认证模块)
2. [用户模块](#2-用户模块)
3. [圈子模块](#3-圈子模块)
4. [分区模块](#4-分区模块)
5. [帖子模块](#5-帖子模块)
6. [聊天模块](#6-聊天模块)
7. [私信模块](#7-私信模块)
8. [通知模块](#8-通知模块)
9. [公告模块](#9-公告模块)
10. [上传模块](#10-上传模块)
11. [管理模块](#11-管理模块)

---

## 1. 认证模块

### 1.1 用户登录

- **接口**：`POST /api/v1/auth/login`
- **认证**：无需认证
- **请求体**：

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

- **响应**：

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "user": {
      "id": "1",
      "username": "张三",
      "email": "user@example.com",
      "status": "normal",
      "avatar": "https://example.com/avatar.jpg",
      "tag": "Java开发者",
      "bio": "热爱编程",
      "createdAt": "2026-01-01T00:00:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 7200
  }
}
```

### 1.2 用户注册

- **接口**：`POST /api/v1/auth/register`
- **认证**：无需认证
- **请求体**：

```json
{
  "username": "张三",
  "email": "user@example.com",
  "password": "123456",
  "confirmPassword": "123456"
}
```

- **响应**：同登录接口

### 1.3 用户登出

- **接口**：`POST /api/v1/auth/logout`
- **响应**：`NoData`

### 1.4 获取当前用户信息

- **接口**：`GET /api/v1/auth/me`
- **响应**：`UserVO`

---

## 2. 用户模块

### 2.1 获取用户详细信息

- **接口**：`GET /api/v1/user/{userId}`
- **认证**：无需认证
- **响应**：`UserVO`

### 2.2 获取用户简要信息

- **接口**：`GET /api/v1/user/{userId}/brief`
- **认证**：无需认证
- **响应**：

```json
{
  "id": "1",
  "username": "张三",
  "avatar": "https://example.com/avatar.jpg",
  "tag": "Java开发者",
  "bio": "热爱编程",
  "memberships": [
    {
      "circleId": "1",
      "circleName": "Java技术圈",
      "circleType": "normal",
      "role": "owner",
      "contribution": 100
    }
  ]
}
```

### 2.3 更新个人信息

- **接口**：`PUT /api/v1/user/profile`
- **请求体**：

```json
{
  "username": "张三",
  "bio": "个人简介",
  "tag": "标签"
}
```

### 2.4 修改密码

- **接口**：`PUT /api/v1/user/password`
- **请求体**：

```json
{
  "oldPassword": "旧密码",
  "newPassword": "新密码",
  "confirmPassword": "确认新密码"
}
```

- **响应**：

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "success": true,
    "message": "密码修改成功"
  }
}
```

### 2.5 修改邮箱

- **接口**：`PUT /api/v1/user/email`
- **请求体**：

```json
{
  "newEmail": "new@example.com",
  "verifyCode": "123456",
  "password": "当前密码"
}
```

- **响应**：`OperationResultVO`

### 2.6 获取我加入的圈子

- **接口**：`GET /api/v1/user/circles`
- **查询参数**：
  - `role`: `created` | `joined` | `all`（默认 all）
  - `page`: 页码（默认 1）
  - `pageSize`: 每页数量（默认 20）
- **响应**：`PaginatedResponse<MyCircleVO>`

---

## 3. 圈子模块

### 3.1 获取圈子列表

- **接口**：`GET /api/v1/circle/list`
- **认证**：无需认证
- **查询参数**：
  - `type`: `normal` | `emotion` | `team` | `business`
  - `keyword`: 搜索关键词
  - `page`: 页码
  - `pageSize`: 每页数量
- **响应**：`PaginatedResponse<CircleListVO>`

### 3.2 创建圈子（组合型API，事务性保证）

- **接口**：`POST /api/v1/circle`
- **说明**：此为组合型API，用户在前端完成所有信息填写后，点击"完成创建"时一次性提交。后端在单个数据库事务中完成所有创建操作，保证原子性。
- **前端流程**：
  1. 第一步：用户填写圈子基本信息（名称、类型、描述、封面、标签）
  2. 第二步：用户配置分区（添加帖子分区、聊天分区，可删除重添）
  3. 第三步：用户确认所有信息后，点击"完成创建"
  4. 此时才调用此API，一次性提交最终数据
- **请求体**：

```json
{
  "name": "圈子名称",
  "type": "normal",
  "description": "圈子描述",
  "coverImage": "https://example.com/cover.jpg",
  "tags": ["标签1", "标签2"],
  "postSections": [
    { "name": "综合讨论" },
    { "name": "技术交流" }
  ],
  "chatSections": [
    { "name": "聊天室" }
  ]
}
```

- **请求体字段说明**：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 圈子名称，2-100字符 |
| type | string | 是 | 圈子类型：normal/emotion/team/business |
| description | string | 否 | 圈子描述，最多2000字符 |
| coverImage | string | 否 | 封面图片URL |
| tags | string[] | 否 | 标签列表，最多10个 |
| postSections | object[] | 是 | 帖子分区列表，至少1个 |
| chatSections | object[] | 否 | 聊天分区列表，可选 |

- **响应**：`CircleDetailVO`（包含创建成功的圈子信息和分区列表）

- **事务性保证**：
  - 后端在单个数据库事务中执行所有操作
  - 如果任何步骤失败（如分区创建失败），整个事务回滚
  - 不会产生孤立的圈子或分区数据

- **错误响应**：

```json
{
  "code": 400,
  "message": "创建失败：帖子分区名称不能为空",
  "data": null
}
```

### 3.3 获取圈子详情

- **接口**：`GET /api/v1/circle/{circleId}`
- **认证**：无需认证
- **响应**：`CircleDetailVO`

### 3.4 更新圈子信息

- **接口**：`PUT /api/v1/circle/{circleId}`
- **请求体**：`UpdateCircleRequest`

### 3.5 删除圈子

- **接口**：`DELETE /api/v1/circle/{circleId}`
- **权限**：仅圈主

### 3.6 加入圈子

- **接口**：`POST /api/v1/circle/{circleId}/join`

### 3.7 退出圈子

- **接口**：`POST /api/v1/circle/{circleId}/leave`
- **注意**：圈主无法直接退出

### 3.8 获取圈子分享信息

- **接口**：`GET /api/v1/circle/{circleId}/share`
- **认证**：无需认证
- **响应**：`CircleShareVO`

### 3.9 获取圈子成员列表

- **接口**：`GET /api/v1/circle/{circleId}/members`
- **认证**：无需认证
- **响应**：`PaginatedResponse<CircleMemberVO>`

### 3.10 获取圈子分区列表

- **接口**：`GET /api/v1/circle/{circleId}/sections`
- **认证**：无需认证
- **响应**：`SectionListVO`

### 3.11 通过分享码加入圈子

- **接口**：`POST /api/v1/circle/join/{shareCode}`

---

## 4. 分区模块

> **说明**：创建圈子时使用组合型API（3.2）一次性创建所有分区。本模块的API用于圈子创建后的分区管理。

### 4.1 创建分区（管理用）

- **接口**：`POST /api/v1/section`
- **权限**：管理员、圈主
- **说明**：用于圈子创建后新增分区
- **请求体**：

```json
{
  "circleId": "1",
  "name": "分区名称",
  "type": "post"
}
```

### 4.2 删除分区

- **接口**：`DELETE /api/v1/section/{sectionId}`
- **权限**：管理员、圈主

---

## 5. 帖子模块

### 5.1 获取热门帖子

- **接口**：`GET /api/v1/post/hot`
- **认证**：无需认证
- **响应**：`PaginatedResponse<PostListVO>`

### 5.2 获取实时帖子

- **接口**：`GET /api/v1/post/realtime`
- **认证**：无需认证
- **响应**：`PaginatedResponse<PostListVO>`

### 5.3 发布帖子

- **接口**：`POST /api/v1/post`
- **请求体**：

```json
{
  "circleId": "1",
  "sectionId": "1",
  "type": "normal",
  "content": "帖子内容",
  "images": ["url1", "url2"],
  "attachments": [],
  "isAnonymous": false
}
```

- **响应**：`PostDetailVO`

### 5.4 获取帖子列表

- **接口**：`GET /api/v1/post/list`
- **认证**：无需认证
- **查询参数**：
  - `circleId`: 圈子 ID（必传）
  - `sectionId`: 分区 ID（可选）
  - `type`: `normal` | `anonymous` | `help` | `recruit`
  - `page`: 页码
  - `pageSize`: 每页数量
- **响应**：`PaginatedResponse<PostListVO>`

### 5.5 获取帖子详情

- **接口**：`GET /api/v1/post/{postId}`
- **认证**：无需认证
- **响应**：`PostDetailVO`

### 5.6 删除帖子

- **接口**：`DELETE /api/v1/post/{postId}`
- **权限**：作者、管理员、圈主

### 5.7 点赞/抱抱帖子

- **接口**：`POST /api/v1/post/{postId}/like`
- **响应**：`InteractionResultVO`

### 5.8 拉踩帖子

- **接口**：`POST /api/v1/post/{postId}/dislike`
- **响应**：`InteractionResultVO`

### 5.9 投递申请（招募帖）

- **接口**：`POST /api/v1/post/{postId}/apply`
- **请求体**：

```json
{
  "message": "申请留言"
}
```

### 5.10 设置最佳回复

- **接口**：`PUT /api/v1/post/{postId}/best-reply`
- **权限**：圈主、管理员
- **请求体**：

```json
{
  "commentId": "评论ID"
}
```

### 5.11 获取评论列表

- **接口**：`GET /api/v1/post/{postId}/comments`
- **认证**：无需认证
- **响应**：`PaginatedResponse<CommentVO>`

### 5.12 发表评论

- **接口**：`POST /api/v1/post/{postId}/comments`
- **请求体**：

```json
{
  "content": "评论内容",
  "parentId": "父评论ID（回复时必传）",
  "replyToId": "被回复用户ID"
}
```

- **响应**：`CommentVO`

### 5.13 点赞评论

- **接口**：`POST /api/v1/post/{postId}/comments/{commentId}/like`

### 5.14 删除评论

- **接口**：`DELETE /api/v1/post/{postId}/comments/{commentId}`
- **权限**：作者、管理员、圈主

---

## 6. 聊天模块

### 6.1 获取聊天消息历史

- **接口**：`GET /api/v1/chat/section/{sectionId}/messages`
- **认证**：无需认证
- **响应**：`PaginatedResponse<ChatMessageVO>`

### 6.2 发送聊天消息

- **接口**：`POST /api/v1/chat/section/{sectionId}/message`
- **请求体**：

```json
{
  "sectionId": "1",
  "content": "消息内容",
  "type": "text",
  "isAnonymous": false
}
```

- **响应**：`ChatMessageVO`

---

## 7. 私信模块

### 7.1 获取联系人列表

- **接口**：`GET /api/v1/message/contacts`
- **响应**：`ContactVO[]`

### 7.2 获取私信聊天记录

- **接口**：`GET /api/v1/message/history/{userId}`
- **响应**：`PaginatedResponse<PrivateMessageVO>`

### 7.3 发送私信

- **接口**：`POST /api/v1/message/send`
- **请求体**：

```json
{
  "receiverId": "2",
  "content": "私信内容",
  "type": "text"
}
```

- **响应**：`PrivateMessageVO`

### 7.4 标记私信已读

- **接口**：`POST /api/v1/message/read/{userId}`

---

## 8. 通知模块

### 8.1 获取通知列表

- **接口**：`GET /api/v1/notification/list`
- **查询参数**：
  - `type`: `post` | `circle` | `system`
    - `post`: 帖子相关（like/comment/hug/post）
    - `circle`: 圈子相关（circle/application）
    - `system`: 系统通知
  - `page`: 页码
  - `pageSize`: 每页数量
- **响应**：`NotificationListVO`

### 8.2 标记通知已读（单条或全部）

- **接口**：`POST /api/v1/notification/read`
- **说明**：支持单条标记或全部标记
- **请求体（单条）**：

```json
{
  "ids": ["notificationId1", "notificationId2"]
}
```

- **请求体（全部）**：

```json
{
  "all": true
}
```

### 8.3 删除通知

- **接口**：`DELETE /api/v1/notification/{notificationId}`

---

## 9. 公告模块

### 9.1 获取公告列表

- **接口**：`GET /api/v1/announcement/list`
- **认证**：无需认证
- **查询参数**：
  - `circleId`: 圈子 ID（不传则获取系统公告）
  - `page`: 页码
  - `pageSize`: 每页数量
- **响应**：`PaginatedResponse<AnnouncementVO>`

### 9.2 获取公告详情

- **接口**：`GET /api/v1/announcement/{announcementId}`
- **认证**：无需认证
- **响应**：`AnnouncementVO`

---

## 10. 上传模块

### 10.1 上传图片

- **接口**：`POST /api/v1/upload/image`
- **Content-Type**: `multipart/form-data`
- **参数**：`file`（支持 jpg, png, gif, webp，最大 5MB）
- **响应**：`UploadVO`

### 10.2 上传头像

- **接口**：`POST /api/v1/upload/avatar`
- **Content-Type**: `multipart/form-data`
- **参数**：`file`（支持 jpg, png，最大 2MB）
- **响应**：`UploadVO`

### 10.3 上传文件

- **接口**：`POST /api/v1/upload/file`
- **Content-Type**: `multipart/form-data`
- **参数**：`file`（最大 50MB）
- **响应**：`UploadVO`

---

## 11. 管理模块

### 11.1 获取圈子统计数据

- **接口**：`GET /api/v1/admin/circle/{circleId}/stats`
- **权限**：管理员、圈主
- **响应**：`CircleStatsVO`

### 11.2 移除圈子成员

- **接口**：`DELETE /api/v1/admin/circle/{circleId}/member/{memberId}`
- **权限**：管理员、圈主

### 11.3 创建圈子公告

- **接口**：`POST /api/v1/admin/circle/{circleId}/announcement`
- **权限**：管理员、圈主
- **请求体**：

```json
{
  "circleId": "1",
  "title": "公告标题",
  "content": "公告内容",
  "priority": 0,
  "isPinned": false
}
```

- **响应**：`AnnouncementVO`

### 11.4 更新公告

- **接口**：`PUT /api/v1/admin/announcement/{announcementId}`
- **权限**：管理员、圈主
- **请求体**：`UpdateAnnouncementRequest`

### 11.5 删除公告

- **接口**：`DELETE /api/v1/admin/announcement/{announcementId}`
- **权限**：管理员、圈主

### 11.6 创建帖子分区（管理用）

- **接口**：`POST /api/v1/admin/circle/{circleId}/post-section`
- **权限**：管理员、圈主
- **说明**：用于圈子创建后新增帖子分区。创建圈子时请使用组合型API（3.2）
- **请求体**：

```json
{
  "name": "分区名称"
}
```

- **响应**：`SectionVO`

### 11.7 创建聊天分区（管理用）

- **接口**：`POST /api/v1/admin/circle/{circleId}/chat-section`
- **权限**：管理员、圈主
- **说明**：用于圈子创建后新增聊天分区。创建圈子时请使用组合型API（3.2）
- **请求体**：

```json
{
  "name": "分区名称"
}
```

- **响应**：`SectionVO`

### 11.8 删除分区

- **接口**：`DELETE /api/v1/admin/section/{sectionId}`
- **权限**：管理员、圈主

---

## 附录 A：枚举类型定义

### CircleType（圈子类型）

| 值 | 说明 |
|----|------|
| `normal` | 普通 |
| `emotion` | 情感 |
| `team` | 组队 |
| `business` | 商业 |

### PostType（帖子类型）

| 值 | 说明 |
|----|------|
| `normal` | 普通 |
| `anonymous` | 匿名 |
| `help` | 求助 |
| `recruit` | 招募 |

### MemberRole（成员角色）

| 值 | 说明 |
|----|------|
| `member` | 普通成员 |
| `admin` | 管理员 |
| `owner` | 圈主 |

### NotificationType（通知类型）

| 值 | 说明 |
|----|------|
| `like` | 点赞 |
| `comment` | 评论 |
| `follow` | 关注 |
| `system` | 系统 |
| `application` | 申请 |
| `post` | 帖子 |
| `hug` | 抱抱 |
| `circle` | 圈子 |

### ApplicationStatus（投递状态）

| 值 | 说明 |
|----|------|
| `pending` | 待审核 |
| `accepted` | 已通过 |
| `rejected` | 已拒绝 |

### SectionType（分区类型）

| 值 | 说明 |
|----|------|
| `post` | 帖子分区 |
| `chat` | 聊天分区 |

### MessageType（消息类型）

| 值 | 说明 |
|----|------|
| `text` | 文本 |
| `image` | 图片 |
| `file` | 文件 |

### UserStatus（用户状态）

| 值 | 说明 |
|----|------|
| `normal` | 正常 |
| `banned` | 禁用 |
| `deleted` | 注销 |

---

## 附录 B：VO 对象定义

### UserVO

```typescript
{
  id: string;
  username: string;
  email: string;
  status: 'normal' | 'banned' | 'deleted';
  avatar: string;
  tag: string;
  bio: string;
  phone?: string;
  createdAt: string;
}
```

### CircleListVO

```typescript
{
  id: string;
  name: string;
  coverImage?: string;
  description?: string;
  type: 'normal' | 'emotion' | 'team' | 'business';
  tags: string[];
  memberCount: number;
  postCount: number;
  createdAt: string;
}
```

### CircleDetailVO

继承 `CircleListVO`，额外包含：

```typescript
{
  ownerId: string;
  ownerName: string;
  owner: UserVO;
  weeklyViews: DailyViewVO[];
  isMember: boolean;
  memberRole?: 'member' | 'admin' | 'owner';
}
```

### DailyViewVO

```typescript
{
  date: string;  // yyyy-MM-dd
  count: number;
}
```

### PostListVO

```typescript
{
  id: string;
  circleId: string;
  sectionId?: string;
  type: 'normal' | 'anonymous' | 'help' | 'recruit';
  authorId?: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  images: string[];
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  isPinned: boolean;
  isHot: boolean;
  isAnonymous: boolean;
  isLiked: boolean;
  isDisliked: boolean;
  createdAt: string;
}
```

### CommentVO

```typescript
{
  id: string;
  postId: string;
  parentId?: string;
  rootId?: string;
  replyToId?: string;
  replyToName?: string;
  level: number;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  likeCount: number;
  dislikeCount: number;
  commentCount: number;
  isBest: boolean;
  isLiked: boolean;
  createdAt: string;
  replies?: CommentVO[];
}
```

### NotificationVO

```typescript
{
  id: string;
  type: 'like' | 'comment' | 'follow' | 'system' | 'application' | 'post' | 'hug' | 'circle';
  title: string;
  content?: string;
  sourceId?: string;
  sourceType?: string;
  isRead: boolean;
  readTime?: string;
  createdAt: string;
}
```

### ApplicationVO

```typescript
{
  id: string;
  postId: string;
  postTitle?: string;
  applicantId: string;
  applicantName: string;
  applicantAvatar: string;
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}
```

---

## 附录 C：变更日志

### v3.0.0 (2026-04-07)

**重大变更**：

1. **枚举类型统一改为字符串**：
   - `CircleType`: `0/1/2/3` → `normal/emotion/team/business`
   - `PostType`: `0/1/2/3` → `normal/anonymous/help/recruit`
   - `MemberRole`: `0/1/2` → `member/admin/owner`
   - `NotificationType`: `0-6` → `like/comment/follow/system/application/post/hug/circle`
   - `ApplicationStatus`: `0/1/2` → `pending/accepted/rejected`
   - `SectionType`: `0/1` → `post/chat`
   - `MessageType`: `0/1/2` → `text/image/file`
   - `UserStatus`: `0/1/2` → `normal/banned/deleted`

2. **分页响应结构调整**：
   - 旧：`{ list, total, pageNum, pageSize, pages }`
   - 新：`{ list, pagination: { page, pageSize, total, totalPages } }`

3. **DailyViewVO 字段名调整**：
   - `views` → `count`

4. **新增 OperationResultVO**：
   - 用于 `changePassword` 和 `changeEmail` 接口响应

5. **API 版本升级**：`1.0.0` → `2.0.0`

### v2.1.0 (之前版本)

- 添加管理模块接口
- 修复 `removeMember` 路径参数
- 添加 `deleteCircle`、`updateAnnouncement`、`getApplications`、`auditApplication`

---

*文档结束*
