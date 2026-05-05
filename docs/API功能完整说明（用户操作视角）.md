# 知源前端 API 功能完整说明（用户操作视角）

> 本文档从**用户实际操作**的角度，描述每一个API接口在什么场景下被触发、用户做了什么操作、请求了哪些数据、返回了哪些数据。
> **本版本已根据前端页面实际情况修正，与之前版本有重大差异。**

---

## 一、认证模块（4个API）

### 1.1 用户登录

| 项目 | 内容 |
|------|------|
| **用户操作** | 在登录页面输入邮箱和密码，点击"登录"按钮 |
| **触发页面** | [Login.tsx](../src/views/Auth/Login.tsx) — 登录页 |
| **调用时机** | 点击登录按钮时 |
| **接口** | `POST /api/v1/auth/login` |
| **请求数据** | `{ email: "user@example.com", password: "123456" }` |
| **返回数据** | `{ user: { id, username, email, status, avatar, tag, bio, createdAt }, token: "jwt令牌", refreshToken: "刷新令牌", expiresIn: 7200 }` |
| **后续行为** | 将token存入localStorage，跳转到首页，用户状态更新为已登录 |

### 1.2 用户注册

| 项目 | 内容 |
|------|------|
| **用户操作** | 在注册页面填写用户名、邮箱、密码和确认密码，点击"注册"按钮 |
| **触发页面** | [Register.tsx](../src/views/Auth/Register.tsx) — 注册页 |
| **调用时机** | 点击注册按钮时 |
| **接口** | `POST /api/v1/auth/register` |
| **请求数据** | `{ username: "张三", email: "user@example.com", password: "123456", confirmPassword: "123456" }` |
| **返回数据** | 同登录接口（含 user + token） |
| **后续行为** | 自动登录并跳转到首页 |

### 1.3 用户登出

| 项目 | 内容 |
|------|------|
| **用户操作** | 点击顶部导航栏右侧的"退出"或"登出"按钮 |
| **触发页面** | [Header.tsx](../src/components/common/Header/Header.tsx) — 全局导航头部 |
| **调用时机** | 点击登出按钮时 |
| **接口** | `POST /api/v1/auth/logout` |
| **请求数据** | 无（携带Authorization头中的token） |
| **返回数据** | 无 |
| **后续行为** | 清除本地存储的token，跳转到登录页 |

### 1.4 获取当前用户信息

| 项目 | 内容 |
|------|------|
| **用户操作** | 页面自动执行（用户无感知），刷新页面或首次访问时 |
| **触发位置** | [authStore.ts](../src/store/authStore.ts) — 全局状态管理 |
| **调用时机** | 应用初始化、页面刷新时自动调用 |
| **接口** | `GET /api/v1/auth/me` |
| **请求数据** | 无（携带token） |
| **返回数据** | `{ id, username, email, status, avatar, tag, bio, phone?, createdAt }` |
| **后续行为** | 更新全局用户状态，显示用户头像/昵称等信息 |

---

## 二、用户模块（5个API）

### 2.1 查看用户简要信息

| 项目 | 内容 |
|------|------|
| **用户操作** | 在帖子作者信息区、评论者信息区、用户悬浮卡片等位置查看用户摘要 |
| **触发组件** | [UserCard.tsx](../src/components/common/UserCard/UserCard.tsx) — 用户卡片 |
| **调用时机** | 组件渲染时 |
| **接口** | `GET /api/v1/user/{userId}/brief` |
| **请求数据** | 路径参数 userId |
| **返回数据** | `{ id, username, avatar, tag, bio, memberships: [{ circleId, circleName, circleType, role, contribution }] }` |
| **展示内容** | 基本信息 + 该用户加入的圈子列表及角色 |

> **修正说明**：之前错误地描述了`getUserById`用于用户卡片，现在统一使用`getUserBriefInfo`。

### 2.2 编辑个人资料

| 项目 | 内容 |
|------|------|
| **用户操作** | 在个人中心→资料编辑页面，修改用户名/简介/标签后点击"保存" |
| **触发页面** | [Profile.tsx](../src/views/Profile/Profile.tsx) — 个人主页 |
| **调用时机** | 点击保存按钮时 |
| **接口** | `PUT /api/v1/user/profile` |
| **请求数据** | `{ username?: "新昵称", bio?: "新的个人简介", tag?: "新标签" }`（只传修改的字段） |
| **返回数据** | 无 |
| **后续行为** | 显示"保存成功"提示，全局用户信息同步更新 |

### 2.3 修改密码

