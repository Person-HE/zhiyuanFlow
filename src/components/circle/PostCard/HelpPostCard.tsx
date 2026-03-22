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
  const [likeCount, setLikeCount] = useState(post.likes);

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
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={() => setLiked(!liked)}>
          👍 {likeCount}
        </button>
        <button className="action-btn">💬 {post.comments.length} 回复</button>
      </div>

      {post.comments.length > 0 && (
        <div className="best-reply">
          {post.comments.filter(c => c.isBestReply).map((comment) => (
            <div key={comment.id} className="best-reply-item">
              <span className="best-badge">✓ 最佳回复</span>
              <div className="comment-content">
                <span className="comment-author">{comment.authorName}</span>
                <span className="comment-text">{comment.content}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HelpPostCard;