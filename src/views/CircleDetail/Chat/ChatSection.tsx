import React, { useState, useEffect, useRef } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { circleApi, chatApi } from '../../../api';
import { useAuthStore } from '../../../store/authStore';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import type { ChatMessageVO } from '../../../types/chat';
import type { Circle, SectionVO, SectionType } from '../../../types/circle';

type ChatSectionType = SectionType | 'exclusive' | 'anonymous' | 'temp';
import './Chat.css';

interface OutletContext {
  circle: Circle;
}

const ChatSection: React.FC = () => {
  const { circleId, sectionId } = useParams<{ circleId: string; sectionId?: string }>();
  const circleIdNum = Number(circleId);
  const sectionIdNum = sectionId ? Number(sectionId) : undefined;
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessageVO[]>([]);
  const [inputText, setInputText] = useState('');
  const [currentSection, setCurrentSection] = useState<number>(sectionIdNum || 0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [sections, setSections] = useState<SectionVO[]>([]);
  const [memberRole, setMemberRole] = useState<string>('member');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const chatSections = sections;
  const currentUserId = user?.id || 1;

  // 获取聊天分区
  useEffect(() => {
    const fetchSections = async () => {
      if (!circleIdNum) return;
      try {
        const result = await circleApi.getSections(circleIdNum);
        setSections(result.chatSections || []);
      } catch (err) {
        console.error('获取聊天分区失败:', err);
      }
    };

    fetchSections();
  }, [circleIdNum]);

  // 获取当前用户的成员角色
  useEffect(() => {
    const fetchMemberRole = async () => {
      if (!circleIdNum || !currentUserId) return;
      try {
        const result = await circleApi.getMembers(circleIdNum, { page: 1, size: 100 });
        const member = result.data.list?.find(m => m.userId === currentUserId);
        setMemberRole(member?.role || 'member');
      } catch (err) {
        console.error('获取成员信息失败:', err);
        setMemberRole('member');
      }
    };

    fetchMemberRole();
  }, [circleIdNum, currentUserId]);

  const getCurrentSectionInfo = () => {
    if (sectionIdNum) {
      const section = chatSections.find(s => s.id === sectionIdNum);
      return section || null;
    }
    if (chatSections.length > 0) {
      return chatSections[0];
    }
    return null;
  };

  const currentSectionInfo = getCurrentSectionInfo();

  // 获取当前用户在圈子中的角色
  const isOwner = memberRole === 'owner';

  // 判断当前分区类型（扩展类型以支持聊天分区的细分类型）
  const getCurrentSectionType = (): ChatSectionType => {
    const section = chatSections.find(s => s.id === currentSection);
    return (section?.type as ChatSectionType) || 'chat';
  };

  // 检查用户是否有权限在当前分区发言
  const canSendMessage = () => {
    const sectionType = getCurrentSectionType();

    // 圈主独占区 - 仅圈主可发言
    if (sectionType === 'exclusive') {
      return isOwner;
    }

    // 公开区、匿名区、临时区 - 所有人可发言
    return true;
  };

  // 检查用户是否有权限查看当前分区
  const canViewSection = () => {
    return true;
  };

  // 初始化当前分区
  useEffect(() => {
    if (chatSections.length > 0) {
      if (sectionIdNum && chatSections.find(s => s.id === sectionIdNum)) {
        setCurrentSection(sectionIdNum);
      } else if (!currentSection) {
        setCurrentSection(chatSections[0].id);
      }
    }
  }, [chatSections, currentSection, sectionIdNum]);

  useEffect(() => {
    if (!currentSection || !circleIdNum) return;

    const fetchMessages = async () => {
      try {
        const result = await chatApi.getChatHistory(circleIdNum, currentSection);
        setMessages(result.data.list || []);
        scrollToBottom();
      } catch (err) {
        console.error('获取聊天消息失败:', err);
        setMessages([]);
      }
    };

    fetchMessages();
  }, [currentSection, circleIdNum]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;
    
    if (!canSendMessage()) {
      alert('您没有权限在此分区发言');
      return;
    }

    const sectionType = getCurrentSectionType();
    const isAnonymous = sectionType === 'anonymous';

    try {
      await chatApi.sendMessage(circleIdNum, {
        sectionId: currentSection,
        content: inputText,
        type: 'text',
        isAnonymous,
      });
      const result = await chatApi.getChatHistory(circleIdNum, currentSection);
      setMessages(result.data.list || []);
      setInputText('');
      scrollToBottom();
    } catch (err) {
      console.error('发送消息失败:', err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiClick = (emojiData: { emoji: string }) => {
    setInputText(prev => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  // 获取发送者信息 - 直接从消息对象中获取
  const getSenderInfo = (message: ChatMessageVO) => {
    const sectionType = getCurrentSectionType();

    if (sectionType === 'anonymous') {
      return {
        name: '匿名用户',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
      };
    }

    return {
      name: message.senderName || '未知用户',
      avatar: message.senderAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
    };
  };

  // 格式化时间
  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 获取分区提示信息
  const getSectionHint = (): string => {
    const sectionType = getCurrentSectionType();
    switch (sectionType) {
      case 'exclusive':
        return '圈主独占区 - 仅圈主可发言';
      case 'anonymous':
        return '匿名区 - 所有人匿名聊天';
      case 'temp':
        return '临时区 - 消息10分钟后自动清空';
      case 'chat':
      default:
        return '';
    }
  };

  const sectionHint = getSectionHint();
  const canSend = canSendMessage();

  const getSectionTypeLabel = (type: ChatSectionType): string => {
    const typeMap: Record<ChatSectionType, string> = {
      post: '帖子区',
      chat: '公开聊天',
      temp: '临时聊天',
      anonymous: '匿名聊天',
      exclusive: '圈主独占',
    };
    return typeMap[type] || type;
  };

  return (
    <div className="chat-section">
      {currentSectionInfo && (
        <div className="section-header">
          <div className="section-title">
            <span className="section-name">{currentSectionInfo.name}</span>
            <span className="section-type-badge">{getSectionTypeLabel(currentSectionInfo.type)}</span>
          </div>
        </div>
      )}
      {/* 分区提示 */}
      {sectionHint && (
        <div className="section-hint handdrawn-card">
          <span className="hint-icon">ℹ️</span>
          <span className="hint-text">{sectionHint}</span>
        </div>
      )}

      {/* 聊天消息区域 */}
      <div className="chat-messages-area">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>暂无消息，开始聊天吧</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isOwn = msg.senderId === currentUserId;
            const sender = getSenderInfo(msg);
            return (
              <div
                key={msg.id}
                className={`chat-message ${isOwn ? 'own' : 'other'}`}
              >
                {!isOwn && (
                  <UserHoverCard userId={msg.senderId}>
                    <div className="message-avatar clickable">
                      <img src={sender.avatar} alt={sender.name} />
                    </div>
                  </UserHoverCard>
                )}
                <div className="message-content">
                  {!isOwn && (
                    <UserHoverCard userId={msg.senderId}>
                      <span className="message-sender clickable">{sender.name}</span>
                    </UserHoverCard>
                  )}
                  <div className="message-bubble">{msg.content}</div>
                  <span className="message-time">{formatTime(msg.createdAt || '')}</span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 聊天输入区域 */}
      <div className="chat-input-bar">
        <div className="chat-emoji-wrapper" ref={emojiPickerRef}>
          <button 
            className="emoji-btn"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            type="button"
          >
            😊
          </button>
          {showEmojiPicker && (
            <div className="chat-emoji-picker">
              <EmojiPicker 
                onEmojiClick={handleEmojiClick}
                theme={Theme.AUTO}
                width={280}
                height={350}
              />
            </div>
          )}
        </div>
        <input
          type="text"
          className="chat-input handdrawn-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={canSend ? "输入消息..." : "您没有权限在此分区发言"}
          disabled={!canSend}
        />
        <button 
          className="handdrawn-btn primary" 
          onClick={handleSend}
          disabled={!canSend}
        >
          发送
        </button>
      </div>
    </div>
  );
};

export default ChatSection;
