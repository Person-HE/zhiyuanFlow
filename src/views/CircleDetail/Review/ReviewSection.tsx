import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { useToast } from '../../../components/common/Toast/Toast';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import { mockPosts, mockUsers } from '../../../mock/data/index';
import type { Circle } from '../../../types/circle';
import type { Post, Comment, Application } from '../../../types/post';
import './Review.css';

console.log('=== ReviewSection Module Load ===');
console.log('mockPosts from index:', mockPosts?.length);
console.log('mockUsers from index:', mockUsers?.length);
console.log('First mockPost:', mockPosts?.[0]);
console.log('mockPosts with circleId=4:', mockPosts?.filter(p => p.circleId === '4')?.length);
console.log('mockPosts with authorId=1:', mockPosts?.filter(p => p.authorId === '1')?.length);
console.log('mockPosts with type=help:', mockPosts?.filter(p => p.type === 'help')?.length);
console.log('mockPosts with type=recruit:', mockPosts?.filter(p => p.type === 'recruit')?.length);

interface OutletContext {
  circle: Circle;
}

interface HelpPostWithReplies extends Post {
  replies: Comment[];
  bestReplyId?: string;
}

interface RecruitPostWithApplications extends Post {
  applications: Application[];
}

const ReviewSection: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [helpPosts, setHelpPosts] = useState<HelpPostWithReplies[]>([]);
  const [recruitPosts, setRecruitPosts] = useState<RecruitPostWithApplications[]>([]);
  const [activeTab, setActiveTab] = useState<'help' | 'recruit'>('help');
  const [settingBestReply, setSettingBestReply] = useState<string | null>(null);

  const currentUser = user || mockUsers[0];

  useEffect(() => {
    setLoading(true);

    console.log('=== ReviewSection Debug ===');
    console.log('circle.id:', circle.id);
    console.log('circle.type:', circle.type);
    console.log('currentUser:', currentUser);
    console.log('currentUser.id:', currentUser.id);
    console.log('mockPosts total:', mockPosts.length);
    console.log('mockPosts circleId=4:', mockPosts.filter(p => p.circleId === '4').length);
    console.log('mockPosts authorId=1:', mockPosts.filter(p => p.authorId === '1').length);
    console.log('mockPosts type=help:', mockPosts.filter(p => p.type === 'help').length);
    console.log('mockPosts type=recruit:', mockPosts.filter(p => p.type === 'recruit').length);

    // 获取当前用户在当前圈子的求助帖子
    const userHelpPosts = mockPosts
      .filter(p => {
        const match = p.circleId === circle.id &&
          p.authorId === currentUser.id &&
          p.type === 'help';
        if (p.type === 'help') {
          console.log(`Help post ${p.id}: circleId=${p.circleId}===${circle.id}?${p.circleId === circle.id}, authorId=${p.authorId}===${currentUser.id}?${p.authorId === currentUser.id}`);
        }
        return match;
      })
      .map(p => ({
        ...p,
        replies: p.comments || [],
        bestReplyId: p.bestReplyId,
      }));

    // 获取当前用户在当前圈子的招募帖子
    const userRecruitPosts = mockPosts
      .filter(p => {
        const match = p.circleId === circle.id &&
          p.authorId === currentUser.id &&
          p.type === 'recruit';
        if (p.type === 'recruit') {
          console.log(`Recruit post ${p.id}: circleId=${p.circleId}===${circle.id}?${p.circleId === circle.id}, authorId=${p.authorId}===${currentUser.id}?${p.authorId === currentUser.id}`);
        }
        return match;
      })
      .map(p => ({
        ...p,
        applications: p.applications || [],
      }));

    console.log('userHelpPosts:', userHelpPosts.length);
    console.log('userRecruitPosts:', userRecruitPosts.length);

    setHelpPosts(userHelpPosts);
    setRecruitPosts(userRecruitPosts);

    setTimeout(() => {
      setLoading(false);
    }, 300);
  }, [circle.id, currentUser.id]);

  const handleSetBestReply = async (postId: string, commentId: string) => {
    if (settingBestReply) return;

    try {
      setSettingBestReply(commentId);

      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));

      // 更新本地状态
      setHelpPosts(prev =>
        prev.map(post =>
          post.id === postId
            ? { ...post, bestReplyId: commentId }
            : post
        )
      );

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

  const getApplicantUser = (applicantId: string) => {
    return mockUsers.find(u => u.id === applicantId);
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
              {helpPosts.map(post => (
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
                      收到的回复 ({post.replies.length})
                    </h4>
                    {post.replies.length === 0 ? (
                      <p className="no-replies-tip">暂无回复</p>
                    ) : (
                      <div className="replies-list">
                        {post.replies.map(reply => {
                          const isBestReply = post.bestReplyId === reply.id;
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
              ))}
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

                  {/* 投递人员列表 */}
                  <div className="applications-section">
                    <h4 className="applications-title">
                      投递人员 ({post.applications.length})
                    </h4>
                    {post.applications.length === 0 ? (
                      <p className="no-applications-tip">暂无投递</p>
                    ) : (
                      <div className="applications-list">
                        {post.applications.map(app => {
                          const applicantUser = getApplicantUser(app.applicantId);
                          return (
                            <div key={app.id} className="application-item">
                              <div className="application-user">
                                <UserHoverCard userId={app.applicantId}>
                                  <img
                                    src={app.applicantAvatar}
                                    alt={app.applicantName}
                                    className="application-avatar clickable"
                                  />
                                </UserHoverCard>
                                <div className="application-user-info">
                                  <span className="application-username">{app.applicantName}</span>
                                  <span className="application-tag">{app.applicantTag}</span>
                                </div>
                              </div>
                              <p className="application-bio">{app.applicantBio}</p>
                              <p className="application-message">"{app.message}"</p>
                              <div className="application-footer">
                                <span className="application-time">{formatDate(app.createdAt)}</span>
                                <button
                                  className="message-btn"
                                  onClick={() => handleSendMessage(app.applicantId)}
                                >
                                  私信
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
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
