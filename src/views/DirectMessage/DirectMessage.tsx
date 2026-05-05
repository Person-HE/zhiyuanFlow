import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import Header from '../../components/common/Header/Header';
import UserHoverCard from '../../components/common/UserHoverCard/UserHoverCard';
import { messageApi, userApi } from '../../api';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../components/common/Toast/Toast';
import type { ContactVO, PrivateMessageVO } from '../../types/message';
import './DirectMessage.css';

const DirectMessage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('userId');
  
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [contacts, setContacts] = useState<ContactVO[]>([]);
  const [selectedContact, setSelectedContact] = useState<ContactVO | null>(null);
  const [messages, setMessages] = useState<PrivateMessageVO[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [isSending, setIsSending] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [userCache, setUserCache] = useState<Record<string, { username: string; avatar: string }>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const currentUserId = user?.id || '1';
  console.log('DirectMessage - user:', user, 'currentUserId:', currentUserId);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        setLoading(true);
        const data = await messageApi.getContacts();
        setContacts(data);
        
        if (targetUserId) {
          const existingContact = data.find(c => c.userId === targetUserId);
          if (existingContact) {
            setSelectedContact(existingContact);
          } else {
            // 目标用户不在联系人列表中，通过 API 获取用户基本信息
            try {
              const targetUser = await userApi.getUserBriefInfo(targetUserId);
              const newContact: ContactVO = {
                id: `new-${targetUserId}`,
                userId: targetUserId,
                username: targetUser.username,
                avatar: targetUser.avatar,
                lastMessage: '',
                lastMessageTime: new Date().toISOString(),
                unreadCount: 0,
                isOnline: false,
              };
              setContacts(prev => [newContact, ...prev]);
              setSelectedContact(newContact);
            } catch (err) {
              console.error('获取目标用户信息失败:', err);
            }
          }
        } else if (data.length > 0 && !selectedContact) {
          setSelectedContact(data[0]);
        }
      } catch (err) {
        console.error('获取联系人失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [targetUserId]);

  const fetchMessages = useCallback(async (contactId: string, currentPage: number, isLoadMore = false) => {
    try {
      if (isLoadMore) {
        setLoadingMore(true);
      }
      // getChatHistory 返回 PaginatedResponse<PrivateMessageVO>，结构为 { list, pagination }
      const result = await messageApi.getChatHistory(contactId, { page: currentPage, pageSize: 20 });
      const list = result.list || [];
      const more = currentPage < (result.pagination?.totalPages || 1);

      if (isLoadMore) {
        setMessages(prev => [...list, ...prev]);
      } else {
        setMessages(list);
      }
      setHasMore(more);
    } catch (err) {
      console.error('获取消息失败:', err);
    } finally {
      setLoadingMore(false);
    }
  }, [currentUserId]);

  useEffect(() => {
    if (selectedContact) {
      setPage(1);
      fetchMessages(selectedContact.userId, 1, false);
      messageApi.markMessagesAsRead(selectedContact.userId);
      setContacts(prev =>
        prev.map(c =>
          c.id === selectedContact.id ? { ...c, unreadCount: 0 } : c
        )
      );
    }
  }, [selectedContact, fetchMessages, currentUserId]);

  // 预加载消息发送者的用户信息
  useEffect(() => {
    const preloadSenderInfo = async () => {
      const senderIds = [...new Set(messages.map(m => m.senderId).filter(id => id !== currentUserId && !userCache[id]))];
      for (const senderId of senderIds) {
        try {
          const userInfo = await userApi.getUserBriefInfo(senderId);
          setUserCache(prev => ({ ...prev, [senderId]: { username: userInfo.username, avatar: userInfo.avatar } }));
        } catch (err) {
          console.error('预加载发送者信息失败:', err);
        }
      }
    };
    preloadSenderInfo();
  }, [messages, currentUserId, userCache]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 0 && page === 1) {
      scrollToBottom();
    }
  }, [messages, page]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLoadMore = async () => {
    if (!loadingMore && hasMore && selectedContact) {
      const nextPage = page + 1;
      setPage(nextPage);
      await fetchMessages(selectedContact.userId, nextPage, true);
    }
  };

  const handleScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (container && container.scrollTop === 0 && hasMore && !loadingMore) {
      handleLoadMore();
    }
  }, [hasMore, loadingMore]);

  const handleSend = async () => {
    if (!inputText.trim() || !selectedContact || isSending) return;

    try {
      setIsSending(true);
      const newMessage = await messageApi.sendMessage({
        receiverId: selectedContact.userId,
        content: inputText,
        type: 'text',
      });

      setMessages(prev => [...prev, newMessage]);
      setInputText('');

      setContacts(prev =>
        prev.map(c =>
          c.id === selectedContact.id
            ? { ...c, lastMessage: inputText, lastMessageTime: new Date().toISOString() }
            : c
        )
      );

      scrollToBottom();
    } catch (err) {
      console.error('发送消息失败:', err);
      error('发送失败，请重试');
    } finally {
      setIsSending(false);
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

  const getUserInfo = useCallback(async (userId: string) => {
    // 先从缓存中查找
    if (userCache[userId]) {
      return userCache[userId];
    }
    // 缓存中没有，通过 API 获取并缓存
    try {
      const userInfo = await userApi.getUserBriefInfo(userId);
      const userData = { username: userInfo.username, avatar: userInfo.avatar };
      setUserCache(prev => ({ ...prev, [userId]: userData }));
      return userData;
    } catch (err) {
      console.error('获取用户信息失败:', err);
      return { username: '未知用户', avatar: '' };
    }
  }, [userCache]);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
      return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' });
  };

  const formatLastTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  if (loading) {
    return (
      <div className="dm-page">
        <Header />
        <main className="dm-main">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="dm-page">
      <Header />
      <main className="dm-main">
        <div className="dm-container">
          <div className="dm-sidebar-title handdrawn-card">
            <h2 className="dm-title-text">私信</h2>
          </div>

          <div className="contacts-list handdrawn-card">
            {contacts.length === 0 ? (
              <div className="contacts-empty">
                <p>暂无联系人</p>
              </div>
            ) : (
              contacts.map((contact) => {
                return (
                  <div
                    key={contact.id}
                    className={`contact-item ${selectedContact?.id === contact.id ? 'active' : ''}`}
                    onClick={() => setSelectedContact(contact)}
                  >
                    <div className="contact-avatar">
                      <img src={contact.avatar || ''} alt={contact.username} />
                      <span className={`online-status ${contact.isOnline ? 'online' : ''}`}></span>
                    </div>
                    <div className="contact-info">
                      <span className="contact-name">{contact.username}</span>
                      <span className="contact-last-msg">{contact.lastMessage}</span>
                    </div>
                    <div className="contact-meta">
                      <span className="contact-time">{formatLastTime(contact.lastMessageTime)}</span>
                      {contact.unreadCount > 0 && (
                        <span className="unread-badge">{contact.unreadCount}</span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="chat-window handdrawn-card">
            {selectedContact ? (
              <>
                <div className="chat-header">
                  <div className="chat-user-info">
                    <UserHoverCard userId={selectedContact.userId}>
                      <img
                        src={selectedContact.avatar || ''}
                        alt={selectedContact.username}
                        className="chat-user-avatar clickable"
                      />
                    </UserHoverCard>
                    <div className="chat-user-details">
                      <span className="chat-username">{selectedContact.username}</span>
                      <span className={`chat-status ${selectedContact.isOnline ? 'online' : ''}`}>
                        {selectedContact.isOnline ? '在线' : '离线'}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="messages-list"
                  ref={messagesContainerRef}
                  onScroll={handleScroll}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    flex: 1,
                    overflowY: 'auto',
                    padding: '16px'
                  }}
                >
                  {loadingMore && (
                    <div className="loading-more">
                      <div className="mini-spinner"></div>
                      <span>加载中...</span>
                    </div>
                  )}
                  {messages.length === 0 ? (
                    <div className="messages-empty">
                      <p>暂无消息，开始聊天吧</p>
                    </div>
                  ) : (
                    messages.map((msg) => {
                      const isOwn = msg.senderId === currentUserId;
                      console.log('消息ID:', msg.id, 'senderId:', msg.senderId, 'currentUserId:', currentUserId, 'isOwn:', isOwn);
                      const sender = userCache[msg.senderId];
                      return (
                        <div
                          key={msg.id}
                          className={`chat-message ${isOwn ? 'own' : 'other'}`}
                          style={{
                            display: 'flex',
                            gap: '8px',
                            maxWidth: '80%',
                            alignItems: 'flex-start',
                            alignSelf: isOwn ? 'flex-end' : 'flex-start',
                            flexDirection: isOwn ? 'row-reverse' : 'row'
                          }}
                        >
                          {!isOwn && (
                            <UserHoverCard userId={msg.senderId}>
                              <div className="message-avatar clickable">
                                <img src={sender?.avatar || selectedContact?.avatar} alt={sender?.username || ''} />
                              </div>
                            </UserHoverCard>
                          )}
                          <div className="message-content" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            alignItems: isOwn ? 'flex-end' : 'flex-start'
                          }}>
                            {!isOwn && (
                              <UserHoverCard userId={msg.senderId}>
                                <span className="message-sender clickable">{sender?.username || ''}</span>
                              </UserHoverCard>
                            )}
                            <div className="message-bubble" style={{
                              padding: '8px 16px',
                              borderRadius: '8px',
                              border: '2px solid #4E3B31',
                              background: isOwn ? '#2A3A68' : '#FFFFFF',
                              color: isOwn ? 'white' : '#4E3B31',
                              maxWidth: '100%',
                              fontSize: '14px',
                              wordBreak: 'break-word',
                              writingMode: 'horizontal-tb',
                              textOrientation: 'mixed',
                              whiteSpace: 'pre-wrap'
                            }}>{msg.content}</div>
                            <span className="message-time">{formatTime(msg.createdAt)}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-bar">
                  <div className="dm-emoji-wrapper" ref={emojiPickerRef}>
                    <button 
                      className="emoji-btn"
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      type="button"
                    >
                      😊
                    </button>
                    {showEmojiPicker && (
                      <div className="dm-emoji-picker">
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
                    placeholder="输入消息..."
                    disabled={isSending}
                  />
                  <button
                    className="handdrawn-btn primary"
                    onClick={handleSend}
                    disabled={isSending || !inputText.trim()}
                  >
                    {isSending ? '发送中...' : '发送'}
                  </button>
                </div>
              </>
            ) : (
              <div className="no-chat-selected">
                <p>选择一个联系人开始聊天</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DirectMessage;