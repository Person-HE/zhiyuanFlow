import type { User, CircleMember } from '../types/user';
import type { Circle, CircleStats, Announcement } from '../types/circle';
import type { Post, Comment, Application } from '../types/post';
import type { ChatMessage } from '../types/chat';
import type { Contact, PrivateMessage, Notification } from '../types/message';

// ============================================
// 用户数据 - 多维度场景
// ============================================

// 普通用户
export const mockUsers: User[] = [
  {
    id: '1',
    username: '小明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    bio: '热爱设计，专注用户体验',
    email: 'xiaoming@example.com',
    status: 'normal',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    username: '小红',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    tag: '学生',
    bio: '学习使我快乐',
    email: 'xiaohong@example.com',
    status: 'normal',
    createdAt: '2024-01-02',
  },
  {
    id: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发者',
    bio: 'React/Vue开发者',
    email: 'zhangsan@example.com',
    status: 'normal',
    createdAt: '2024-01-03',
  },
  {
    id: '4',
    username: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    tag: '产品经理',
    bio: '关注用户需求',
    email: 'lisi@example.com',
    status: 'normal',
    createdAt: '2024-01-04',
  },
  {
    id: '5',
    username: '王五',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    tag: '运营',
    bio: '数据驱动增长',
    email: 'wangwu@example.com',
    status: 'normal',
    createdAt: '2024-01-05',
  },
  {
    id: '6',
    username: '赵六',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    tag: '后端开发者',
    bio: 'Java/Python开发者',
    email: 'zhaoliu@example.com',
    status: 'normal',
    createdAt: '2024-01-06',
  },
  {
    id: '7',
    username: '钱七',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    tag: 'UI设计师',
    bio: '追求极致视觉',
    email: 'qianqi@example.com',
    status: 'normal',
    createdAt: '2024-01-07',
  },
  {
    id: '8',
    username: '孙八',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba',
    tag: '测试工程师',
    bio: '质量保证',
    email: 'sunba@example.com',
    status: 'normal',
    createdAt: '2024-01-08',
  },
  {
    id: '9',
    username: '测试用户',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser',
    tag: '测试账号',
    bio: '专门用于登录测试的账号',
    email: 'test@example.com',
    status: 'normal',
    createdAt: '2024-01-10',
  },
];

// ============================================
// 圈子数据 - 四种类型完整覆盖
// ============================================

export const mockCircles: Circle[] = [
  // 普通圈子 - 设计交流
  {
    id: '1',
    name: '设计交流圈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=design',
    description: '设计师交流平台，分享设计心得与灵感',
    type: 'normal',
    memberCount: 128,
    postCount: 356,
    tags: ['大佬'],
    createdAt: '2024-01-01',
  },
  // 普通圈子 - 技术交流
  {
    id: '2',
    name: '前端技术栈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=frontend',
    description: '前端开发技术交流，React/Vue/Angular',
    type: 'normal',
    memberCount: 256,
    postCount: 512,
    tags: ['大佬'],
    createdAt: '2024-01-05',
  },
  // 情感共鸣圈
  {
    id: '3',
    name: '情感树洞',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=emotion',
    description: '匿名倾诉，情感宣泄，温暖的抱抱',
    type: 'emotion',
    memberCount: 512,
    postCount: 1024,
    tags: ['情绪发泄圈'],
    createdAt: '2024-01-10',
  },
  // 组队团体圈
  {
    id: '4',
    name: '组队学习',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=team',
    description: '一起组队学习，共同进步，求助与招募',
    type: 'team',
    memberCount: 128,
    postCount: 256,
    tags: ['组队找搭档'],
    createdAt: '2024-01-15',
  },
  // VIP商业圈
  {
    id: '5',
    name: 'VIP商业圈',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=business',
    description: '商业知识分享，VIP专属社群',
    type: 'business',
    memberCount: 64,
    postCount: 128,
    tags: ['赚钱'],
    createdAt: '2024-01-20',
  },
  // 更多普通圈子
  {
    id: '6',
    name: '摄影爱好者',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=photo',
    description: '摄影技巧分享，作品展示',
    type: 'normal',
    memberCount: 89,
    postCount: 234,
    tags: ['兴趣'],
    createdAt: '2024-01-25',
  },
  {
    id: '7',
    name: '读书分享',
    coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=book',
    description: '好书推荐，读书心得',
    type: 'normal',
    memberCount: 156,
    postCount: 389,
    tags: ['兴趣'],
    createdAt: '2024-02-01',
  },
];

