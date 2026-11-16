import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { adminApi } from '../../../api';
import { useToast } from '../../../components/common/Toast/Toast';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';
import type { Circle, PostSection, ChatSection } from '../../../types/circle';
import '../Admin.css';

interface OutletContext {
  circle: Circle;
}

const getPostSectionTypes = (circleType: string) => {
  const baseTypes = [{ value: 'normal', label: '普通帖' }];

  switch (circleType) {
    case 'emotion':
      return [{ value: 'anonymous', label: '匿名帖' }];
    case 'team':
      return [
        { value: 'help', label: '求助帖' },
        { value: 'recruit', label: '招募帖' },
        { value: 'normal', label: '普通帖' },
      ];
    case 'normal':
    case 'business':
    default:
      return baseTypes;
  }
};

const getChatSectionTypes = (circleType: string) => {
  const baseTypes = [{ value: 'public', label: '公开区' }];

  switch (circleType) {
    case 'emotion':
      return [
        { value: 'public', label: '公开区' },
        { value: 'temp', label: '临时区' },
        { value: 'anonymous', label: '匿名区' },
      ];
    case 'business':
      return [
        { value: 'exclusive', label: '圈主独占' },
        { value: 'public', label: '公开区' },
        { value: 'vip', label: 'VIP专享' },
      ];
    case 'normal':
    case 'team':
    default:
      return baseTypes;
  }
};

