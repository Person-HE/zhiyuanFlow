# 前端项目API与数据类型完整分析文档

**生成日期**: 2026-04-03  
**项目名称**: 知源Flow  
**API总数**: 54个  
**数据类型总数**: 23个  

---

## 一、API模块分析

### 1. 认证模块 (auth.ts) - 4个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| login | POST /auth/login | 用户登录 | email, password | user, token, refreshToken, expiresIn |
| register | POST /auth/register | 用户注册 | username, email, password | user, token, refreshToken, expiresIn |
| logout | POST /auth/logout | 用户登出 | 无 | 无 |
| getCurrentUser | GET /auth/me | 获取当前用户 | 无 | user |

---

### 2. 用户模块 (user.ts) - 6个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getUserById | GET /user/{userId} | 获取用户信息 | userId | User |
| getUserBriefInfo | GET /user/{userId}/brief | 获取用户简要信息 | userId | UserBriefInfo |
| updateProfile | PUT /user/profile | 更新个人信息 | username, bio, tag | 无 |
| changePassword | PUT /user/password | 修改密码 | oldPassword, newPassword, confirmPassword | 无 |
| changeEmail | PUT /user/email | 修改邮箱 | newEmail, verifyCode, password | 无 |
| getMyCircles | GET /user/circles | 获取我的圈子 | role | CircleMembership[] |

---

### 3. 圈子模块 (circle.ts) - 9个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getCircles | GET /circle/list | 获取圈子列表 | type, keyword, pageNum, pageSize | Circle[] |
| getCircleById | GET /circle/{circleId} | 获取圈子详情 | circleId | CircleDetail |
| createCircle | POST /circle | 创建圈子 | name, type, description, coverImage | Circle |
| joinCircle | POST /circle/{circleId}/join | 加入圈子 | circleId | 无 |
| leaveCircle | POST /circle/{circleId}/leave | 退出圈子 | circleId | 无 |
| shareCircle | POST /circle/{circleId}/share | 分享圈子 | circleId | ShareResponse |
| getMembers | GET /circle/{circleId}/members | 获取圈子成员 | circleId, role | CircleMember[] |
| getAnnouncements | GET /circle/{circleId}/announcements | 获取圈子公告 | circleId | Announcement[] |
| getCircleStats | GET /circle/{circleId}/stats | 获取圈子统计 | circleId | CircleStats |

---

### 4. 帖子模块 (post.ts) - 13个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getHotPosts | GET /post/hot | 获取热门帖子 | 无 | Post[] |
| getRealtimePosts | GET /post/realtime | 获取实时帖子 | 无 | Post[] |
| getPosts | GET /post/list | 获取帖子列表 | circleId, sectionId, type, pageNum, pageSize | Post[] |
| getPostById | GET /post/{postId} | 获取帖子详情 | postId | Post |
| createPost | POST /post | 发布帖子 | circleId, sectionId, type, content, images, isAnonymous | Post |
| deletePost | DELETE /post/{postId} | 删除帖子 | postId | 无 |
| likePost | POST /post/{postId}/like | 点赞/抱抱帖子 | postId | 无 |
| dislikePost | POST /post/{postId}/dislike | 拉踩帖子 | postId | 无 |
| addComment | POST /post/{postId}/comment | 评论/回复帖子 | content, parentId | Comment |
| deleteComment | DELETE /post/comment/{commentId} | 删除评论 | commentId | 无 |
| likeComment | POST /post/comment/{commentId}/like | 点赞评论 | commentId | 无 |
| setBestReply | POST /post/{postId}/best-reply | 设为最佳回复 | commentId | 无 |
| applyPost | POST /post/{postId}/apply | 投递申请 | message | 无 |

---

### 5. 聊天模块 (chat.ts) - 2个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getChatHistory | GET /chat/history/{sectionId} | 获取聊天记录 | sectionId | ChatMessage[] |
| sendMessage | POST /chat/message | 发送聊天消息 | sectionId, content, type | 无 |

---

