import React, { useState, useEffect, useRef } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { postApi, circleApi, uploadApi, commentApi } from '../../../api';
import { useAuthStore } from '../../../store/authStore';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import CommentSection from '../../../components/common/CommentSection/CommentSection';
import { useToast } from '../../../components/common/Toast/Toast';
import type { Post } from '../../../types/post';
import type { CommentVO } from '../../../types/comment';
import type { Circle, SectionVO } from '../../../types/circle';
import './Posts.css';

interface OutletContext {
  circle: Circle;
}

interface PostActionState {
  [key: string]: {
    liking?: boolean;
    disliking?: boolean;
    hugging?: boolean;
    applying?: boolean;
  };
}

const PostSection: React.FC = () => {
  const { circleId, sectionId } = useParams<{ circleId: string; sectionId?: string }>();
  const circleIdNum = Number(circleId);
  const sectionIdNum = sectionId ? Number(sectionId) : undefined;
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [postContent, setPostContent] = useState('');
  const [expandedComments, setExpandedComments] = useState<Set<number>>(new Set());
  const [isPublishing, setIsPublishing] = useState(false);
  const [actionStates, setActionStates] = useState<PostActionState>({});
  const [animatingActions, setAnimatingActions] = useState<Set<string>>(new Set());
  const [postImages, setPostImages] = useState<string[]>([]);
  const [postImageFiles, setPostImageFiles] = useState<File[]>([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const currentUserId = user?.id || 1;
  const [sections, setSections] = useState<SectionVO[]>([]);
  const [postComments, setPostComments] = useState<Record<number, CommentVO[]>>({});

  // 获取分区信息
  useEffect(() => {
    const fetchSections = async () => {
      if (!circleIdNum) return;
      try {
        const result = await circleApi.getSections(circleIdNum);
        const allSections = [...(result.postSections || []), ...(result.chatSections || [])];
        setSections(allSections);
      } catch (err) {
        console.error('获取分区失败:', err);
      }
    };

    fetchSections();
  }, [circleIdNum]);

  const postSections = sections.filter(s => s.type === 'post');

  const getCurrentSectionInfo = () => {
    if (sectionIdNum) {
      const section = postSections.find(s => s.id === sectionIdNum);
      return section || null;
    }
    return null;
  };

  const currentSectionInfo = getCurrentSectionInfo();
  const currentSectionType = currentSectionInfo?.type || null;

  const getLockedPostType = (): string => {
    if (currentSectionType) {
      return currentSectionType;
    }
    return 'normal';
  };

  const lockedPostType = getLockedPostType();

  useEffect(() => {
    const fetchPosts = async () => {
      if (!circleIdNum) return;
      try {
        setLoading(true);
        const fetchType = currentSectionType ? currentSectionType as string : undefined;
        const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: fetchType });
        setPosts(result.data.list);
      } catch (err) {
        console.error('获取帖子失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [circleIdNum, sectionIdNum, currentSectionType]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const validFiles: File[] = [];
    const previews: string[] = [];

    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) {
        error('请选择图片文件');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        error('图片大小不能超过5MB');
        return;
      }
      if (postImageFiles.length + validFiles.length >= 9) {
        error('最多上传9张图片');
        return;
      }
      validFiles.push(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        previews.push(event.target?.result as string);
        if (previews.length === validFiles.length) {
          setPostImages(prev => [...prev, ...previews]);
        }
      };
      reader.readAsDataURL(file);
    });

    setPostImageFiles(prev => [...prev, ...validFiles]);
    if (imageInputRef.current) {
      imageInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setPostImages(prev => prev.filter((_, i) => i !== index));
    setPostImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleEmojiClick = (emojiData: { emoji: string }) => {
    setPostContent(prev => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handlePublish = async () => {
    if (!postContent.trim()) {
      error('请输入帖子内容');
      return;
    }
    if (!circleIdNum || isPublishing) return;

    const targetSectionId = sectionIdNum || postSections[0]?.id || 0;
    const postType = lockedPostType;

    try {
      setIsPublishing(true);
      let uploadedImageUrls: string[] = [];

      if (postImageFiles.length > 0) {
        setIsUploadingImages(true);
        try {
          const uploadResults = await Promise.all(postImageFiles.map(f => uploadApi.uploadPostImage(f)));
          uploadedImageUrls = uploadResults.map(r => r.url);
        } catch (uploadErr) {
          console.error('上传图片失败:', uploadErr);
          error('上传图片失败，请重试');
          return;
        } finally {
          setIsUploadingImages(false);
        }
      }

      await postApi.createPost({
        circleId: circleIdNum,
        sectionId: targetSectionId,
        type: postType as any,
        content: postContent,
        images: uploadedImageUrls.length > 0 ? uploadedImageUrls : undefined,
      });
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      setPostContent('');
      setPostImages([]);
      setPostImageFiles([]);
      success('帖子发布成功');
    } catch (err) {
      console.error('发布帖子失败:', err);
      error('发布失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  };

  const triggerAnimation = (actionKey: string) => {
    setAnimatingActions(prev => new Set(prev).add(actionKey));
    setTimeout(() => {
      setAnimatingActions(prev => {
        const next = new Set(prev);
        next.delete(actionKey);
        return next;
      });
    }, 600);
  };

  const handleLike = async (postId: number) => {
    const actionKey = `${postId}-like`;
    if (actionStates[postId]?.liking) return;

    setActionStates(prev => ({
      ...prev,
      [postId]: { ...prev[postId], liking: true }
    }));
    triggerAnimation(actionKey);

    try {
      await postApi.interactPost(postId, { postId, type: 'like' });
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('点赞成功');
    } catch (err) {
      console.error('点赞失败:', err);
      error('点赞失败，请重试');
    } finally {
      setActionStates(prev => ({
        ...prev,
        [postId]: { ...prev[postId], liking: false }
      }));
    }
  };

  const handleDislike = async (postId: number) => {
    const actionKey = `${postId}-dislike`;
    if (actionStates[postId]?.disliking) return;

    setActionStates(prev => ({
      ...prev,
      [postId]: { ...prev[postId], disliking: true }
    }));
    triggerAnimation(actionKey);

    try {
      await postApi.interactPost(postId, { postId, type: 'dislike' });
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('拉踩成功');
    } catch (err) {
      console.error('操作失败:', err);
      error('操作失败，请重试');
    } finally {
      setActionStates(prev => ({
        ...prev,
        [postId]: { ...prev[postId], disliking: false }
      }));
    }
  };

  const handleHug = async (postId: number) => {
    const actionKey = `${postId}-hug`;
    if (actionStates[postId]?.hugging) return;

    setActionStates(prev => ({
      ...prev,
      [postId]: { ...prev[postId], hugging: true }
    }));
    triggerAnimation(actionKey);

    try {
      await postApi.interactPost(postId, { postId, type: 'like' });
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('抱抱成功');
    } catch (err) {
      console.error('抱抱失败:', err);
      error('操作失败，请重试');
    } finally {
      setActionStates(prev => ({
        ...prev,
        [postId]: { ...prev[postId], hugging: false }
      }));
    }
  };

  const handleApply = async (postId: number) => {
    const actionKey = `${postId}-apply`;
    if (actionStates[postId]?.applying) return;
    
    setActionStates(prev => ({
      ...prev,
      [postId]: { ...prev[postId], applying: true }
    }));
    triggerAnimation(actionKey);
    
    try {
      await postApi.applyPost(postId, { message: '我想加入' });
      success('投递申请成功');
    } catch (err) {
      console.error('投递失败:', err);
      error('投递失败，请重试');
    } finally {
      setActionStates(prev => ({
        ...prev,
        [postId]: { ...prev[postId], applying: false }
      }));
    }
  };

  const toggleComments = async (postId: number) => {
    setExpandedComments(prev => {
      const next = new Set(prev);
      if (next.has(postId)) {
        next.delete(postId);
      } else {
        next.add(postId);
        loadComments(postId);
      }
      return next;
    });
  };

  const loadComments = async (postId: number) => {
    try {
      const result = await commentApi.getComments(postId);
      setPostComments(prev => ({
        ...prev,
        [postId]: result.data.list
      }));
    } catch (err) {
      console.error('加载评论失败:', err);
    }
  };

  const handleAddComment = async (postId: number, content: string, parentId?: number) => {
    try {
      await commentApi.createComment({ postId, content, parentCommentId: parentId });
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('评论成功');
    } catch (err) {
      console.error('评论失败:', err);
      error('评论失败，请重试');
    }
  };

  const handleDeleteComment = async (_postId: number, commentId: number) => {
    try {
      await commentApi.deleteComment(commentId);
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('评论删除成功');
    } catch (err) {
      console.error('删除评论失败:', err);
      error('删除失败，请重试');
    }
  };

  const handleLikeComment = async (_postId: number, commentId: number) => {
    try {
      await commentApi.likeComment(commentId);
      const result = await postApi.getPosts({ circleId: circleIdNum, sectionId: sectionIdNum, type: currentSectionType ? currentSectionType as string : undefined });
      setPosts(result.data.list);
      success('点赞评论成功');
    } catch (err) {
      console.error('点赞评论失败:', err);
      error('操作失败，请重试');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const isEmotion = circle.type === 'emotion';

  const getSectionTypeLabel = (type: string | null) => {
    const typeMap: Record<string, string> = {
      normal: '普通帖',
      help: '求助帖',
      recruit: '招募帖',
      anonymous: '匿名帖',
    };
    return type ? typeMap[type] || type : '';
  };

  return (
    <div className="post-section">
      {currentSectionInfo && (
        <div className="section-header">
          <div className="section-title">
            <span className="section-name">{currentSectionInfo.name}</span>
            <span className="section-type-badge">{getSectionTypeLabel(currentSectionType)}</span>
          </div>
        </div>
      )}
      <div className="post-creator handdrawn-card">
        <div className="creator-header">
          <div className="creator-avatar">
            <img src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} alt="" />
          </div>
          <div className="creator-input-wrap">
            <textarea
              className="post-input handdrawn-input"
              placeholder={currentSectionInfo ? `在${currentSectionInfo.name}分区发布${getSectionTypeLabel(currentSectionType)}...` : '分享你的想法...'}
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              rows={3}
              disabled={isPublishing}
            />
          </div>
        </div>
        
        {postImages.length > 0 && (
          <div className="post-images-preview">
            {postImages.map((img, index) => (
              <div key={index} className="preview-image-item">
                <img src={img} alt={`预览 ${index + 1}`} />
                <button 
                  className="remove-image-btn"
                  onClick={() => handleRemoveImage(index)}
                  type="button"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="creator-actions">
          <div className="action-tools">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageSelect}
              style={{ display: 'none' }}
            />
            <button 
              className="tool-btn image" 
              title="添加图片" 
              disabled={isPublishing || postImageFiles.length >= 9}
              onClick={() => imageInputRef.current?.click()}
            >📷</button>
            
            <div className="emoji-picker-wrapper" ref={emojiPickerRef}>
              <button 
                className="tool-btn emoji" 
                title="添加表情" 
                disabled={isPublishing}
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              >😊</button>
              {showEmojiPicker && (
                <div className="emoji-picker-popup">
                  <EmojiPicker 
                    onEmojiClick={handleEmojiClick}
                    theme={Theme.AUTO}
                    width={320}
                    height={400}
                  />
                </div>
              )}
            </div>
          </div>
          {currentSectionType && (
            <div className="locked-type-indicator">
              <span className="locked-type-label">发布类型：{getSectionTypeLabel(currentSectionType)}</span>
            </div>
          )}
          <button
            className="handdrawn-btn primary publish-btn"
            onClick={handlePublish}
            disabled={isPublishing || isUploadingImages || !postContent.trim()}
          >
            {isUploadingImages ? '上传图片中...' : isPublishing ? '发布中...' : '发布'}
          </button>
        </div>
      </div>

      <div className="posts-list">
        {posts.length > 0 ? (
          posts.map((post, index) => (
            <div
              key={post.id}
              className="post-card handdrawn-card"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {post.authorId !== currentUserId ? (
                <div className="post-header">
                  <div className="author-info">
                    {post.type === 'anonymous' ? (
                      <>
                        <div className="author-avatar">
                          <img src={post.authorAvatar} alt="" />
                          <span className="anon-mask"></span>
                        </div>
                        <span className="author-name">匿名用户</span>
                      </>
                    ) : (
                      <>
                        <UserHoverCard userId={post.authorId}>
                          <div className="author-avatar clickable">
                            <img src={post.authorAvatar} alt="" />
                          </div>
                        </UserHoverCard>
                        <UserHoverCard userId={post.authorId}>
                          <span className="author-name clickable">{post.authorName}</span>
                        </UserHoverCard>
                      </>
                    )}
                  </div>
                  <div className={`post-badge ${post.type}`}>
                    <span className="badge-icon"></span>
                  </div>
                </div>
              ) : (
                <div className="post-header own-post">
                  <span className="own-post-label">我的帖子</span>
                </div>
              )}

              <div className="post-body">
                <p className="post-content">{post.content}</p>
                {post.images && post.images.length > 0 && (
                  <div className="post-images">
                    {post.images.map((img, i) => (
                      <div key={i} className="image-thumb"></div>
                    ))}
                  </div>
                )}
              </div>

              <div className="post-actions">
                {isEmotion ? (
                  <>
                    <button
                      className={`action-btn hug ${animatingActions.has(`${post.id}-hug`) ? 'animating' : ''}`}
                      onClick={() => handleHug(post.id)}
                      disabled={actionStates[post.id]?.hugging}
                    >
                      <span className="action-icon">
                        <span className="hug-heart-icon"></span>
                      </span>
                      <span className="action-count">{post.likeCount || 0}</span>
                    </button>
                    <button
                      className={`action-btn comment ${expandedComments.has(post.id) ? 'active' : ''}`}
                      onClick={() => toggleComments(post.id)}
                    >
                      <span className="action-icon">
                        <span className="comment-icon"></span>
                      </span>
                      <span className="action-count">{post.commentCount || 0}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className={`action-btn like ${animatingActions.has(`${post.id}-like`) ? 'animating' : ''}`}
                      onClick={() => handleLike(post.id)}
                      disabled={actionStates[post.id]?.liking}
                    >
                      <span className="action-icon">
                        <span className="thumb-icon"></span>
                      </span>
                      <span className="action-count">{post.likeCount || 0}</span>
                    </button>
                    <button
                      className={`action-btn dislike ${animatingActions.has(`${post.id}-dislike`) ? 'animating' : ''}`}
                      onClick={() => handleDislike(post.id)}
                      disabled={actionStates[post.id]?.disliking}
                    >
                      <span className="action-icon">
                        <span className="dislike-icon"></span>
                      </span>
                      <span className="action-count">{post.dislikeCount || 0}</span>
                    </button>
                    <button
                      className={`action-btn comment ${expandedComments.has(post.id) ? 'active' : ''}`}
                      onClick={() => toggleComments(post.id)}
                    >
                      <span className="action-icon">
                        <span className="comment-icon"></span>
                      </span>
                      <span className="action-count">{post.commentCount || 0}</span>
                    </button>
                  </>
                )}
              </div>

              {expandedComments.has(post.id) && (
                <CommentSection
                  postId={post.id}
                  isAnonymous={post.type === 'anonymous'}
                />
              )}

              {post.type === 'recruit' && (
                <div className="recruit-box">
                  <button 
                    className={`apply-btn ${animatingActions.has(`${post.id}-apply`) ? 'animating' : ''}`}
                    onClick={() => handleApply(post.id)}
                    disabled={actionStates[post.id]?.applying}
                  >
                    <span className="apply-icon"></span>
                    <span>{actionStates[post.id]?.applying ? '投递中...' : '投递申请'}</span>
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state handdrawn-card">
            <div className="empty-icon"></div>
            <div className="empty-lines">
              <div className="empty-line"></div>
              <div className="empty-line short"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostSection;
