import type { PostVO } from '../../types/post';
import type { CommentVO } from '../../types/comment';
import type { PostGeneratorOptions } from '../../types/mock';
import { mockUsers } from '../data/users';

const normalContents = [
  '分享一个实用的设计技巧：使用对比度检查工具可以快速验证设计方案的可访问性。推荐使用axe-core或者WebAIM的对比度检查器。',
  '今天学习了一个新的React Hook - useDebounce，可以有效避免频繁触发API请求，提升应用性能。',
  '给大家推荐一款最近在用的设计工具Figma，它的组件变体功能让设计系统管理变得轻松很多。',
  '代码审查是保证代码质量的重要环节，今天分享一下我在代码审查中关注的一些重点。',
  '用户研究是产品设计中非常重要的一环，好的用户研究能帮助我们更好地理解用户需求。',
];

const anonymousContents = [
  '今天心情很低落，不知道该跟谁说...希望能在这里找到一些安慰。',
  '刚刚完成了一件一直想做的事情，感觉很棒！给自己点个赞！',
  '最近工作压力有点大，需要找个方式发泄一下。希望明天会更好。',
  '今天遇到了一些不开心的事情，但是想了想，生活就是这样，有起有落。',
  '感谢这个平台让我可以匿名倾诉，真的很需要这样一个小角落。',
];

const helpContents = [
  '有没有前端大佬能帮忙看一下这个问题？React组件渲染异常，console报错信息如下...',
  '求助：如何优化大型列表的渲染性能？目前有几千条数据需要展示，卡顿严重。',
  '有没有一起学习英语的小伙伴？想要找个学习伙伴互相监督。',
  '请教：TypeScript泛型如何高级使用？想要实现一个类型安全的API响应封装。',
  '寻找一起备考某个证书的学习搭子，每周线上自习室打卡。',
];

const recruitContents = [
  '招募前端开发工程师，要求熟练掌握React/Vue，有意者请私信。',
  '组队学习Python数据分析，有兴趣的小伙伴快来加入！',
  '招募UI设计师，要求有手绘风格设计经验，简历请发送至...',
  '招募产品实习生，要求对互联网产品有热情，有作品集优先。',
  '组建一个早起打卡群，早起早睡互相监督，有兴趣的来！',
];

function generateRandomDate(daysAgo: number = 30): string {
  const now = new Date();
  const randomDays = Math.floor(Math.random() * daysAgo);
  const date = new Date(now.getTime() - randomDays * 24 * 60 * 60 * 1000);
  return date.toISOString();
}

function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export class PostGenerator {
  static generate(options: PostGeneratorOptions = {}): PostVO[] {
    const {
      count = 10,
      type = 'normal',
      circleId = '1',
      authorId = '1',
      withComments = false,
      withLikes = false,
    } = options;

    const posts: PostVO[] = [];
    let idCounter = 10000;

    const contents = {
      normal: normalContents,
      anonymous: anonymousContents,
      help: helpContents,
      recruit: recruitContents,
    };

    const selectedContents = contents[type] || contents.normal;

    const authorIdNum = typeof authorId === 'string' ? parseInt(authorId) : authorId;

    for (let i = 0; i < count; i++) {
      const author = mockUsers.find(u => u.id === authorIdNum) || mockUsers[0];
      const content = selectedContents[i % selectedContents.length];
      const sectionMap: Record<string, number> = {
        normal: 1,
        anonymous: 6,
        help: 8,
        recruit: 9,
      };

      const post: PostVO = {
        id: idCounter++,
        circleId: typeof circleId === 'string' ? parseInt(circleId) : circleId,
        sectionId: sectionMap[type] || 1,
        type,
        authorId: author.id,
        authorName: type === 'anonymous' ? '匿名用户' : author.username,
        authorAvatar: type === 'anonymous' ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous' : author.avatar,
        content: `${content} [自动生成 #${i + 1}]`,
        images: [],
        likeCount: withLikes ? generateRandomNumber(10, 200) : 0,
        dislikeCount: withLikes ? generateRandomNumber(0, 10) : 0,
        commentCount: withComments ? generateRandomNumber(0, 5) : 0,
        isPinned: false,
        isHot: false,
        isAnonymous: type === 'anonymous',
        isLiked: false,
        isDisliked: false,
        createdAt: generateRandomDate(),
      };

      posts.push(post);
    }

    return posts;
  }

  static generateSingle(options: Omit<PostGeneratorOptions, 'count'> = {}): PostVO {
    return this.generate({ ...options, count: 1 })[0];
  }
}
