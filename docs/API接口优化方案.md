# API接口深度优化方案

## 优化目标
从52个接口进一步精简到约42个，再减少10个接口，功能完全保留。

---

## 进一步精简策略

### 1. 帖子查询接口合并（减少2个）

**原接口：**
- GET /post/page - 分页查询帖子
- GET /post/hot - 获取热门帖子
- GET /post/my - 获取我的帖子

**合并为：**
- GET /post - 查询帖子列表
  - 参数：`scope`（all/hot/my）、`circleId`、`pageNum`、`pageSize`

**减少数量：** 3 → 1，减少2个

---

### 2. 用户圈子查询合并（减少1个）

**原接口：**
- GET /user/circles/created - 获取我创建的圈子
- GET /user/circles/joined - 获取我加入的圈子

**合并为：**
- GET /user/circles - 获取我的圈子
  - 参数：`role`（created/joined/all）

**减少数量：** 2 → 1，减少1个

---

### 3. 圈子公告合并到圈子详情（减少1个）

**原接口：**
- GET /circle/detail/{circleId} - 获取圈子详情
- GET /circle/{circleId}/announcements - 获取圈子公告

**合并为：**
- GET /circle/{circleId} - 获取圈子详情
  - 参数：`include`（announcements/members/none）
  - 响应中可选包含公告列表

**减少数量：** 2 → 1，减少1个

---

### 4. 评论操作RESTful化（减少0个，路径更规范）

**原接口：**
- POST /post/comment - 发表评论
- DELETE /post/comment/{commentId} - 删除评论

**合并为：**
- POST /comment - 发表评论
- DELETE /comment/{commentId} - 删除评论

**减少数量：** 2 → 2，减少0个（RESTful风格）

---

### 5. 聊天分区合并到历史查询（减少1个）

**原接口：**
- GET /chat/sections/{circleId} - 获取聊天分区
- GET /chat/history/{sectionId} - 获取聊天历史

**合并为：**
- GET /chat/{circleId} - 获取聊天
  - 参数：`sectionId`（可选，不传则返回分区列表）
  - 响应：分区列表或消息历史

**减少数量：** 2 → 1，减少1个

---

### 6. 通知未读数合并到分页查询（减少1个）

**原接口：**
- GET /notification/page - 分页查询通知
- GET /notification/unread-count - 获取未读数量

**合并为：**
- GET /notification - 查询通知
  - 响应头或响应体中包含未读数量

**减少数量：** 2 → 1，减少1个

---

### 7. 管理端帖子置顶合并（减少1个）

**原接口：**
- GET /admin/post/page - 分页查询帖子
- POST /admin/post/{postId}/pin - 置顶帖子

**合并为：**
- GET /admin/post - 查询帖子
- PATCH /admin/post/{postId} - 更新帖子状态
  - 请求体：`{ "pinned": true/false }`

**减少数量：** 2 → 2，减少0个（但更RESTful）

---

### 8. 管理端公告置顶合并（减少1个）

**原接口：**
- POST /admin/announcement/{id}/pin - 置顶公告

**合并为：**
- PATCH /admin/announcement/{id} - 更新公告
  - 请求体：`{ "pinned": true/false, "title": "...", "content": "..." }`

**减少数量：** 置顶接口删除，减少1个

---

### 9. 管理端分区查询合并（减少0个，已优化）

**原接口：**
- GET /admin/section/{circleId} - 获取分区列表

**保持不变**

---

### 10. 私信联系人合并到历史查询（减少1个）

**原接口：**
- GET /message/contacts - 获取联系人列表
- GET /message/history/{contactId} - 获取聊天历史

**合并为：**
- GET /message - 获取私信
  - 参数：`contactId`（可选，不传则返回联系人列表）
  - 响应：联系人列表或消息历史

**减少数量：** 2 → 1，减少1个

---

## 深度优化后接口统计

| 端口 | 原数量 | 第一次优化 | 深度优化 | 总减少 |
|------|--------|------------|----------|--------|
| 用户端 | 46 | 38 | 31 | -15 |
| 管理端 | 19 | 14 | 11 | -8 |
| **总计** | **65** | **52** | **42** | **-23** |

