import type { User } from '../../types/user';
import type { UserGeneratorOptions } from '../../types/mock';

// ============================================
// 用户生成器
// 用于生成指定数量的测试用户数据
// ============================================

const avatarSeeds = [
  'user', 'admin', 'test', 'demo', 'sample',
  'john', 'jane', 'alex', 'emma', 'olivia',
  'liam', 'sophia', 'noah', 'ava', 'ethan',
  'charlie', 'diana', 'frank', 'grace', 'henry'
];

const tags = [
  '设计师', '开发者', '产品经理', '运营', '学生',
  '前端开发', '后端开发', '全栈', 'UI设计师', '测试工程师',
  '数据分析师', '产品运营', '市场策划', '商务拓展', 'HR'
];

const bios = [
  '热爱生活，专注工作',
  '不断学习，持续成长',
  '追求极致用户体验',
  '用代码改变世界',
  '设计源于生活',
  '数据驱动决策',
  '用户第一，产品为本',
  '技术改变未来',
  '创意无限，设计有声',
  '效率为先，协作共赢'
];

function generateAvatar(seed: string): string {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

function generateRandomDate(): string {
  const now = new Date();
  const past = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
  const randomTime = past.getTime() + Math.random() * (now.getTime() - past.getTime());
  return new Date(randomTime).toISOString();
}

export class UserGenerator {
  static generate(options: UserGeneratorOptions = {}): User[] {
    const {
      count = 10,
      withAvatar = true,
      withBio = true,
      role = 'user',
      excludeIds = [],
    } = options;

    const users: User[] = [];
    let idCounter = 100;

    for (let i = 0; i < count; i++) {
      const id = `generated_${idCounter++}`;
      
      if (excludeIds.includes(id)) continue;

      const seed = avatarSeeds[i % avatarSeeds.length] + '_' + i;
      const user: User = {
        id,
        username: `用户${i + 1}`,
        email: `${id}@example.com`,
        status: role === 'owner' ? 'normal' : 'normal',
        avatar: withAvatar ? generateAvatar(seed) : '',
        tag: tags[i % tags.length],
        bio: withBio ? bios[i % bios.length] : '',
        createdAt: generateRandomDate(),
      };

      users.push(user);
    }

    return users;
  }

  static generateSingle(options: Omit<UserGeneratorOptions, 'count'> = {}): User {
    return this.generate({ ...options, count: 1 })[0];
  }
}
