import React from 'react';
import Avatar from '../../common/Avatar/Avatar';
import { format } from '../../../utils/format';
import type { Post } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: Post;
}

const AnonymousPostCard: React.FC<Props> = ({ post }) => {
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
        <button className="action-btn hug">🤗 {post.likeCount} 抱抱</button>
        <button className="action-btn">💬 {post.commentCount}</button>
      </div>
    </div>
  );
};

export default AnonymousPostCard;