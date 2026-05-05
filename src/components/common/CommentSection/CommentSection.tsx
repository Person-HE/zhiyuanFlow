import React, { useState, useCallback, useEffect } from 'react';
import UserHoverCard from '../UserHoverCard/UserHoverCard';
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog';
import { useConfirmDialog } from '../../../hooks/useConfirmDialog';
import { commentApi } from '../../../api';
import type { CommentVO, CommentCreateDTO } from '../../../types/comment';
import type { PaginatedResponse } from '../../../types/api';
import './CommentSection.css';

interface CommentSectionProps {
  postId: number;
  isAnonymous?: boolean;
}

interface CommentItemProps {
  comment: CommentVO;
  postId: number;
  depth: number;
  currentUserId: number;
  postAuthorId: number;
  isAnonymous?: boolean;
  onCommentCreated: () => void;
}

const MAX_DEPTH = 3;

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  postId,
  depth,
  currentUserId,
  postAuthorId,
  isAnonymous,
  onCommentCreated,
}) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [animatingAction, setAnimatingAction] = useState<string | null>(null);
  const [localLikeCount, setLocalLikeCount] = useState(comment.likeCount);
  const [localLiked, setLocalLiked] = useState(comment.isLiked);

  const triggerAnimation = (action: string) => {
    setAnimatingAction(action);
    setTimeout(() => setAnimatingAction(null), 500);
  };

  const handleReply = async () => {
    if (!replyContent.trim() || isSubmitting) return;
    setIsSubmitting(true);
    triggerAnimation('reply');
    try {
      await commentApi.createComment({
        postId,
        content: replyContent,
        parentCommentId: comment.id,
      });
      setReplyContent('');
      setShowReplyInput(false);
      onCommentCreated();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);
    triggerAnimation('like');
    try {
      setLocalLiked(!localLiked);
      setLocalLikeCount((prev) => (localLiked ? prev - 1 : prev + 1));
      await commentApi.likeComment(comment.id);
    } catch {
      setLocalLiked(localLiked);
      setLocalLikeCount(comment.likeCount);
    } finally {
      setIsLiking(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    triggerAnimation('delete');
    try {
      await commentApi.deleteComment(comment.id);
      onCommentCreated();
    } finally {
      setIsDeleting(false);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  const canReply = depth < MAX_DEPTH;
  const canDelete = comment.authorId === currentUserId || postAuthorId === currentUserId;

  return (
    <div className={`comment-item depth-${depth}`}>
      <div className="comment-main">
        <div className="comment-avatar">
          {isAnonymous ? (
            <div className="anonymous-avatar">
              <span>?</span>
            </div>
          ) : (
            <UserHoverCard userId={comment.authorId}>
              <img src={comment.authorAvatar} alt="" className="avatar-img clickable" />
            </UserHoverCard>
          )}
        </div>
        <div className="comment-body">
          <div className="comment-header">
            {isAnonymous ? (
              <span className="comment-author anonymous">匿名用户</span>
            ) : (
              <UserHoverCard userId={comment.authorId}>
                <span className="comment-author clickable">{comment.authorName}</span>
              </UserHoverCard>
            )}
            <span className="comment-time">{formatTime(comment.createdAt)}</span>
            {comment.isBest && <span className="best-badge">最佳</span>}
          </div>
          <div className="comment-content">{comment.content}</div>
          <div className="comment-actions">
            <button
              className={`comment-action-btn like-btn ${animatingAction === 'like' ? 'animating' : ''} ${localLiked ? 'active' : ''}`}
              onClick={handleLike}
              disabled={isLiking}
            >
              <span className="action-icon">
                <span className="heart-icon"></span>
              </span>
              <span className="action-text">赞</span>
              {localLikeCount > 0 && <span className="action-count">{localLikeCount}</span>}
            </button>
            {canReply && (
              <button
                className={`comment-action-btn reply-btn ${showReplyInput ? 'active' : ''} ${animatingAction === 'reply' ? 'animating' : ''}`}
                onClick={() => {
                  setShowReplyInput(!showReplyInput);
                  triggerAnimation('reply-toggle');
                }}
              >
                <span className="action-icon">
                  <span className="reply-icon"></span>
                </span>
                <span className="action-text">回复</span>
              </button>
            )}
            {canDelete && (
              <button
                className={`comment-action-btn delete-btn ${animatingAction === 'delete' ? 'animating' : ''}`}
                onClick={handleDelete}
                disabled={isDeleting}
              >
                <span className="action-icon">
                  <span className="delete-icon"></span>
                </span>
                <span className="action-text">{isDeleting ? '删除中...' : '删除'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {showReplyInput && (
        <div className="reply-input-container">
          <textarea
            className="reply-input handdrawn-input"
            placeholder={`回复 ${isAnonymous ? '匿名用户' : comment.authorName}...`}
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            rows={2}
            disabled={isSubmitting}
          />
          <div className="reply-actions">
            <button className="handdrawn-btn small" onClick={() => setShowReplyInput(false)} disabled={isSubmitting}>
              取消
            </button>
            <button className="handdrawn-btn small primary" onClick={handleReply} disabled={isSubmitting || !replyContent.trim()}>
              {isSubmitting ? '发送中...' : '发送'}
            </button>
          </div>
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="comment-replies">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              postId={postId}
              depth={depth + 1}
              currentUserId={currentUserId}
              postAuthorId={postAuthorId}
              isAnonymous={isAnonymous}
              onCommentCreated={onCommentCreated}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CommentSection: React.FC<CommentSectionProps> = ({
  postId,
  isAnonymous = false,
}) => {
  const [comments, setComments] = useState<CommentVO[]>([]);
  const [loading, setLoading] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0, totalPages: 0 });

  const {
    isOpen: deleteConfirmOpen,
    title: deleteConfirmTitle,
    content: deleteConfirmContent,
    confirmText: deleteConfirmConfirmText,
    cancelText: deleteConfirmCancelText,
    confirm,
    handleConfirm,
    handleCancel: handleDeleteCancel,
  } = useConfirmDialog();

  const fetchComments = useCallback(async () => {
    setLoading(true);
    try {
      const response: PaginatedResponse<CommentVO> = await commentApi.getComments(postId, { page, size: 10 });
      if (response.code === 0 && response.data) {
        setComments(response.data.list || []);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('获取评论失败:', error);
    } finally {
      setLoading(false);
    }
  }, [postId, page]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const buildCommentTree = useCallback((flatComments: CommentVO[]): CommentVO[] => {
    const commentMap = new Map<number, CommentVO>();
    const rootComments: CommentVO[] = [];

    flatComments.forEach((comment) => {
      commentMap.set(comment.id, { ...comment, replies: [] });
    });

    flatComments.forEach((comment) => {
      const commentWithReplies = commentMap.get(comment.id)!;
      if (comment.parentCommentId === null || comment.parentCommentId === undefined) {
        rootComments.push(commentWithReplies);
      } else {
        const parent = commentMap.get(comment.parentCommentId);
        if (parent) {
          parent.replies = parent.replies || [];
          parent.replies.push(commentWithReplies);
        } else {
          rootComments.push(commentWithReplies);
        }
      }
    });

    return rootComments;
  }, []);

  const handleSubmitComment = async () => {
    if (!newComment.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await commentApi.createComment({ postId, content: newComment });
      setNewComment('');
      fetchComments();
    } finally {
      setIsSubmitting(false);
    }
  };

  const sortedComments = [...comments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const commentTree = buildCommentTree(sortedComments);

  return (
    <div className="comment-section">
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        title={deleteConfirmTitle}
        content={deleteConfirmContent}
        confirmText={deleteConfirmConfirmText}
        cancelText={deleteConfirmCancelText}
        type="danger"
        onConfirm={handleConfirm}
        onCancel={handleDeleteCancel}
      />

      <div className="comment-section-header">
        <h4>评论 ({pagination.total})</h4>
        {isAnonymous && <span className="anonymous-hint">匿名模式</span>}
      </div>

      <div className="comment-input-container">
        <textarea
          className="comment-input handdrawn-input"
          placeholder={isAnonymous ? "匿名发表评论..." : "写下你的评论..."}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          rows={3}
          disabled={isSubmitting}
        />
        <button
          className="handdrawn-btn primary"
          onClick={handleSubmitComment}
          disabled={isSubmitting || !newComment.trim()}
        >
          {isSubmitting ? '发送中...' : (isAnonymous ? '匿名发表' : '发表评论')}
        </button>
      </div>

      <div className="comments-list">
        {loading ? (
          <div className="no-comments"><p>加载中...</p></div>
        ) : commentTree.length > 0 ? (
          commentTree.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              postId={postId}
              depth={0}
              currentUserId={1}
              postAuthorId={comments[0]?.authorId || 0}
              isAnonymous={isAnonymous}
              onCommentCreated={fetchComments}
            />
          ))
        ) : (
          <div className="no-comments">
            <p>暂无评论，快来抢沙发吧</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