| 项目 | 内容 |
|------|------|
| **用户操作** | 在个人中心→账号安全区域，输入旧密码、新密码、确认新密码，点击"确认修改" |
| **触发页面** | [Profile.tsx](../src/views/Profile/Profile.tsx) — 个人主页 |
| **调用时机** | 点击确认修改按钮时 |
| **接口** | `PUT /api/v1/user/password` |
| **请求数据** | `{ oldPassword: "旧密码", newPassword: "新密码", confirmPassword: "确认新密码" }` |
| **返回数据** | `{ success: true, message: "密码修改成功" }` |
| **后续行为** | 提示修改成功，可选择重新登录 |

### 2.4 修改邮箱

| 项目 | 内容 |
|------|------|
| **用户操作** | 在个人中心→账号安全区域，输入新邮箱、验证码、当前密码，点击"确认修改" |
| **触发页面** | [Profile.tsx](../src/views/Profile/Profile.tsx) — 个人主页 |
| **调用时机** | 点击确认修改按钮时 |
| **接口** | `PUT /api/v1/user/email` |
| **请求数据** | `{ newEmail: "new@example.com", verifyCode: "123456", password: "当前密码" }` |
| **返回数据** | `{ success: true, message: "邮箱修改成功" }` |

### 2.5 获取我加入的圈子

| 项目 | 内容 |
|------|------|
| **用户操作** | 进入个人中心→我的圈子页面，自动加载 |
| **触发页面** | [Profile.tsx](../src/views/Profile/Profile.tsx) — 个人主页（我的圈子Tab） |
| **调用时机** | 进入页面或切换到我的圈子Tab时 |
| **接口** | `GET /api/v1/user/circles?role=all&page=1&pageSize=20` |
| **请求数据** | role: "created"(创建的) / "joined"(加入的) / "all"(全部)；分页参数 |
| **返回数据** | `{ list: [{ circleId, circleName, circleType, coverImage, role, memberCount, postCount, joinedAt }], pagination: { page, pageSize, total, totalPages } }` |
| **展示内容** | 圈子封面图、名称、类型标签、我的角色、成员数、帖子数、加入时间 |

---

## 三、圈子模块（9个API）

### 3.1 浏览圈子广场

| 项目 | 内容 |
|------|------|
| **用户操作** | 访问圈子广场页面，浏览所有公开圈子；可按类型筛选、关键词搜索 |
| **触发页面** | [CircleSquare.tsx](../src/views/CircleSquare/CircleSquare.tsx) — 圈子广场 |
| **调用时机** | 进入页面时、切换筛选条件时、搜索时 |
| **接口** | `GET /api/v1/circle/list?type=normal&keyword=&page=1&pageSize=20` |
| **请求数据** | type(圈子类型筛选)、keyword(搜索关键词)、page、pageSize |
| **返回数据** | `{ list: [{ id, name, coverImage, description, type, tags, memberCount, postCount, createdAt }], pagination }` |
| **展示内容** | 圈子卡片列表：封面图、名称、描述、类型标签、成员数、帖子数 |

### 3.2 查看圈子详情

| 项目 | 内容 |
|------|------|
| **用户操作** | 从圈子广场点击某个圈子，进入圈子详情页 |
| **触发页面** | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx) — 圈子详情页 |
| **调用时机** | 进入页面时 |
| **接口** | `GET /api/v1/circle/{circleId}` |
| **请求数据** | 路径参数 circleId |
| **返回数据** | 圈子完整信息：基础信息(id,name,coverImage,description,type,tags,memberCount,postCount) + ownerId, ownerName, isMember(是否已加入) |
| **展示内容** | 圈子封面大图、名称、描述、标签、圈主信息、成员数/帖子数统计、是否已加入、帖子分区列表、聊天分区列表 |

> **修正说明**：圈子详情页**没有**"我的角色权限"Tab和"访问量趋势图"，已从文档移除相关描述。

### 3.3 创建圈子（第一步：基础信息）

| 项目 | 内容 |
|------|------|
| **用户操作** | 点击"创建圈子"按钮，填写圈子名称、选择类型、上传封面、写描述、添加标签，点击"下一步" |
| **触发页面** | [CircleCreate.tsx](../src/views/CircleCreate/CircleCreate.tsx) — 创建圈子页（第一步） |
| **调用时机** | 点击下一步按钮时 |
| **接口** | `POST /api/v1/circle` |
| **请求数据** | `{ name: "圈子名称", type: "normal"\|"emotion"\|"team"\|"business", description: "描述", coverImage: "图片URL", tags: ["标签1","标签2"] }` |
| **返回数据** | 创建成功的圈子信息（含circleId） |
| **后续行为** | 进入创建圈子第二步，创建分区 |

### 3.4 创建圈子（第二步：创建分区）

