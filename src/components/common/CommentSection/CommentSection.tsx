import React, { useState, useCallback } from 'react';
import UserHoverCard from '../UserHoverCard/UserHoverCard';
import ConfirmDialog from '../ConfirmDialog/ConfirmDialog';
import { useConfirmDialog } from '../../../hooks/useConfirmDialog';
import type { Comment } from '../../../types/post';
import './CommentSection.css';

// 本地定义的操作日志类型
interface CommentOperationLog {
  id: string;
  postId: string;
  commentId?: string;
  userId: string;
  action: 'create' | 'delete' | 'like';
  targetUserId?: string;
  createdAt: string;
}

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  onAddComment: (content: string, parentId?: string) => Promise<void>;
  onLikeComment?: (commentId: string) => Promise<void>;
  onDeleteComment?: (commentId: string) => Promise<void>;
  isAnonymous?: boolean;
}

interface CommentItemProps {
  comment: Comment;
  postId: string;
  depth: number;
  currentUserId: string;
  postAuthorId: string;
  isAnonymous?: boolean;
  onAddComment: (content: string, parentId: string) => Promise<void>;
  onLikeComment?: (commentId: string) => Promise<void>;
  onDeleteComment?: (commentId: string) => Promise<void>;
}

const MAX_DEPTH = 3;

const CommentItem: React.FC<CommentItemProps> = ({
  comment,
  postId,
  depth,
  currentUserId,
  postAuthorId,
  isAnonymous,
  onAddComment,
  onLikeComment,
  onDeleteComment,
}) => {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [animatingAction, setAnimatingAction] = useState<string | null>(null);

  const triggerAnimation = (action: string) => {
    setAnimatingAction(action);
    setTimeout(() => setAnimatingAction(null), 500);
  };

  const handleReply = async () => {
    if (!replyContent.trim() || isSubmitting) return;
    setIsSubmitting(true);
    triggerAnimation('reply');
    try {
      await onAddComment(replyContent, comment.id);
      setReplyContent('');
      setShowReplyInput(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async () => {
    if (!onLikeComment || isLiking) return;
    setIsLiking(true);
    triggerAnimation('like');
    try {
      await onLikeComment(comment.id);
    } finally {
      setIsLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!onDeleteComment || isDeleting) return;
    setIsDeleting(true);
    triggerAnimation('delete');
    try {
      await onDeleteComment(comment.id);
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
            {onLikeComment && (
              <button
                className={`comment-action-btn like-btn ${animatingAction === 'like' ? 'animating' : ''}`}
                onClick={handleLike}
                disabled={isLiking}
              >
                <span className="action-icon">
                  <span className="heart-icon"></span>
                </span>
                <span className="action-text">赞</span>
                {comment.likeCount > 0 && <span className="action-count">{comment.likeCount}</span>}
              </button>
            )}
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
            {canDelete && onDeleteComment && (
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
              onAddComment={onAddComment}
              onLikeComment={onLikeComment}
              onDeleteComment={onDeleteComment}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CommentSection: React.FC<CommentSectionProps> = ({
  postId,
  comments,
  onAddComment,
  onLikeComment,
  onDeleteComment,
  isAnonymous = false,
}) => {
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [operationLogs, setOperationLogs] = useState<CommentOperationLog[]>([]);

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

  const buildCommentTree = useCallback((comments: Comment[]): Comment[] => {
    const commentMap = new Map<string, Comment>();
    const rootComments: Comment[] = [];

    comments.forEach((comment) => {
      commentMap.set(comment.id, { ...comment, replies: [] });
    });

    comments.forEach((comment) => {
      const commentWithReplies = commentMap.get(comment.id)!;
      if (comment.parentId === null || comment.parentId === undefined) {
        rootComments.push(commentWithReplies);
      } else {
        const parent = commentMap.get(comment.parentId);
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

  const addOperationLog = (action: CommentOperationLog['action'], commentId?: string, targetUserId?: string) => {
    const log: CommentOperationLog = {
      id: `log-${Date.now()}`,
      postId,
      commentId,
      userId: '1',
      action,
      targetUserId,
      createdAt: new Date().toISOString(),
    };
    setOperationLogs((prev) => [log, ...prev]);
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onAddComment(newComment);
      setNewComment('');
      addOperationLog('create');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReply = async (content: string, parentId: string) => {
    await onAddComment(content, parentId);
    const parentComment = comments.find((c) => c.id === parentId);
    if (parentComment) {
      addOperationLog('create', parentId, parentComment.authorId);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    confirm({
      title: '删除评论',
      content: '确定要删除这条评论吗？此操作无法撤销。',
      type: 'danger',
      onConfirm: async () => {
        if (onDeleteComment) {
          addOperationLog('delete', commentId);
          await onDeleteComment(commentId);
        }
      },
    });
  };

  const handleLikeComment = async (commentId: string) => {
    if (onLikeComment) {
      addOperationLog('like', commentId);
      await onLikeComment(commentId);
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
        <h4>评论 ({comments.length})</h4>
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
        {commentTree.length > 0 ? (
          commentTree.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              postId={postId}
              depth={0}
              currentUserId="1"
              postAuthorId={comments[0]?.authorId || ''}
              isAnonymous={isAnonymous}
              onAddComment={handleSubmitReply}
              onLikeComment={onLikeComment}
              onDeleteComment={handleDeleteComment}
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