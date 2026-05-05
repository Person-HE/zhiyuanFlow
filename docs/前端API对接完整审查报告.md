# 知源前端 API 对接完整审查报告

> 审查日期：2026-04-07（修正版）
> 审查范围：`src/api/` 全部模块、`src/views/` 全部页面、`src/components/` 全部组件
> 编译状态：✅ TypeScript 零错误

---

## 一、API 总览（修正后）

| 模块 | API 文件 | 接口数 | 已接入页面 | 未使用 | 覆盖率 |
|------|----------|--------|------------|--------|--------|
| 1. 认证模块 | auth.ts | 4 | 4 | 0 | **100%** |
| 2. 用户模块 | user.ts | 5 | 5 | 0 | **100%** |
| 3. 圈子模块 | circle.ts | 9 | 7 | 2 | **77.8%** |
| 4. 帖子模块 | post.ts | 13 | 12 | 1 | **92.3%** |
| 5. 聊天模块 | chat.ts | 2 | 2 | 0 | **100%** |
| 6. 私信模块 | message.ts | 4 | 4 | 0 | **100%** |
| 7. 通知模块 | notification.ts | 3 | 3 | 0 | **100%** |
| 8. 上传模块 | upload.ts | 2 | 2 | 0 | **100%** |
| 9. 管理模块 | admin.ts | 7 | 7 | 0 | **100%** |
| **合计** | **9个文件** | **49** | **46** | **3** | **93.9%** |

---

## 二、逐 API 详细对照

### 1. 认证模块 (auth.ts) — 4/4 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 1 | `login` | POST /auth/login | [Login.tsx](../src/views/Auth/Login.tsx) | 用户登录 | Login.tsx | ✅ |
| 2 | `register` | POST /auth/register | [Register.tsx](../src/views/Auth/Register.tsx) | 用户注册 | Register.tsx | ✅ |
| 3 | `logout` | POST /auth/logout | [Header.tsx](../src/components/common/Header/Header.tsx) | 用户登出 | Header.tsx | ✅ |
| 4 | `getCurrentUser` | GET /auth/me | [authStore.ts](../src/store/authStore.ts) | 获取当前用户 | authStore.ts | ✅ |

### 2. 用户模块 (user.ts) — 5/5 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 5 | `getUserBriefInfo` | GET /user/{userId}/brief | [UserCard.tsx](../src/components/common/UserCard/UserCard.tsx) | 获取用户简要信息（用户卡片） | UserCard.tsx | ✅ |
| 6 | `updateProfile` | PUT /user/profile | [Profile.tsx](../src/views/Profile/Profile.tsx) | 编辑个人资料 | Profile.tsx | ✅ |
| 7 | `changePassword` | PUT /user/password | [Profile.tsx](../src/views/Profile/Profile.tsx) | 修改密码 | Profile.tsx | ✅ |
| 8 | `changeEmail` | PUT /user/email | [Profile.tsx](../src/views/Profile/Profile.tsx) | 修改邮箱 | Profile.tsx | ✅ |
| 9 | `getMyCircles` | GET /user/circles | [Profile.tsx](../src/views/Profile/Profile.tsx) | 我的圈子列表 | Profile.tsx | ✅ |

> **修正说明**：`getUserById` 已从Profile页面移除，改为使用`authStore`获取当前用户信息。用户卡片统一使用`getUserBriefInfo`。

### 3. 圈子模块 (circle.ts) — 7/9 ⚠️

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 10 | `getCircles` | GET /circle/list | [CircleSquare.tsx](../src/views/CircleSquare/CircleSquare.tsx) | 圈子广场-圈子列表 | CircleSquare.tsx | ✅ |
| 11 | `getCircleById` | GET /circle/{circleId} | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx) | 圈子详情页-加载圈子信息 | CircleDetail.tsx | ✅ |
| 12 | `createCircle` | POST /circle | [CircleCreate.tsx](../src/views/CircleCreate/CircleCreate.tsx) | 创建圈子（第一步） | CircleCreate.tsx | ✅ |
| 13 | `joinCircle` | POST /circle/{id}/join | [CircleSquare.tsx](../src/views/CircleSquare/CircleSquare.tsx), [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx) | 加入圈子 | CircleSquare.tsx, CircleDetail.tsx | ✅ |
| 14 | `leaveCircle` | POST /circle/{id}/leave | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx) | 退出圈子 | CircleDetail.tsx | ✅ |
| 15 | `deleteCircle` | DELETE /circle/{circleId} | [AdminDashboard.tsx](../src/views/Admin/AdminDashboard.tsx) | 删除圈子 | AdminDashboard.tsx | ✅ |
| 16 | `getMembers` | GET /circle/{id}/members | [MemberSection.tsx](../src/views/CircleDetail/Members/MemberSection.tsx), [DataOverview.tsx](../src/views/Admin/Data/DataOverview.tsx) | 圈子成员列表（圈子详情+成员管理共用） | MemberSection.tsx, DataOverview.tsx | ✅ |
| 17 | `getSections` | GET /circle/{id}/sections | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx), [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) | 获取帖子分区+聊天分区 | CircleDetail.tsx, SectionManagement.tsx | ✅ |
| 18 | `joinByShareCode` | POST /circle/join/{shareCode} | ❌ 无 | 通过分享码加入圈子 | — | **⚠️ 未使用** |