// ============================================
// 帖子数据 - 覆盖所有类型和场景
// ============================================

export const mockPosts: Post[] = [
  // 普通帖子 - 设计类
  {
    id: '1',
    circleId: '1',
    sectionId: 'p1',
    type: 'normal',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '今天分享一个好看的渐变色配色方案，适用于UI设计。大家觉得怎么样？',
    images: [],
    likeCount: 42,
    dislikeCount: 2,
    commentCount: 2,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T09:00:00Z',
  },
  {
    id: '2',
    circleId: '1',
    sectionId: 'p2',
    type: 'normal',
    authorId: '7',
    authorName: '钱七',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    content: '分享一些Figma的实用插件，提高设计效率',
    images: [],
    likeCount: 68,
    dislikeCount: 0,
    commentCount: 0,
    isHot: true,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: true,
    createdAt: '2024-01-19T08:00:00Z',
  },
  // 匿名帖子 - 情感类
  {
    id: '3',
    circleId: '3',
    sectionId: 'p6',
    type: 'anonymous',
    authorId: '2',
    authorName: '匿名网友',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
    content: '今天心情不好，想找个人聊聊...最近工作压力很大',
    images: [],
    likeCount: 25,
    dislikeCount: 0,
    commentCount: 2,
    isHot: false,
    isAnonymous: true,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T10:30:00Z',
  },
  {
    id: '4',
    circleId: '3',
    sectionId: 'p7',
    type: 'anonymous',
    authorId: '5',
    authorName: '匿名网友',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous4',
    content: '今天收到了心仪公司的offer，太开心了！',
    images: [],
    likeCount: 45,
    dislikeCount: 0,
    commentCount: 1,
    isHot: false,
    isAnonymous: true,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T13:00:00Z',
  },
  // 求助帖子 - 组队类
  {
    id: '5',
    circleId: '4',
    sectionId: 'p8',
    type: 'help',
    authorId: '2',
    authorName: '小红',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '有没有人愿意一起学习React？我刚开始入门，希望能找到学习伙伴',
    images: [],
    likeCount: 15,
    dislikeCount: 0,
    commentCount: 2,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T11:00:00Z',
  },
  // 招募帖子 - 组队类
  {
    id: '6',
    circleId: '4',
    sectionId: 'p9',
    type: 'recruit',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '招募前端开发伙伴，一起做开源项目！要求熟悉React，有一定项目经验',
    images: [],
    likeCount: 8,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: true,
    createdAt: '2024-01-19T09:00:00Z',
  },
  // 组队圈更多帖子 - 普通类型
  {
    id: 'team-normal-1',
    circleId: '4',
    sectionId: 'p10',
    type: 'normal',
    authorId: '3',
    authorName: '张三',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    content: '分享一个高效学习的技巧：番茄工作法结合费曼学习法效果很好',
    images: [],
    likeCount: 25,
    dislikeCount: 0,
    commentCount: 1,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T14:00:00Z',
  },
  // 组队圈更多帖子 - 求助类型
  {
    id: 'team-help-1',
    circleId: '4',
    sectionId: 'p8',
    type: 'help',
    authorId: '4',
    authorName: '李四',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    content: '寻找一起备考公务员的学习伙伴，每周线上自习室打卡',
    images: [],
    likeCount: 8,
    dislikeCount: 0,
    commentCount: 1,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-21T09:00:00Z',
  },
  // 组队圈更多帖子 - 招募类型
  {
    id: 'team-recruit-1',
    circleId: '4',
    sectionId: 'p9',
    type: 'recruit',
    authorId: '5',
    authorName: '王五',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    content: '招募Python数据分析学习小组，要求每周提交学习笔记',
    images: [],
    likeCount: 12,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T16:00:00Z',
  },
  // 商业圈帖子 - 用户1
  {
    id: '7',
    circleId: '5',
    sectionId: 'p11',
    type: 'normal',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '分享一个商业案例：如何通过设计提升产品转化率',
    images: [],
    likeCount: 35,
    dislikeCount: 1,
    commentCount: 1,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-21T09:00:00Z',
  },
  // 更多普通帖子
  {
    id: '8',
    circleId: '2',
    sectionId: 'p4',
    type: 'normal',
    authorId: '3',
    authorName: '张三',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    content: 'React 19新特性总结，来看看有哪些变化',
    images: [],
    likeCount: 128,
    dislikeCount: 5,
    commentCount: 0,
    isHot: true,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: true,
    createdAt: '2024-01-18T08:00:00Z',
  },
  {
    id: '9',
    circleId: '2',
    sectionId: 'p5',
    type: 'help',
    authorId: '6',
    authorName: '赵六',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    content: 'Vue3组合式API和React Hooks的区别是什么？求解？',
    images: [],
    likeCount: 12,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-01-20T15:00:00Z',
  },
  // ============================================
  // 审核页面测试数据 - 当前用户(userId: 1)发布的求助帖子和招募帖子
  // ============================================
  // 求助帖子1 - 用户1发布，有多条回复
  {
    id: 'review-help-1',
    circleId: '4',
    sectionId: 'p8',
    type: 'help',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '求推荐好用的UI设计工具，目前主要用Figma，想了解一下其他替代品。Sketch、Adobe XD、即时设计哪个更适合团队协作？',
    images: [],
    likeCount: 23,
    dislikeCount: 0,
    commentCount: 3,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-03-20T10:00:00Z',
  },
  // 求助帖子2 - 用户1发布，有一条回复（已设为最佳）
  {
    id: 'review-help-2',
    circleId: '4',
    sectionId: 'p8',
    type: 'help',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '请问大家平时都是怎么管理设计素材的？我的设计文件越来越乱，找东西很费劲，求分享好的整理方法！',
    images: [],
    likeCount: 18,
    dislikeCount: 0,
    commentCount: 2,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-03-21T09:00:00Z',
  },
  // 求助帖子3 - 用户1发布，暂无回复
  {
    id: 'review-help-3',
    circleId: '4',
    sectionId: 'p8',
    type: 'help',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '新手设计师想请教一下，如何系统地学习交互设计？有没有推荐的书籍或课程？',
    images: [],
    likeCount: 0,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-03-22T08:00:00Z',
  },
  // 招募帖子1 - 用户1发布，有多条投递
  {
    id: 'review-recruit-1',
    circleId: '4',
    sectionId: 'p9',
    type: 'recruit',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '招募UI设计师一起做一款效率工具类产品！项目已经立项，目前需要1-2名有移动端设计经验的设计师加入。要求：1.2年以上UI设计经验 2.熟悉Figma 3.每周能保证20小时以上投入',
    images: [],
    likeCount: 45,
    dislikeCount: 0,
    commentCount: 0,
    isHot: true,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: true,
    createdAt: '2024-03-15T10:00:00Z',
  },
  // 招募帖子2 - 用户1发布，有一条投递
  {
    id: 'review-recruit-2',
    circleId: '4',
    sectionId: 'p9',
    type: 'recruit',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '寻找产品经理一起学习交流！我是设计师出身，想转型产品经理，希望能找到有经验的产品经理带带我，可以互相学习，我也可以帮忙做设计',
    images: [],
    likeCount: 12,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-03-18T11:00:00Z',
  },
  // 招募帖子3 - 用户1发布，暂无投递
  {
    id: 'review-recruit-3',
    circleId: '4',
    sectionId: 'p9',
    type: 'recruit',
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '招募前端开发实习生！团队正在做一款创新型的协作工具，需要一名前端实习生帮忙开发。要求：1.熟悉HTML/CSS/JavaScript 2.了解React或Vue 3.学习能力强，有责任心。可以提供实习证明和推荐信',
    images: [],
    likeCount: 8,
    dislikeCount: 0,
    commentCount: 0,
    isHot: false,
    isAnonymous: false,
    isLiked: false,
    isDisliked: false,
    isPinned: false,
    createdAt: '2024-03-22T09:00:00Z',
  },
];

