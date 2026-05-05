import React, { useState } from 'react';
import Avatar from '../../common/Avatar/Avatar';
import UserCard from '../../common/UserCard/UserCard';
import { format } from '../../../utils/format';
import type { Post } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: Post;
}

const HelpPostCard: React.FC<Props> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  return (
    <div className="post-card handdrawn-card help">
      <div className="post-type-badge help-badge">求助</div>

      <div className="post-header">
        <UserCard userId={post.authorId || ''}>
          <Avatar src={post.authorAvatar || ''} alt={post.authorName || '匿名用户'} />
        </UserCard>
        <div className="post-meta">
          <UserCard userId={post.authorId || ''}>
            <span className="post-author">{post.authorName || '匿名用户'}</span>
          </UserCard>
          <span className="post-time">{format.relativeTime(post.createdAt)}</span>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={() => setLiked(!liked)}>
          👍 {likeCount}
        </button>
        <button className="action-btn">💬 {post.commentCount} 回复</button>
      </div>
    </div>
  );
};

export default HelpPostCard;