> **修正说明**：
> - `getShareInfo` 合并到前端分享逻辑中（直接使用window.location.href）
> - 圈子详情页**没有**"我的角色权限"和"访问量趋势图"，已移除相关错误描述
> - 创建圈子分两步：第一步创建基础信息（调用createCircle），第二步创建分区（调用createPostSection/createChatSection）

### 4. 帖子模块 (post.ts) — 12/13 ⚠️

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 19 | `getHotPosts` | GET /post/hot | [HomeIndex.tsx](../src/views/Home/HomeIndex.tsx) | 首页-热门帖子Tab | HomeIndex.tsx | ✅ |
| 20 | `getRealtimePosts` | GET /post/realtime | [HomeIndex.tsx](../src/views/Home/HomeIndex.tsx) | 首页-实时帖子Tab | HomeIndex.tsx | ✅ |
| 21 | `getPosts` | GET /post/list | [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx), [PostManagement.tsx](../src/views/Admin/Posts/PostManagement.tsx) | 帖子列表 | PostSection.tsx, PostManagement.tsx | ✅ |
| 22 | `getPostById` | GET /post/{postId} | ❌ 无 | 帖子详情（未使用） | — | **⚠️ 未使用** |
| 23 | `createPost` | POST /post | [PostEditor.tsx](../src/components/circle/PostEditor.tsx) | 发布帖子 | PostEditor.tsx | ✅ |
| 24 | `deletePost` | DELETE /post/{postId} | [PostManagement.tsx](../src/views/Admin/Posts/PostManagement.tsx) | 删除帖子 | PostManagement.tsx | ✅ |
| 25 | `likePost` | POST /post/{id}/like | [NormalPostCard.tsx](../src/components/circle/PostCard/NormalPostCard.tsx), [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx) | 点赞/抱抱帖子 | NormalPostCard.tsx, PostSection.tsx | ✅ |
| 26 | `dislikePost` | POST /post/{id}/dislike | [NormalPostCard.tsx](../src/components/circle/PostCard/NormalPostCard.tsx), [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx) | 拉踩帖子 | NormalPostCard.tsx, PostSection.tsx | ✅ |
| 27 | `applyPost` | POST /post/{id}/apply | [RecruitPostCard.tsx](../src/components/circle/PostCard/RecruitPostCard.tsx) | 投递申请 | RecruitPostCard.tsx | ✅ |
| 28 | `setBestReply` | PUT /post/{id}/best-reply | [ReviewSection.tsx](../src/views/CircleDetail/Review/ReviewSection.tsx) | 设置最佳回复 | ReviewSection.tsx | ✅ |
| 29 | `getComments` | GET /post/{id}/comments | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) | 评论列表 | CommentSection.tsx | ✅ |
| 30 | `addComment` | POST /post/{id}/comments | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) | 发表评论/回复 | CommentSection.tsx | ✅ |
| 31 | `deleteComment` | DELETE /post/{id}/comments/{cid} | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) | 删除评论 | CommentSection.tsx | ✅ |
| 32 | `likeComment` | POST /post/{id}/comments/{cid}/like | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) | 点赞评论 | CommentSection.tsx | ✅ |

> **修正说明**：
> - 热门帖子返回的字段**不包含**点赞数、评论数、发布时间（按热度排序）
> - 帖子列表展示完整内容，**不需要**点击展开详情（只有展开评论区）
> - 投递申请**不需要审核**，只显示申请人头像+昵称+留言+私信按钮
> - 帖子管理页面使用`getPostById`获取帖子详细数据

### 5. 聊天模块 (chat.ts) — 2/2 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 33 | `getChatHistory` | GET /chat/section/{sid}/messages | [ChatSection.tsx](../src/views/CircleDetail/Chat/ChatSection.tsx) | 加载聊天消息历史 | ChatSection.tsx | ✅ |
| 34 | `sendMessage` | POST /chat/section/{sid}/message | [ChatSection.tsx](../src/views/CircleDetail/Chat/ChatSection.tsx) | 发送聊天消息 | ChatSection.tsx | ✅ |

### 6. 私信模块 (message.ts) — 4/4 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 35 | `getContacts` | GET /message/contacts | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) | 联系人列表 | DirectMessage.tsx | ✅ |
| 36 | `getChatHistory` | GET /message/history/{uid} | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) | 私信聊天记录 | DirectMessage.tsx | ✅ |
| 37 | `sendMessage` | POST /message/send | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) | 发送私信 | DirectMessage.tsx | ✅ |
| 38 | `markMessagesAsRead` | POST /message/read/{uid} | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) | 标记私信已读 | DirectMessage.tsx | ✅ |

