# 前端功能与API完整对照报告

## 报告概述

**生成日期**: 2026-04-03  
**数据库版本**: zhiyuan.sql (17表)  
**前端页面数量**: 15个页面  
**功能总数**: 54个

---

## 一、Auth模块（2个页面）

### Login.tsx

| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 用户登录 | 表单提交 | POST /auth/login |
| 用户注册 | 表单提交 | POST /auth/register |

### Register.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 用户注册 | 表单提交 | POST /auth/register |

---

## 二、Home模块（1个页面）

### HomeIndex.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取热门帖子 | useEffect | GET /post/hot |
| 页面加载获取实时帖子 | useEffect | GET /post/realtime |
| 刷新帖子 | 按钮点击 | GET /post/hot + GET /post/realtime |
| 暂停/继续滚动 | 按钮点击 | 本地状态切换 |

| 切换热门/实时 | Tab切换 | 本地状态切换 |

---

## 三、CircleSquare模块（1个页面）

### CircleSquare.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取圈子列表 | useEffect | GET /circle/list |
| 搜索圈子 | 输入框输入 | GET /circle/list?keyword=xxx |
| 猉圈子类型筛选 | Tab切换 | 本地状态切换 |

---

## 四、CircleCreate模块（1个页面)

### CircleCreate.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 创建圈子 | 表单提交 | POST /circle |

---

## 五、CircleDetail模块（1个页面）

### CircleDetail.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取圈子详情 | useEffect | GET/circle/{circleId} |
| 加入圈子 | 按钮点击 | POST/circle/{circleId}/join |
| 退出圈子 | 按钮点击 | POST/circle/{circleId}/leave |
| 分享圈子 | 按钮点击 | POST/circle/{circleId}/share |

### PostSection.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取帖子列表 | useEffect | GET/post/list?circleId=xxx |
| 发布帖子 | 按钮点击 | POST/post |
| 删除帖子 | 按钮点击 | DELETE/post/{postId} |
| 点赞/抱抱帖子 | 按钮点击 | POST/post/{postId}/like |
| 拉踩帖子 | 按钮点击 | POST/post/{postId}/dislike |
| 评论/回复帖子 | 表单提交 | POST/post/{postId}/comment |
| 删除评论 | 按钮点击 | DELETE/comment/{commentId} |
| 点赞评论 | 按钮点击 | POST/comment/{commentId}/like |
| 设为最佳回复 | 按钮点击 | POST/post/{postId}/best-reply |

| 投递申请 | 表单提交 | POST/post/{postId}/apply |
| 切换帖子类型 | Tab切换 | 本地状态切换 |
| 切换分区 | Tab切换 | 本地状态切换 |

| 点赞/抱抱动画 | 按钮点击 | 触发点赞动画 |

### ChatSection.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取聊天记录 | useEffect | GET/chat/history/{sectionId} |
| 发送聊天消息 | 表单提交 | POST/chat/message |

### AnnouncementSection.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取公告列表 | useEffect | GET/circle/{circleId}/announcements |

### MemberSection.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取成员列表 | useEffect | GET/circle/{circleId}/members |

---

## 六、Profile模块（1个页面）

### Profile.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取用户信息 | useEffect | GET/user/{userId} |
| 更新个人信息 | 表单提交 | PUT/user/profile |
| 修改密码 | 模态框提交 | PUT/user/password |
| 修改邮箱 | 模态框提交 | PUT/user/email |
| 页面加载获取我的圈子 | useEffect | GET/user/circles |
| 上传头像 | 表单提交 | POST/upload/avatar |

| 上传图片 | 表单提交 | POST/upload/images |

---

## 七、Message模块（1个页面）

### Message.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取联系人列表 | useEffect | GET/message/contacts |
| 获取聊天历史 | 点击联系人 | GET/message/history/{userId} |
| 发送私信 | 表单提交 | POST/message/send |
| 标记消息已读 | 按钮点击 | POST/message/read/{userId} |
| 标记全部已读 | 按钮点击 | POST/message/read-all |