### 6. 私信模块 (message.ts) - 5个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getContacts | GET /message/contacts | 获取联系人列表 | 无 | Contact[] |
| getChatHistory | GET /message/history/{userId} | 获取聊天历史 | userId | PrivateMessage[] |
| sendMessage | POST /message/send | 发送私信 | receiverId, content | PrivateMessage |
| markMessagesAsRead | POST /message/read/{userId} | 标记消息已读 | userId | 无 |
| markAllAsRead | POST /message/read-all | 标记全部已读 | 无 | 无 |

---

### 7. 通知模块 (notification.ts) - 4个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getNotifications | GET /notification/list | 获取通知列表 | type, pageNum, pageSize | { list, total, unreadCount } |
| markAsRead | POST /notification/read | 标记通知已读 | ids, all | 无 |
| markAllAsRead | POST /notification/read-all | 标记全部已读 | 无 | 无 |
| deleteNotification | DELETE /notification/{notificationId} | 删除通知 | notificationId | 无 |

---

### 8. 公告模块 (admin.ts) - 3个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| createAnnouncement | POST /announcement | 创建公告 | circleId, title, content | Announcement |
| deleteAnnouncement | DELETE /announcement/{announcementId} | 删除公告 | announcementId | 无 |
| pinAnnouncement | POST /announcement/{announcementId}/pin | 置顶公告 | announcementId | 无 |

---

### 9. 分区模块 (admin.ts) - 3个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getSections | GET /section/{circleId} | 获取分区列表 | circleId, type | { postSections, chatSections } |
| createSection | POST /section | 创建分区 | circleId, name, type | Section |
| deleteSection | DELETE /section/{sectionId} | 删除分区 | sectionId | 无 |

---

### 10. 上传模块 (upload.ts) - 2个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| uploadImages | POST /upload/images | 上传图片 | files | UploadResponse[] |
| uploadAvatar | POST /upload/avatar | 上传头像 | file | UploadResponse |

---

### 11. 管理模块 (admin.ts) - 3个API

| API方法 | 接口路径 | 功能描述 | 请求参数 | 返回参数 |
|---------|---------|---------|---------|---------|
| getCircleStats | GET /admin/circle/{circleId}/stats | 获取圈子统计 | circleId | CircleStats |
| getMemberList | GET /admin/circle/{circleId}/members | 获取成员列表 | circleId, keyword, role | CircleMember[] |
| removeMember | DELETE /admin/member/{memberId} | 移除成员 | memberId | 无 |

---

## 二、数据类型分析

### 1. User - 用户基本信息

**用途**: 存储用户的基本信息，用于用户登录、个人中心展示等场景。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 用户ID | 唯一标识用户 |
| username | string | 用户名 | 显示用户名称 |
| avatar | string | 头像 | 显示用户头像 |
| tag | string | 用户标签 | 显示用户身份标签 |
| bio | string | 个人简介 | 显示用户简介 |
| email | string | 邮箱 | 用户登录邮箱 |
| createdAt | string | 创建时间 | 注册时间 |

---

### 2. CircleMember - 圈子成员

**用途**: 存储圈子成员信息，用于圈子成员列表展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| 继承User | - | 继承用户所有字段 | - |
| role | MemberRole | 角色 | owner/admin/vip/member |
| contribution | number | 贡献度 | 成员贡献值 |
| joinedAt | string | 加入时间 | 加入圈子时间 |

---

### 3. UserBriefInfo - 用户简要信息

**用途**: 用于用户悬浮卡片展示，包含用户基本信息和加入的圈子列表。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 用户ID | 唯一标识用户 |
| username | string | 用户名 | 显示用户名称 |
| avatar | string | 头像 | 显示用户头像 |
| tag | string | 用户标签 | 显示用户身份标签 |
| bio | string | 个人简介 | 显示用户简介 |
| memberships | CircleMembership[] | 加入的圈子列表 | 用户悬浮卡片显示 |

---

### 4. CircleMembership - 圈子成员关系