| 项目 | 内容 |
|------|------|
| **用户操作** | 在创建圈子第二步，添加帖子分区和聊天分区，点击"完成创建" |
| **触发页面** | [CircleCreate.tsx](../src/views/CircleCreate/CircleCreate.tsx) — 创建圈子页（第三步：配置分区） |
| **调用时机** | 点击完成创建按钮时 |
| **接口** | `POST /api/v1/admin/circle/{circleId}/post-section`（帖子分区）和 `POST /api/v1/admin/circle/{circleId}/chat-section`（聊天分区） |
| **请求数据** | `{ name: "分区名称" }`（帖子分区）或 `{ name: "分区名称" }`（聊天分区） |
| **返回数据** | SectionVO: `{ id, circleId, name, type }` |
| **事务逻辑** | 必须**先成功创建圈子**（返回circleId），**再依次创建所有分区**。如果分区创建失败，已创建的圈子会被**回滚删除** |
| **后续行为** | 跳转到新创建的圈子详情页，当前用户自动成为圈主 |

> **修正说明**：
> - 创建圈子分**三步**：基本信息 → 选择类型 → 配置分区
> - 第三步"配置分区"会调用API创建分区，但分区名称由用户在UI填写，type由圈子类型自动决定
> - **事务性保证**：用户点击"完成创建"后才真正调用API，如果任何分区创建失败，会自动删除已创建的圈子并提示错误
> - 如果用户在中间任何步骤放弃，不会有任何数据库记录产生

### 3.5 加入圈子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在圈子详情页或圈子广场，点击"加入圈子"按钮 |
| **触发页面** | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx), [CircleSquare.tsx](../src/views/CircleSquare/CircleSquare.tsx) |
| **调用时机** | 点击加入按钮时 |
| **接口** | `POST /api/v1/circle/{circleId}/join` |
| **请求数据** | 路径参数 circleId |
| **返回数据** | 无 |
| **后续行为** | 按钮变为"已加入"/"退出"，成员数+1 |

### 3.6 退出圈子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在圈子详情页，已加入状态下点击"退出圈子"按钮 |
| **触发页面** | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx) |
| **调用时机** | 点击退出按钮时（需二次确认） |
| **接口** | `POST /api/v1/circle/{circleId}/leave` |
| **请求数据** | 路径参数 circleId |
| **返回数据** | 无 |
| **注意** | 圈主无法直接退出圈子（需先转让或删除圈子） |

### 3.7 删除圈子

| 项目 | 内容 |
|------|------|
| **用户操作** | 圈主在管理后台确认删除圈子（不可逆操作） |
| **触发页面** | [AdminDashboard.tsx](../src/views/Admin/AdminDashboard.tsx) — 管理员仪表盘 |
| **调用时机** | 点击删除并确认时 |
| **接口** | `DELETE /api/v1/circle/{circleId}` |
| **请求数据** | 路径参数 circleId |
| **返回数据** | 无 |
| **后续行为** | 跳转到圈子广场，圈子及其所有数据被永久删除 |

### 3.8 获取圈子成员列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 在圈子详情页点击"成员"Tab，浏览圈子所有成员 |
| **触发页面** | [MemberSection.tsx](../src/views/CircleDetail/Members/MemberSection.tsx) — 成员列表页 |
| **调用时机** | 切换到成员Tab时 |
| **接口** | `GET /api/v1/circle/{circleId}/members?page=1&pageSize=20` |
| **请求数据** | circleId，分页参数 |
| **返回数据** | `{ list: [{ userId, circleId, username, avatar, tag, role("member"\|"admin"\|"owner"\|"vip"), contribution, joinedAt }], pagination }` |
| **展示内容** | 成员头像、昵称、标签、角色标识（圈主/管理员/成员，business圈显示VIP学员/普通学员/圈主）、贡献值、加入时间 |

> **修正说明**：
> - 角色显示规则：IP商业圈显示"VIP学员"、"普通学员"、"圈主"；其他圈子显示"圈主"、"成员"、"管理员"
> - 圈子详情页和成员管理页使用**同一个**API（`circleApi.getMembers`）

### 3.9 获取圈子分区列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 圈子详情页自动加载帖子分区和聊天分区（用户无感知） |
| **触发页面** | [CircleDetail.tsx](../src/views/CircleDetail/CircleDetail.tsx), [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) — 分区管理 |
| **调用时机** | 加载圈子详情时 |
| **接口** | `GET /api/v1/circle/{circleId}/sections` |
| **请求数据** | circleId |
| **返回数据** | `{ postSections: [{ id, circleId, name, type }], chatSections: [{ id, circleId, name, type }] }` |
| **用途** | 渲染帖子分区导航栏和聊天分区导航栏 |

---

## 四、帖子模块（13个API）

