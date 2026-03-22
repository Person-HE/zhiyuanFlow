import React, { useState, useEffect, useRef } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { mockChatMessages } from '../../../mock/data/chats';
import { mockCircles, mockCircleMembers } from '../../../mock/data/circles';
import { mockUsers } from '../../../mock/data/users';
import { useAuthStore } from '../../../store/authStore';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import type { ChatMessage } from '../../../types/chat';
import type { Circle } from '../../../types/circle';
import './Chat.css';

interface OutletContext {
  circle: Circle;
}

const ChatSection: React.FC = () => {
  const { circleId, sectionId } = useParams<{ circleId: string; sectionId?: string }>();
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [currentSection, setCurrentSection] = useState(sectionId || '');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const chatSections = circle?.chatSections || [];
  const currentUserId = user?.id || '1';

  const getCurrentSectionInfo = () => {
    if (sectionId) {
      const section = chatSections.find(s => s.id === sectionId);
      return section || null;
    }
    if (chatSections.length > 0) {
      return chatSections[0];
    }
    return null;
  };

  const currentSectionInfo = getCurrentSectionInfo();

  // 获取当前用户在圈子中的角色
  const memberInfo = mockCircleMembers.find(m => m.circleId === circle.id && m.userId === currentUserId);
  const isOwner = memberInfo?.role === 'owner';
  const isVIP = memberInfo?.role === 'vip';

  // 判断当前分区类型
  const getCurrentSectionType = () => {
    const section = chatSections.find(s => s.id === currentSection);
    return section?.type || 'public';
  };

  // 检查用户是否有权限在当前分区发言
  const canSendMessage = () => {
    const sectionType = getCurrentSectionType();
    
    // 圈主独占区 - 仅圈主可发言
    if (sectionType === 'exclusive') {
      return isOwner;
    }
    
    // VIP专享区 - 仅VIP和圈主可发言
    if (sectionType === 'vip') {
      return isOwner || isVIP;
    }
    
    // 公开区、匿名区、临时区 - 所有人可发言
    return true;
  };

  // 检查用户是否有权限查看当前分区
  const canViewSection = () => {
    const sectionType = getCurrentSectionType();
    
    // VIP专享区 - 普通成员可能无法查看（根据业务需求）
    if (sectionType === 'vip') {
      // 这里可以实现：普通成员只读或不可见
      return true; // 暂时允许所有人查看
    }
    
    return true;
  };

  // 初始化当前分区
  useEffect(() => {
    if (chatSections.length > 0) {
      if (sectionId && chatSections.find(s => s.id === sectionId)) {
        setCurrentSection(sectionId);
      } else if (!currentSection) {
        setCurrentSection(chatSections[0].id);
      }
    }
  }, [chatSections, currentSection, sectionId]);

  useEffect(() => {
    if (!currentSection) return;
    const filtered = mockChatMessages.filter((m) => m.sectionId === currentSection);
    setMessages(filtered);
    scrollToBottom();
  }, [currentSection]);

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

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    // 检查发送权限
    if (!canSendMessage()) {
      alert('您没有权限在此分区发言');
      return;
    }

    const sectionType = getCurrentSectionType();
    
    // 匿名区 - 发送者信息匿名
    const isAnonymous = sectionType === 'anonymous';

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sectionId: currentSection,
      senderId: currentUserId,
      senderName: isAnonymous ? '匿名用户' : (user?.username || '小明'),
      senderAvatar: isAnonymous 
        ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous' 
        : (user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming'),
      content: inputText,
      type: 'text',
      createdAt: new Date().toISOString(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    scrollToBottom();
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

  // 获取发送者信息
  const getSenderInfo = (senderId: string) => {
    const sectionType = getCurrentSectionType();
    
    // 匿名区不显示真实信息
    if (sectionType === 'anonymous') {
      return {
        name: '匿名用户',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous',
      };
    }
    
    const sender = mockUsers.find(u => u.id === senderId);
    return {
      name: sender?.username || '未知用户',
      avatar: sender?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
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
  const getSectionHint = () => {
    const sectionType = getCurrentSectionType();
    switch (sectionType) {
      case 'exclusive':
        return '圈主独占区 - 仅圈主可发言';
      case 'vip':
        return 'VIP专享区 - 仅VIP成员可发言';
      case 'anonymous':
        return '匿名区 - 所有人匿名聊天';
      case 'temp':
        return '临时区 - 消息10分钟后自动清空';
      default:
        return '';
    }
  };

  const sectionHint = getSectionHint();
  const canSend = canSendMessage();

  const getSectionTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      public: '公开聊天',
      temp: '临时聊天',
      anonymous: '匿名聊天',
      exclusive: '圈主独占',
      vip: 'VIP专享',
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
            const sender = getSenderInfo(msg.senderId);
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