**用途**: 存储用户与圈子的关系，用于用户简要信息中展示加入的圈子。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| circleId | string | 圈子ID | 圈子唯一标识 |
| circleName | string | 圈子名称 | 显示圈子名称 |
| circleType | CircleType | 圈子类型 | normal/emotion/team/business |
| role | MemberRole | 角色 | 用户在圈子中的角色 |
| contribution | number | 贡献度 | 用户在圈子中的贡献值 |

---

### 5. Post - 帖子

**用途**: 存储帖子信息，用于帖子列表、帖子详情展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 帖子ID | 唯一标识帖子 |
| circleId | string | 圈子ID | 所属圈子 |
| sectionId | string | 分区ID | 所属分区 |
| type | PostType | 帖子类型 | normal/anonymous/help/recruit |
| authorId | string | 作者ID | 作者唯一标识 |
| authorName | string | 作者名 | 显示作者名称 |
| authorAvatar | string | 作者头像 | 显示作者头像 |
| content | string | 内容 | 帖子正文 |
| images | string[] | 图片列表 | 帖子图片 |
| likes | number | 点赞数 | 点赞/抱抱数量 |
| dislikes | number | 拉踩数 | 拉踩数量 |
| comments | Comment[] | 评论列表 | 帖子评论 |
| isPinned | boolean | 是否置顶 | 置顶状态 |
| createdAt | string | 创建时间 | 发布时间 |

---

### 6. Comment - 评论

**用途**: 存储评论信息，用于帖子评论列表展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 评论ID | 唯一标识评论 |
| postId | string | 帖子ID | 所属帖子 |
| parentId | string | 父评论ID | 回复评论时使用，可为null |
| authorId | string | 作者ID | 作者唯一标识 |
| authorName | string | 作者名 | 显示作者名称 |
| authorAvatar | string | 作者头像 | 显示作者头像 |
| content | string | 内容 | 评论正文 |
| createdAt | string | 创建时间 | 评论时间 |
| likes | number | 点赞数 | 评论点赞数量 |
| isBestReply | boolean | 是否最佳回复 | 组队圈子最佳回复 |

---

### 7. Application - 申请

**用途**: 存储招募帖子的申请信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 申请ID | 唯一标识申请 |
| postId | string | 帖子ID | 所属招募帖子 |
| applicantId | string | 申请人ID | 申请人唯一标识 |
| applicantName | string | 申请人名 | 显示申请人名称 |
| applicantAvatar | string | 申请人头像 | 显示申请人头像 |
| message | string | 申请留言 | 申请内容 |
| status | string | 状态 | pending/accepted/rejected |
| createdAt | string | 创建时间 | 申请时间 |

---

### 8. Circle - 圈子

**用途**: 存储圈子基本信息，用于圈子列表展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 圈子ID | 唯一标识圈子 |
| name | string | 圈子名称 | 显示圈子名称 |
| avatar | string | 圈子头像 | 显示圈子头像 |
| description | string | 描述 | 圈子描述 |
| type | CircleType | 类型 | normal/emotion/team/business |
| memberCount | number | 成员数 | 圈子成员数量 |
| postCount | number | 帖子数 | 圈子帖子数量 |
| postSections | PostSection[] | 帖子分区列表 | 圈子帖子分区 |
| chatSections | ChatSection[] | 聊天分区列表 | 圈子聊天分区 |
| createdAt | string | 创建时间 | 圈子创建时间 |
| ownerId | string | 圈主ID | 圈主唯一标识 |

---

### 9. CircleDetail - 圈子详情

**用途**: 存储圈子详细信息，用于圈子详情页展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| 继承Circle | - | 继承圈子所有字段 | - |
| isMember | boolean | 是否已加入 | 当前用户是否已加入 |
| memberRole | number | 成员角色 | 当前用户在圈子中的角色 |
| owner | object | 圈主信息 | 圈主详细信息 |

---

### 10. CircleStats - 圈子统计

**用途**: 存储圈子统计数据，用于管理后台数据概览。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| memberCount | number | 成员数 | 圈子成员数量 |
| postCount | number | 帖子数 | 圈子帖子数量 |
| viewCount | number | 浏览数 | 圈子浏览数量 |
| weeklyViews | array | 周浏览量 | 每日浏览量统计 |

