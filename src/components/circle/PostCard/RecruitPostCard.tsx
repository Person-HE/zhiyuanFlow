import React, { useState } from 'react';
import Avatar from '../../common/Avatar/Avatar';
import UserCard from '../../common/UserCard/UserCard';
import { format } from '../../../utils/format';
import type { Post } from '../../../types/post';
import './PostCard.css';

interface Props {
  post: Post;
}

const RecruitPostCard: React.FC<Props> = ({ post }) => {
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    if (!applied) {
      setApplied(true);
      alert('投递成功！');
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
        <span className="application-count">{post.applications?.length || 0} 人已投递</span>
        <button
          className={`handdrawn-btn ${applied ? '' : 'primary'}`}
          onClick={handleApply}
          disabled={applied}
        >
          {applied ? '已投递' : '投递简历'}
        </button>
      </div>
    </div>
  );
};

export default RecruitPostCard;