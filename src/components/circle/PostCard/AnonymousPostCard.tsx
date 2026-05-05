import React, { useState } from 'react';
import Avatar from '../../common/Avatar/Avatar';
import { format } from '../../../utils/format';
import { postApi } from '../../../api';
import type { PostVO } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: PostVO;
}

const AnonymousPostCard: React.FC<Props> = ({ post }) => {
  const [hugCount, setHugCount] = useState(post.likeCount);

  const handleInteract = async () => {
    try {
      const result = await postApi.interactPost(post.id, { postId: post.id, type: 'like' });
      setHugCount(result.likeCount);
    } catch (error) {
      console.error('交互失败:', error);
    }
  };

  return (
    <div className="post-card handdrawn-card anonymous">
      <div className="post-header">
        <Avatar src={post.authorAvatar} alt="匿名网友" />
        <div className="post-meta">
          <span className="post-author anonymous-name">匿名网友</span>
          <span className="post-time">{format.relativeTime(post.createdAt)}</span>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-actions">
        <button className="action-btn hug" onClick={handleInteract}>🤗 {hugCount} 抱抱</button>
        <button className="action-btn">💬 {post.commentCount}</button>
      </div>
    </div>
  );
};

export default AnonymousPostCard;
