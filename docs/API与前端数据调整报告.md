# API与前端数据调整报告

## 报告概述

**生成日期**: 2026-04-03  
**数据库版本**: zhiyuan.sql (17表)  
**API接口数量**: 54个  
**前端模块数量**: 11个

---

## 一、核心设计说明

### 1.1 点赞与抱抱

**重要说明**: 点赞和抱抱是同一个功能，只是在不同的圈子类型下显示不同的名称。

| 圈子类型 | 显示名称 | 数据库字段 |
|---------|---------|-----------|
| 普通圈子(type=0) | 点赞 | t_post_base.like_count |
| 情感圈子(type=1) | 抱抱 | t_post_base.like_count |
| 组队圈子(type=2) | 点赞 | t_post_base.like_count |
| 商业圈子(type=3) | 点赞 | t_post_base.like_count |

**API设计**: 只有一个API `POST /api/v1/client/post/{postId}/like`

**前端实现**:
```typescript
const getInteractionName = (circleType: number) => {
  return circleType === 1 ? '抱抱' : '点赞';
};

const getInteractionIcon = (circleType: number) => {
  return circleType === 1 ? '🤗' : '👍';
};
```

### 1.2 评论与回复

**重要说明**: 评论和回复使用同一个API，通过parentId参数区分。

| 操作 | API | 参数 |
|------|-----|------|
| 发表评论 | POST /api/v1/client/post/{postId}/comment | content |
| 回复评论 | POST /api/v1/client/post/{postId}/comment | content, parentId |

### 1.3 分区获取

**重要说明**: 获取帖子分区和聊天分区使用同一个API，通过type参数区分。

| 操作 | API | 参数 |
|------|-----|------|
| 获取全部分区 | GET /api/v1/client/section/{circleId} | - |
| 获取帖子分区 | GET /api/v1/client/section/{circleId} | type=post |
| 获取聊天分区 | GET /api/v1/client/section/{circleId} | type=chat |

---

## 二、数据库表与前端模块映射

| 序号 | 数据库表名 | 中文说明 | 对应前端模块 |
|------|-----------|----------|-------------|
| 1 | t_user_base | 用户基础表 | 认证、用户模块 |
| 2 | t_user_profile | 用户扩展表 | 用户模块 |
| 3 | t_circle_base | 圈子基础表 | 圈子模块 |
| 4 | t_circle_member | 圈子成员表 | 圈子模块 |
| 5 | t_circle_share | 圈子分享表 | 圈子模块 |
| 6 | t_post_base | 帖子基础表 | 帖子模块 |
| 7 | t_post_detail | 帖子扩展表 | 帖子模块 |
| 8 | t_post_comment | 帖子评论表 | 帖子模块 |
| 9 | t_post_interaction | 帖子互动表 | 帖子模块 |
| 10 | t_comment_interaction | 评论互动表 | 帖子模块 |
| 11 | t_private_message | 私信表 | 私信模块 |
| 12 | t_contact | 联系人表 | 私信模块 |
| 13 | t_notification | 通知表 | 通知模块 |
| 14 | t_chat_message | 聊天消息表 | 聊天模块 |
| 15 | t_announcement | 公告表 | 公告模块 |
| 16 | t_section | 分区表 | 分区模块 |
| 17 | t_upload_file | 上传文件表 | 上传模块 |

---

## 三、前端功能模块API接口梳理

### 3.1 认证模块（4个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| Login.tsx | 用户登录 | POST /auth/login | email, password | user, token, refreshToken, expiresIn |
| Register.tsx | 用户注册 | POST /auth/register | username, email, password, confirmPassword | user, token, refreshToken, expiresIn |
| Layout.tsx | 用户登出 | POST /auth/logout | - | 无返回 |
| Layout.tsx | 获取当前用户 | GET /auth/me | - | user |

---

