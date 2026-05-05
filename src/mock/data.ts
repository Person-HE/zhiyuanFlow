import type { User } from '../types/user';
import type { Circle, CircleStats, Announcement, CircleMemberWithCircleId } from '../types/circle';
import type { PostVO } from '../types/post';
import type { CommentVO } from '../types/comment';
import type { ChatMessageVO } from '../types/chat';
import type { MessageContactVO, PrivateMessageVO } from '../types/message';
import type { NotificationVO } from '../types/notification';

export const mockUsers: User[] = [
  { id: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', bio: '热爱设计，专注用户体验', email: 'xiaoming@example.com', status: 'normal', createdAt: '2024-01-01' },
  { id: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', tag: '学生', bio: '学习使我快乐', email: 'xiaohong@example.com', status: 'normal', createdAt: '2024-01-02' },
  { id: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发者', bio: 'React/Vue开发者', email: 'zhangsan@example.com', status: 'normal', createdAt: '2024-01-03' },
  { id: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', bio: '关注用户需求', email: 'lisi@example.com', status: 'normal', createdAt: '2024-01-04' },
  { id: 5, username: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu', tag: '运营', bio: '数据驱动增长', email: 'wangwu@example.com', status: 'normal', createdAt: '2024-01-05' },
  { id: 6, username: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', tag: '后端开发者', bio: 'Java/Python开发者', email: 'zhaoliu@example.com', status: 'normal', createdAt: '2024-01-06' },
  { id: 7, username: '钱七', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi', tag: 'UI设计师', bio: '追求极致视觉', email: 'qianqi@example.com', status: 'normal', createdAt: '2024-01-07' },
  { id: 8, username: '孙八', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba', tag: '测试工程师', bio: '质量保证', email: 'sunba@example.com', status: 'normal', createdAt: '2024-01-08' },
  { id: 9, username: '测试用户', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser', tag: '测试账号', bio: '专门用于登录测试的账号', email: 'test@example.com', status: 'normal', createdAt: '2024-01-10' },
];

export const mockCircles: Circle[] = [
  { id: 1, name: '设计交流圈', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=design', description: '设计师交流平台，分享设计心得与灵感', type: 'normal', memberCount: 128, postCount: 356, tags: ['大佬'], createdAt: '2024-01-01' },
  { id: 2, name: '前端技术栈', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=frontend', description: '前端开发技术交流，React/Vue/Angular', type: 'normal', memberCount: 256, postCount: 512, tags: ['大佬'], createdAt: '2024-01-05' },
  { id: 3, name: '情感树洞', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=emotion', description: '匿名倾诉，情感宣泄，温暖的抱抱', type: 'emotion', memberCount: 512, postCount: 1024, tags: ['情绪发泄圈'], createdAt: '2024-01-10' },
  { id: 4, name: '组队学习', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=team', description: '一起组队学习，共同进步，求助与招募', type: 'team', memberCount: 128, postCount: 256, tags: ['组队找搭档'], createdAt: '2024-01-15' },
  { id: 5, name: 'VIP商业圈', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=business', description: '商业知识分享，VIP专属社群', type: 'business', memberCount: 64, postCount: 128, tags: ['赚钱'], createdAt: '2024-01-20' },
  { id: 6, name: '摄影爱好者', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=photo', description: '摄影技巧分享，作品展示', type: 'normal', memberCount: 89, postCount: 234, tags: ['兴趣'], createdAt: '2024-01-25' },
  { id: 7, name: '读书分享', coverImage: 'https://api.dicebear.com/7.x/identicon/svg?seed=book', description: '好书推荐，读书心得', type: 'normal', memberCount: 156, postCount: 389, tags: ['兴趣'], createdAt: '2024-02-01' },
];

const pv = (id: number, circleId: number, sectionId: number, type: PostVO['type'], authorId: number, authorName: string, authorAvatarSeed: string, content: string, likeCount: number, commentCount: number, isHot: boolean, isAnonymous: boolean, isPinned: boolean, createdAt: string): PostVO => ({
  id, circleId, sectionId, type, authorId, authorName,
  authorAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${authorAvatarSeed}`,
  content, images: [], likeCount, dislikeCount: 0, commentCount, isHot, isAnonymous, isLiked: false, isDisliked: false, isPinned, createdAt,
});

export const mockPosts: PostVO[] = [
  pv(1, 1, 1, 'normal', 1, '小明', 'xiaoming', '今天分享一个好看的渐变色配色方案，适用于UI设计。大家觉得怎么样？', 42, 2, false, false, false, '2024-01-20T09:00:00Z'),
  pv(2, 1, 2, 'normal', 7, '钱七', 'qianqi', '分享一些Figma的实用插件，提高设计效率', 68, 0, true, false, true, '2024-01-19T08:00:00Z'),
  pv(3, 3, 6, 'anonymous', 2, '匿名网友', 'anonymous', '今天心情不好，想找个人聊聊...最近工作压力很大', 25, 2, false, true, false, '2024-01-20T10:30:00Z'),
  pv(4, 3, 7, 'anonymous', 5, '匿名网友', 'anonymous4', '今天收到了心仪公司的offer，太开心了！', 45, 1, false, true, false, '2024-01-20T13:00:00Z'),
  pv(5, 4, 8, 'help', 2, '小红', 'xiaohong', '有没有人愿意一起学习React？我刚开始入门，希望能找到学习伙伴', 15, 2, false, false, false, '2024-01-20T11:00:00Z'),
  pv(6, 4, 9, 'recruit', 1, '小明', 'xiaoming', '招募前端开发伙伴，一起做开源项目！要求熟悉React，有一定项目经验', 8, 0, false, false, true, '2024-01-19T09:00:00Z'),
  pv(71, 4, 10, 'normal', 3, '张三', 'zhangsan', '分享一个高效学习的技巧：番茄工作法结合费曼学习法效果很好', 25, 1, false, false, false, '2024-01-20T14:00:00Z'),
  pv(81, 4, 8, 'help', 4, '李四', 'lisi', '寻找一起备考公务员的学习伙伴，每周线上自习室打卡', 8, 1, false, false, false, '2024-01-21T09:00:00Z'),
  pv(91, 4, 9, 'recruit', 5, '王五', 'wangwu', '招募Python数据分析学习小组，要求每周提交学习笔记', 12, 0, false, false, false, '2024-01-20T16:00:00Z'),
  pv(7, 5, 11, 'normal', 1, '小明', 'xiaoming', '分享一个商业案例：如何通过设计提升产品转化率', 35, 1, false, false, false, '2024-01-21T09:00:00Z'),
  pv(8, 2, 4, 'normal', 3, '张三', 'zhangsan', 'React 19新特性总结，来看看有哪些变化', 128, 0, true, false, true, '2024-01-18T08:00:00Z'),
  pv(9, 2, 5, 'help', 6, '赵六', 'zhaoliu', 'Vue3组合式API和React Hooks的区别是什么？求解？', 12, 0, false, false, false, '2024-01-20T15:00:00Z'),
  pv(501, 4, 8, 'help', 1, '小明', 'xiaoming', '求推荐好用的UI设计工具，目前主要用Figma，想了解一下其他替代品。', 23, 3, false, false, false, '2024-03-20T10:00:00Z'),
  pv(502, 4, 8, 'help', 1, '小明', 'xiaoming', '请问大家平时都是怎么管理设计素材的？求分享好的整理方法！', 18, 2, false, false, false, '2024-03-21T09:00:00Z'),
  pv(503, 4, 8, 'help', 1, '小明', 'xiaoming', '新手设计师想请教一下，如何系统地学习交互设计？', 0, 0, false, false, false, '2024-03-22T08:00:00Z'),
  pv(504, 4, 9, 'recruit', 1, '小明', 'xiaoming', '招募UI设计师一起做一款效率工具类产品！项目已经立项。', 45, 0, true, false, true, '2024-03-15T10:00:00Z'),
  pv(505, 4, 9, 'recruit', 1, '小明', 'xiaoming', '寻找产品经理一起学习交流！我是设计师出身，想转型产品经理。', 12, 0, false, false, false, '2024-03-18T11:00:00Z'),
  pv(506, 4, 9, 'recruit', 1, '小明', 'xiaoming', '招募前端开发实习生！团队正在做一款创新型的协作工具。', 8, 0, false, false, false, '2024-03-22T09:00:00Z'),
];

const cv = (id: number, postId: number, authorId: number, authorName: string, avatarSeed: string, content: string, likeCount: number, isBest: boolean, createdAt: string): CommentVO => ({
  id, postId, parentCommentId: undefined, replyToId: undefined, replyToName: undefined,
  authorId, authorName, authorAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${avatarSeed}`,
  content, likeCount, dislikeCount: 0, commentCount: 0, isBest, isLiked: false, isDisliked: false, createdAt,
});

export const mockComments: CommentVO[] = [
  cv(1, 1, 2, '小红', 'xiaohong', '很实用，感谢分享！', 5, false, '2024-01-20T10:00:00Z'),
  cv(2, 1, 7, '钱七', 'qianqi', '配色很和谐，学习了', 3, false, '2024-01-20T11:00:00Z'),
  cv(3, 3, 3, '匿名网友', 'anonymous2', '抱抱你，一切都会好起来的', 8, false, '2024-01-20T11:00:00Z'),
  cv(4, 3, 4, '匿名网友', 'anonymous3', '加油！你可以的', 3, false, '2024-01-20T12:00:00Z'),
  cv(5, 4, 6, '匿名网友', 'anonymous5', '恭喜恭喜！为你高兴', 12, false, '2024-01-20T14:00:00Z'),
  cv(6, 5, 1, '小明', 'xiaoming', '我可以带你，一起学习！我有一些学习资源可以分享', 20, true, '2024-01-20T12:00:00Z'),
  cv(7, 5, 3, '张三', 'zhangsan', '我也在学前端，可以一起', 5, false, '2024-01-20T13:00:00Z'),
  cv(71, 71, 2, '小红', 'xiaohong', '试过确实有效果', 7, false, '2024-01-20T15:00:00Z'),
  cv(81, 81, 5, '王五', 'wangwu', '我也想考公务员，可以一起吗？', 4, false, '2024-01-21T10:00:00Z'),
  cv(8, 7, 4, '李四', 'lisi', '很有价值的分享，感谢！', 10, false, '2024-01-21T10:00:00Z'),
  cv(101, 501, 2, '小红', 'xiaohong', '推荐即时设计，国产的，服务器在国内，协作速度很快！', 15, false, '2024-03-20T10:30:00Z'),
  cv(102, 501, 7, '钱七', 'qianqi', '我们团队从Sketch迁移到Figma已经两年了，生态更丰富', 12, false, '2024-03-20T11:00:00Z'),
  cv(103, 501, 4, '李四', 'lisi', 'MasterGo也是不错的选择，对中文支持很好', 8, false, '2024-03-20T14:00:00Z'),
  cv(201, 502, 5, '王五', 'wangwu', '推荐用Eagle来管理设计素材，非常好用！', 25, true, '2024-03-21T09:30:00Z'),
  cv(202, 502, 6, '赵六', 'zhaoliu', '除了Eagle，也可以用Billfish，免费的。', 10, false, '2024-03-21T10:00:00Z'),
];

export const mockChatMessages: ChatMessageVO[] = [
  { id: 1, circleId: 1, sectionId: 1, senderId: 1, senderName: '小明', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', content: '大家好，欢迎来到设计交流圈！', type: 'text', isAnonymous: false, createdAt: '2024-01-20T09:00:00Z' },
  { id: 2, circleId: 1, sectionId: 1, senderId: 2, senderName: '小红', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', content: 'Hello~这里好热闹', type: 'text', isAnonymous: false, createdAt: '2024-01-20T09:05:00Z' },
  { id: 3, circleId: 1, sectionId: 1, senderId: 7, senderName: '钱七', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi', content: '最近在学Figma，有大佬带带吗', type: 'text', isAnonymous: false, createdAt: '2024-01-20T09:10:00Z' },
  { id: 4, circleId: 2, sectionId: 3, senderId: 3, senderName: '张三', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', content: '有人用过Next.js 14吗？App Router怎么样', type: 'text', isAnonymous: false, createdAt: '2024-01-20T10:00:00Z' },
  { id: 5, circleId: 2, sectionId: 3, senderId: 6, senderName: '赵六', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', content: '挺好的，服务端组件很方便', type: 'text', isAnonymous: false, createdAt: '2024-01-20T10:05:00Z' },
  { id: 6, circleId: 3, sectionId: 6, senderId: 2, senderName: '匿名网友', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous', content: '这里可以匿名聊天，感觉轻松多了', type: 'text', isAnonymous: true, createdAt: '2024-01-20T11:00:00Z' },
  { id: 7, circleId: 3, sectionId: 6, senderId: 5, senderName: '匿名网友', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous2', content: '是啊，不用在意别人的眼光', type: 'text', isAnonymous: true, createdAt: '2024-01-20T11:05:00Z' },
  { id: 8, circleId: 4, sectionId: 7, senderId: 1, senderName: '小明', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', content: '我们的项目进度怎么样了？', type: 'text', isAnonymous: false, createdAt: '2024-01-20T14:00:00Z' },
  { id: 9, circleId: 4, sectionId: 7, senderId: 2, senderName: '小红', senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', content: '前端页面已经完成80%', type: 'text', isAnonymous: false, createdAt: '2024-01-20T14:05:00Z' },
];

export const mockContacts: MessageContactVO[] = [
  { id: 1, userId: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', lastMessage: '一起加油！', lastMessageTime: '2024-01-20T12:00:00Z', unreadCount: 2 },
  { id: 2, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', lastMessage: 'React的问题解决了没？', lastMessageTime: '2024-01-20T10:30:00Z', unreadCount: 0 },
  { id: 3, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', lastMessage: '项目需求我整理好了', lastMessageTime: '2024-01-19T16:00:00Z', unreadCount: 1 },
  { id: 4, userId: 7, username: '钱七', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi', lastMessage: '设计稿发你了', lastMessageTime: '2024-01-18T09:00:00Z', unreadCount: 0 },
];

export const mockPrivateMessages: PrivateMessageVO[] = [
  { id: 1, senderId: 2, receiverId: 1, content: '在吗？有个问题想请教一下', type: 'text', createdAt: '2024-01-20T11:00:00Z', isRead: true },
  { id: 2, senderId: 1, receiverId: 2, content: '在的，什么问题？', type: 'text', createdAt: '2024-01-20T11:05:00Z', isRead: true },
  { id: 3, senderId: 2, receiverId: 1, content: 'React的useEffect怎么用比较好', type: 'text', createdAt: '2024-01-20T11:10:00Z', isRead: true },
  { id: 4, senderId: 1, receiverId: 2, content: '这个要看具体场景，一般用来处理副作用', type: 'text', createdAt: '2024-01-20T11:15:00Z', isRead: true },
  { id: 5, senderId: 2, receiverId: 1, content: '明白了，谢谢！一起加油！', type: 'text', createdAt: '2024-01-20T12:00:00Z', isRead: false },
];

export const mockNotifications: NotificationVO[] = [
  { id: 1, type: 1, title: '新评论', content: '小红评论了你的帖子', sourceId: 1, sourceType: 'post', isRead: false, createdAt: '2024-01-20T12:00:00Z' },
  { id: 2, type: 0, title: '新点赞', content: '张三点赞了你的帖子', sourceId: 1, sourceType: 'post', isRead: false, createdAt: '2024-01-20T11:00:00Z' },
  { id: 3, type: 7, title: '收到抱抱', content: '匿名网友给了你一个温暖的抱抱', sourceId: 3, sourceType: 'post', isRead: true, createdAt: '2024-01-20T10:00:00Z' },
  { id: 4, type: 3, title: '系统通知', content: '欢迎加入知源平台！开始你的社区之旅吧', isRead: true, createdAt: '2024-01-20T08:00:00Z' },
  { id: 5, type: 8, title: '圈子动态', content: '你加入的"设计交流圈"有新公告发布', sourceId: 1, sourceType: 'circle', isRead: false, createdAt: '2024-01-19T15:00:00Z' },
  { id: 6, type: 5, title: '新投递', content: '张三投递了你的招募帖', sourceId: 6, sourceType: 'application', isRead: false, createdAt: '2024-01-19T11:00:00Z' },
];

export const mockMembers: CircleMemberWithCircleId[] = [
  { id: 1, circleId: 1, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'owner', contribution: 256, joinedAt: '2024-01-01' },
  { id: 2, circleId: 1, userId: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', tag: '学生', role: 'member', contribution: 56, joinedAt: '2024-01-05' },
  { id: 3, circleId: 1, userId: 7, username: '钱七', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=qianqi', tag: 'UI设计师', role: 'member', contribution: 45, joinedAt: '2024-01-12' },
  { id: 4, circleId: 2, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发者', role: 'owner', contribution: 300, joinedAt: '2024-01-05' },
  { id: 5, circleId: 2, userId: 6, username: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', tag: '全栈开发者', role: 'member', contribution: 180, joinedAt: '2024-01-06' },
  { id: 6, circleId: 2, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'member', contribution: 120, joinedAt: '2024-01-07' },
  { id: 7, circleId: 3, userId: 2, username: '小红', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong', tag: '学生', role: 'owner', contribution: 128, joinedAt: '2024-01-10' },
  { id: 8, circleId: 3, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发者', role: 'member', contribution: 89, joinedAt: '2024-01-11' },
  { id: 9, circleId: 3, userId: 5, username: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu', tag: '后端开发者', role: 'member', contribution: 67, joinedAt: '2024-01-12' },
  { id: 10, circleId: 4, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'owner', contribution: 200, joinedAt: '2024-01-15' },
  { id: 11, circleId: 4, userId: 3, username: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', tag: '前端开发者', role: 'member', contribution: 150, joinedAt: '2024-01-16' },
  { id: 12, circleId: 4, userId: 6, username: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', tag: '全栈开发者', role: 'member', contribution: 120, joinedAt: '2024-01-17' },
  { id: 13, circleId: 5, userId: 4, username: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', tag: '产品经理', role: 'owner', contribution: 300, joinedAt: '2024-01-20' },
  { id: 14, circleId: 5, userId: 1, username: '小明', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming', tag: '设计师', role: 'member', contribution: 180, joinedAt: '2024-01-21' },
  { id: 15, circleId: 5, userId: 8, username: '孙八', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunba', tag: '测试工程师', role: 'member', contribution: 80, joinedAt: '2024-01-22' },
];

export const mockAnnouncements: Announcement[] = [
  { id: 1, circleId: 1, title: '圈子规范', content: '欢迎大家加入设计交流圈！请大家遵守社区规范，友善交流。', isPinned: true, createdAt: '2024-01-01T00:00:00Z' },
  { id: 2, circleId: 1, title: '设计分享活动', content: '本周五晚8点将举办线上设计分享活动，主题是"UI设计趋势2024"！', isPinned: false, createdAt: '2024-01-15T10:00:00Z' },
  { id: 3, circleId: 3, title: '情感树洞守则', content: '这里是匿名倾诉的空间，请大家尊重每一位倾诉者。', isPinned: true, createdAt: '2024-01-10T00:00:00Z' },
  { id: 4, circleId: 4, title: '组队学习规则', content: '求助帖请详细描述问题，招募帖请说明项目情况和要求。', isPinned: true, createdAt: '2024-01-15T00:00:00Z' },
];

export const mockCircleStats: CircleStats = {
  memberCount: 128,
  postCount: 356,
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

export const getCircleById = (id: number): Circle | undefined => mockCircles.find((c) => c.id === id);
export const getUserById = (id: number): User | undefined => mockUsers.find((u) => u.id === id);

export const getPostsByCircleId = (circleId: number, sectionId?: number): PostVO[] => {
  let posts = mockPosts.filter((p) => p.circleId === circleId);
  if (sectionId !== undefined) posts = posts.filter((p) => p.sectionId === sectionId);
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getPostById = (id: number): PostVO | undefined => mockPosts.find((p) => p.id === id);

export const getCommentsByPostId = (postId: number): CommentVO[] =>
  mockComments.filter((c) => c.postId === postId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

export const getChatMessagesBySectionId = (sectionId: number): ChatMessageVO[] =>
  mockChatMessages.filter((m) => m.sectionId === sectionId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

export const getAnnouncementsByCircleId = (circleId: number): Announcement[] =>
  mockAnnouncements.filter((a) => a.circleId === circleId).sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

export const getMembersByCircleId = (circleId: number): CircleMemberWithCircleId[] => mockMembers.filter((m) => m.circleId === circleId);
export const getContactsByUserId = (userId: number): MessageContactVO[] => mockContacts.filter((c) => c.userId === userId);

export const getPrivateMessages = (userId1: number, userId2: number): PrivateMessageVO[] =>
  mockPrivateMessages.filter((m) => (m.senderId === userId1 && m.receiverId === userId2) || (m.senderId === userId2 && m.receiverId === userId1))
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

export const getApplicationsByPostId = (): any[] => [];
export const getNotificationsByUserId = (type?: string): NotificationVO[] => {
  let notifications = mockNotifications;
  if (type && type !== 'all') notifications = notifications.filter((n) => n.sourceType === type);
  return notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