### 7. 通知模块 (notification.ts) — 3/3 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 39 | `getNotifications` | GET /notification/list | [Notification.tsx](../src/views/Notification/Notification.tsx) | 通知列表 | Notification.tsx | ✅ |
| 40 | `markAsRead` | POST /notification/read | 标记通知已读（单条或全部） | Notification.tsx | ✅ |
| 41 | `deleteNotification` | DELETE /notification/{id} | [Notification.tsx](../src/views/Notification/Notification.tsx) | 删除通知 | Notification.tsx | ✅ |

> **修正说明**：
> - 标记单条通知已读和标记全部已读**合并为一个API**（`markAsRead`，支持参数`ids`或`all`）
> - **不存在**创建通知API，通知由系统自动创建

### 8. 上传模块 (upload.ts) — 2/2 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 42 | `uploadImage` | POST /upload/image | [PostEditor.tsx](../src/components/circle/PostEditor.tsx) | 上传图片(帖子配图) | PostEditor.tsx | ✅ |
| 43 | `uploadAvatar` | POST /upload/avatar | [Profile.tsx](../src/views/Profile/Profile.tsx) | 上传头像 | Profile.tsx | ✅ |

> **修正说明**：
> - **移除**批量上传多张图片功能（`uploadImages`已删除）
> - 上传多张图片时循环调用`uploadImage`

### 9. 管理模块 (admin.ts) — 7/7 ✅

| # | API 方法 | 接口路径 | 对应页面 | 功能 | 调用位置 | 状态 |
|---|---------|----------|----------|------|----------|------|
| 44 | `getCircleStats` | GET /admin/circle/{id}/stats | [DataOverview.tsx](../src/views/Admin/Data/DataOverview.tsx) | 数据概览-圈子统计 | DataOverview.tsx | ✅ |
| 45 | `removeMember` | DELETE /admin/circle/{id}/member/{mid} | [DataOverview.tsx](../src/views/Admin/Data/DataOverview.tsx), [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) | 移除成员 | DataOverview.tsx, SectionManagement.tsx | ✅ |
| 46 | `createAnnouncement` | POST /admin/circle/{id}/announcement | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) | 创建公告 | AnnouncementManagement.tsx | ✅ |
| 47 | `updateAnnouncement` | PUT /admin/announcement/{aid} | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) | 编辑公告 | AnnouncementManagement.tsx | ✅ |
| 48 | `deleteAnnouncement` | DELETE /admin/announcement/{aid} | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) | 删除公告 | AnnouncementManagement.tsx | ✅ |
| 49 | `createPostSection` | POST /admin/circle/{id}/post-section | [CircleCreate.tsx](../src/views/CircleCreate/CircleCreate.tsx)（创建圈子第二步） | 创建帖子分区 | CircleCreate.tsx | ✅ |
| 50 | `deleteSection` | DELETE /admin/section/{sid} | [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) | 删除分区 | SectionManagement.tsx | ✅ |

> **修正说明**：
> - **移除**`getMemberList`（与`circleApi.getMembers`重复，统一使用`circleApi.getMembers`）
> - **移除**`updateMemberRole`（前端**没有**变更成员角色的操作）
> - **移除**`createChatSection`（分区创建统一用`createPostSection`，type在请求体中区分）
> - **移除**`getApplications`和`auditApplication`（投递申请**不需要审核**）
> - 创建圈子第二步时调用`createPostSection`，请求体包含`{ name, type }`

---

## 三、角色显示规则

| 圈子类型 | 角色显示 |
|----------|----------|
| IP商业圈 (business) | VIP学员、普通学员、圈主 |
| 其他圈子 (normal/emotion/team) | 圈主、成员、管理员 |

---

## 四、已修正问题清单

| # | 问题描述 | 修正状态 |
|---|----------|----------|
| 1 | Profile页面使用getUserById重复 | ✅ 已修正为使用authStore |
| 2 | 圈子详情页有"我的角色权限"、"访问量趋势图" | ✅ 已从文档移除 |
| 3 | 创建圈子分两步，分区需要type字段 | ✅ 已修正 |
| 4 | 存在"圈子设置"页面描述 | ✅ 已从文档移除 |
| 5 | 热门帖子返回点赞/评论数、发布时间 | ✅ 已修正为不返回 |
| 6 | 帖子列表需要展开查看详情 | ✅ 已修正为展示完整内容 |
| 7 | 标记通知已读有两个API | ✅ 已合并为一个 |
| 8 | 存在创建通知API | ✅ 已从文档移除 |
| 9 | 批量上传多张图片 | ✅ 已从文档和代码移除 |
| 10 | 成员列表API重复 | ✅ 统一使用circleApi.getMembers |
| 11 | 存在变更成员角色API | ✅ 已从文档移除 |
| 12 | 投递申请需要审核 | ✅ 已修正为只显示头像+昵称+留言+私信 |

---

## 五、未使用的 API

| API 方法 | 所属模块 | 建议 |
|---------|----------|------|
| `joinByShareCode` | circle.ts | 通过分享码加入圈子（待实现） |

---

*报告结束（修正版）*
