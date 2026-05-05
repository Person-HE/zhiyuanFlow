/*
 Navicat Premium Data Transfer

 Source Server         : LocalHost
 Source Server Type    : MySQL
 Source Server Version : 80044 (8.0.44)
 Source Host           : localhost:3306
 Source Schema         : zhiyuan

 Target Server Type    : MySQL
 Target Server Version : 80044 (8.0.44)
 File Encoding         : 65001

 Date: 07/04/2026 17:19:15
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for t_announcement
-- ----------------------------
DROP TABLE IF EXISTS `t_announcement`;
CREATE TABLE `t_announcement`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '公告 ID',
  `circle_id` bigint NULL DEFAULT NULL COMMENT '所属圈子 ID（NULL 为系统公告）',
  `title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '公告标题',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '公告内容',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-系统公告，1-圈子公告',
  `priority` int NOT NULL DEFAULT 0 COMMENT '优先级（数字越大越靠前）',
  `is_pinned` tinyint NOT NULL DEFAULT 0 COMMENT '是否置顶：0-否，1-是',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_circle_id`(`circle_id` ASC) USING BTREE,
  INDEX `idx_type`(`type` ASC) USING BTREE,
  INDEX `idx_priority`(`priority` ASC) USING BTREE,
  CONSTRAINT `fk_announcement_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '公告表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_announcement
-- ----------------------------

-- ----------------------------
-- Table structure for t_chat_message
-- ----------------------------
DROP TABLE IF EXISTS `t_chat_message`;
CREATE TABLE `t_chat_message`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '消息 ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子 ID',
  `section_id` bigint NULL DEFAULT NULL COMMENT '所属分区 ID',
  `sender_id` bigint NOT NULL COMMENT '发送者 ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '消息内容',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-文本，1-图片，2-文件',
  `is_anonymous` tinyint NOT NULL DEFAULT 0 COMMENT '是否匿名：0-否，1-是',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_circle_id`(`circle_id` ASC) USING BTREE,
  INDEX `idx_section_id`(`section_id` ASC) USING BTREE,
  INDEX `idx_sender_id`(`sender_id` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  CONSTRAINT `fk_chat_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_chat_sender` FOREIGN KEY (`sender_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '聊天消息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_chat_message
-- ----------------------------

-- ----------------------------
-- Table structure for t_circle_base
-- ----------------------------
DROP TABLE IF EXISTS `t_circle_base`;
CREATE TABLE `t_circle_base`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '圈子 ID',
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '圈子名称',
  `owner_id` bigint NOT NULL COMMENT '圈主 ID',
  `owner_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '圈主名称',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-普通，1-情感，2-组队，3-商业',
  `tags` json NULL COMMENT '圈子标签（JSON 数组）',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '圈子描述',
  `cover_image` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '封面图片 URL',
  `member_count` int NOT NULL DEFAULT 0 COMMENT '成员数量',
  `post_count` int NOT NULL DEFAULT 0 COMMENT '帖子数量',
  `weekly_views` json NULL COMMENT '周浏览量（JSON数组，格式：[{\"date\":\"2026-04-01\",\"views\":100}]）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_name`(`name` ASC) USING BTREE,
  INDEX `idx_owner_id`(`owner_id` ASC) USING BTREE,
  INDEX `idx_type`(`type` ASC) USING BTREE,
  INDEX `idx_member_count`(`member_count` ASC) USING BTREE,
  CONSTRAINT `fk_circle_owner` FOREIGN KEY (`owner_id`) REFERENCES `t_user_base` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '圈子基础表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_circle_base
-- ----------------------------

-- ----------------------------
-- Table structure for t_circle_member
-- ----------------------------
DROP TABLE IF EXISTS `t_circle_member`;
CREATE TABLE `t_circle_member`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键 ID',
  `circle_id` bigint NOT NULL COMMENT '圈子 ID',
  `user_id` bigint NOT NULL COMMENT '用户 ID',
  `role` tinyint NOT NULL DEFAULT 0 COMMENT '角色：0-成员，1-管理员，2-圈主',
  `contribution` bigint NULL DEFAULT NULL COMMENT '贡献度',
  `join_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '加入时间',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_circle_user`(`circle_id` ASC, `user_id` ASC) USING BTREE,
  INDEX `idx_user_id`(`user_id` ASC) USING BTREE,
  INDEX `idx_role`(`role` ASC) USING BTREE,
  INDEX `idx_join_time`(`join_time` ASC) USING BTREE,
  CONSTRAINT `fk_member_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_member_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '圈子成员表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_circle_member
-- ----------------------------

-- ----------------------------
-- Table structure for t_circle_share
-- ----------------------------
DROP TABLE IF EXISTS `t_circle_share`;
CREATE TABLE `t_circle_share`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `circle_id` bigint NOT NULL COMMENT '圈子ID',
  `share_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分享码',
  `share_count` int NOT NULL DEFAULT 0 COMMENT '分享次数',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_share_code`(`share_code` ASC) USING BTREE,
  INDEX `idx_circle_id`(`circle_id` ASC) USING BTREE,
  CONSTRAINT `fk_share_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '圈子分享表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_circle_share
-- ----------------------------

-- ----------------------------
-- Table structure for t_comment_interaction
-- ----------------------------
DROP TABLE IF EXISTS `t_comment_interaction`;
CREATE TABLE `t_comment_interaction`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键 ID',
  `comment_id` bigint NOT NULL COMMENT '评论 ID',
  `user_id` bigint NOT NULL COMMENT '用户 ID',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-点赞',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  `delete_flag` tinyint NOT NULL DEFAULT 0 COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_comment_user_type`(`comment_id` ASC, `user_id` ASC, `type` ASC) USING BTREE,
  INDEX `idx_user_id`(`user_id` ASC) USING BTREE,
  CONSTRAINT `fk_comment_interaction_comment` FOREIGN KEY (`comment_id`) REFERENCES `t_post_comment` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_comment_interaction_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '评论互动表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_comment_interaction
-- ----------------------------

-- ----------------------------
-- Table structure for t_contact
-- ----------------------------
DROP TABLE IF EXISTS `t_contact`;
CREATE TABLE `t_contact`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `contact_user_id` bigint NOT NULL COMMENT '联系人用户ID',
  `last_message` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '最后消息',
  `last_message_time` datetime NULL DEFAULT NULL COMMENT '最后消息时间',
  `unread_count` int NOT NULL DEFAULT 0 COMMENT '未读数',
  `is_online` tinyint NOT NULL DEFAULT 0 COMMENT '是否在线：0-离线，1-在线',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_user_contact`(`user_id` ASC, `contact_user_id` ASC) USING BTREE,
  INDEX `idx_contact_user_id`(`contact_user_id` ASC) USING BTREE,
  CONSTRAINT `fk_contact_contact_user` FOREIGN KEY (`contact_user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_contact_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '联系人表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_contact
-- ----------------------------

-- ----------------------------
-- Table structure for t_notification
-- ----------------------------
DROP TABLE IF EXISTS `t_notification`;
CREATE TABLE `t_notification`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '通知 ID',
  `user_id` bigint NOT NULL COMMENT '接收用户 ID',
  `type` tinyint NOT NULL COMMENT '类型：0-系统，1-点赞，2-评论，3-关注，4-@提及，5-申请，6-公告',
  `title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '通知标题',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '通知内容',
  `source_id` bigint NULL DEFAULT NULL COMMENT '来源 ID（帖子/评论/用户等）',
  `source_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '来源类型',
  `is_read` tinyint NOT NULL DEFAULT 0 COMMENT '是否已读：0-未读，1-已读',
  `read_time` datetime NULL DEFAULT NULL COMMENT '阅读时间',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_user_id`(`user_id` ASC) USING BTREE,
  INDEX `idx_type`(`type` ASC) USING BTREE,
  INDEX `idx_is_read`(`is_read` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  INDEX `idx_source`(`source_id` ASC, `source_type` ASC) USING BTREE,
  CONSTRAINT `fk_notification_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '通知表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_notification
-- ----------------------------

-- ----------------------------
-- Table structure for t_post_base
-- ----------------------------
DROP TABLE IF EXISTS `t_post_base`;
CREATE TABLE `t_post_base`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '帖子 ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子 ID',
  `author_id` bigint NOT NULL COMMENT '作者 ID',
  `section_id` bigint NULL DEFAULT NULL COMMENT '所属分区 ID',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-普通，1-匿名，2-求助，3-招募',
  `like_count` int NOT NULL DEFAULT 0 COMMENT '点赞/抱抱数',
  `dislike_count` int NOT NULL DEFAULT 0 COMMENT '拉踩数',
  `comment_count` int NOT NULL DEFAULT 0 COMMENT '评论/回复数',
  `is_anonymous` tinyint NOT NULL DEFAULT 0 COMMENT '是否匿名：0-否，1-是',
  `is_pinned` tinyint NOT NULL DEFAULT 0 COMMENT '是否置顶：0-否，1-是',
  `is_hot` tinyint NOT NULL DEFAULT 0 COMMENT '是否热门：0-否，1-是',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_circle_id`(`circle_id` ASC) USING BTREE,
  INDEX `idx_author_id`(`author_id` ASC) USING BTREE,
  INDEX `idx_section_id`(`section_id` ASC) USING BTREE,
  INDEX `idx_type`(`type` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  INDEX `idx_like_count`(`like_count` ASC) USING BTREE,
  INDEX `idx_is_pinned`(`is_pinned` ASC) USING BTREE,
  CONSTRAINT `fk_post_author` FOREIGN KEY (`author_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_post_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '帖子基础表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_post_base
-- ----------------------------

-- ----------------------------
-- Table structure for t_post_comment
-- ----------------------------
DROP TABLE IF EXISTS `t_post_comment`;
CREATE TABLE `t_post_comment`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论 ID',
  `post_id` bigint NOT NULL COMMENT '所属帖子 ID',
  `parent_id` bigint NULL DEFAULT NULL COMMENT '父评论 ID（支持嵌套）',
  `root_id` bigint NULL DEFAULT NULL COMMENT '根评论 ID',
  `author_id` bigint NOT NULL COMMENT '评论者 ID',
  `reply_to_id` bigint NULL DEFAULT NULL COMMENT '父评论用户 ID',
  `content` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '评论内容',
  `is_best` tinyint NOT NULL DEFAULT 0 COMMENT '是否最佳回复：0-否，1-是',
  `like_count` int NOT NULL DEFAULT 0 COMMENT '点赞数',
  `dislike_count` int NOT NULL DEFAULT 0 COMMENT '拉踩数',
  `comment_count` int NULL DEFAULT NULL COMMENT '回复/评论数',
  `level` int NULL DEFAULT 0 COMMENT '评论层级',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_post_id`(`post_id` ASC) USING BTREE,
  INDEX `idx_parent_id`(`parent_id` ASC) USING BTREE,
  INDEX `idx_root_id`(`root_id` ASC) USING BTREE,
  INDEX `idx_author_id`(`author_id` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  CONSTRAINT `fk_comment_author` FOREIGN KEY (`author_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_comment_parent` FOREIGN KEY (`parent_id`) REFERENCES `t_post_comment` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_comment_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '帖子评论表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_post_comment
-- ----------------------------

-- ----------------------------
-- Table structure for t_post_detail
-- ----------------------------
DROP TABLE IF EXISTS `t_post_detail`;
CREATE TABLE `t_post_detail`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键 ID',
  `post_id` bigint NOT NULL COMMENT '帖子 ID',
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '帖子内容（富文本）',
  `images` json NULL COMMENT '图片列表（JSON 数组）',
  `attachments` json NULL COMMENT '附件列表（JSON 数组）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_post_id`(`post_id` ASC) USING BTREE,
  CONSTRAINT `fk_detail_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '帖子扩展表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_post_detail
-- ----------------------------

-- ----------------------------
-- Table structure for t_post_interaction
-- ----------------------------
DROP TABLE IF EXISTS `t_post_interaction`;
CREATE TABLE `t_post_interaction`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键 ID',
  `post_id` bigint NOT NULL COMMENT '帖子 ID',
  `user_id` bigint NOT NULL COMMENT '用户 ID',
  `type` tinyint NOT NULL COMMENT '类型：0-点赞/抱抱，1-拉踩，2-回复/评论，3-投递',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  `content` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '内容：点赞，拉踩存储帖子的内容，回复存储回复的内容，投递存储投递的申请内容',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_post_user_type`(`post_id` ASC, `user_id` ASC, `type` ASC) USING BTREE,
  INDEX `idx_user_id`(`user_id` ASC) USING BTREE,
  INDEX `idx_type`(`type` ASC) USING BTREE,
  CONSTRAINT `fk_interaction_post` FOREIGN KEY (`post_id`) REFERENCES `t_post_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_interaction_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '帖子互动表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_post_interaction
-- ----------------------------

-- ----------------------------
-- Table structure for t_private_message
-- ----------------------------
DROP TABLE IF EXISTS `t_private_message`;
CREATE TABLE `t_private_message`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '消息 ID',
  `sender_id` bigint NOT NULL COMMENT '发送者 ID',
  `receiver_id` bigint NOT NULL COMMENT '接收者 ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '消息内容',
  `type` tinyint NOT NULL DEFAULT 0 COMMENT '类型：0-文本，1-图片，2-文件',
  `is_read` tinyint NOT NULL DEFAULT 0 COMMENT '是否已读：0-未读，1-已读',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_sender_id`(`sender_id` ASC) USING BTREE,
  INDEX `idx_receiver_id`(`receiver_id` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  INDEX `idx_is_read`(`is_read` ASC) USING BTREE,
  CONSTRAINT `fk_msg_receiver` FOREIGN KEY (`receiver_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT,
  CONSTRAINT `fk_msg_sender` FOREIGN KEY (`sender_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '私信表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_private_message
-- ----------------------------

-- ----------------------------
-- Table structure for t_section
-- ----------------------------
DROP TABLE IF EXISTS `t_section`;
CREATE TABLE `t_section`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '分区 ID',
  `circle_id` bigint NOT NULL COMMENT '所属圈子 ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '分区名称',
  `type` tinyint NOT NULL COMMENT '分区类型:0-帖子区，1-聊天区',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_circle_id`(`circle_id` ASC) USING BTREE,
  CONSTRAINT `fk_section_circle` FOREIGN KEY (`circle_id`) REFERENCES `t_circle_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '帖子分区表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_section
-- ----------------------------

-- ----------------------------
-- Table structure for t_upload_file
-- ----------------------------
DROP TABLE IF EXISTS `t_upload_file`;
CREATE TABLE `t_upload_file`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '文件 ID',
  `user_id` bigint NOT NULL COMMENT '上传用户 ID',
  `file_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '文件名',
  `file_path` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '文件路径',
  `file_url` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '文件 URL',
  `file_size` bigint NOT NULL COMMENT '文件大小（字节）',
  `file_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '文件类型',
  `mime_type` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT 'MIME 类型',
  `md5` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '文件 MD5',
  `storage_type` tinyint NOT NULL DEFAULT 0 COMMENT '存储类型：0-本地，1-OSS，2-COS',
  `bucket_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '存储桶名称',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态：0-正常，1-删除',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  `delete_flag` tinyint NOT NULL DEFAULT 0 COMMENT '删除标志：0-未删除，1-已删除',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_user_id`(`user_id` ASC) USING BTREE,
  INDEX `idx_md5`(`md5` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE,
  INDEX `idx_file_type`(`file_type` ASC) USING BTREE,
  CONSTRAINT `fk_file_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '上传文件表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_upload_file
-- ----------------------------

-- ----------------------------
-- Table structure for t_user_base
-- ----------------------------
DROP TABLE IF EXISTS `t_user_base`;
CREATE TABLE `t_user_base`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户 ID',
  `email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '邮箱',
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码（BCrypt 加密）',
  `username` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '状态：0-正常，1-禁用，2-注销',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_email`(`email` ASC) USING BTREE,
  INDEX `idx_username`(`username` ASC) USING BTREE,
  INDEX `idx_status`(`status` ASC) USING BTREE,
  INDEX `idx_create_time`(`create_time` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 9 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '用户基础表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_user_base
-- ----------------------------
INSERT INTO `t_user_base` VALUES (8, 'newuser@example.com', '$2a$10$Tl3wH7TVnv81A.2kAPnNGeQLBES7fvMId4QVtly2bZZW9UrvFtj6y', '新用户', 0, '2026-03-30 11:11:44', '2026-03-30 11:11:44', NULL, NULL);

-- ----------------------------
-- Table structure for t_user_profile
-- ----------------------------
DROP TABLE IF EXISTS `t_user_profile`;
CREATE TABLE `t_user_profile`  (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键 ID',
  `user_id` bigint NOT NULL COMMENT '用户 ID',
  `avatar` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '头像 URL',
  `tag` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '用户标签',
  `bio` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '个人简介',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `create_by` bigint NULL DEFAULT NULL COMMENT '创建人 ID',
  `update_by` bigint NULL DEFAULT NULL COMMENT '更新人 ID',
  `phone` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '手机号（AES 加密）',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uk_user_id`(`user_id` ASC) USING BTREE,
  CONSTRAINT `fk_profile_user` FOREIGN KEY (`user_id`) REFERENCES `t_user_base` (`id`) ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '用户扩展表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of t_user_profile
-- ----------------------------
INSERT INTO `t_user_profile` VALUES (3, 8, 'http://localhost:8080/avatar/默认头像.png', '小废物', '一个无名的小废物', '2026-03-30 11:11:43', '2026-03-30 11:11:43', NULL, NULL, NULL);

SET FOREIGN_KEY_CHECKS = 1;