| 切换联系人 | 点击联系人 | 本地状态切换 |
| 切换聊天对象 | 点击联系人 | 本地状态切换 |

---

## 八、Notification模块（1个页面）

### Notification.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取通知列表 | useEffect | GET/notification/list |
| 标记通知已读 | 按钮点击 | POST/notification/read |
| 标记全部已读 | 按钮点击 | POST/notification/read-all |
| 删除通知 | 按钮点击 | DELETE/notification/{notificationId} |
| 切换通知类型 | Tab切换 | 本地状态切换 |

---

## 九、Admin模块（4个页面）

### AdminDashboard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取圈子详情 | useEffect | GET/circle/{circleId} |
| 删除圈子 | 按钮点击 | DELETE/circle/{circleId} |

### DataOverview.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取圈子统计 | useEffect | GET/admin/circle/{circleId}/stats |
| 页面加载获取成员列表 | useEffect | GET/admin/circle/{circleId}/members |
| 移除成员 | 按钮点击 | DELETE/admin/member/{memberId} |

### SectionManagement.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取帖子分区 | useEffect | GET/section/{circleId}?type=post |
| 页面加载获取聊天分区 | useEffect | GET/section/{circleId}?type=chat |
| 创建帖子分区 | 表单提交 | POST/section |
| 创建聊天分区 | 表单提交 | POST/section |
| 删除分区 | 按钮点击 | DELETE/section/{sectionId} |

### PostManagement.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 页面加载获取帖子列表 | useEffect | GET/post/circle/{circleId}/posts |
| 删除帖子 | 按钮点击 | DELETE/post/{postId} |
| 查看帖子详情 | 点击帖子 | 跳转到帖子列表页 |

| 分页 | 按钮点击 | 本地状态切换 |

---

## 十、UserHoverCard组件

### UserHoverCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 悬浮时获取用户简要信息 | useEffect | GET/user/{userId}/brief |

---

## 十一、CommentSection组件
### CommentSection.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 发表评论 | 表单提交 | onAddComment(content) |
| 回复评论 | 表单提交 | onAddComment(content, parentId) |
| 点赞评论 | 按钮点击 | onLikeComment(commentId) |
| 删除评论 | 按钮点击 | onDeleteComment(commentId) |

---

## 十二、PostEditor组件
### PostEditor.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 发布帖子 | 表单提交 | onPublish(post) |

---

## 十三、PostCard组件

### NormalPostCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 点赞帖子 | 按钮点击 | 本地状态更新likes |
| 拉踩帖子 | 按钮点击 | 本地状态更新dislikes |

### HelpPostCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 点赞帖子 | 按钮点击 | 本地状态更新likes |

### RecruitPostCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 投递申请 | 按钮点击 | 本地状态更新applied |

### AnonymousPostCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 抱抱帖子 | 按钮点击 | 本地状态更新likes |

---

## 十四、Header组件
### Header.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 获取当前用户 | useEffect | GET/auth/me |
| 登出 | 按钮点击 | POST/auth/logout |

---

## 十五、Avatar组件
### Avatar.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用， 畏渲染头像 |

---

## 十六、UserCard组件
### UserCard.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用， 畏跳转到用户主页 |

---

## 十七、ConfirmDialog组件
### ConfirmDialog.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用 | 热确认对话框 |

---

## 十八、Toast组件
### Toast.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用 | 热显示提示消息 |

---

## 十九、PageContainer组件
### PageContainer.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用 | 烰页面容器布局 |

---

## 二十、AuthRoute组件
### AuthRoute.tsx
| 功能 | 触发方式 | API |
|------|------|---------|-----|
| 无API调用 | 烰路由守卫 |

---

## API统计汇总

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

## 修复的问题

| 文件 | 问题 | 修复 |
|------|------|------|
| PostManagement.tsx | 使用post.hugs | 改为post.likes |
| PostEditor.tsx | 使用hugs: 0 | 已删除hugs字段 |
| types/post.ts | Comment缺少parentId | 已添加parentId字段 |

---

**报告生成时间**: 2026-04-03  
**报告版本**: v2.0.0（完整版）
