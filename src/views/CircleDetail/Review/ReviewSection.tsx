import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { useToast } from '../../../components/common/Toast/Toast';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import { postApi } from '../../../api';
import type { Circle } from '../../../types/circle';
import type { Post, Comment } from '../../../types/post';
import './Review.css';

interface OutletContext {
  circle: Circle;
}

const ReviewSection: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [helpPosts, setHelpPosts] = useState<Post[]>([]);
  const [recruitPosts, setRecruitPosts] = useState<Post[]>([]);
  const [repliesMap, setRepliesMap] = useState<Map<string, Comment[]>>(new Map());
  const [activeTab, setActiveTab] = useState<'help' | 'recruit'>('help');
  const [settingBestReply, setSettingBestReply] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      setLoading(true);
      try {
        // 获取当前用户在当前圈子的求助帖子
        const helpRes = await postApi.getPosts({
          circleId: circle.id,
          type: 'help',
          page: 1,
          pageSize: 100,
        });
        // 过滤出当前用户发布的求助帖
        const userHelpPosts = helpRes.list.filter(p => p.authorId === user.id);
        setHelpPosts(userHelpPosts);

        // 获取每个求助帖的回复列表
        const repliesData = new Map<string, Comment[]>();
        for (const post of userHelpPosts) {
          try {
            const commentsRes = await postApi.getComments(post.id, { page: 1, pageSize: 100 });
            repliesData.set(post.id, commentsRes.list);
          } catch (err) {
            console.error(`获取帖子 ${post.id} 的回复失败:`, err);
            repliesData.set(post.id, []);
          }
        }
        setRepliesMap(repliesData);

        // 获取当前用户在当前圈子的招募帖子
        const recruitRes = await postApi.getPosts({
          circleId: circle.id,
          type: 'recruit',
          page: 1,
          pageSize: 100,
        });
        // 过滤出当前用户发布的招募帖
        const userRecruitPosts = recruitRes.list.filter(p => p.authorId === user.id);
        setRecruitPosts(userRecruitPosts);
      } catch (err) {
        console.error('获取帖子数据失败:', err);
        error('获取数据失败，请重试');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [circle.id, user?.id]);

  const handleSetBestReply = async (postId: string, commentId: string) => {
    if (settingBestReply) return;

    try {
      setSettingBestReply(commentId);

      // 调用真实API设置最佳回复
      await postApi.setBestReply(postId, { commentId });

      // 更新本地状态：将对应评论标记为最佳回复
      setRepliesMap(prev => {
        const newMap = new Map(prev);
        const replies = newMap.get(postId) || [];
        newMap.set(
          postId,
          replies.map(r =>
            r.id === commentId ? { ...r, isBest: true } : r
          )
        );
        return newMap;
      });

      success('已设为最佳回复');
    } catch (err) {
      console.error('设置最佳回复失败:', err);
      error('设置失败，请重试');
    } finally {
      setSettingBestReply(null);
    }
  };

  const handleSendMessage = (userId: string) => {
    navigate(`/messages?userId=${userId}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="review-section">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="review-section">
      <div className="review-header">
        <h2 className="review-title">帖子审核管理</h2>
        <div className="review-tabs">
          <button
            className={`review-tab-btn ${activeTab === 'help' ? 'active' : ''}`}
            onClick={() => setActiveTab('help')}
          >
            求助帖子 ({helpPosts.length})
          </button>
          <button
            className={`review-tab-btn ${activeTab === 'recruit' ? 'active' : ''}`}
            onClick={() => setActiveTab('recruit')}
          >
            招募帖子 ({recruitPosts.length})
          </button>
        </div>
      </div>

      {/* 求助帖子管理区 */}
      {activeTab === 'help' && (
        <div className="review-content">
          {helpPosts.length === 0 ? (
            <div className="review-empty">
              <p>您还没有发布求助帖子</p>
            </div>
          ) : (
            <div className="help-posts-list">
              {helpPosts.map(post => {
                const replies = repliesMap.get(post.id) || [];
                return (
                  <div key={post.id} className="review-post-card handdrawn-card">
                    <div className="review-post-header">
                      <span className="review-post-type">求助帖</span>
                      <span className="review-post-time">{formatDate(post.createdAt)}</span>
                    </div>
                    <div className="review-post-content">
                      {post.content}
                    </div>

                    {/* 回复列表 */}
                    <div className="replies-section">
                      <h4 className="replies-title">
                        收到的回复 ({replies.length})
                      </h4>
                      {replies.length === 0 ? (
                        <p className="no-replies-tip">暂无回复</p>
                      ) : (
                        <div className="replies-list">
                          {replies.map(reply => {
                            const isBestReply = reply.isBest;
                            return (
                              <div
                                key={reply.id}
                                className={`reply-item ${isBestReply ? 'best-reply' : ''}`}
                              >
                                <div className="reply-header">
                                  <UserHoverCard userId={reply.authorId}>
                                    <img
                                      src={reply.authorAvatar}
                                      alt={reply.authorName}
                                      className="reply-avatar clickable"
                                    />
                                  </UserHoverCard>
                                  <span className="reply-author">{reply.authorName}</span>
                                  {isBestReply && (
                                    <span className="best-reply-badge">最佳回复</span>
                                  )}
                                </div>
                                <p className="reply-content">{reply.content}</p>
                                <div className="reply-footer">
                                  <span className="reply-time">{formatDate(reply.createdAt)}</span>
                                  {!isBestReply && (
                                    <button
                                      className="set-best-btn"
                                      onClick={() => handleSetBestReply(post.id, reply.id)}
                                      disabled={settingBestReply === reply.id}
                                    >
                                      {settingBestReply === reply.id ? '设置中...' : '评为最佳回复'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 招募帖子管理区 */}
      {activeTab === 'recruit' && (
        <div className="review-content">
          {recruitPosts.length === 0 ? (
            <div className="review-empty">
              <p>您还没有发布招募帖子</p>
            </div>
          ) : (
            <div className="recruit-posts-list">
              {recruitPosts.map(post => (
                <div key={post.id} className="review-post-card handdrawn-card">
                  <div className="review-post-header">
                    <span className="review-post-type">招募帖</span>
                    <span className="review-post-time">{formatDate(post.createdAt)}</span>
                  </div>
                  <div className="review-post-content">
                    {post.content}
                  </div>

                  {/* 投递提示 */}
                  <div className="applications-section">
                    <h4 className="applications-title">
                      投递情况
                    </h4>
                    <p className="no-applications-tip">
                      投递申请请在管理后台查看
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
