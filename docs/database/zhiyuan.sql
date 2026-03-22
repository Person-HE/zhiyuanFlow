-- =============================================
-- 知源项目数据库初始化脚本
-- =============================================
-- 文档版本：v2.0.0（深度优化版）
-- 更新日期：2026-03-22
-- MySQL版本：8.0+
-- 字符集：utf8mb4
-- 排序规则：utf8mb4_unicode_ci
-- 表总数：19个
-- =============================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS `zhiyuan` 
DEFAULT CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE `zhiyuan`;

-- =============================================
-- 一、用户模块
-- =============================================

-- 1.1 用户基础表
DROP TABLE IF EXISTS `t_user_base`;
CREATE TABLE `t_user_base` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号（AES加密）',
  `password` varchar(255) NOT NULL COMMENT '密码（BCrypt加密）',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-禁用，2-注销',
  `role` tinyint NOT NULL DEFAULT '0' COMMENT '角色：0-普通用户，1-管理员，2-超级管理员',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_email` (`email`),
  UNIQUE KEY `uk_phone` (`phone`),
  KEY `idx_username` (`username`),
  KEY `idx_status` (`status`),
  KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户基础表';

-- 1.2 用户扩展表
DROP TABLE IF EXISTS `t_user_profile`;
CREATE TABLE `t_user_profile` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `avatar` varchar(500) DEFAULT NULL COMMENT '头像URL',
  `tag` varchar(50) DEFAULT NULL COMMENT '用户标签',
  `bio` varchar(500) DEFAULT NULL COMMENT '个人简介',
  `gender` tinyint DEFAULT NULL COMMENT '性别：0-未知，1-男，2-女',
  `birthday` date DEFAULT NULL COMMENT '生日',
  `location` varchar(100) DEFAULT NULL COMMENT '所在地',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`),
  CONSTRAINT `fk_profile_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户扩展表';

-- 1.3 用户登录日志表
DROP TABLE IF EXISTS `t_user_login_log`;
CREATE TABLE `t_user_login_log` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `login_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '登录时间',
  `login_ip` varchar(50) DEFAULT NULL COMMENT '登录IP',
  `device_info` varchar(255) DEFAULT NULL COMMENT '设备信息',
  `login_type` tinyint DEFAULT '0' COMMENT '登录类型：0-网页，1-移动端，2-第三方',
  `login_status` tinyint DEFAULT '0' COMMENT '登录状态：0-成功，1-失败',
  `fail_reason` varchar(255) DEFAULT NULL COMMENT '失败原因',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_login_time` (`login_time`),
  KEY `idx_login_ip` (`login_ip`),
  CONSTRAINT `fk_login_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户登录日志表';

-- =============================================
-- 二、圈子模块
-- =============================================

-- 2.1 圈子基础表
DROP TABLE IF EXISTS `t_circle_base`;
CREATE TABLE `t_circle_base` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '圈子ID',
  `name` varchar(100) NOT NULL COMMENT '圈子名称',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-普通，1-情感，2-组队，3-商业',
  `owner_id` bigint NOT NULL COMMENT '圈主ID',
  `member_count` int NOT NULL DEFAULT '0' COMMENT '成员数量',
  `post_count` int NOT NULL DEFAULT '0' COMMENT '帖子数量',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-关闭，2-删除',
  `is_public` tinyint NOT NULL DEFAULT '1' COMMENT '是否公开：0-私密，1-公开',
  `max_members` int DEFAULT '1000' COMMENT '最大成员数',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_name` (`name`),
  KEY `idx_owner_id` (`owner_id`),
  KEY `idx_type` (`type`),
  KEY `idx_status` (`status`),
  KEY `idx_member_count` (`member_count`),
  CONSTRAINT `fk_circle_owner` FOREIGN KEY (`owner_id`) REFERENCES `t_user_base` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='圈子基础表';

-- 2.2 圈子扩展表
DROP TABLE IF EXISTS `t_circle_detail`;
CREATE TABLE `t_circle_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `circle_id` bigint NOT NULL COMMENT '圈子ID',
  `description` text COMMENT '圈子描述',
  `cover_image` varchar(500) DEFAULT NULL COMMENT '封面图片URL',
  `background_image` varchar(500) DEFAULT NULL COMMENT '背景图片URL',
  `tags` json DEFAULT NULL COMMENT '圈子标签（JSON数组）',
  `rules` text COMMENT '圈子规则',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_circle_id` (`circle_id`),
  CONSTRAINT `fk_detail_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='圈子扩展表';