---

### 11. PostSection - 帖子分区

**用途**: 存储帖子分区信息，用于帖子分类。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 分区ID | 唯一标识分区 |
| name | string | 分区名称 | 显示分区名称 |
| type | PostSectionType | 分区类型 | normal/help/recruit/anonymous |

---

### 12. ChatSection - 聊天分区

**用途**: 存储聊天分区信息，用于聊天分类。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 分区ID | 唯一标识分区 |
| name | string | 分区名称 | 显示分区名称 |
| type | ChatSectionType | 分区类型 | public/temp/anonymous/vip/exclusive |

---

### 13. Announcement - 公告

**用途**: 存储圈子公告信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 公告ID | 唯一标识公告 |
| circleId | string | 圈子ID | 所属圈子 |
| title | string | 标题 | 公告标题 |
| content | string | 内容 | 公告正文 |
| isPinned | boolean | 是否置顶 | 置顶状态 |
| createdAt | string | 创建时间 | 公告发布时间 |

---

### 14. Contact - 联系人

**用途**: 存储私信联系人信息，用于私信列表展示。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 联系人ID | 唯一标识联系人 |
| userId | string | 用户ID | 联系人用户ID |
| username | string | 用户名 | 显示联系人名称 |
| avatar | string | 头像 | 显示联系人头像 |
| lastMessage | string | 最后消息 | 最后一条消息内容 |
| lastMessageTime | string | 最后消息时间 | 最后一条消息时间 |
| unreadCount | number | 未读数 | 未读消息数量 |
| isOnline | boolean | 是否在线 | 在线状态 |

---

### 15. PrivateMessage - 私信消息

**用途**: 存储私信消息内容。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 消息ID | 唯一标识消息 |
| senderId | string | 发送者ID | 发送者唯一标识 |
| receiverId | string | 接收者ID | 接收者唯一标识 |
| content | string | 内容 | 消息正文 |
| createdAt | string | 创建时间 | 消息发送时间 |
| isRead | boolean | 是否已读 | 消息已读状态 |

---

### 16. Notification - 通知

**用途**: 存储系统通知信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 通知ID | 唯一标识通知 |
| type | NotificationType | 类型 | like/comment/follow/system等 |
| title | string | 标题 | 通知标题 |
| content | string | 内容 | 通知正文 |
| isRead | boolean | 是否已读 | 通知已读状态 |
| createdAt | string | 创建时间 | 通知时间 |

---

### 17. ChatMessage - 聊天消息

**用途**: 存储圈子聊天消息内容。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 消息ID | 唯一标识消息 |
| sectionId | string | 分区ID | 所属聊天分区 |
| senderId | string | 发送者ID | 发送者唯一标识 |
| senderName | string | 发送者名 | 显示发送者名称 |
| senderAvatar | string | 发送者头像 | 显示发送者头像 |
| content | string | 内容 | 消息正文 |
| type | string | 类型 | text/image |
| createdAt | string | 创建时间 | 消息发送时间 |

---

### 18. ChatRoom - 聊天室

**用途**: 存储聊天室信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| id | string | 聊天室ID | 唯一标识聊天室 |
| circleId | string | 圈子ID | 所属圈子 |
| sectionId | string | 分区ID | 所属分区 |
| name | string | 聊天室名称 | 显示聊天室名称 |
| type | string | 类型 | public/temp/anonymous/exclusive/vip |
| participants | string[] | 参与者列表 | 参与者ID列表 |
| createdAt | string | 创建时间 | 聊天室创建时间 |

---

### 19. UploadResponse - 上传响应

**用途**: 存储文件上传后的响应信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| url | string | 文件地址 | 上传后的文件URL |
| filename | string | 文件名 | 原始文件名 |
| size | number | 文件大小 | 文件字节数 |
| mimeType | string | MIME类型 | 文件类型 |

---

### 20. ShareResponse - 分享响应

**用途**: 存储圈子分享后的响应信息。

