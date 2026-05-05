import type { PrivateMessageVO } from '../../types/message';
import type { MessageGeneratorOptions } from '../../types/mock';
import { mockUsers } from '../data/users';

const messageContents = [
  '你好，请问有空吗？想请教一些问题。',
  '好的，我明白了，谢谢你的帮助！',
  '这个方案我觉得可以，你觉得呢？',
  '周末有空吗？一起吃个饭？',
  '关于那个项目，我有一些新的想法。',
  '没问题，交给我来处理。',
  '收到，我会尽快完成的。',
  '这个观点很有道理，学到了。',
  '好的，那我们改天再讨论。',
  '期待我们的合作！',
];

function generateRandomDate(daysAgo: number = 7): string {
  const now = new Date();
  const randomDays = Math.floor(Math.random() * daysAgo);
  const randomHours = Math.floor(Math.random() * 24);
  const date = new Date(
    now.getTime() - randomDays * 24 * 60 * 60 * 1000 - randomHours * 60 * 60 * 1000
  );
  return date.toISOString();
}

export class MessageGenerator {
  static generate(options: MessageGeneratorOptions = {}): PrivateMessageVO[] {
    const {
      count = 10,
      senderId = '1',
      receiverId = '2',
      read = false,
    } = options;

    const messages: PrivateMessageVO[] = [];
    let idCounter = 10000;

    const senderIdNum = typeof senderId === 'string' ? parseInt(senderId) : senderId;
    const receiverIdNum = typeof receiverId === 'string' ? parseInt(receiverId) : receiverId;

    for (let i = 0; i < count; i++) {
      const isSender = i % 2 === 0;
      const content = messageContents[i % messageContents.length];

      messages.push({
        id: idCounter++,
        senderId: isSender ? senderIdNum : receiverIdNum,
        receiverId: isSender ? receiverIdNum : senderIdNum,
        content: `${content} [自动生成 #${i + 1}]`,
        type: 'text',
        createdAt: generateRandomDate(),
        isRead: read || i < count - 2,
      });
    }

    return messages.sort((a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }

  static generateSingle(options: Omit<MessageGeneratorOptions, 'count'> = {}): PrivateMessageVO {
    return this.generate({ ...options, count: 1 })[0];
  }

  static generateConversation(
    userId1: string = '1',
    userId2: string = '2',
    messageCount: number = 10
  ): PrivateMessageVO[] {
    const uid1 = typeof userId1 === 'string' ? parseInt(userId1) : userId1;
    const uid2 = typeof userId2 === 'string' ? parseInt(userId2) : userId2;
    const user1 = mockUsers.find(u => u.id === uid1);
    const user2 = mockUsers.find(u => u.id === uid2);

    if (!user1 || !user2) {
      return [];
    }

    return this.generate({
      count: messageCount,
      senderId: userId1,
      receiverId: userId2,
    });
  }
}