-- 2.3 圈子成员表
DROP TABLE IF EXISTS `t_circle_member`;
CREATE TABLE `t_circle_member` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `circle_id` bigint NOT NULL COMMENT '圈子ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `role` tinyint NOT NULL DEFAULT '0' COMMENT '角色：0-成员，1-管理员，2-圈主',
  `join_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '加入时间',
  `nickname` varchar(50) DEFAULT NULL COMMENT '圈内昵称',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-禁言，2-踢出',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_circle_user` (`circle_id`, `user_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_role` (`role`),
  KEY `idx_join_time` (`join_time`),
  CONSTRAINT `fk_member_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_member_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='圈子成员表';

-- =============================================
-- 三、帖子模块
-- =============================================

-- 3.1 帖子基础表
DROP TABLE IF EXISTS `t_post_base`;
CREATE TABLE `t_post_base` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '帖子ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子ID',
  `author_id` bigint NOT NULL COMMENT '作者ID',
  `title` varchar(200) NOT NULL COMMENT '标题',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-普通，1-匿名，2-求助，3-招募',
  `section_id` bigint DEFAULT NULL COMMENT '所属分区ID',
  `is_pinned` tinyint NOT NULL DEFAULT '0' COMMENT '是否置顶：0-否，1-是',
  `is_anonymous` tinyint NOT NULL DEFAULT '0' COMMENT '是否匿名：0-否，1-是',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-隐藏，2-删除',
  `like_count` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `dislike_count` int NOT NULL DEFAULT '0' COMMENT '拉踩数',
  `hug_count` int NOT NULL DEFAULT '0' COMMENT '抱抱数',
  `comment_count` int NOT NULL DEFAULT '0' COMMENT '评论数',
  `view_count` int NOT NULL DEFAULT '0' COMMENT '浏览数',
  `is_hot` tinyint NOT NULL DEFAULT '0' COMMENT '是否热门：0-否，1-是',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_circle_id` (`circle_id`),
  KEY `idx_author_id` (`author_id`),
  KEY `idx_section_id` (`section_id`),
  KEY `idx_type` (`type`),
  KEY `idx_status` (`status`),
  KEY `idx_create_time` (`create_time`),
  KEY `idx_like_count` (`like_count`),
  KEY `idx_is_pinned` (`is_pinned`),
  CONSTRAINT `fk_post_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_post_author` FOREIGN KEY (`author_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='帖子基础表';

-- 3.2 帖子扩展表
DROP TABLE IF EXISTS `t_post_detail`;
CREATE TABLE `t_post_detail` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `post_id` bigint NOT NULL COMMENT '帖子ID',
  `content` longtext COMMENT '帖子内容（富文本）',
  `images` json DEFAULT NULL COMMENT '图片列表（JSON数组）',
  `attachments` json DEFAULT NULL COMMENT '附件列表（JSON数组）',
  `mentions` json DEFAULT NULL COMMENT '@用户列表（JSON数组）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_post_id` (`post_id`),
  CONSTRAINT `fk_detail_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='帖子扩展表';

-- 3.3 帖子评论表
DROP TABLE IF EXISTS `t_post_comment`;
CREATE TABLE `t_post_comment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论ID',
  `post_id` bigint NOT NULL COMMENT '所属帖子ID',
  `parent_id` bigint DEFAULT NULL COMMENT '父评论ID（支持嵌套）',
  `root_id` bigint DEFAULT NULL COMMENT '根评论ID',
  `author_id` bigint NOT NULL COMMENT '评论者ID',
  `reply_to_id` bigint DEFAULT NULL COMMENT '回复用户ID',
  `content` varchar(1000) NOT NULL COMMENT '评论内容',
  `is_anonymous` tinyint NOT NULL DEFAULT '0' COMMENT '是否匿名：0-否，1-是',
  `is_best` tinyint NOT NULL DEFAULT '0' COMMENT '是否最佳回复：0-否，1-是',
  `like_count` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-隐藏，2-删除',
  `level` int DEFAULT '0' COMMENT '评论层级',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_post_id` (`post_id`),
  KEY `idx_parent_id` (`parent_id`),
  KEY `idx_root_id` (`root_id`),
  KEY `idx_author_id` (`author_id`),
  KEY `idx_create_time` (`create_time`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_comment_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comment_author` FOREIGN KEY (`author_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comment_parent` FOREIGN KEY (`parent_id`) REFERENCES `t_post_comment` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='帖子评论表';

-- 3.4 帖子互动表
DROP TABLE IF EXISTS `t_post_interaction`;
CREATE TABLE `t_post_interaction` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `post_id` bigint NOT NULL COMMENT '帖子ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `type` tinyint NOT NULL COMMENT '类型：0-点赞，1-拉踩，2-抱抱',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_post_user_type` (`post_id`, `user_id`, `type`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_type` (`type`),
  CONSTRAINT `fk_interaction_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_interaction_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='帖子互动表';

-- 3.5 评论互动表
DROP TABLE IF EXISTS `t_comment_interaction`;
CREATE TABLE `t_comment_interaction` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `comment_id` bigint NOT NULL COMMENT '评论ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-点赞',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_comment_user_type` (`comment_id`, `user_id`, `type`),
  KEY `idx_user_id` (`user_id`),
  CONSTRAINT `fk_comment_interaction_comment` FOREIGN KEY (`comment_id`) REFERENCES `t_post_comment` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comment_interaction_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='评论互动表';

-- =============================================
-- 四、扩展关联表
-- =============================================

-- 4.1 私信表
DROP TABLE IF EXISTS `t_private_message`;
CREATE TABLE `t_private_message` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  `sender_id` bigint NOT NULL COMMENT '发送者ID',
  `receiver_id` bigint NOT NULL COMMENT '接收者ID',
  `content` text NOT NULL COMMENT '消息内容',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-文本，1-图片，2-文件',
  `is_read` tinyint NOT NULL DEFAULT '0' COMMENT '是否已读：0-未读，1-已读',
  `read_time` datetime DEFAULT NULL COMMENT '阅读时间',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-撤回，2-删除',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_sender_id` (`sender_id`),
  KEY `idx_receiver_id` (`receiver_id`),
  KEY `idx_create_time` (`create_time`),
  KEY `idx_is_read` (`is_read`),
  CONSTRAINT `fk_msg_sender` FOREIGN KEY (`sender_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_msg_receiver` FOREIGN KEY (`receiver_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='私信表';

-- 4.2 通知表
DROP TABLE IF EXISTS `t_notification`;
CREATE TABLE `t_notification` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '通知ID',
  `user_id` bigint NOT NULL COMMENT '接收用户ID',
  `type` tinyint NOT NULL COMMENT '类型：0-系统，1-点赞，2-评论，3-关注，4-@提及，5-申请，6-公告',
  `title` varchar(200) NOT NULL COMMENT '通知标题',
  `content` text COMMENT '通知内容',
  `source_id` bigint DEFAULT NULL COMMENT '来源ID（帖子/评论/用户等）',
  `source_type` varchar(50) DEFAULT NULL COMMENT '来源类型',
  `is_read` tinyint NOT NULL DEFAULT '0' COMMENT '是否已读：0-未读，1-已读',
  `read_time` datetime DEFAULT NULL COMMENT '阅读时间',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_type` (`type`),
  KEY `idx_is_read` (`is_read`),
  KEY `idx_create_time` (`create_time`),
  KEY `idx_source` (`source_id`, `source_type`),
  CONSTRAINT `fk_notification_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='通知表';

-- 4.3 聊天消息表
DROP TABLE IF EXISTS `t_chat_message`;
CREATE TABLE `t_chat_message` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子ID',
  `section_id` bigint DEFAULT NULL COMMENT '所属分区ID',
  `sender_id` bigint NOT NULL COMMENT '发送者ID',
  `content` text NOT NULL COMMENT '消息内容',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-文本，1-图片，2-文件，3-语音',
  `is_anonymous` tinyint NOT NULL DEFAULT '0' COMMENT '是否匿名：0-否，1-是',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-撤回，2-删除',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_circle_id` (`circle_id`),
  KEY `idx_section_id` (`section_id`),
  KEY `idx_sender_id` (`sender_id`),
  KEY `idx_create_time` (`create_time`),
  CONSTRAINT `fk_chat_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_chat_sender` FOREIGN KEY (`sender_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='聊天消息表';

-- 4.4 公告表
DROP TABLE IF EXISTS `t_announcement`;
CREATE TABLE `t_announcement` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '公告ID',
  `circle_id` bigint DEFAULT NULL COMMENT '所属圈子ID（NULL为系统公告）',
  `title` varchar(200) NOT NULL COMMENT '公告标题',
  `content` text NOT NULL COMMENT '公告内容',
  `type` tinyint NOT NULL DEFAULT '0' COMMENT '类型：0-系统公告，1-圈子公告',
  `priority` int NOT NULL DEFAULT '0' COMMENT '优先级（数字越大越靠前）',
  `is_pinned` tinyint NOT NULL DEFAULT '0' COMMENT '是否置顶：0-否，1-是',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-草稿，1-发布，2-下线',
  `publish_time` datetime DEFAULT NULL COMMENT '发布时间',
  `expire_time` datetime DEFAULT NULL COMMENT '过期时间',
  `view_count` int NOT NULL DEFAULT '0' COMMENT '浏览数',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_circle_id` (`circle_id`),
  KEY `idx_type` (`type`),
  KEY `idx_status` (`status`),
  KEY `idx_publish_time` (`publish_time`),
  KEY `idx_priority` (`priority`),
  CONSTRAINT `fk_announcement_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公告表';

-- 4.5 帖子分区表
DROP TABLE IF EXISTS `t_post_section`;
CREATE TABLE `t_post_section` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分区ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子ID',
  `name` varchar(100) NOT NULL COMMENT '分区名称',
  `description` varchar(500) DEFAULT NULL COMMENT '分区描述',
  `icon` varchar(200) DEFAULT NULL COMMENT '图标URL',
  `sort_order` int NOT NULL DEFAULT '0' COMMENT '排序序号',
  `post_count` int NOT NULL DEFAULT '0' COMMENT '帖子数量',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-禁用',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_circle_id` (`circle_id`),
  KEY `idx_sort_order` (`sort_order`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_section_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='帖子分区表';

-- 4.6 聊天分区表
DROP TABLE IF EXISTS `t_chat_section`;
CREATE TABLE `t_chat_section` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分区ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子ID',
  `name` varchar(100) NOT NULL COMMENT '分区名称',
  `description` varchar(500) DEFAULT NULL COMMENT '分区描述',
  `icon` varchar(200) DEFAULT NULL COMMENT '图标URL',
  `sort_order` int NOT NULL DEFAULT '0' COMMENT '排序序号',
  `message_count` int NOT NULL DEFAULT '0' COMMENT '消息数量',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-禁用',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_circle_id` (`circle_id`),
  KEY `idx_sort_order` (`sort_order`),
  KEY `idx_status` (`status`),
  CONSTRAINT `fk_chat_section_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='聊天分区表';

-- 4.7 招募申请表
DROP TABLE IF EXISTS `t_recruit_application`;
CREATE TABLE `t_recruit_application` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '申请ID',
  `post_id` bigint NOT NULL COMMENT '招募帖子ID',
  `applicant_id` bigint NOT NULL COMMENT '申请人ID',
  `content` text COMMENT '申请内容',
  `contact_info` varchar(200) DEFAULT NULL COMMENT '联系方式',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-待审核，1-通过，2-拒绝',
  `review_time` datetime DEFAULT NULL COMMENT '审核时间',
  `reviewer_id` bigint DEFAULT NULL COMMENT '审核人ID',
  `review_note` varchar(500) DEFAULT NULL COMMENT '审核备注',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_post_id` (`post_id`),
  KEY `idx_applicant_id` (`applicant_id`),
  KEY `idx_status` (`status`),
  KEY `idx_create_time` (`create_time`),
  CONSTRAINT `fk_recruit_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_recruit_applicant` FOREIGN KEY (`applicant_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_recruit_reviewer` FOREIGN KEY (`reviewer_id`) REFERENCES `t_user_base` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='招募申请表';

-- 4.8 上传文件表
DROP TABLE IF EXISTS `t_upload_file`;
CREATE TABLE `t_upload_file` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '文件ID',
  `user_id` bigint NOT NULL COMMENT '上传用户ID',
  `file_name` varchar(255) NOT NULL COMMENT '文件名',
  `file_path` varchar(500) NOT NULL COMMENT '文件路径',
  `file_url` varchar(500) NOT NULL COMMENT '文件URL',
  `file_size` bigint NOT NULL COMMENT '文件大小（字节）',
  `file_type` varchar(50) NOT NULL COMMENT '文件类型',
  `mime_type` varchar(100) DEFAULT NULL COMMENT 'MIME类型',
  `md5` varchar(32) DEFAULT NULL COMMENT '文件MD5',
  `storage_type` tinyint NOT NULL DEFAULT '0' COMMENT '存储类型：0-本地，1-OSS，2-COS',
  `bucket_name` varchar(100) DEFAULT NULL COMMENT '存储桶名称',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态：0-正常，1-删除',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint DEFAULT NULL COMMENT '更新人ID',
  `delete_flag` tinyint NOT NULL DEFAULT '0' COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_md5` (`md5`),
  KEY `idx_create_time` (`create_time`),
  KEY `idx_file_type` (`file_type`),
  CONSTRAINT `fk_file_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='上传文件表';

-- =============================================
-- 五、测试数据
-- =============================================

-- 5.1 用户数据
INSERT INTO `t_user_base` (`id`, `email`, `phone`, `password`, `username`, `status`, `role`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, 'zhangsan@example.com', 'AES加密后的手机号1', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '张三', 0, 0, NOW(), NOW(), 0),
(2, 'lisi@example.com', 'AES加密后的手机号2', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '李四', 0, 0, NOW(), NOW(), 0),
(3, 'wangwu@example.com', 'AES加密后的手机号3', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '王五', 0, 1, NOW(), NOW(), 0),
(4, 'admin@example.com', 'AES加密后的手机号4', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '系统管理员', 0, 2, NOW(), NOW(), 0),
(5, 'test@example.com', 'AES加密后的手机号5', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '测试用户', 0, 0, NOW(), NOW(), 0);

-- 5.2 用户扩展数据
INSERT INTO `t_user_profile` (`user_id`, `avatar`, `tag`, `bio`, `gender`, `birthday`, `location`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', '技术达人', '热爱编程，喜欢分享技术', 1, '1995-05-15', '北京', NOW(), NOW(), 0),
(2, 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', '倾听者', '愿意倾听每一个故事', 2, '1998-08-20', '上海', NOW(), NOW(), 0),
(3, 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu', '游戏大神', '游戏人生，快乐至上', 1, '2000-01-10', '广州', NOW(), NOW(), 0),
(4, 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', '管理员', '系统管理员', 1, '1990-01-01', '深圳', NOW(), NOW(), 0),
(5, 'https://api.dicebear.com/7.x/avataaars/svg?seed=test', '测试员', '测试用户', 0, '1999-12-31', '杭州', NOW(), NOW(), 0);

-- 5.3 圈子数据
INSERT INTO `t_circle_base` (`id`, `name`, `type`, `owner_id`, `member_count`, `post_count`, `status`, `is_public`, `max_members`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, '技术交流圈', 0, 1, 150, 320, 0, 1, 1000, NOW(), NOW(), 0),
(2, '情感树洞', 1, 2, 89, 156, 0, 1, 500, NOW(), NOW(), 0),
(3, '游戏组队', 2, 3, 234, 89, 0, 1, 2000, NOW(), NOW(), 0),
(4, '创业合作', 3, 1, 45, 67, 0, 1, 300, NOW(), NOW(), 0),
(5, '读书分享会', 0, 4, 78, 234, 0, 1, 800, NOW(), NOW(), 0);

-- 5.4 圈子扩展数据
INSERT INTO `t_circle_detail` (`circle_id`, `description`, `cover_image`, `background_image`, `tags`, `rules`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, '技术交流、学习分享、问题解答', 'https://picsum.photos/seed/tech/800/400.jpg', NULL, '["技术", "编程", "学习"]', '1. 尊重他人\n2. 禁止广告\n3. 文明交流', NOW(), NOW(), 0),
(2, '倾诉心事，温暖相伴', 'https://picsum.photos/seed/emotion/800/400.jpg', NULL, '["情感", "倾诉", "温暖"]', '1. 保护隐私\n2. 真诚交流\n3. 互相支持', NOW(), NOW(), 0),
(3, '游戏组队，开黑交友', 'https://picsum.photos/seed/game/800/400.jpg', NULL, '["游戏", "组队", "开黑"]', '1. 文明游戏\n2. 禁止外挂\n3. 友好交流', NOW(), NOW(), 0),
(4, '创业合作，资源共享', 'https://picsum.photos/seed/business/800/400.jpg', NULL, '["创业", "合作", "资源"]', '1. 真实信息\n2. 诚信合作\n3. 互利共赢', NOW(), NOW(), 0),
(5, '读书分享，知识交流', 'https://picsum.photos/seed/book/800/400.jpg', NULL, '["读书", "分享", "知识"]', '1. 分享好书\n2. 交流心得\n3. 共同进步', NOW(), NOW(), 0);

-- 5.5 圈子成员数据
INSERT INTO `t_circle_member` (`circle_id`, `user_id`, `role`, `join_time`, `nickname`, `status`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, 1, 2, NOW(), '技术达人', 0, NOW(), NOW(), 0),
(1, 2, 0, NOW(), '小李子', 0, NOW(), NOW(), 0),
(1, 3, 1, NOW(), '王管理员', 0, NOW(), NOW(), 0),
(2, 2, 2, NOW(), '倾听者', 0, NOW(), NOW(), 0),
(2, 1, 0, NOW(), '树洞访客', 0, NOW(), NOW(), 0),
(3, 3, 2, NOW(), '游戏大神', 0, NOW(), NOW(), 0),
(3, 4, 0, NOW(), '玩家一号', 0, NOW(), NOW(), 0),
(4, 1, 2, NOW(), '创业者', 0, NOW(), NOW(), 0),
(5, 4, 2, NOW(), '书虫', 0, NOW(), NOW(), 0),
(5, 5, 0, NOW(), '阅读者', 0, NOW(), NOW(), 0);

-- 5.6 帖子数据
INSERT INTO `t_post_base` (`id`, `circle_id`, `author_id`, `title`, `type`, `section_id`, `is_pinned`, `is_anonymous`, `status`, `like_count`, `dislike_count`, `hug_count`, `comment_count`, `view_count`, `is_hot`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, 1, 1, 'Spring Boot 3.0 新特性详解', 0, NULL, 1, 0, 0, 128, 2, 15, 34, 1256, 1, NOW(), NOW(), 0),
(2, 1, 2, 'MySQL索引优化实践分享', 0, NULL, 0, 0, 0, 89, 1, 8, 21, 567, 0, NOW(), NOW(), 0),
(3, 2, 2, '最近心情有点低落...', 1, NULL, 0, 1, 0, 234, 0, 156, 78, 2345, 1, NOW(), NOW(), 0),
(4, 3, 3, '周末开黑组队啦！', 2, NULL, 0, 0, 0, 67, 3, 12, 45, 890, 0, NOW(), NOW(), 0),
(5, 4, 1, '寻找技术合伙人', 3, NULL, 0, 0, 0, 45, 0, 23, 12, 345, 0, NOW(), NOW(), 0);

-- 5.7 帖子扩展数据
INSERT INTO `t_post_detail` (`post_id`, `content`, `images`, `attachments`, `mentions`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, '<p>Spring Boot 3.0带来了很多新特性，包括：</p><ul><li>最低要求Java 17</li><li>原生编译支持</li><li>新的可观测性API</li></ul>', '["https://picsum.photos/seed/spring1/800/600.jpg"]', NULL, NULL, NOW(), NOW(), 0),
(2, '<p>MySQL索引优化是提升数据库性能的关键...</p>', NULL, NULL, NULL, NOW(), NOW(), 0),
(3, '<p>最近工作压力很大，感觉有点喘不过气来...</p>', NULL, NULL, NULL, NOW(), NOW(), 0),
(4, '<p>周末有人一起开黑吗？LOL、王者都可以！</p>', '["https://picsum.photos/seed/game1/800/600.jpg"]', NULL, NULL, NOW(), NOW(), 0),
(5, '<p>正在寻找技术合伙人，一起做一个有趣的项目...</p>', NULL, NULL, NULL, NOW(), NOW(), 0);

-- 5.8 评论数据
INSERT INTO `t_post_comment` (`post_id`, `parent_id`, `root_id`, `author_id`, `reply_to_id`, `content`, `is_anonymous`, `is_best`, `like_count`, `status`, `level`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, NULL, NULL, 2, NULL, '写得很详细，学习了！', 0, 0, 23, 0, 0, NOW(), NOW(), 0),
(1, 1, 1, 1, 2, '感谢支持，有问题可以留言讨论', 0, 0, 12, 0, 1, NOW(), NOW(), 0),
(1, NULL, NULL, 3, NULL, '请问有配套的示例代码吗？', 0, 1, 45, 0, 0, NOW(), NOW(), 0),
(2, NULL, NULL, 1, NULL, '索引优化这块讲得很好', 0, 0, 15, 0, 0, NOW(), NOW(), 0),
(3, NULL, NULL, 1, NULL, '抱抱你，一切都会好起来的', 0, 0, 67, 0, 0, NOW(), NOW(), 0),
(4, NULL, NULL, 4, NULL, '已加入，期待周末开黑！', 0, 0, 8, 0, 0, NOW(), NOW(), 0),
(5, NULL, NULL, 2, NULL, '我也在找合伙人，可以聊聊', 0, 0, 5, 0, 0, NOW(), NOW(), 0);

-- 5.9 公告数据
INSERT INTO `t_announcement` (`circle_id`, `title`, `content`, `type`, `priority`, `is_pinned`, `status`, `publish_time`, `expire_time`, `view_count`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, '技术交流圈规则公告', '欢迎加入技术交流圈，请遵守社区规则', 1, 10, 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 1 YEAR), 234, NOW(), NOW(), 0),
(2, '情感树洞公约', '这里是温暖的港湾，请互相尊重', 1, 10, 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 1 YEAR), 156, NOW(), NOW(), 0),
(NULL, '系统升级公告', '系统将于本周六凌晨进行升级维护', 0, 100, 1, 1, NOW(), DATE_ADD(NOW(), INTERVAL 1 MONTH), 1234, NOW(), NOW(), 0);

-- 5.10 通知数据
INSERT INTO `t_notification` (`user_id`, `type`, `title`, `content`, `source_id`, `source_type`, `is_read`, `read_time`, `create_time`, `update_time`, `delete_flag`) VALUES
(1, 1, '有人点赞了你的帖子', '张三点赞了你的帖子《Spring Boot 3.0 新特性详解》', 1, 'post', 0, NULL, NOW(), NOW(), 0),
(1, 2, '有人评论了你的帖子', '李四评论了你的帖子《Spring Boot 3.0 新特性详解》', 1, 'post', 0, NULL, NOW(), NOW(), 0),
(2, 0, '系统通知', '欢迎使用知源社区', NULL, NULL, 1, NOW(), NOW(), NOW(), 0);

-- =============================================
-- 六、创建视图（可选）
-- =============================================

-- 用户完整信息视图
CREATE OR REPLACE VIEW `v_user_full` AS
SELECT 
    u.id,
    u.username,
    u.email,
    u.status,
    u.role,
    u.create_time,
    p.avatar,
    p.tag,
    p.bio,
    p.gender,
    p.birthday,
    p.location
FROM `t_user_base` u
LEFT JOIN `t_user_profile` p ON u.id = p.user_id
WHERE u.delete_flag = 0;

-- 圈子完整信息视图
CREATE OR REPLACE VIEW `v_circle_full` AS
SELECT 
    c.id,
    c.name,
    c.type,
    c.owner_id,
    u.username AS owner_name,
    c.member_count,
    c.post_count,
    c.status,
    d.description,
    d.cover_image,
    d.tags
FROM `t_circle_base` c
LEFT JOIN `t_circle_detail` d ON c.id = d.circle_id
LEFT JOIN `t_user_base` u ON c.owner_id = u.id
WHERE c.delete_flag = 0;

-- 帖子完整信息视图
CREATE OR REPLACE VIEW `v_post_full` AS
SELECT 
    p.id,
    p.circle_id,
    c.name AS circle_name,
    p.author_id,
    u.username AS author_name,
    up.avatar AS author_avatar,
    p.title,
    p.type,
    p.like_count,
    p.dislike_count,
    p.hug_count,
    p.comment_count,
    p.view_count,
    p.is_pinned,
    p.is_hot,
    p.create_time,
    d.content,
    d.images
FROM `t_post_base` p
LEFT JOIN `t_post_detail` d ON p.id = d.post_id
LEFT JOIN `t_circle_base` c ON p.circle_id = c.id
LEFT JOIN `t_user_base` u ON p.author_id = u.id
LEFT JOIN `t_user_profile` up ON p.author_id = up.user_id
WHERE p.delete_flag = 0;

-- =============================================
-- 七、创建存储过程（可选）
-- =============================================

-- 统计圈子数据存储过程
DELIMITER //
CREATE PROCEDURE `sp_update_circle_stats`(IN p_circle_id BIGINT)
BEGIN
    DECLARE v_member_count INT;
    DECLARE v_post_count INT;
    
    SELECT COUNT(*) INTO v_member_count 
    FROM `t_circle_member` 
    WHERE circle_id = p_circle_id AND delete_flag = 0;
    
    SELECT COUNT(*) INTO v_post_count 
    FROM `t_post_base` 
    WHERE circle_id = p_circle_id AND delete_flag = 0;
    
    UPDATE `t_circle_base` 
    SET member_count = v_member_count, 
        post_count = v_post_count 
    WHERE id = p_circle_id;
END //
DELIMITER ;

-- 统计帖子数据存储过程
DELIMITER //
CREATE PROCEDURE `sp_update_post_stats`(IN p_post_id BIGINT)
BEGIN
    DECLARE v_like_count INT;
    DECLARE v_dislike_count INT;
    DECLARE v_hug_count INT;
    DECLARE v_comment_count INT;
    
    SELECT 
        SUM(CASE WHEN type = 0 THEN 1 ELSE 0 END),
        SUM(CASE WHEN type = 1 THEN 1 ELSE 0 END),
        SUM(CASE WHEN type = 2 THEN 1 ELSE 0 END)
    INTO v_like_count, v_dislike_count, v_hug_count
    FROM `t_post_interaction`
    WHERE post_id = p_post_id AND delete_flag = 0;
    
    SELECT COUNT(*) INTO v_comment_count
    FROM `t_post_comment`
    WHERE post_id = p_post_id AND delete_flag = 0;
    
    UPDATE `t_post_base`
    SET like_count = IFNULL(v_like_count, 0),
        dislike_count = IFNULL(v_dislike_count, 0),
        hug_count = IFNULL(v_hug_count, 0),
        comment_count = IFNULL(v_comment_count, 0)
    WHERE id = p_post_id;
END //
DELIMITER ;

-- =============================================
-- 八、创建触发器（可选）
-- =============================================

-- 用户创建后自动创建扩展记录
DELIMITER //
CREATE TRIGGER `tr_user_after_insert`
AFTER INSERT ON `t_user_base`
FOR EACH ROW
BEGIN
    INSERT INTO `t_user_profile` (user_id, create_time, update_time, delete_flag)
    VALUES (NEW.id, NOW(), NOW(), 0);
END //
DELIMITER ;

-- 圈子创建后自动创建扩展记录和成员记录
DELIMITER //
CREATE TRIGGER `tr_circle_after_insert`
AFTER INSERT ON `t_circle_base`
FOR EACH ROW
BEGIN
    INSERT INTO `t_circle_detail` (circle_id, create_time, update_time, delete_flag)
    VALUES (NEW.id, NOW(), NOW(), 0);
    
    INSERT INTO `t_circle_member` (circle_id, user_id, role, join_time, create_time, update_time, delete_flag)
    VALUES (NEW.id, NEW.owner_id, 2, NOW(), NOW(), NOW(), 0);
END //
DELIMITER ;

-- 帖子创建后自动创建扩展记录
DELIMITER //
CREATE TRIGGER `tr_post_after_insert`
AFTER INSERT ON `t_post_base`
FOR EACH ROW
BEGIN
    INSERT INTO `t_post_detail` (post_id, create_time, update_time, delete_flag)
    VALUES (NEW.id, NOW(), NOW(), 0);
END //
DELIMITER ;

-- =============================================
-- 初始化完成
-- =============================================
SELECT '数据库初始化完成！' AS message;
SELECT COUNT(*) AS table_count FROM information_schema.tables WHERE table_schema = 'zhiyuan';
