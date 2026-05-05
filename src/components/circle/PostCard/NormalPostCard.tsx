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

const NormalPostCard: React.FC<Props> = ({ post }) => {
  const [liked, setLiked] = useState(post.isLiked);
  const [disliked, setDisliked] = useState(post.isDisliked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [dislikeCount, setDislikeCount] = useState(post.dislikeCount);

  const handleInteract = async (type: 'like' | 'dislike') => {
    try {
      const result = await postApi.interactPost(post.id, { postId: post.id, type });
      setLikeCount(result.likeCount);
      setDislikeCount(result.dislikeCount);
      setLiked(result.isLiked);
      setDisliked(result.isDisliked);
    } catch (error) {
      console.error('交互失败:', error);
    }
  };

  return (
    <div className={`post-card handdrawn-card ${post.isPinned ? 'pinned' : ''}`}>
      {post.isPinned && <div className="pinned-badge">置顶</div>}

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
        {post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((img, index) => (
              <img key={index} src={img} alt="" className="post-image" />
            ))}
          </div>
        )}
      </div>

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={() => handleInteract('like')}>
          👍 {likeCount}
        </button>
        <button className={`action-btn ${disliked ? 'active' : ''}`} onClick={() => handleInteract('dislike')}>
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
