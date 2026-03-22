# 知源后端API文档

## 文档信息

| 属性 | 值 |
|------|-----|
| 文档名称 | 知源后端API文档 |
| 版本 | v2.0.0（深度优化版） |
| 基础URL | http://localhost:8080 |
| 认证方式 | Bearer Token (JWT) |
| 接口总数 | 42个（用户端31个 + 管理端11个） |

---

## 目录

1. [认证模块](#1-认证模块-apiv1clientauth)
2. [用户模块](#2-用户模块-apiv1clientuser)
3. [圈子模块](#3-圈子模块-apiv1clientcircle)
4. [帖子模块](#4-帖子模块-apiv1clientpost)
5. [私信模块](#5-私信模块-apiv1clientmessage)
6. [通知模块](#6-通知模块-apiv1clientnotification)
7. [聊天模块](#7-聊天模块-apiv1clientchat)
8. [上传模块](#8-上传模块-apiv1clientupload)
9. [管理端接口](#9-管理端接口-apiv1admin)
10. [VO对象定义](#10-vo对象定义)
11. [DTO对象定义](#11-dto对象定义)

---

## 统一响应格式

### 成功响应

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1711084800000,
  "requestId": "uuid-xxx-xxx"
}
```

### 分页响应

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 100,
    "pages": 10,
    "pageNum": 1,
    "pageSize": 10,
    "records": []
  },
  "timestamp": 1711084800000,
  "requestId": "uuid-xxx-xxx"
}
```

### 错误响应

```json
{
  "code": 400,
  "message": "请求参数错误",
  "errors": {
    "username": "用户名不能为空"
  },
  "timestamp": 1711084800000,
  "requestId": "uuid-xxx-xxx"
}
```

---

## 通用错误码

| 错误码 | 说明 |
|--------|------|
| 200 | 操作成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或Token过期 |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 409 | 资源冲突 |
| 422 | 参数校验失败 |
| 429 | 请求过于频繁 |
| 500 | 服务器内部错误 |
| 503 | 服务暂不可用 |
| 1001 | 用户不存在 |
| 1002 | 用户已存在 |
| 1003 | 密码错误 |
| 1004 | 邮箱已注册 |
| 2001 | 圈子不存在 |
| 2002 | 圈子已存在 |
| 2003 | 非圈子成员 |
| 2004 | 非圈子所有者 |
| 3001 | 帖子不存在 |
| 3002 | 帖子创建失败 |
| 4001 | 消息发送失败 |
| 5001 | 文件上传失败 |

---

## 分页参数规范

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| pageNum | int | 否 | 1 | 页码，最小值1 |
| pageSize | int | 否 | 10 | 每页条数，最大值100 |
| sortField | string | 否 | create_time | 排序字段 |
| sortType | string | 否 | desc | 排序类型(asc/desc) |

---

## 1. 认证模块 /api/v1/client/auth/

### 1.1 用户登录

**接口描述**: 用户登录，返回JWT Token。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/auth/login |
| 认证方式 | 无需认证 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明/校验规则 |
|--------|------|------|------|---------------|
| account | body | string | 是 | 账号（邮箱/手机号/用户名），2-50字符 |
| password | body | string | 是 | 密码，6-20字符 |

**请求示例:**

```json
POST /api/v1/client/auth/login
Content-Type: application/json

{
  "account": "user@example.com",
  "password": "password123"
}
```

**响应数据结构 (LoginVO):**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| token | string | JWT访问令牌 |
| refreshToken | string | 刷新令牌 |
| expiresIn | number | 过期时间（秒） |
| user | UserVO | 用户信息 |

**响应示例:**

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh-token-xxx",
    "expiresIn": 7200,
    "user": {
      "id": "1001",
      "username": "张三",
      "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan",
      "tag": "开发者",
      "bio": "全栈开发工程师",
      "email": "use***@example.com",
      "createdAt": "2024-01-15 10:30:00"
    }
  },
  "timestamp": 1711084800000,
  "requestId": "req-abc-123"
}
```

**异常场景与错误码:**

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 1001 | 用户不存在 |
| 1003 | 密码错误 |

---

### 1.2 用户注册

**接口描述**: 用户注册新账号。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/auth/register |
| 认证方式 | 无需认证 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明/校验规则 |
|--------|------|------|------|---------------|
| username | body | string | 是 | 用户名，2-20字符 |
| email | body | string | 是 | 邮箱地址 |
| password | body | string | 是 | 密码，6-20字符 |
| confirmPassword | body | string | 是 | 确认密码 |

**请求示例:**

```json
POST /api/v1/client/auth/register
Content-Type: application/json

{
  "username": "新用户",
  "email": "newuser@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**响应数据结构:** 同登录接口

**异常场景与错误码:**

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 1002 | 用户已存在 |
| 1004 | 邮箱已注册 |
| 422 | 两次密码不一致 |

---

### 1.3 用户登出

**接口描述**: 用户登出，注销当前Token。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/auth/logout |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:** 无

**响应示例:**

```json
{
  "code": 200,
  "message": "登出成功",
  "data": null,
  "timestamp": 1711084800000,
  "requestId": "req-abc-124"
}
```

---

### 1.4 获取当前用户

**接口描述**: 获取当前登录用户的详细信息。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/auth/me |
| 认证方式 | 需要登录 |

**请求参数:** 无

**响应数据结构:** UserVO

---

## 2. 用户模块 /api/v1/client/user/

### 2.1 获取用户资料

**接口描述**: 获取当前用户的详细资料。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/user/profile |
| 认证方式 | 需要登录 |

**响应数据结构 (UserVO):**

| 字段名 | 类型 | 脱敏说明 | 含义 |
|--------|------|----------|------|
| id | string | - | 用户ID |
| username | string | - | 用户名 |
| avatar | string | - | 头像URL |
| tag | string | - | 用户标签 |
| bio | string | - | 个人简介 |
| email | string | @前保留前3位 | 邮箱 |
| createdAt | string | - | 注册时间 |

---

### 2.2 更新用户资料

**接口描述**: 更新当前用户的资料信息。

| 属性 | 值 |
|------|-----|
| HTTP方法 | PUT |
| 请求路径 | /api/v1/client/user/profile |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| username | body | string | 否 | 用户名，2-20字符 |
| avatar | body | string | 否 | 头像URL |
| tag | body | string | 否 | 用户标签，最多50字符 |
| bio | body | string | 否 | 个人简介，最多500字符 |

**请求示例:**

```json
PUT /api/v1/client/user/profile
Content-Type: application/json

{
  "username": "新名字",
  "tag": "设计师",
  "bio": "热爱设计，专注用户体验"
}
```

---

### 2.3 获取用户简要信息

**接口描述**: 获取指定用户的简要公开信息。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/user/{userId}/brief |
| 认证方式 | 无需认证 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| userId | path | string | 是 | 用户ID |

**响应数据结构 (UserBriefVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 用户ID |
| username | string | 用户名 |
| avatar | string | 头像URL |
| tag | string | 用户标签 |

---

### 2.4 获取我的圈子

**接口描述**: 获取当前用户创建或加入的圈子列表。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/user/circles |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| role | query | string | 否 | 角色：created(创建的)/joined(加入的)/all(全部)，默认all |
| pageNum | query | int | 否 | 页码，默认1 |
| pageSize | query | int | 否 | 每页条数，默认10 |

**请求示例:**

```
GET /api/v1/client/user/circles?role=created&pageNum=1&pageSize=10
```

**响应数据结构:** CircleVO列表

---

## 3. 圈子模块 /api/v1/client/circle/

### 3.1 分页查询圈子

**接口描述**: 分页查询圈子列表，支持关键词搜索和类型筛选。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/circle |
| 认证方式 | 无需认证 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| keyword | query | string | 否 | 搜索关键词 |
| type | query | int | 否 | 圈子类型：0普通/1情感/2组队/3商业 |
| pageNum | query | int | 否 | 页码，默认1 |
| pageSize | query | int | 否 | 每页条数，默认10 |

**响应数据结构 (CircleVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 圈子ID |
| name | string | 圈子名称 |
| type | int | 类型 |
| coverImage | string | 封面图片 |
| memberCount | int | 成员数量 |
| postCount | int | 帖子数量 |
| ownerId | string | 圈主ID |
| ownerName | string | 圈主名称 |
| createdAt | string | 创建时间 |

---

### 3.2 获取圈子详情

**接口描述**: 获取圈子详细信息，可选包含公告列表。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/circle/{circleId} |
| 认证方式 | 无需认证 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |
| include | query | string | 否 | 包含内容：announcements/members/none，默认none |

**响应数据结构 (CircleDetailVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 圈子ID |
| name | string | 圈子名称 |
| type | int | 类型 |
| description | string | 圈子描述 |
| coverImage | string | 封面图片 |
| memberCount | int | 成员数量 |
| postCount | int | 帖子数量 |
| isMember | boolean | 当前用户是否已加入 |
| memberRole | int | 当前用户角色：0成员/1管理员/2圈主 |
| owner | UserBriefVO | 圈主信息 |
| announcements | List&lt;AnnouncementVO&gt; | 公告列表（include=announcements时返回） |
| createdAt | string | 创建时间 |

---

### 3.3 创建圈子

**接口描述**: 创建新圈子。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/circle |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| name | body | string | 是 | 圈子名称，2-100字符 |
| type | body | int | 是 | 类型：0普通/1情感/2组队/3商业 |
| description | body | string | 否 | 圈子描述，最多2000字符 |
| coverImage | body | string | 否 | 封面图片URL |

**请求示例:**

```json
POST /api/v1/client/circle
Content-Type: application/json

{
  "name": "技术交流圈",
  "type": 0,
  "description": "专注于技术分享与交流的圈子"
}
```

---

### 3.4 加入圈子

**接口描述**: 当前用户加入指定圈子。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/circle/{circleId}/member |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |

---

### 3.5 退出圈子

**接口描述**: 当前用户退出指定圈子。

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/client/circle/{circleId}/member |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |

---

### 3.6 获取圈子成员

**接口描述**: 获取圈子成员列表。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/circle/{circleId}/members |
| 认证方式 | 无需认证 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |
| role | query | int | 否 | 角色：0成员/1管理员/2圈主 |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

**响应数据结构 (CircleMemberVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 成员记录ID |
| userId | string | 用户ID |
| username | string | 用户名 |
| avatar | string | 头像 |
| role | int | 角色：0成员/1管理员/2圈主 |
| joinTime | string | 加入时间 |

---

## 4. 帖子模块 /api/v1/client/post/

### 4.1 查询帖子列表

**接口描述**: 查询帖子列表，支持多种查询范围。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/post |
| 认证方式 | 无需认证（scope=my时需要登录） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| scope | query | string | 否 | 查询范围：all(全部)/hot(热门)/my(我的)，默认all |
| circleId | query | string | 否 | 圈子ID（scope=all时必填） |
| sectionId | query | string | 否 | 分区ID |
| type | query | int | 否 | 帖子类型：0普通/1匿名/2求助/3招募 |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

**请求示例:**

```
GET /api/v1/client/post?scope=all&circleId=c001&pageNum=1&pageSize=10
GET /api/v1/client/post?scope=hot
GET /api/v1/client/post?scope=my
```

**响应数据结构 (PostVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 帖子ID |
| circleId | string | 圈子ID |
| circleName | string | 圈子名称 |
| title | string | 标题 |
| content | string | 内容摘要(前200字) |
| type | int | 类型 |
| author | UserBriefVO | 作者信息（匿名时为null） |
| likeCount | int | 点赞数 |
| dislikeCount | int | 拉踩数 |
| hugCount | int | 抱抱数 |
| commentCount | int | 评论数 |
| viewCount | int | 浏览数 |
| isPinned | boolean | 是否置顶 |
| createdAt | string | 创建时间 |

---

### 4.2 获取帖子详情

**接口描述**: 获取帖子详细信息，包含评论列表。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/post/{postId} |
| 认证方式 | 无需认证 |

**响应数据结构 (PostDetailVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 帖子ID |
| circleId | string | 圈子ID |
| circleName | string | 圈子名称 |
| title | string | 标题 |
| content | string | 完整内容(富文本) |
| images | List&lt;string&gt; | 图片列表 |
| type | int | 类型 |
| author | UserBriefVO | 作者信息 |
| likeCount | int | 点赞数 |
| dislikeCount | int | 拉踩数 |
| hugCount | int | 抱抱数 |
| commentCount | int | 评论数 |
| viewCount | int | 浏览数 |
| isPinned | boolean | 是否置顶 |
| isLiked | boolean | 当前用户是否点赞 |
| isDisliked | boolean | 当前用户是否拉踩 |
| isHugged | boolean | 当前用户是否抱抱 |
| comments | List&lt;CommentVO&gt; | 评论列表 |
| createdAt | string | 创建时间 |

---

### 4.3 发布帖子

**接口描述**: 发布新帖子。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/post |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | body | string | 是 | 所属圈子ID |
| title | body | string | 是 | 标题，2-200字符 |
| content | body | string | 是 | 内容，最多50000字符 |
| type | body | int | 是 | 类型：0普通/1匿名/2求助/3招募 |
| sectionId | body | string | 否 | 分区ID |
| isAnonymous | body | boolean | 否 | 是否匿名，默认false |
| images | body | List&lt;string&gt; | 否 | 图片URL列表，最多9张 |

---

### 4.4 删除帖子

**接口描述**: 删除帖子（仅作者或管理员可操作）。

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/client/post/{postId} |
| 认证方式 | 需要登录 |

---

### 4.5 帖子互动

**接口描述**: 对帖子进行互动操作（点赞/拉踩/抱抱），再次调用相同类型则取消。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/post/{postId}/interaction |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| postId | path | string | 是 | 帖子ID |
| type | body | string | 是 | 互动类型：like/dislike/hug |

**请求示例:**

```json
POST /api/v1/client/post/p001/interaction
Content-Type: application/json

{
  "type": "like"
}
```

**响应数据结构 (PostInteractionVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| likeCount | int | 更新后的点赞数 |
| dislikeCount | int | 更新后的拉踩数 |
| hugCount | int | 更新后的抱抱数 |
| isLiked | boolean | 当前用户是否已点赞 |
| isDisliked | boolean | 当前用户是否已拉踩 |
| isHugged | boolean | 当前用户是否已抱抱 |

---

### 4.6 发表评论

**接口描述**: 对帖子发表评论或回复评论。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/comment |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| postId | body | string | 是 | 帖子ID |
| parentId | body | string | 否 | 父评论ID（回复时必填） |
| content | body | string | 是 | 评论内容，最多1000字符 |
| isAnonymous | body | boolean | 否 | 是否匿名，默认false |

---

### 4.7 删除评论

**接口描述**: 删除评论（仅作者或管理员可操作）。

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/client/comment/{commentId} |
| 认证方式 | 需要登录 |

---

### 4.8 评论互动

**接口描述**: 对评论进行点赞，再次调用取消点赞。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/comment/{commentId}/interaction |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| commentId | path | string | 是 | 评论ID |
| type | body | string | 是 | 互动类型：like |

---

### 4.9 标记最佳回复

**接口描述**: 标记评论为最佳回复（仅帖子作者可操作）。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/post/best-reply |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| postId | body | string | 是 | 帖子ID |
| commentId | body | string | 是 | 评论ID |

---

### 4.10 投递申请

**接口描述**: 向招募帖子投递申请。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/post/apply |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| postId | body | string | 是 | 帖子ID |
| name | body | string | 是 | 姓名 |
| phone | body | string | 是 | 手机号 |
| email | body | string | 是 | 邮箱 |
| resume | body | string | 否 | 简历/介绍 |

---

## 5. 私信模块 /api/v1/client/message/

### 5.1 获取私信

**接口描述**: 获取私信联系人列表或与指定联系人的聊天历史。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/message |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| contactId | query | string | 否 | 联系人ID（不传则返回联系人列表） |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

**请求示例:**

```
GET /api/v1/client/message                    # 获取联系人列表
GET /api/v1/client/message?contactId=u002     # 获取与u002的聊天历史
```

**响应数据结构:**

- 不传contactId时返回 ContactVO 列表：

| 字段名 | 类型 | 含义 |
|--------|------|------|
| userId | string | 用户ID |
| username | string | 用户名 |
| avatar | string | 头像 |
| lastMessage | string | 最后一条消息 |
| lastMessageTime | string | 最后消息时间 |
| unreadCount | int | 未读消息数 |

- 传contactId时返回 MessageVO 列表：

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 消息ID |
| senderId | string | 发送者ID |
| receiverId | string | 接收者ID |
| content | string | 消息内容 |
| isRead | boolean | 是否已读 |
| createdAt | string | 发送时间 |

---

### 5.2 发送私信

**接口描述**: 发送私信给指定用户。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/message |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| receiverId | body | string | 是 | 接收者ID |
| content | body | string | 是 | 消息内容，最多5000字符 |

---

### 5.3 标记已读

**接口描述**: 标记私信已读，支持标记单个联系人或全部已读。

| 属性 | 值 |
|------|-----|
| HTTP方法 | PATCH |
| 请求路径 | /api/v1/client/message/read |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| contactId | body | string | 否 | 联系人ID（与all二选一） |
| all | body | boolean | 否 | 是否全部标记已读（与contactId二选一） |

**请求示例:**

```json
// 标记单个联系人消息已读
PATCH /api/v1/client/message/read
Content-Type: application/json

{
  "contactId": "1002"
}

// 标记全部消息已读
PATCH /api/v1/client/message/read
Content-Type: application/json

{
  "all": true
}
```

---

## 6. 通知模块 /api/v1/client/notification/

### 6.1 查询通知

**接口描述**: 分页查询通知列表，响应中包含未读数量。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/notification |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| type | query | string | 否 | 通知类型：like/comment/follow/system/application/post/hug/circle |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

**响应数据结构:**

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {
    "unreadCount": 5,
    "total": 100,
    "pages": 10,
    "pageNum": 1,
    "pageSize": 10,
    "records": [...]
  }
}
```

**NotificationVO:**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 通知ID |
| type | string | 类型 |
| title | string | 标题 |
| content | string | 内容 |
| isRead | boolean | 是否已读 |
| relatedId | string | 关联ID |
| relatedType | string | 关联类型 |
| createdAt | string | 创建时间 |

---

### 6.2 标记已读

**接口描述**: 标记通知已读，支持标记指定通知或全部已读。

| 属性 | 值 |
|------|-----|
| HTTP方法 | PATCH |
| 请求路径 | /api/v1/client/notification/read |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| ids | body | List&lt;string&gt; | 否 | 通知ID列表（与all二选一） |
| all | body | boolean | 否 | 是否全部标记已读（与ids二选一） |

---

### 6.3 删除通知

**接口描述**: 删除指定通知。

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/client/notification/{notificationId} |
| 认证方式 | 需要登录 |

---

## 7. 聊天模块 /api/v1/client/chat/

### 7.1 获取聊天

**接口描述**: 获取圈子聊天分区列表或指定分区的聊天历史。

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/client/chat/{circleId} |
| 认证方式 | 需要登录 |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |
| sectionId | query | string | 否 | 分区ID（不传则返回分区列表） |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

**请求示例:**

```
GET /api/v1/client/chat/c001                    # 获取聊天分区列表
GET /api/v1/client/chat/c001?sectionId=s001     # 获取分区聊天历史
```

**响应数据结构:**

- 不传sectionId时返回分区列表：

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 分区ID |
| name | string | 分区名称 |
| type | int | 类型：0公开/1临时/2匿名/3专属/4VIP |
| messageCount | int | 消息数量 |

- 传sectionId时返回消息列表：

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 消息ID |
| senderId | string | 发送者ID |
| senderName | string | 发送者名称 |
| senderAvatar | string | 发送者头像 |
| content | string | 消息内容 |
| createdAt | string | 发送时间 |

---

### 7.2 发送聊天消息

**接口描述**: 在指定分区发送聊天消息。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/chat/message |
| 认证方式 | 需要登录 |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| sectionId | body | string | 是 | 分区ID |
| content | body | string | 是 | 消息内容 |

---

## 8. 上传模块 /api/v1/client/upload/

### 8.1 上传文件

**接口描述**: 上传文件（图片/头像），支持单文件和多文件上传。

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/client/upload |
| 认证方式 | 需要登录 |
| Content-Type | multipart/form-data |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| files | body | file[] | 是 | 文件列表 |
| type | body | string | 否 | 类型：image(默认)/avatar |
| maxSize | body | int | 否 | 最大尺寸(KB)，默认10240 |

**响应数据结构 (UploadVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| url | string | 文件URL |
| filename | string | 文件名 |
| size | long | 文件大小(字节) |
| mimeType | string | MIME类型 |

**响应示例:**

```json
{
  "code": 200,
  "message": "上传成功",
  "data": [
    {
      "url": "https://cdn.example.com/images/abc123.jpg",
      "filename": "photo.jpg",
      "size": 102400,
      "mimeType": "image/jpeg"
    }
  ],
  "timestamp": 1711084800000,
  "requestId": "req-upload-001"
}
```

---

## 9. 管理端接口 /api/v1/admin/

### 9.1 圈子管理

#### 9.1.1 获取圈子统计

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/circle/{circleId}/stats |
| 认证方式 | 需要登录（圈主权限） |

**响应数据结构 (CircleStatsVO):**

| 字段名 | 类型 | 含义 |
|--------|------|------|
| memberCount | int | 成员总数 |
| postCount | int | 帖子总数 |
| todayPostCount | int | 今日发帖数 |
| todayMemberCount | int | 今日新增成员 |
| activeMemberCount | int | 活跃成员数(近7天) |

---

#### 9.1.2 获取成员列表

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/circle/{circleId}/members |
| 认证方式 | 需要登录（圈主权限） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |
| keyword | query | string | 否 | 搜索关键词 |
| role | query | int | 否 | 角色 |
| status | query | int | 否 | 状态 |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

---

#### 9.1.3 踢出成员

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/admin/circle/member/{memberId} |
| 认证方式 | 需要登录（圈主权限） |

---

#### 9.1.4 删除圈子

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/admin/circle/{circleId} |
| 认证方式 | 需要登录（圈主权限） |

---

### 9.2 帖子管理

#### 9.2.1 查询帖子

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/post |
| 认证方式 | 需要登录（圈主权限） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | query | string | 是 | 圈子ID |
| keyword | query | string | 否 | 搜索关键词 |
| type | query | int | 否 | 帖子类型 |
| status | query | int | 否 | 状态 |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

---

#### 9.2.2 更新帖子状态

| 属性 | 值 |
|------|-----|
| HTTP方法 | PATCH |
| 请求路径 | /api/v1/admin/post/{postId} |
| 认证方式 | 需要登录（圈主权限） |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| pinned | body | boolean | 否 | 是否置顶 |
| status | body | int | 否 | 状态 |

---

#### 9.2.3 删除帖子

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/admin/post/{postId} |
| 认证方式 | 需要登录（圈主权限） |

---

### 9.3 公告管理

#### 9.3.1 查询公告

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/announcement |
| 认证方式 | 需要登录（圈主权限） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | query | string | 是 | 圈子ID |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

---

#### 9.3.2 发布公告

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/admin/announcement |
| 认证方式 | 需要登录（圈主权限） |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | body | string | 是 | 圈子ID |
| title | body | string | 是 | 标题 |
| content | body | string | 是 | 内容 |

---

#### 9.3.3 更新公告

| 属性 | 值 |
|------|-----|
| HTTP方法 | PATCH |
| 请求路径 | /api/v1/admin/announcement/{id} |
| 认证方式 | 需要登录（圈主权限） |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| title | body | string | 否 | 标题 |
| content | body | string | 否 | 内容 |
| pinned | body | boolean | 否 | 是否置顶 |

---

#### 9.3.4 删除公告

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/admin/announcement/{id} |
| 认证方式 | 需要登录（圈主权限） |

---

### 9.4 分区管理

#### 9.4.1 获取分区列表

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/section/{circleId} |
| 认证方式 | 需要登录（圈主权限） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | path | string | 是 | 圈子ID |
| type | query | string | 否 | 类型：post/chat/all，默认all |

---

#### 9.4.2 创建分区

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/admin/section |
| 认证方式 | 需要登录（圈主权限） |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | body | string | 是 | 圈子ID |
| name | body | string | 是 | 分区名称 |
| type | body | int | 是 | 类型：0帖子/1聊天 |
| sortOrder | body | int | 否 | 排序，默认0 |

---

#### 9.4.3 删除分区

| 属性 | 值 |
|------|-----|
| HTTP方法 | DELETE |
| 请求路径 | /api/v1/admin/section/{id} |
| 认证方式 | 需要登录（圈主权限） |

---

### 9.5 申请审核

#### 9.5.1 查询申请

| 属性 | 值 |
|------|-----|
| HTTP方法 | GET |
| 请求路径 | /api/v1/admin/application |
| 认证方式 | 需要登录（圈主权限） |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| circleId | query | string | 是 | 圈子ID |
| status | query | int | 否 | 状态：0待审核/1已通过/2已拒绝 |
| pageNum | query | int | 否 | 页码 |
| pageSize | query | int | 否 | 每页条数 |

---

#### 9.5.2 审核申请

| 属性 | 值 |
|------|-----|
| HTTP方法 | POST |
| 请求路径 | /api/v1/admin/application/audit |
| 认证方式 | 需要登录（圈主权限） |
| Content-Type | application/json |

**请求参数:**

| 参数名 | 位置 | 类型 | 必填 | 说明 |
|--------|------|------|------|------|
| applicationId | body | string | 是 | 申请ID |
| status | body | int | 是 | 状态：1通过/2拒绝 |
| reason | body | string | 否 | 拒绝原因 |

---

## 10. VO对象定义

### UserVO

| 字段名 | 类型 | 脱敏说明 | 含义 |
|--------|------|----------|------|
| id | string | - | 用户ID |
| username | string | - | 用户名 |
| avatar | string | - | 头像URL |
| tag | string | - | 用户标签 |
| bio | string | - | 个人简介 |
| email | string | @前保留前3位 | 邮箱 |
| createdAt | string | - | 注册时间 |

### CircleVO

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 圈子ID |
| name | string | 圈子名称 |
| type | int | 类型：0普通/1情感/2组队/3商业 |
| coverImage | string | 封面图片 |
| memberCount | int | 成员数量 |
| postCount | int | 帖子数量 |
| ownerId | string | 圈主ID |
| ownerName | string | 圈主名称 |
| createdAt | string | 创建时间 |

### PostVO

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 帖子ID |
| circleId | string | 圈子ID |
| circleName | string | 圈子名称 |
| title | string | 标题 |
| content | string | 内容摘要 |
| type | int | 类型 |
| author | UserBriefVO | 作者信息 |
| likeCount | int | 点赞数 |
| dislikeCount | int | 拉踩数 |
| hugCount | int | 抱抱数 |
| commentCount | int | 评论数 |
| viewCount | int | 浏览数 |
| isPinned | boolean | 是否置顶 |
| createdAt | string | 创建时间 |

### CommentVO

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 评论ID |
| postId | string | 帖子ID |
| parentId | string | 父评论ID |
| author | UserBriefVO | 评论者信息 |
| content | string | 评论内容 |
| likeCount | int | 点赞数 |
| isBest | boolean | 是否最佳回复 |
| isLiked | boolean | 当前用户是否点赞 |
| replies | List&lt;CommentVO&gt; | 子评论列表 |
| createdAt | string | 创建时间 |

### NotificationVO

| 字段名 | 类型 | 含义 |
|--------|------|------|
| id | string | 通知ID |
| type | string | 类型 |
| title | string | 标题 |
| content | string | 内容 |
| isRead | boolean | 是否已读 |
| relatedId | string | 关联ID |
| relatedType | string | 关联类型 |
| createdAt | string | 创建时间 |

---

## 11. DTO对象定义

### LoginDTO

| 字段名 | 类型 | 必填 | 校验规则 | 说明 |
|--------|------|------|----------|------|
| account | string | 是 | @NotBlank, @Size(min=2, max=50) | 账号 |
| password | string | 是 | @NotBlank, @Size(min=6, max=20) | 密码 |

### RegisterDTO

| 字段名 | 类型 | 必填 | 校验规则 | 说明 |
|--------|------|------|----------|------|
| username | string | 是 | @NotBlank, @Size(min=2, max=20) | 用户名 |
| email | string | 是 | @NotBlank, @Email | 邮箱 |
| password | string | 是 | @NotBlank, @Size(min=6, max=20) | 密码 |
| confirmPassword | string | 是 | @NotBlank | 确认密码 |

### PostCreateDTO

| 字段名 | 类型 | 必填 | 校验规则 | 说明 |
|--------|------|------|----------|------|
| circleId | string | 是 | @NotBlank | 所属圈子ID |
| title | string | 是 | @NotBlank, @Size(max=200) | 标题 |
| content | string | 是 | @NotBlank, @Size(max=50000) | 内容 |
| type | int | 是 | @Min(0), @Max(3) | 类型 |
| sectionId | string | 否 | - | 分区ID |
| isAnonymous | boolean | 否 | - | 是否匿名 |
| images | List&lt;string&gt; | 否 | @Size(max=9) | 图片列表 |

---

## 附录

### A. HTTP状态码说明

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 204 | 无内容（删除成功） |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 409 | 资源冲突 |
| 422 | 参数校验失败 |
| 429 | 请求过于频繁 |
| 500 | 服务器内部错误 |

### B. 接口统计

| 模块 | 用户端 | 管理端 |
|------|--------|--------|
| 认证 | 4 | - |
| 用户 | 4 | - |
| 圈子 | 6 | 4 |
| 帖子 | 10 | 3 |
| 私信 | 3 | - |
| 通知 | 3 | - |
| 聊天 | 2 | - |
| 上传 | 1 | - |
| 公告 | - | 4 |
| 分区 | - | 3 |
| 申请 | - | 2 |
| **合计** | **33** | **16** |

**总接口数：49个**

---

**文档版本：** v2.0.0（深度优化版）  
**更新日期：** 2026-03-22  
**优化说明：** 从65个接口优化到49个，减少16个接口，功能完全保留