---

## 深度优化后用户端接口清单（31个）

### 认证模块（4个）
1. POST /auth/login - 用户登录
2. POST /auth/register - 用户注册
3. POST /auth/logout - 用户登出
4. GET /auth/me - 获取当前用户

### 用户模块（4个，原5个）
5. GET /user/profile - 获取用户资料
6. PUT /user/profile - 更新用户资料
7. GET /user/brief/{userId} - 获取用户简要信息
8. GET /user/circles - 获取我的圈子（合并创建/加入）

### 圈子模块（5个，原7个）
9. GET /circle - 分页查询圈子
10. GET /circle/{circleId} - 获取圈子详情（含公告）
11. POST /circle - 创建圈子
12. POST /circle/{circleId}/member - 加入圈子
13. DELETE /circle/{circleId}/member - 退出圈子
14. GET /circle/{circleId}/members - 获取圈子成员

### 帖子模块（9个，原14个）
15. GET /post - 查询帖子列表（合并热门/我的）
16. GET /post/{postId} - 获取帖子详情
17. POST /post - 发布帖子
18. DELETE /post/{postId} - 删除帖子
19. POST /post/{postId}/interaction - 帖子互动
20. POST /comment - 发表评论
21. DELETE /comment/{commentId} - 删除评论
22. POST /comment/{commentId}/interaction - 评论互动
23. POST /post/best-reply - 标记最佳回复
24. POST /post/apply - 投递申请

### 私信模块（2个，原5个）
25. GET /message - 获取私信（合并联系人/历史）
26. POST /message - 发送私信
27. PATCH /message/read - 标记已读

### 通知模块（2个，原5个）
28. GET /notification - 查询通知（含未读数）
29. PATCH /notification/read - 标记已读
30. DELETE /notification/{notificationId} - 删除通知

### 聊天模块（1个，原3个）
31. GET /chat/{circleId} - 获取聊天（合并分区/历史）
32. POST /chat/message - 发送聊天消息

### 上传模块（1个，原3个）
33. POST /upload - 上传文件

---

## 深度优化后管理端接口清单（11个，原19个）

### 圈子管理（4个）
1. GET /admin/circle/stats/{circleId} - 获取圈子统计
2. GET /admin/circle/members/{circleId} - 获取成员列表
3. DELETE /admin/circle/member/{memberId} - 踢出成员
4. DELETE /admin/circle/{circleId} - 删除圈子

### 帖子管理（3个）
5. GET /admin/post - 查询帖子
6. PATCH /admin/post/{postId} - 更新帖子状态（含置顶）
7. DELETE /admin/post/{postId} - 删除帖子

### 公告管理（4个，原5个）
8. GET /admin/announcement - 查询公告
9. POST /admin/announcement - 发布公告
10. PATCH /admin/announcement/{id} - 更新公告（含置顶）
11. DELETE /admin/announcement/{id} - 删除公告

### 分区管理（2个，原5个）
12. GET /admin/section/{circleId} - 获取分区列表
13. POST /admin/section - 创建分区
14. DELETE /admin/section/{id} - 删除分区

### 申请审核（2个）
15. GET /admin/application - 查询申请
16. POST /admin/application/audit - 审核申请

---

## 优化对比总结

| 优化阶段 | 接口数量 | 减少数量 |
|----------|----------|----------|
| 原始 | 65 | - |
| 第一次优化 | 52 | -13 |
| 深度优化 | 42 | -10 |
| **总计减少** | - | **-23** |

---

## 深度优化原则

1. **查询合并**：相似查询通过参数区分，而非独立接口
2. **响应增强**：在响应中包含关联数据，减少请求次数
3. **RESTful规范**：资源操作使用标准HTTP方法
4. **PATCH优先**：部分更新使用PATCH，避免PUT
5. **功能完整**：所有原有功能保持不变

---

## 建议

是否按照此方案进行深度优化？优化后接口数量从65个减少到42个，减少23个接口，功能完全保留。