### 3.2 用户模块（6个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| Profile.tsx | 获取用户信息 | GET /user/{userId} | userId | user |
| Profile.tsx | 更新个人信息 | PUT /user/profile | username, bio, tag | 无返回 |
| Profile.tsx | 修改密码 | PUT /user/password | oldPassword, newPassword, confirmPassword | 无返回 |
| Profile.tsx | 修改邮箱 | PUT /user/email | newEmail, verifyCode, password | 无返回 |
| UserHoverCard.tsx | 获取用户简要信息 | GET /user/{userId}/brief | userId | id, username, avatar, tag, bio, memberships |
| Profile.tsx | 获取我的圈子 | GET /user/circles | role | circleId, circleName, circleType, role, contribution |

---

### 3.3 圈子模块（9个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| CircleSquare.tsx | 获取圈子列表 | GET /circle/list | type, keyword, pageNum, pageSize | 圈子列表 |
| CircleDetail.tsx | 获取圈子详情 | GET /circle/{circleId} | circleId | 圈子详情 |
| CreateCircle.tsx | 创建圈子 | POST /circle | name, type, description, coverImage | 圈子信息 |
| CircleDetail.tsx | 加入圈子 | POST /circle/{circleId}/join | circleId | 无返回 |
| CircleDetail.tsx | 退出圈子 | POST /circle/{circleId}/leave | circleId | 无返回 |
| CircleDetail.tsx | 分享圈子 | POST /circle/{circleId}/share | circleId | shareCode, shareLink, shareCount |
| MemberSection.tsx | 获取圈子成员 | GET /circle/{circleId}/members | circleId, role | 成员列表 |
| AnnouncementSection.tsx | 获取圈子公告 | GET /circle/{circleId}/announcements | circleId | 公告列表 |
| DataOverview.tsx | 获取圈子统计 | GET /circle/{circleId}/stats | circleId | memberCount, postCount, weeklyViews |

---

### 3.4 帖子模块（13个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| Home.tsx | 获取热门帖子 | GET /post/hot | - | 帖子列表 |
| Home.tsx | 获取实时帖子 | GET /post/realtime | - | 帖子列表 |
| PostSection.tsx | 获取帖子列表 | GET /post/list | circleId, sectionId, type, pageNum, pageSize | 帖子列表 |
| PostDetail.tsx | 获取帖子详情 | GET /post/{postId} | postId | 帖子详情 |
| CreatePost.tsx | 发布帖子 | POST /post | circleId, sectionId, type, content, images, isAnonymous | 帖子信息 |
| PostCard.tsx | 删除帖子 | DELETE /post/{postId} | postId | 无返回 |
| PostCard.tsx | 点赞/抱抱帖子 | POST /post/{postId}/like | postId | 无返回 |
| PostCard.tsx | 拉踩帖子 | POST /post/{postId}/dislike | postId | 无返回 |
| CommentSection.tsx | 评论/回复帖子 | POST /post/{postId}/comment | content, parentId? | 评论信息 |
| CommentItem.tsx | 删除评论 | DELETE /post/comment/{commentId} | commentId | 无返回 |
| CommentItem.tsx | 点赞评论 | POST /post/comment/{commentId}/like | commentId | 无返回 |
| ReviewSection.tsx | 设为最佳回复 | POST /post/{postId}/best-reply | commentId | 无返回 |
| RecruitPostCard.tsx | 投递申请 | POST /post/{postId}/apply | message | 无返回 |

---

### 3.5 聊天模块（2个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| ChatSection.tsx | 获取聊天记录 | GET /chat/history/{sectionId} | sectionId | 消息列表 |
| ChatSection.tsx | 发送聊天消息 | POST /chat/message | sectionId, content, type | 无返回 |

---

### 3.6 私信模块（5个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| Message.tsx | 获取联系人列表 | GET /message/contacts | - | 联系人列表 |
| Message.tsx | 获取聊天历史 | GET /message/history/{userId} | userId | 消息列表 |
| Message.tsx | 发送私信 | POST /message/send | receiverId, content | 无返回 |
| Message.tsx | 标记消息已读 | POST /message/read/{userId} | userId | 无返回 |
| Message.tsx | 标记全部已读 | POST /message/read-all | - | 无返回 |

---

