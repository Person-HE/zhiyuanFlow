import React, { useState } from 'react';
import Avatar from '../../common/Avatar/Avatar';
import UserCard from '../../common/UserCard/UserCard';
import { format } from '../../../utils/format';
import { postApi } from '../../../api';
import type { PostVO } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: PostVO;
}

const HelpPostCard: React.FC<Props> = ({ post }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const handleInteract = async () => {
    try {
      const result = await postApi.interactPost(post.id, { postId: post.id, type: 'like' });
      setLikeCount(result.likeCount);
      setLiked(result.isLiked);
    } catch (error) {
      console.error('交互失败:', error);
    }
  };

  return (
    <div className="post-card handdrawn-card help">
      <div className="post-type-badge help-badge">求助</div>

      <div className="post-header">
        <UserCard userId={post.authorId}>
          <Avatar src={post.authorAvatar} alt={post.authorName} />
        </UserCard>
        <div className="post-meta">
          <UserCard userId={post.authorId}>
            <span className="post-author">{post.authorName}</span>
          </UserCard>
          <span className="post-time">{format.relativeTime(post.createdAt)}</span>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
      </div>

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={handleInteract}>
          👍 {likeCount}
        </button>
        <button className="action-btn">💬 {post.commentCount} 回复</button>
      </div>
    </div>
  );
};

export default HelpPostCard;