### 4.1 浏览热门帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 访问首页，默认显示"热门"Tab下的帖子列表 |
| **触发页面** | [HomeIndex.tsx](../src/views/Home/HomeIndex.tsx) — 首页 |
| **调用时机** | 进入首页时、下拉刷新时 |
| **接口** | `GET /api/v1/post/hot?page=1&pageSize=10` |
| **请求数据** | 分页参数 |
| **返回数据** | `{ list: [{ id, circleId, sectionId?, type, authorId?, authorName, authorAvatar, content, images[], isPinned, isHot, isAnonymous, createdAt }], pagination }` |
| **展示内容** | 帖子卡片流：作者头像+昵称、帖子内容预览、配图缩略图。按热度排序 |

> **修正说明**：热门帖子返回字段**不包含**点赞数、评论数、发布时间。

### 4.2 浏览实时帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在首页切换到"实时"Tab，查看最新发布的帖子 |
| **触发页面** | [HomeIndex.tsx](../src/views/Home/HomeIndex.tsx) — 首页 |
| **调用时机** | 切换到实时Tab时 |
| **接口** | `GET /api/v1/post/realtime?page=1&pageSize=10` |
| **请求数据** | 分页参数 |
| **返回数据** | 同4.1的Post列表结构 |
| **差异** | 排序方式不同（按发布时间倒序 vs 按热度排序） |

### 4.3 浏览圈子帖子列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 在圈子详情页的帖子区域，浏览该圈子的所有帖子；可按分区、类型筛选 |
| **触发页面** | [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx) — 帖子区域, [PostManagement.tsx](../src/views/Admin/Posts/PostManagement.tsx) — 帖子管理 |
| **调用时机** | 进入圈子帖子区时、切换分区/类型时、上拉加载更多时 |
| **接口** | `GET /api/v1/post/list?circleId=xxx&sectionId=yyy&type=normal&page=1&pageSize=20` |
| **请求数据** | circleId(必传)、sectionId(分区筛选)、type(帖子类型筛选)、分页 |
| **返回数据** | 同4.1的PaginatedResponse<Post> |
| **展示内容** | 帖子列表展示**完整内容**（不是摘要），用户可以直接阅读帖子内容。根据圈子类型显示不同的帖子卡片样式（普通帖/匿名帖/求助帖/招募帖） |

> **修正说明**：帖子列表展示完整内容，**不需要**点击展开详情（只有展开评论区）。

### 4.4 帖子管理列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员在帖子管理页面浏览圈子内所有帖子列表 |
| **触发页面** | [PostManagement.tsx](../src/views/Admin/Posts/PostManagement.tsx) — 帖子管理后台 |
| **调用时机** | 进入页面时 |
| **接口** | `GET /api/v1/post/list?circleId=xxx&page=1&pageSize=20` |
| **请求数据** | circleId(必传)、分页参数 |
| **返回数据** | PaginatedResponse<Post>，Post包含: id, content, type, authorId, authorName, authorAvatar, likeCount, dislikeCount, commentCount, createdAt |
| **展示内容** | 帖子管理以**表格形式**展示帖子列表，根据圈子类型不同展示不同列 |

**圈子类型与表格列对应关系**：

| 圈子类型 | 表格列 | 说明 |
|----------|--------|------|
| emotion（情感圈） | 帖子内容、用户(匿名)、抱抱数、回复数、发布时间、操作 | 匿名圈子不显示真实用户 |
| team（团队圈） | 帖子内容、用户、回复数/投递数、帖子类型(求助/招募/普通)、发布时间、操作 | 团队圈有求助帖和招募帖 |
| business（商业圈）/ normal（普通圈） | 帖子内容、用户、点赞数、拉踩数、回复数、发布时间、操作 | 标准帖子互动数据 |

> **修正说明**：
> - 帖子管理页面使用`getPosts`获取帖子列表，表格展示
> - 点击帖子内容跳转到帖子列表中定位该帖子（不是查看详情）
> - `getPostById`在前端**未被任何页面调用**，保留为内部/未来使用

### 4.5 发布帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在圈子详情页点击"发帖"按钮，选择分区、输入内容、上传图片，点击发布 |
| **触发组件** | [PostEditor.tsx](../src/components/circle/PostEditor.tsx) — 帖子编辑器 |
| **调用时机** | 点击发布按钮时 |
| **接口** | `POST /api/v1/post` |
| **请求数据** | `{ circleId, sectionId?, type: "normal"\|"anonymous"\|"help"\|"recruit", content: "帖子内容", images: ["url1","url2"], isAnonymous?: false }` |
| **返回数据** | 创建成功的新Post对象 |
| **后续行为** | 帖子列表自动刷新，新帖出现在列表顶部 |

### 4.6 删除帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 帖子作者/管理员在帖子操作菜单中点击"删除"（需确认） |
| **触发页面** | [PostManagement.tsx](../src/views/Admin/Posts/PostManagement.tsx) — 帖子管理后台 |
| **调用时机** | 确认删除时 |
| **接口** | `DELETE /api/v1/post/{postId}` |
| **请求数据** | postId |
| **返回数据** | 无 |
| **后续行为** | 帖子从列表中移除 |

### 4.7 点赞/抱抱帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在帖子卡片或详情页，点击点赞按钮（情感圈子显示为"抱抱"，其他圈子显示为"点赞"） |
| **触发组件** | [NormalPostCard.tsx](../src/components/circle/PostCard/NormalPostCard.tsx), [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx) |
| **调用时机** | 点击点赞按钮时 |
| **接口** | `POST /api/v1/post/{postId}/like` |
| **请求数据** | postId |
| **返回数据** | 无（乐观更新） |
| **后续行为** | 按钮高亮为已点赞状态；再次点击取消点赞 |

### 4.8 拉踩帖子

| 项目 | 内容 |
|------|------|
| **用户操作** | 在普通帖子卡片或详情页，点击拉踩/不喜欢按钮 |
| **触发组件** | [NormalPostCard.tsx](../src/components/circle/PostCard/NormalPostCard.tsx), [PostSection.tsx](../src/views/CircleDetail/Posts/PostSection.tsx) |
| **调用时机** | 点击拉踩按钮时 |
| **接口** | `POST /api/v1/post/{postId}/dislike` |
| **请求数据** | postId |
| **返回数据** | 无（乐观更新） |
| **后续行为** | 按钮高亮为已拉踩状态；再次点击取消拉踩 |

### 4.9 投递申请（招募帖）

| 项目 | 内容 |
|------|------|
| **用户操作** | 在招募帖子卡片中，点击"投递简历"按钮 |
| **触发组件** | [RecruitPostCard.tsx](../src/components/circle/PostCard/RecruitPostCard.tsx) |
| **调用时机** | 点击投递按钮时 |
| **接口** | `POST /api/v1/post/{postId}/apply` |
| **请求数据** | `{ message: "我想加入" }` (可选留言) |
| **返回数据** | 无 |
| **后续行为** | 按钮变为"已投递"状态 |

> **修正说明**：投递申请**不需要审核**，只显示申请人头像+昵称+留言+私信按钮。帖子作者在帖子详情页可以看到投递列表。

### 4.10 设置最佳回复（求助帖）

| 项目 | 内容 |
|------|------|
| **用户操作** | 帖子作者（求助帖发布者）在某条回复下方点击"评为最佳回复"按钮 |
| **触发页面** | [ReviewSection.tsx](../src/views/CircleDetail/Review/ReviewSection.tsx) — 帖子审核管理页 |
| **调用时机** | 点击"评为最佳回复"时 |
| **接口** | `PUT /api/v1/post/{postId}/best-reply` |
| **请求数据** | `{ commentId: "被设为最佳的评论ID" }` |
| **返回数据** | 无 |
| **后续行为** | 该回复标记为"最佳回复"，在评论区顶部高亮显示 |

### 4.11 获取评论列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 在帖子详情页展开评论区，浏览所有评论 |
| **触发组件** | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) — 评论组件 |
| **调用时机** | 展开评论区时、加载更多时 |
| **接口** | `GET /api/v1/post/{postId}/comments?page=1&pageSize=20` |
| **请求数据** | postId，分页参数 |
| **返回数据** | `{ list: [Comment数组], pagination }` Comment: `{ id, postId, parentId?, authorId, authorName, authorAvatar, content, isBest, createdAt, replies?: [子评论] }` |
| **展示内容** | 评论列表：头像+昵称+角色、评论内容、"最佳回复"标签、时间。支持嵌套回复展示 |

### 4.12 发表评论

| 项目 | 内容 |
|------|------|
| **用户操作** | 在帖子评论区输入框输入文字，点击"发送"发表评论；或在某条评论下点击"回复" |
| **触发组件** | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) |
| **调用时机** | 点击发送/回复按钮时 |
| **接口** | `POST /api/v1/post/{postId}/comments` |
| **请求数据** | `{ content: "评论内容", parentId?: "父评论ID(回复时必传)" }` |
| **返回数据** | 新创建的Comment对象 |
| **后续行为** | 评论出现在列表中；被回复者收到通知 |

### 4.13 删除评论

| 项目 | 内容 |
|------|------|
| **用户操作** | 评论作者/管理员在评论操作菜单中点击"删除"（需确认） |
| **触发组件** | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) |
| **调用时机** | 确认删除时 |
| **接口** | `DELETE /api/v1/post/{postId}/comments/{commentId}` |
| **请求数据** | postId, commentId |
| **返回数据** | 无 |
| **后续行为** | 评论从列表移除 |

### 4.14 点赞评论

| 项目 | 内容 |
|------|------|
| **用户操作** | 在评论区点击某条评论的点赞按钮 |
| **触发组件** | [CommentSection.tsx](../src/components/common/CommentSection/CommentSection.tsx) |
| **调用时机** | 点击评论点赞按钮时 |
| **接口** | `POST /api/v1/post/{postId}/comments/{commentId}/like` |
| **请求数据** | postId, commentId |
| **返回数据** | 无 |
| **后续行为** | 按钮高亮 |

---

## 五、聊天模块（2个API）

### 5.1 获取聊天消息历史

| 项目 | 内容 |
|------|------|
| **用户操作** | 进入圈子详情页的聊天分区，自动加载该分区的历史消息 |
| **触发页面** | [ChatSection.tsx](../src/views/CircleDetail/Chat/ChatSection.tsx) — 聊天区域 |
| **调用时机** | 选择/切换聊天分区时、滚动到顶部加载更多时 |
| **接口** | `GET /api/v1/chat/section/{sectionId}/messages?page=1&pageSize=50` |
| **请求数据** | sectionId（聊天分区ID），分页参数 |
| **返回数据** | `{ list: [ChatMessage数组], pagination }` ChatMessage: `{ id, circleId, sectionId, senderId, senderName?, senderAvatar?, content, type("text"|"image"), isAnonymous?, createdAt }` |
| **展示内容** | 消息气泡列表：发送者昵称（匿名则隐藏）、消息内容（文本/图片）、时间。自己发的消息靠右，别人的靠左 |

### 5.2 发送聊天消息

| 项目 | 内容 |
|------|------|
| **用户操作** | 在聊天输入框输入文字/粘贴图片，点击发送或按回车 |
| **触发页面** | [ChatSection.tsx](../src/views/CircleDetail/Chat/ChatSection.tsx) — 聊天区域 |
| **调用时机** | 点击发送按钮/按回车时 |
| **接口** | `POST /api/v1/chat/section/{sectionId}/message` |
| **请求数据** | `{ sectionId: "当前分区ID", content: "消息内容", type: "text", isAnonymous: false }` |
| **返回数据** | 新发送的ChatMessage对象 |
| **后续行为** | 消息立即出现在聊天列表底部（乐观更新） |

---

## 六、私信模块（4个API）

### 6.1 获取联系人列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 进入私信页面，左侧显示所有有过私信往来的联系人 |
| **触发页面** | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) — 私信页 |
| **调用时机** | 进入私信页时 |
| **接口** | `GET /api/v1/message/contacts` |
| **请求数据** | 无 |
| **返回数据** | ContactVO数组: `[{ id, userId, username, avatar, tag?, lastMessage: "最后一条消息预览", lastMessageTime, unreadCount, isOnline? }]` |
| **展示内容** | 联系人列表：头像、昵称、最后一条消息预览、时间、未读数红点 |

### 6.2 获取私信聊天记录

| 项目 | 内容 |
|------|------|
| **用户操作** | 在私信页面左侧点击某个联系人，右侧显示与该联系人的聊天记录 |
| **触发页面** | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) — 私信页 |
| **调用时机** | 切换联系人时、滚动加载更多时 |
| **接口** | `GET /api/v1/message/history/{userId}?page=1&pageSize=30` |
| **请求数据** | userId（对方用户ID），分页参数 |
| **返回数据** | `{ list: [PrivateMessageVO数组], pagination }` PrivateMessageVO: `{ id, senderId, receiverId, content, isRead, createdAt }` |
| **展示内容** | 私信对话界面：消息气泡、时间戳、已读/未读状态 |

### 6.3 发送私信

| 项目 | 内容 |
|------|------|
| **用户操作** | 在私信聊天框输入文字/粘贴图片，点击发送 |
| **触发页面** | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) — 私信页 |
| **调用时机** | 点击发送按钮/按回车时 |
| **接口** | `POST /api/v1/message/send` |
| **请求数据** | `{ receiverId: "接收者用户ID", content: "私信内容" }` |
| **返回数据** | 新发送的PrivateMessageVO对象 |
| **后续行为** | 消息出现在对话框，对方收到新消息通知 |

### 6.4 标记私信已读

| 项目 | 内容 |
|------|------|
| **用户操作** | 打开与某位联系人的对话时，自动将该联系人的未读消息标记为已读 |
| **触发页面** | [DirectMessage.tsx](../src/views/DirectMessage/DirectMessage.tsx) — 私信页 |
| **调用时机** | 切换联系人时 |
| **接口** | `POST /api/v1/message/read/{userId}` |
| **请求数据** | userId（联系人ID） |
| **返回数据** | 无 |
| **后续行为** | 该联系人的未读数归零 |

---

## 七、通知模块（3个API）

### 7.1 获取通知列表