const SectionManagement: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const { success, error } = useToast();
  const [postSections, setPostSections] = useState<PostSection[]>([]);
  const [chatSections, setChatSections] = useState<ChatSection[]>([]);
  const postSectionTypes = getPostSectionTypes(circle.type);
  const chatSectionTypes = getChatSectionTypes(circle.type);
  const [newPostSection, setNewPostSection] = useState({ name: '', type: postSectionTypes[0].value });
  const [newChatSection, setNewChatSection] = useState({ name: '', type: chatSectionTypes[0].value });
  const [loading, setLoading] = useState(true);
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);
  const [isSubmittingChat, setIsSubmittingChat] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    type: 'post' | 'chat' | null;
    id: string | null;
  }>({ isOpen: false, type: null, id: null });

  useEffect(() => {
    const fetchSections = async () => {
      try {
        setLoading(true);
        const [postData, chatData] = await Promise.all([
          adminApi.getPostSections(circle.id),
          adminApi.getChatSections(circle.id),
        ]);
        setPostSections(postData);
        setChatSections(chatData);
      } catch (err) {
        console.error('获取分区失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, [circle.id]);

  const handleAddPostSection = async () => {
    if (!newPostSection.name.trim()) {
      error('请输入分区名称');
      return;
    }
    if (newPostSection.name.length > 50) {
      error('分区名称不能超过50个字符');
      return;
    }

    try {
      setIsSubmittingPost(true);
      const section = await adminApi.createPostSection(circle.id, newPostSection);
      setPostSections(prev => [...prev, section]);
      setNewPostSection({ name: '', type: 'normal' });
      success('帖子分区创建成功');
    } catch (err) {
      console.error('创建帖子分区失败:', err);
      error('创建失败，请重试');
    } finally {
      setIsSubmittingPost(false);
    }
  };

  const handleAddChatSection = async () => {
    if (!newChatSection.name.trim()) {
      error('请输入分区名称');
      return;
    }
    if (newChatSection.name.length > 50) {
      error('分区名称不能超过50个字符');
      return;
    }

    try {
      setIsSubmittingChat(true);
      const section = await adminApi.createChatSection(circle.id, newChatSection);
      setChatSections(prev => [...prev, section]);
      setNewChatSection({ name: '', type: 'public' });
      success('聊天分区创建成功');
    } catch (err) {
      console.error('创建聊天分区失败:', err);
      error('创建失败，请重试');
    } finally {
      setIsSubmittingChat(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm.id || !deleteConfirm.type) return;

    try {
      if (deleteConfirm.type === 'post') {
        await adminApi.deletePostSection(deleteConfirm.id);
        setPostSections(prev => prev.filter(s => s.id !== deleteConfirm.id));
        success('帖子分区删除成功');
      } else {
        await adminApi.deleteChatSection(deleteConfirm.id);
        setChatSections(prev => prev.filter(s => s.id !== deleteConfirm.id));
        success('聊天分区删除成功');
      }
    } catch (err) {
      console.error('删除分区失败:', err);
      error('删除失败，请重试');
    } finally {
      setDeleteConfirm({ isOpen: false, type: null, id: null });
    }
  };

  const getPostTypeLabel = (type: string) => {
    return postSectionTypes.find(t => t.value === type)?.label || type;
  };

  const getChatTypeLabel = (type: string) => {
    return chatSectionTypes.find(t => t.value === type)?.label || type;
  };

  if (loading) {
    return (
      <div className="section-management">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-management">
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title={`删除${deleteConfirm.type === 'post' ? '帖子' : '聊天'}分区`}
        content="确定要删除该分区吗？此操作无法撤销。"
        confirmText="删除"
        cancelText="取消"
        type="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirm({ isOpen: false, type: null, id: null })}
      />

      <div className="section-area">
        <div className="section-area-label">帖子区</div>
        <div className="section-list-container handdrawn-card">
          {postSections.map((section) => (
            <div key={section.id} className="section-row">
              <div className="section-name-box">{section.name}</div>
              <div className="section-type-box">{getPostTypeLabel(section.type)}</div>
              <button
                className="section-action-btn"
                onClick={() => setDeleteConfirm({ isOpen: true, type: 'post', id: section.id })}
              >
                −
              </button>
            </div>
          ))}

          <div className="section-row new-section-row">
            <input
              type="text"
              className="section-input"
              placeholder="分区名称（最多50字）"
              value={newPostSection.name}
              onChange={(e) => setNewPostSection(prev => ({ ...prev, name: e.target.value }))}
              maxLength={50}
              disabled={isSubmittingPost}
            />
            <span className="char-count">{newPostSection.name.length}/50</span>
            <select
              className="section-select"
              value={newPostSection.type}
              onChange={(e) => setNewPostSection(prev => ({ ...prev, type: e.target.value }))}
              disabled={isSubmittingPost}
            >
              {postSectionTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            <button
              className="section-action-btn add"
              onClick={handleAddPostSection}
              disabled={isSubmittingPost || !newPostSection.name.trim()}
            >
              {isSubmittingPost ? '...' : '+'}
            </button>
          </div>
        </div>
      </div>

      <div className="section-area">
        <div className="section-area-label">聊天区</div>
        <div className="section-list-container handdrawn-card">
          {chatSections.map((section) => (
            <div key={section.id} className="section-row">
              <div className="section-name-box">{section.name}</div>
              <div className="section-type-box">{getChatTypeLabel(section.type)}</div>
              <button
                className="section-action-btn"
                onClick={() => setDeleteConfirm({ isOpen: true, type: 'chat', id: section.id })}
              >
                −
              </button>
            </div>
          ))}

          <div className="section-row new-section-row">
            <input
              type="text"
              className="section-input"
              placeholder="分区名称（最多50字）"
              value={newChatSection.name}
              onChange={(e) => setNewChatSection(prev => ({ ...prev, name: e.target.value }))}
              maxLength={50}
              disabled={isSubmittingChat}
            />
            <span className="char-count">{newChatSection.name.length}/50</span>
            <select
              className="section-select"
              value={newChatSection.type}
              onChange={(e) => setNewChatSection(prev => ({ ...prev, type: e.target.value }))}
              disabled={isSubmittingChat}
            >
              {chatSectionTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            <button
              className="section-action-btn add"
              onClick={handleAddChatSection}
              disabled={isSubmittingChat || !newChatSection.name.trim()}
            >
              {isSubmittingChat ? '...' : '+'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionManagement;