import React, { useState } from 'react';
import type { Post } from '../../types/post';
import './PostEditor.css';

interface Props {
  circleId: string;
  circleType: string;
  onPublish: (post: Post) => void;
  onCancel: () => void;
}

const PostEditor: React.FC<Props> = ({ circleId, circleType, onPublish, onCancel }) => {
  const [content, setContent] = useState('');
  const [postType, setPostType] = useState<'normal' | 'anonymous' | 'help' | 'recruit'>('normal');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) {
      alert('请输入内容');
      return;
    }

    setIsSubmitting(true);

    const newPost: Post = {
      id: `post-${Date.now()}`,
      circleId,
      sectionId: 'p1',
      type: postType,
      authorId: '1',
      authorName: '小明',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming',
      content,
      images: [],
      likeCount: 0,
      dislikeCount: 0,
      commentCount: 0,
      isPinned: false,
      isHot: false,
      isAnonymous: postType === 'anonymous',
      isLiked: false,
      isDisliked: false,
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      onPublish(newPost);
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="post-editor handdrawn-card">
      <div className="editor-header">
        <h3>发布帖子</h3>
        <button className="close-btn" onClick={onCancel}>×</button>
      </div>

      <div className="editor-content">
        <textarea
          className="handdrawn-input"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="分享你的想法..."
          rows={6}
        />
      </div>

      {circleType === 'emotion' && (
        <div className="post-type-selector">
          <label>
            <input
              type="radio"
              checked={postType === 'anonymous'}
              onChange={() => setPostType('anonymous')}
            />
            匿名发布
          </label>
        </div>
      )}

      {circleType === 'team' && (
        <div className="post-type-selector">
          <label>
            <input
              type="radio"
              checked={postType === 'normal'}
              onChange={() => setPostType('normal')}
            />
            普通帖
          </label>
          <label>
            <input
              type="radio"
              checked={postType === 'help'}
              onChange={() => setPostType('help')}
            />
            求助帖
          </label>
          <label>
            <input
              type="radio"
              checked={postType === 'recruit'}
              onChange={() => setPostType('recruit')}
            />
            招募帖
          </label>
        </div>
      )}

      <div className="editor-actions">
        <button className="handdrawn-btn" onClick={onCancel} disabled={isSubmitting}>取消</button>
        <button className="handdrawn-btn primary" onClick={handleSubmit} disabled={isSubmitting || !content.trim()}>
          {isSubmitting ? '发布中...' : '发布'}
        </button>
      </div>
    </div>
  );
};

export default PostEditor;