| 项目 | 内容 |
|------|------|
| **用户操作** | 点击顶部导航的通知铃铛图标，展开通知面板 |
| **触发页面** | [Notification.tsx](../src/views/Notification/Notification.tsx) — 通知页/面板 |
| **调用时机** | 打开通知面板时、切换通知分类时、下拉加载更多时 |
| **接口** | `GET /api/v1/notification/list?type=post&page=1&pageSize=20` |
| **请求数据** | type: "post"(帖子相关) / "circle"(圈子相关) / "system"(系统通知)；分页参数 |
| **返回数据** | `{ list: [NotificationVO数组], pagination: { page, pageSize, total, totalPages }, unreadCount: 12 }` NotificationVO: `{ id, type, title, content?, sourceId?, sourceType?, isRead, createdAt }` |
| **展示内容** | 通知列表：图标（根据type区分）、标题、内容摘要、时间、未读/已读状态 |

> **修正说明**：**不存在**创建通知API，通知由系统自动创建。

### 7.2 标记通知已读（单条或全部）

| 项目 | 内容 |
|------|------|
| **用户操作** | 在通知列表中点击某条未读通知，或点击"全部已读"按钮 |
| **触发页面** | [Notification.tsx](../src/views/Notification/Notification.tsx) |
| **调用时机** | 点击单条通知时 或 点击全部已读按钮时 |
| **接口** | `POST /api/v1/notification/read` |
| **请求数据** | `{ ids?: ["notificationId1", "notificationId2"] }` (单条或批量) 或 `{ all: true }` (全部) |
| **返回数据** | 无 |
| **后续行为** | 被标记的通知变为已读状态，未读总数相应减少 |

> **修正说明**：之前错误地分为两个API（`markAsRead`和`markAllAsRead`），现已合并为一个API。

### 7.3 删除通知

| 项目 | 内容 |
|------|------|
| **用户操作** | 在通知列表中点击某条通知的删除按钮 |
| **触发页面** | [Notification.tsx](../src/views/Notification/Notification.tsx) |
| **调用时机** | 确认删除时 |
| **接口** | `DELETE /api/v1/notification/{notificationId}` |
| **请求数据** | notificationId |
| **返回数据** | 无 |
| **后续行为** | 通知从列表移除 |

---

## 八、上传模块（2个API）

### 8.1 上传图片

| 项目 | 内容 |
|------|------|
| **用户操作** | 在发帖编辑器中点击图片按钮，选择本地图片文件（jpg/png/gif/webp，最大5MB） |
| **触发组件** | [PostEditor.tsx](../src/components/circle/PostEditor.tsx) — 发帖编辑器 |
| **调用时机** | 选择图片文件后自动上传 |
| **接口** | `POST /api/v1/upload/image` (Content-Type: multipart/form-data) |
| **请求数据** | FormData: file（图片文件） |
| **返回数据** | `{ url: "https://cdn.example.com/images/xxx.jpg", filename: "photo.jpg", size: 102400 }` |
| **后续行为** | 图片URL存入帖子草稿，编辑器中显示图片预览 |

> **修正说明**：上传多张图片时，循环调用此API。**不存在**单独的批量上传API。

### 8.2 上传头像

| 项目 | 内容 |
|------|------|
| **用户操作** | 在个人中心→资料编辑页，点击头像区域的"更换头像"按钮，选择本地图片 |
| **触发页面** | [Profile.tsx](../src/views/Profile/Profile.tsx) — 个人主页 |
| **调用时机** | 选择头像图片后自动上传 |
| **接口** | `POST /api/v1/upload/avatar` (Content-Type: multipart/form-data) |
| **请求数据** | FormData: file（图片文件，仅支持 jpg/png，最大2MB） |
| **返回数据** | `{ url, filename, size }` |
| **后续行为** | 头像立即更新显示，全局用户信息同步 |

---

## 九、管理模块（7个API）

### 9.1 获取圈子统计数据

| 项目 | 内容 |
|------|------|
| **用户操作** | 圈主/管理员进入管理后台→数据概览页面，自动加载统计数据 |
| **触发页面** | [DataOverview.tsx](../src/views/Admin/Data/DataOverview.tsx) — 数据概览 |
| **调用时机** | 进入数据概览页时 |
| **接口** | `GET /api/v1/admin/circle/{circleId}/stats` |
| **请求数据** | circleId |
| **返回数据** | CircleStats: `{ memberCount: 128, postCount: 512, viewCount: 10240, weeklyViews: [{ date: "2026-04-01", count: 1200 }, ...] }` |
| **展示内容** | 总成员数、总帖子数、近7天每日访问量折线图 |