### 3.7 通知模块（4个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| Notification.tsx | 获取通知列表 | GET /notification/list | type, pageNum, pageSize | list, total, unreadCount |
| Notification.tsx | 标记通知已读 | POST /notification/read | ids, all | 无返回 |
| Notification.tsx | 标记全部已读 | POST /notification/read-all | - | 无返回 |
| Notification.tsx | 删除通知 | DELETE /notification/{notificationId} | notificationId | 无返回 |

---

### 3.8 公告模块（3个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| AnnouncementManager.tsx | 创建公告 | POST /announcement | circleId, title, content | 公告信息 |
| AnnouncementManager.tsx | 删除公告 | DELETE /announcement/{announcementId} | announcementId | 无返回 |
| AnnouncementManager.tsx | 置顶公告 | POST /announcement/{announcementId}/pin | announcementId | 无返回 |

---

### 3.9 分区模块（3个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| SectionManager.tsx | 获取分区列表 | GET /section/{circleId} | type? | postSections, chatSections |
| SectionManager.tsx | 创建分区 | POST /section | circleId, name, type | 分区信息 |
| SectionManager.tsx | 删除分区 | DELETE /section/{sectionId} | sectionId | 无返回 |

---

### 3.10 上传模块（2个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| CreatePost.tsx | 上传图片 | POST /upload/images | files | url, filename, size |
| Profile.tsx | 上传头像 | POST /upload/avatar | file | url, filename, size |

---

### 3.11 管理模块（3个API）

| 页面/组件 | 功能 | API接口 | 请求字段 | 返回字段 |
|----------|------|---------|---------|---------|
| DataOverview.tsx | 获取圈子统计 | GET /admin/circle/{circleId}/stats | circleId | memberCount, postCount, weeklyViews |
| MemberManager.tsx | 获取成员列表 | GET /admin/circle/{circleId}/members | keyword, role | 成员列表 |
| MemberManager.tsx | 移除成员 | DELETE /admin/member/{memberId} | memberId | 无返回 |

---

## 四、前端代码调整建议

### 4.1 PostSection.tsx 调整

**当前问题**: handleLike和handleHug是两个独立的函数

**调整方案**: 合并为一个函数，根据圈子类型显示不同提示

```typescript
// 修改前
const handleLike = async (postId: string) => {
  await postApi.likePost(postId);
  success('点赞成功');
};

const handleHug = async (postId: string) => {
  await postApi.hugPost(postId);
  success('抱抱成功');
};

// 修改后
const handleLike = async (postId: string) => {
  await postApi.likePost(postId);
  const interactionName = circleType === 1 ? '抱抱' : '点赞';
  success(`${interactionName}成功`);
};
```

### 4.2 post.ts API调整

**当前问题**: likePost和hugPost是两个独立的API调用

**调整方案**: 合并为一个API

```typescript
// 修改前
likePost: async (postId: string) => {
  return postApi.interaction(postId, { type: 'like' });
},

hugPost: async (postId: string) => {
  return postApi.interaction(postId, { type: 'hug' });
},

// 修改后
likePost: async (postId: string) => {
  return postApi.interaction(postId, { type: 'like' });
},
// 删除hugPost方法
```

### 4.3 分区API调整

**当前问题**: 获取帖子分区和聊天分区分开调用

**调整方案**: 合并为一个API调用

```typescript
// 修改前
const postSections = await sectionApi.getPostSections(circleId);
const chatSections = await sectionApi.getChatSections(circleId);

// 修改后
const { postSections, chatSections } = await sectionApi.getSections(circleId);
```

---

## 五、接口统计

| 模块 | 接口数量 |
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

## 六、总结

### 6.1 核心设计原则

1. **点赞/抱抱合并**: 同一个API，前端根据圈子类型显示不同名称
2. **评论/回复合并**: 同一个API，通过parentId参数区分
3. **分区获取合并**: 同一个API，通过type参数区分

### 6.2 前端需要调整的内容

| 文件 | 调整内容 |
|------|---------|
| PostSection.tsx | 合并handleLike和handleHug函数 |
| post.ts | 删除hugPost方法 |
| section.ts | 合并getPostSections和getChatSections方法 |
| PostCard组件 | 根据圈子类型动态显示"点赞"或"抱抱" |

---

**报告生成时间**: 2026-04-03  
**报告版本**: v2.0.0（修正版）
