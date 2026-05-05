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

const RecruitPostCard: React.FC<Props> = ({ post }) => {
  const [applied, setApplied] = useState(false);
  const [applying, setApplying] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [liked, setLiked] = useState(post.isLiked);

  const handleApply = async () => {
    if (applied || applying) return;
    try {
      setApplying(true);
      await postApi.applyPost(post.id, { message: '我想加入' });
      setApplied(true);
    } catch (err) {
      console.error('投递失败:', err);
    } finally {
      setApplying(false);
    }
  };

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
    <div className="post-card handdrawn-card recruit">
      <div className="post-type-badge recruit-badge">招募</div>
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
      </div>

      <div className="post-actions">
        <button className={`action-btn ${liked ? 'active' : ''}`} onClick={handleInteract}>
          👍 {likeCount}
        </button>
        <button
          className={`handdrawn-btn ${applied ? '' : 'primary'}`}
          onClick={handleApply}
          disabled={applied || applying}
        >
          {applying ? '投递中...' : applied ? '已投递' : '投递简历'}
        </button>
      </div>
    </div>
  );
};

export default RecruitPostCard;