### 9.2 移除圈子成员

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员在成员列表中点击某成员的"移除"按钮（需确认） |
| **触发页面** | [DataOverview.tsx](../src/views/Admin/Data/DataOverview.tsx) — 数据概览 |
| **调用时机** | 确认移除时 |
| **接口** | `DELETE /api/v1/admin/circle/{circleId}/member/{memberId}` |
| **请求数据** | circleId, memberId |
| **返回数据** | 无 |
| **后续行为** | 成员从列表移除，成员数-1，被移除用户失去圈子访问权 |

> **修正说明**：成员管理使用`circleApi.getMembers`获取成员列表（与圈子详情页共用），使用此API移除成员。**不存在**变更成员角色的API和操作。

### 9.3 创建圈子公告

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员在公告管理页面填写标题、内容，点击"发布公告" |
| **触发页面** | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) — 公告管理 |
| **调用时机** | 点击发布时 |
| **接口** | `POST /api/v1/admin/circle/{circleId}/announcement` |
| **请求数据** | `{ circleId, title: "公告标题", content: "公告正文内容", isPinned?: false }` |
| **返回数据** | Announcement: `{ id, circleId, title, content, isPinned, createdAt }` |
| **后续行为** | 新公告出现在公告列表顶部，圈子成员可见 |

### 9.4 编辑公告

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员点击已有公告的"编辑"按钮，修改标题/内容后保存 |
| **触发页面** | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) |
| **调用时机** | 点击保存时 |
| **接口** | `PUT /api/v1/admin/announcement/{announcementId}` |
| **请求数据** | `{ title?: "新标题", content?: "新内容", isPinned? }` |
| **返回数据** | 更新后的Announcement对象 |

### 9.5 删除公告

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员点击公告的"删除"按钮（需确认） |
| **触发页面** | [AnnouncementManagement.tsx](../src/views/Admin/Announcements/AnnouncementManagement.tsx) |
| **调用时机** | 确认删除时 |
| **接口** | `DELETE /api/v1/admin/announcement/{announcementId}` |
| **请求数据** | announcementId |
| **返回数据** | 无 |

### 9.6 创建分区（帖子分区/聊天分区）

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员在分区管理中输入分区名称，选择分区类型，点击"创建" |
| **触发页面** | [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) — 分区管理 |
| **调用时机** | 点击创建时 |
| **接口** | `POST /api/v1/admin/circle/{circleId}/post-section` |
| **请求数据** | `{ name: "分区名称", type: "normal"\|"help"\|"recruit"\|"anonymous"\|"public"\|"temp"\|"exclusive" }` |
| **返回数据** | SectionVO: `{ id, circleId, name, type }` |
| **后续行为** | 新分区出现在分区导航栏中 |

> **修正说明**：帖子分区和聊天分区使用**同一个**API创建，通过`type`字段区分类型。**不存在**单独的`createChatSection` API。

### 9.7 删除分区

| 项目 | 内容 |
|------|------|
| **用户操作** | 管理员在分区管理中点击某分区的"删除"按钮（需确认） |
| **触发页面** | [SectionManagement.tsx](../src/views/Admin/Sections/SectionManagement.tsx) — 分区管理 |
| **调用时机** | 确认删除时 |
| **接口** | `DELETE /api/v1/admin/section/{sectionId}` |
| **请求数据** | sectionId |
| **返回数据** | 无 |
| **后续行为** | 分区从导航栏移除 |

---

## 十、角色显示规则

| 圈子类型 | 角色显示 |
|----------|----------|
| IP商业圈 (business) | VIP学员、普通学员、圈主 |
| 其他圈子 (normal/emotion/team) | 圈主、成员、管理员 |

---

## 十一、API 调用流程总览

```
用户打开App → 自动调用 auth/me (获取当前用户)
    │
    ├── 首页 → post/hot + post/realtime (热门+实时帖子)
    │
    ├── 圈子广场 → circle/list (圈子列表)
    │   └── 点击圈子 → circle/{id} (圈子详情)
    │       ├── circle/{id}/sections (分区列表)
    │       ├── circle/{id}/members (成员列表)
    │       ├── post/list (帖子列表 - 直接展示完整内容)
    │       │   └── 展开评论区 → post/{id}/comments
    │       ├── chat/section/{id}/messages (聊天记录)
    │       └── 加入/退出 → circle/{id}/join|leave
    │
    ├── 个人中心 → user/circles (我的圈子)
    │   └── 编辑资料 → user/profile + upload/avatar
    │
    ├── 私信 → message/contacts (联系人)
    │   └── 点击联系人 → message/history/{id}
    │       └── 发消息 → message/send
    │
    ├── 通知 → notification/list
    │   └── 点击通知 → notification/read
    │
    └── 管理后台 → admin/circle/{id}/stats
        ├── admin/circle/{id}/members → removeMember (移除成员)
        ├── admin/announcement/* (公告CRUD)
        └── admin/section/* (分区CRUD)
```

---

*文档结束（修正版）*