// ============================================
// 评论数据 - 对应帖子
// ============================================

export const mockComments: Comment[] = [
  // 帖子1的评论
  {
    id: 'c1',
    postId: '1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '2',
    authorName: '小红',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '很实用，感谢分享！',
    createdAt: '2024-01-20T10:00:00Z',
    likeCount: 5,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  {
    id: 'c2',
    postId: '1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '7',
    authorName: '钱七',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    content: '配色很和谐，学习了',
    createdAt: '2024-01-20T11:00:00Z',
    likeCount: 3,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // 帖子3的评论
  {
    id: 'c3',
    postId: '3',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '3',
    authorName: '匿名网友',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous2',
    content: '抱抱你，一切都会好起来的',
    createdAt: '2024-01-20T11:00:00Z',
    likeCount: 8,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  {
    id: 'c4',
    postId: '3',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '4',
    authorName: '匿名网友',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous3',
    content: '加油！你可以的',
    createdAt: '2024-01-20T12:00:00Z',
    likeCount: 3,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // 帖子4的评论
  {
    id: 'c5',
    postId: '4',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '6',
    authorName: '匿名网友',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous5',
    content: '恭喜恭喜！为你高兴',
    createdAt: '2024-01-20T14:00:00Z',
    likeCount: 12,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // 帖子5的评论
  {
    id: 'c6',
    postId: '5',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '1',
    authorName: '小明',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '我可以带你，一起学习！我有一些学习资源可以分享',
    createdAt: '2024-01-20T12:00:00Z',
    likeCount: 20,
    dislikeCount: 0,
    commentCount: 0,
    isBest: true,
    isLiked: false,
  },
  {
    id: 'c7',
    postId: '5',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '3',
    authorName: '张三',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    content: '我也在学前端，可以一起',
    createdAt: '2024-01-20T13:00:00Z',
    likeCount: 5,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // team-normal-1 的评论
  {
    id: 'team-c1',
    postId: 'team-normal-1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '2',
    authorName: '小红',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '试过确实有效果',
    createdAt: '2024-01-20T15:00:00Z',
    likeCount: 7,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // team-help-1 的评论
  {
    id: 'team-c2',
    postId: 'team-help-1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '5',
    authorName: '王五',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    content: '我也想考公务员，可以一起吗？',
    createdAt: '2024-01-21T10:00:00Z',
    likeCount: 4,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // 帖子7的评论
  {
    id: 'c8',
    postId: '7',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '4',
    authorName: '李四',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    content: '很有价值的分享，感谢！',
    createdAt: '2024-01-21T10:00:00Z',
    likeCount: 10,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // review-help-1 的评论
  {
    id: 'rh1-c1',
    postId: 'review-help-1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '2',
    authorName: '小红',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '推荐即时设计，国产的，服务器在国内，协作速度很快，而且免费版功能就很全了！',
    createdAt: '2024-03-20T10:30:00Z',
    likeCount: 15,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  {
    id: 'rh1-c2',
    postId: 'review-help-1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '7',
    authorName: '钱七',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    content: '我们团队从Sketch迁移到Figma已经两年了，虽然即时设计也不错，但生态还是Figma更丰富。建议继续使用Figma',
    createdAt: '2024-03-20T11:00:00Z',
    likeCount: 12,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  {
    id: 'rh1-c3',
    postId: 'review-help-1',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '4',
    authorName: '李四',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    content: '如果考虑成本的话，MasterGo也是不错的选择，对中文支持很好，而且有很多本土化的设计资源',
    createdAt: '2024-03-20T14:00:00Z',
    likeCount: 8,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
  // review-help-2 的评论
  {
    id: 'rh2-c1',
    postId: 'review-help-2',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '5',
    authorName: '王五',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    content: '我推荐用Eagle来管理设计素材，可以按照项目、标签、颜色等多种维度分类，还支持预览各种设计文件，非常好用！',
    createdAt: '2024-03-21T09:30:00Z',
    likeCount: 25,
    dislikeCount: 0,
    commentCount: 0,
    isBest: true,
    isLiked: false,
  },
  {
    id: 'rh2-c2',
    postId: 'review-help-2',
    rootId: undefined,
    parentId: undefined,
    replyToId: undefined,
    replyToName: undefined,
    level: 0,
    authorId: '6',
    authorName: '赵六',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    content: '除了Eagle，也可以用Billfish，免费的，功能也很强大。另外建议建立统一的命名规范，按项目+日期+版本号来命名文件',
    createdAt: '2024-03-21T10:00:00Z',
    likeCount: 10,
    dislikeCount: 0,
    commentCount: 0,
    isBest: false,
    isLiked: false,
  },
];

// ============================================
// 申请数据 - 对应招募帖子
// ============================================

export const mockApplications: Application[] = [
  // 对应招募帖子 review-recruit-1 的申请
  {
    id: 'ra1-1',
    postId: 'review-recruit-1',
    postTitle: '招募UI设计师一起做一款效率工具类产品！',
    applicantId: '2',
    applicantName: '小红',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    message: '您好！我对效率工具类产品很感兴趣，在校期间做过类似的项目，希望能有机会加入团队学习！',
    status: 'pending',
    createdAt: '2024-03-15T14:00:00Z',
  },
  {
    id: 'ra1-2',
    postId: 'review-recruit-1',
    postTitle: '招募UI设计师一起做一款效率工具类产品！',
    applicantId: '7',
    applicantName: '钱七',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    message: '看到您的招募信息很感兴趣，我有丰富的移动端设计经验，希望能详细了解一下项目情况',
    status: 'pending',
    createdAt: '2024-03-16T09:00:00Z',
  },
  {
    id: 'ra1-3',
    postId: 'review-recruit-1',
    postTitle: '招募UI设计师一起做一款效率工具类产品！',
    applicantId: '8',
    applicantName: '孙八',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba',
    message: '对效率工具很感兴趣，我自己也在做类似的产品，希望能交流合作！',
    status: 'pending',
    createdAt: '2024-03-17T16:00:00Z',
  },
  // 对应招募帖子 review-recruit-2 的申请
  {
    id: 'ra2-1',
    postId: 'review-recruit-2',
    postTitle: '寻找产品经理一起学习交流！',
    applicantId: '4',
    applicantName: '李四',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    message: '你好！看到你想转型产品经理，我很乐意分享经验。设计师转型产品其实很有优势，我们可以约个时间详细聊聊',
    status: 'pending',
    createdAt: '2024-03-18T15:00:00Z',
  },
  // 对应原来帖子6的申请（保留兼容性）
  {
    id: 'a1',
    postId: '6',
    postTitle: '招募前端开发伙伴，一起做开源项目！',
    applicantId: '2',
    applicantName: '小红',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    message: '我对前端很感兴趣，希望能加入！虽然还在学习阶段，但很努力',
    status: 'pending',
    createdAt: '2024-01-19T10:00:00Z',
  },
  {
    id: 'a2',
    postId: '6',
    postTitle: '招募前端开发伙伴，一起做开源项目！',
    applicantId: '3',
    applicantName: '张三',
    applicantAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    message: '3年前端经验，熟悉React生态，希望能参与项目',
    status: 'pending',
    createdAt: '2024-01-19T11:00:00Z',
  },
];

// ============================================
// 聊天消息数据 - 不同分区类型
// ============================================

export const mockChatMessages: ChatMessage[] = [
  // 公开区消息
  {
    id: 'm1',
    circleId: '1',
    sectionId: 'c1',
    senderId: '1',
    senderName: '小明',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '大家好，欢迎来到设计交流圈！',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T09:00:00Z',
  },
  {
    id: 'm2',
    circleId: '1',
    sectionId: 'c1',
    senderId: '2',
    senderName: '小红',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: 'Hello~这里好热闹',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T09:05:00Z',
  },
  {
    id: 'm3',
    circleId: '1',
    sectionId: 'c1',
    senderId: '7',
    senderName: '钱七',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    content: '最近在学Figma，有大佬带带吗',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T09:10:00Z',
  },
  // 技术交流群消息
  {
    id: 'm4',
    circleId: '2',
    sectionId: 'c3',
    senderId: '3',
    senderName: '张三',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    content: '有人用过Next.js 14吗？App Router怎么样',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'm5',
    circleId: '2',
    sectionId: 'c3',
    senderId: '6',
    senderName: '赵六',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    content: '挺好的，服务端组件很方便',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T10:05:00Z',
  },
  // 匿名区消息
  {
    id: 'm6',
    circleId: '3',
    sectionId: 'c6',
    senderId: '2',
    senderName: '匿名网友',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
    content: '这里可以匿名聊天，感觉轻松多了',
    type: 'text',
    isAnonymous: true,
    createdAt: '2024-01-20T11:00:00Z',
  },
  {
    id: 'm7',
    circleId: '3',
    sectionId: 'c6',
    senderId: '5',
    senderName: '匿名网友',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous2',
    content: '是啊，不用在意别人的眼光',
    type: 'text',
    isAnonymous: true,
    createdAt: '2024-01-20T11:05:00Z',
  },
  // 组队聊天消息
  {
    id: 'm8',
    circleId: '4',
    sectionId: 'c7',
    senderId: '1',
    senderName: '小明',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    content: '我们的项目进度怎么样了？',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T14:00:00Z',
  },
  {
    id: 'm9',
    circleId: '4',
    sectionId: 'c7',
    senderId: '2',
    senderName: '小红',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    content: '前端页面已经完成80%',
    type: 'text',
    isAnonymous: false,
    createdAt: '2024-01-20T14:05:00Z',
  },
];

// ============================================
// 联系人和私信数据
// ============================================

export const mockContacts: Contact[] = [
  {
    id: '1',
    userId: '1',
    contactUserId: '2',
    username: '小红',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    lastMessage: '一起加油！',
    lastMessageTime: '2024-01-20T12:00:00Z',
    unreadCount: 2,
  },
  {
    id: '2',
    userId: '1',
    contactUserId: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    lastMessage: 'React的问题解决了没？',
    lastMessageTime: '2024-01-20T10:30:00Z',
    unreadCount: 0,
  },
  {
    id: '3',
    userId: '1',
    contactUserId: '4',
    username: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    lastMessage: '项目需求我整理好了',
    lastMessageTime: '2024-01-19T16:00:00Z',
    unreadCount: 1,
  },
  {
    id: '4',
    userId: '1',
    contactUserId: '7',
    username: '钱七',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    lastMessage: '设计稿发你了',
    lastMessageTime: '2024-01-18T09:00:00Z',
    unreadCount: 0,
  },
];

export const mockPrivateMessages: PrivateMessage[] = [
  {
    id: 'pm1',
    senderId: '2',
    receiverId: '1',
    content: '在吗？有个问题想请教一下',
    type: 'text',
    createdAt: '2024-01-20T11:00:00Z',
    isRead: true,
  },
  {
    id: 'pm2',
    senderId: '1',
    receiverId: '2',
    content: '在的，什么问题？',
    type: 'text',
    createdAt: '2024-01-20T11:05:00Z',
    isRead: true,
  },
  {
    id: 'pm3',
    senderId: '2',
    receiverId: '1',
    content: 'React的useEffect怎么用比较好',
    type: 'text',
    createdAt: '2024-01-20T11:10:00Z',
    isRead: true,
  },
  {
    id: 'pm4',
    senderId: '1',
    receiverId: '2',
    content: '这个要看具体场景，一般用来处理副作用',
    type: 'text',
    createdAt: '2024-01-20T11:15:00Z',
    isRead: true,
  },
  {
    id: 'pm5',
    senderId: '2',
    receiverId: '1',
    content: '明白了，谢谢！一起加油！',
    type: 'text',
    createdAt: '2024-01-20T12:00:00Z',
    isRead: false,
  },
];

// ============================================
// 通知数据 - 多种类型
// ============================================

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'comment',
    title: '新评论',
    content: '小明评论了你的帖子《今天分享一个好看的渐变色配色方案》',
    sourceId: '1',
    sourceType: 'post',
    isRead: false,
    createdAt: '2024-01-20T12:00:00Z',
  },
  {
    id: '2',
    type: 'like',
    title: '新点赞',
    content: '小红点赞了你的帖子',
    sourceId: '1',
    sourceType: 'post',
    isRead: false,
    createdAt: '2024-01-20T11:00:00Z',
  },
  {
    id: '3',
    type: 'hug',
    title: '收到抱抱',
    content: '匿名网友给了你一个温暖的抱抱',
    sourceId: '3',
    sourceType: 'post',
    isRead: true,
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '4',
    type: 'system',
    title: '系统通知',
    content: '欢迎加入知源平台！开始你的社区之旅吧',
    sourceId: undefined,
    sourceType: 'system',
    isRead: true,
    readTime: '2024-01-20T08:00:00Z',
    createdAt: '2024-01-20T08:00:00Z',
  },
  {
    id: '5',
    type: 'circle',
    title: '圈子动态',
    content: '你加入的"设计交流圈"有新公告发布',
    sourceId: '1',
    sourceType: 'circle',
    isRead: false,
    createdAt: '2024-01-19T15:00:00Z',
  },
  {
    id: '6',
    type: 'application',
    title: '新投递',
    content: '张三投递了你的招募帖《招募前端开发伙伴》',
    sourceId: '6',
    sourceType: 'application',
    isRead: false,
    createdAt: '2024-01-19T11:00:00Z',
  },
];

// ============================================
// 成员数据 - 不同角色和贡献度
// ============================================

// 扩展CircleMember类型以包含circleId
export interface CircleMemberWithCircleId {
  id: string;
  circleId: string;
  userId: string;
  username: string;
  avatar: string;
  tag: string;
  role: 'owner' | 'admin' | 'member';
  contribution: number;
  joinedAt: string;
}

export const mockMembers: CircleMemberWithCircleId[] = [
  // 设计交流圈(普通圈) - 成员
  {
    id: 'm1',
    circleId: '1',
    userId: '1',
    username: '小明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    role: 'owner',
    contribution: 256,
    joinedAt: '2024-01-01',
  },
  {
    id: 'm2',
    circleId: '1',
    userId: '2',
    username: '小红',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    tag: '学生',
    role: 'member',
    contribution: 56,
    joinedAt: '2024-01-05',
  },
  {
    id: 'm3',
    circleId: '1',
    userId: '7',
    username: '钱七',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi',
    tag: 'UI设计师',
    role: 'member',
    contribution: 45,
    joinedAt: '2024-01-12',
  },
  // 前端技术栈(普通圈) - 成员
  {
    id: 'm3a',
    circleId: '2',
    userId: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发者',
    role: 'owner',
    contribution: 300,
    joinedAt: '2024-01-05',
  },
  {
    id: 'm3b',
    circleId: '2',
    userId: '6',
    username: '赵六',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    tag: '全栈开发者',
    role: 'member',
    contribution: 180,
    joinedAt: '2024-01-06',
  },
  {
    id: 'm3c',
    circleId: '2',
    userId: '1',
    username: '小明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    role: 'member',
    contribution: 120,
    joinedAt: '2024-01-07',
  },
  // 情感树洞(情感圈) - 成员
  {
    id: 'm4',
    circleId: '3',
    userId: '2',
    username: '小红',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong',
    tag: '学生',
    role: 'owner',
    contribution: 128,
    joinedAt: '2024-01-10',
  },
  {
    id: 'm5',
    circleId: '3',
    userId: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发者',
    role: 'member',
    contribution: 89,
    joinedAt: '2024-01-11',
  },
  {
    id: 'm6',
    circleId: '3',
    userId: '5',
    username: '王五',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    tag: '后端开发者',
    role: 'member',
    contribution: 67,
    joinedAt: '2024-01-12',
  },
  // 组队学习(组队圈) - 成员
  {
    id: 'm7',
    circleId: '4',
    userId: '1',
    username: '小明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    role: 'owner',
    contribution: 200,
    joinedAt: '2024-01-15',
  },
  {
    id: 'm8',
    circleId: '4',
    userId: '3',
    username: '张三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    tag: '前端开发者',
    role: 'member',
    contribution: 150,
    joinedAt: '2024-01-16',
  },
  {
    id: 'm9',
    circleId: '4',
    userId: '6',
    username: '赵六',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu',
    tag: '全栈开发者',
    role: 'member',
    contribution: 120,
    joinedAt: '2024-01-17',
  },
  // VIP商业圈(商业圈) - 成员
  {
    id: 'm10',
    circleId: '5',
    userId: '4',
    username: '李四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    tag: '产品经理',
    role: 'owner',
    contribution: 300,
    joinedAt: '2024-01-20',
  },
  {
    id: 'm11',
    circleId: '5',
    userId: '1',
    username: '小明',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
    tag: '设计师',
    role: 'member',
    contribution: 180,
    joinedAt: '2024-01-21',
  },
  {
    id: 'm12',
    circleId: '5',
    userId: '8',
    username: '孙八',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba',
    tag: '测试工程师',
    role: 'member',
    contribution: 80,
    joinedAt: '2024-01-22',
  },
];

// ============================================
// 公告数据
// ============================================

export const mockAnnouncements: Announcement[] = [
  {
    id: 'a1',
    circleId: '1',
    title: '圈子规范',
    content: '欢迎大家加入设计交流圈！请大家遵守社区规范，友善交流，共同维护良好的社区氛围。禁止发布广告、色情、政治等违规内容',
    isPinned: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'a2',
    circleId: '1',
    title: '设计分享活动',
    content: '本周五晚8点将举办线上设计分享活动，主题是"UI设计趋势2024"，欢迎大家参加！',
    isPinned: false,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'a3',
    circleId: '3',
    title: '情感树洞守则',
    content: '这里是匿名倾诉的空间，请大家尊重每一位倾诉者，给予温暖的回应。禁止人身攻击、嘲讽等不文明行为',
    isPinned: true,
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'a4',
    circleId: '4',
    title: '组队学习规则',
    content: '求助帖请详细描述问题，招募帖请说明项目情况和要求。大家互帮互助，共同进步',
    isPinned: true,
    createdAt: '2024-01-15T00:00:00Z',
  },
];

// ============================================
// 统计数据
// ============================================

export const mockCircleStats: CircleStats = {
  memberCount: 128,
  postCount: 356,
  viewCount: 10240,
  weeklyViews: [
    { date: '2024-01-14', count: 120 },
    { date: '2024-01-15', count: 156 },
    { date: '2024-01-16', count: 189 },
    { date: '2024-01-17', count: 234 },
    { date: '2024-01-18', count: 198 },
    { date: '2024-01-19', count: 267 },
    { date: '2024-01-20', count: 312 },
  ],
};

// ============================================
// 辅助函数 - 数据查询
// ============================================

export const getCircleById = (id: string): Circle | undefined => {
  return mockCircles.find((c) => c.id === id);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find((u) => u.id === id);
};

export const getPostsByCircleId = (circleId: string, sectionId?: string): Post[] => {
  let posts = mockPosts.filter((p) => p.circleId === circleId);
  if (sectionId) {
    posts = posts.filter((p) => p.sectionId === sectionId);
  }
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getPostById = (id: string): Post | undefined => {
  return mockPosts.find((p) => p.id === id);
};

export const getCommentsByPostId = (postId: string): Comment[] => {
  return mockComments
    .filter((c) => c.postId === postId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
};

export const getChatMessagesBySectionId = (sectionId: string): ChatMessage[] => {
  return mockChatMessages
    .filter((m) => m.sectionId === sectionId)
    .sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeA - timeB;
    });
};

export const getAnnouncementsByCircleId = (circleId: string): Announcement[] => {
  return mockAnnouncements
    .filter((a) => a.circleId === circleId)
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
};

export const getMembersByCircleId = (circleId: string): CircleMemberWithCircleId[] => {
  return mockMembers.filter((m) => m.circleId === circleId);
};

export const getContactsByUserId = (userId: string): Contact[] => {
  return mockContacts.filter((c) => c.userId === userId);
};

export const getPrivateMessages = (userId1: string, userId2: string): PrivateMessage[] => {
  return mockPrivateMessages
    .filter(
      (m) => (m.senderId === userId1 && m.receiverId === userId2) || (m.senderId === userId2 && m.receiverId === userId1)
    )
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
};

export const getApplicationsByPostId = (postId: string): Application[] => {
  return mockApplications.filter((a) => a.postId === postId);
};

export const getNotificationsByUserId = (userId: string, type?: string): Notification[] => {
  let notifications = mockNotifications;
  if (type && type !== 'all') {
    notifications = notifications.filter((n) => n.type === type);
  }
  return notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