| 字段 | 类型 | 说明 | 用途 |
|------|------|------|------|
| shareCode | string | 分享码 | 圈子分享码 |
| shareLink | string | 分享链接 | 圈子分享链接 |
| shareCount | number | 分享次数 | 圈子被分享次数 |

---

## 三、功能模块图

### 模块关系图

```
                ┌─────────────┐
                │   认证模块   │
                └──────┬──────┘
                       │
                       ▼
                ┌─────────────┐
                │   用户模块   │
                └──────┬──────┘
                       │
       ┌───────────────┼───────────────┐
       │               │               │
       ▼               ▼               ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   圈子模块   │ │   私信模块   │ │   通知模块   │
└──────┬──────┘ └─────────────┘ └─────────────┘
       │
 ┌─────┼─────┬─────┬─────┐
 │     │     │     │     │
 ▼     ▼     ▼     ▼     ▼
┌─────┐┌─────┐┌─────┐┌─────┐┌─────┐
│帖子 ││聊天 ││公告 ││分区 ││管理 │
│模块 ││模块 ││模块 ││模块 ││模块 │
└─────┘└─────┘└─────┘└─────┘└─────┘
   │
   ▼
┌─────┐
│上传 │
│模块 │
└─────┘
```

---

### 各模块详情

#### 1. 认证模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 用户身份认证和会话管理 |
| 存储数据 | token、用户基本信息缓存 |
| 模块关系 | 与所有模块关联，提供身份验证 |

---

#### 2. 用户模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 用户信息管理和个人设置 |
| 存储数据 | 用户基本信息、扩展信息 |
| 模块关系 | 与认证、圈子、帖子模块关联 |

---

#### 3. 圈子模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 圈子创建、管理和成员管理 |
| 存储数据 | 圈子信息、成员关系、统计数据 |
| 模块关系 | 与用户、帖子、聊天、公告模块关联 |

---

#### 4. 帖子模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 帖子发布、互动和评论 |
| 存储数据 | 帖子内容、互动记录、评论 |
| 模块关系 | 与用户、圈子、通知模块关联 |

---

#### 5. 聊天模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 圈子内实时聊天 |
| 存储数据 | 聊天消息、聊天分区 |
| 模块关系 | 与圈子、用户模块关联 |

---

#### 6. 私信模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 用户间私信通讯 |
| 存储数据 | 私信消息、联系人列表 |
| 模块关系 | 与用户模块关联 |

---

#### 7. 通知模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 系统通知和消息提醒 |
| 存储数据 | 通知记录 |
| 模块关系 | 与所有模块关联，接收各模块的通知事件 |

---

#### 8. 公告模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 圈子公告管理 |
| 存储数据 | 公告内容 |
| 模块关系 | 与圈子模块关联 |

---

#### 9. 分区模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 圈子分区管理 |
| 存储数据 | 帖子分区、聊天分区 |
| 模块关系 | 与圈子、帖子、聊天模块关联 |

---

#### 10. 上传模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 文件上传和管理 |
| 存储数据 | 文件元信息 |
| 模块关系 | 与用户、帖子模块关联 |

---

#### 11. 管理模块

| 项目 | 内容 |
|------|------|
| 核心功能 | 圈子后台管理 |
| 存储数据 | 管理操作记录 |
| 模块关系 | 与圈子、用户、帖子模块关联 |

---

## 四、API统计

| 模块 | API数量 |
|------|---------|
| 认证模块 | 4 |
| 用户模块 | 6 |
| 圈子模块 | 9 |
| 帖子模块 | 13 |
| 聊天模块 | 2 |
| 私信模块 | 5 |
| 通知模块 | 4 |
| 公告模块 | 3 |
| 分区模块 | 3 |
| 上传模块 | 2 |
| 管理模块 | 3 |
| **合计** | **54** |

---

## 五、数据类型统计

| 类型文件 | 类型数量 |
|---------|---------|
| user.ts | 4 |
| post.ts | 3 |
| circle.ts | 8 |
| message.ts | 3 |
| chat.ts | 2 |
| upload.ts | 1 |
| **合计** | **21** |

---

**文档版本**: v1.0.0  
**更新日期**: 2026-04-03
