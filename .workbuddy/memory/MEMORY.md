# 知源项目长期记忆

## 项目基本信息
- 项目路径：`d:/project/zhiyuanFlow`
- 技术栈：React + TypeScript + Vite（前端）
- 数据库：MySQL 8.0，schema 名 `zhiyuan`，共 17 张表
- 当前分支：`v1.0-前端`
- 数据库 SQL 位置：`C:/Users/LENOVO/Desktop/zhiyuan.sql`（最新版）

## API 文档
- OpenAPI 规范（机器可读）：`docs/openapi.yaml`（v2.0.0，OpenAPI 3.0.3）
- 可读版 Markdown：`docs/后端全量API文档.md`（v3.0.0，63个接口）
- API 基础路径：`/api/v1/`（认证模块 `/auth/`，用户 `/user/`，圈子 `/circle/`，帖子 `/post/`）
- 管理接口路径：`/api/v1/admin/`（不是 client/admin）

## 数据库关键约定
- 所有 bigint ID 在 JSON 中以 string 传输
- `t_circle_member.role`：0-普通成员 / 1-管理员 / 2-圈主（无 vip 角色）
- `t_post_base.type`：0-普通 / 1-匿名 / 2-求助 / 3-招募
- `t_post_interaction.type`：0-点赞抱抱 / 1-拉踩 / 2-回复评论 / 3-投递申请
- `t_circle_base.weekly_views`：JSON `[{date, count}]`（API 层使用 count 而非 views）
- 点赞和抱抱共用同一字段 `like_count`，前端按圈子类型显示文案

## API 层枚举类型约定（v2.0.0+）

所有枚举字段在 JSON 中以 **string** 类型传输，与前端 TypeScript 类型保持一致：

| 枚举 | 前端/API 值 | 数据库值 |
|------|-------------|----------|
| CircleType | `normal`/`emotion`/`team`/`business` | 0/1/2/3 |
| PostType | `normal`/`anonymous`/`help`/`recruit` | 0/1/2/3 |
| MemberRole | `member`/`admin`/`owner` | 0/1/2 |
| NotificationType | `like`/`comment`/`follow`/`system`/`application`/`post`/`hug`/`circle` | 0-7 |
| ApplicationStatus | `pending`/`accepted`/`rejected` | 0/1/2 |
| SectionType | `post`/`chat` | 0/1 |
| MessageType | `text`/`image`/`file` | 0/1/2 |
| UserStatus | `normal`/`banned`/`deleted` | 0/1/2 |

## 分页响应结构（v2.0.0+）

```json
{
  "list": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

## 前端类型与数据库差异
- 前端 `CircleType` 用 string（normal/emotion/team/business），数据库是 integer（0/1/2/3）
- 前端 `PostType` 用 string（normal/anonymous/help/recruit），数据库是 integer（0/1/2/3）
- 前端 `MemberRole` 有 vip，数据库无 vip 角色（API 层也使用 member/admin/owner）
- 前端 Post 类型有 `hugs`/`isHugged` 字段，数据库统一用 `like_count`
- `typeMapper.ts` 负责前后端类型转换
