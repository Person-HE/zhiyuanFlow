import React, { useState } from 'react';
import Avatar from '../../common/Avatar/Avatar';
import UserCard from '../../common/UserCard/UserCard';
import { format } from '../../../utils/format';
import type { Post } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: Post;
}

const NormalPostCard: React.FC<Props> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [dislikeCount, setDislikeCount] = useState(post.dislikeCount);

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount(likeCount - 1);
    } else {
      setLiked(true);
      setLikeCount(likeCount + 1);
      if (disliked) {
        setDisliked(false);
        setDislikeCount(dislikeCount - 1);
      }
    }
  };

  const handleDislike = () => {
    if (disliked) {
      setDisliked(false);
      setDislikeCount(dislikeCount - 1);
    } else {
      setDisliked(true);
      setDislikeCount(dislikeCount + 1);
      if (liked) {
        setLiked(false);
        setLikeCount(likeCount - 1);
      }
    }
  };

  return (
    <div className={`post-card handdrawn-card ${post.isPinned ? 'pinned' : ''}`}>
      {post.isPinned && <div className="pinned-badge">置顶</div>}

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
        {post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((img, index) => (
              <img key={index} src={img} alt="" className="post-image" />
            ))}
          </div>
        )}
      </div>

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={handleLike}>
          👍 {likeCount}
        </button>
        <button className={`action-btn ${disliked ? 'active' : ''}`} onClick={handleDislike}>
          👎 {dislikeCount}
        </button>
        <button className="action-btn">
          💬 {post.commentCount}
        </button>
      </div>
    </div>
  );
};

export default NormalPostCard;