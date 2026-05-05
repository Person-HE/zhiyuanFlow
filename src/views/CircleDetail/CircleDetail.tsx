import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { circleApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import ConfirmDialog from '../../components/common/ConfirmDialog/ConfirmDialog';
import type { Circle, CircleDetailVO, Section } from '../../types/circle';
import './CircleDetail.css';

const CircleDetail: React.FC = () => {
  const { circleId } = useParams<{ circleId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { success, error } = useToast();
  const [circle, setCircle] = useState<CircleDetailVO | null>(null);
  const [loading, setLoading] = useState(true);
  const [isJoining, setIsJoining] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [showLeaveDialog, setShowLeaveDialog] = useState(false);
  const [activeSection, setActiveSection] = useState<{ type: 'posts' | 'chat'; id?: string }>({ type: 'posts' });
  const [sections, setSections] = useState<{ postSections: Section[]; chatSections: Section[] }>({ postSections: [], chatSections: [] });

  useEffect(() => {
    const fetchCircle = async () => {
      if (!circleId) return;
      try {
        setLoading(true);
        const data = await circleApi.getCircleById(circleId);
        setCircle(data);
        // 获取分区信息
        try {
          const sectionsData = await circleApi.getSections(circleId);
          setSections(sectionsData);
        } catch (sectionsErr) {
          console.error('获取分区失败:', sectionsErr);
        }
      } catch (err) {
        console.error('获取圈子详情失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCircle();
  }, [circleId]);

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/chat')) {
      const match = path.match(/\/chat\/([^/]+)/);
      setActiveSection({
        type: 'chat',
        id: match ? match[1] : undefined
      });
    } else if (path.includes('/posts')) {
      const match = path.match(/\/posts\/([^/]+)/);
      setActiveSection({
        type: 'posts',
        id: match ? match[1] : undefined
      });
    }
  }, [location.pathname]);

  const handleJoin = async () => {
    if (!circleId || isJoining || isJoined) return;

    try {
      setIsJoining(true);
      await circleApi.joinCircle(circleId);
      setIsJoined(true);
      success('加入圈子成功');
    } catch (err) {
      console.error('加入圈子失败:', err);
      error('加入失败，请重试');
    } finally {
      setIsJoining(false);
    }
  };

  const handleLeave = async () => {
    if (!circleId || isLeaving) return;

    try {
      setIsLeaving(true);
      await circleApi.leaveCircle(circleId);
      setIsJoined(false);
      setShowLeaveDialog(false);
      success('已退出圈子');
      navigate('/circles');
    } catch (err) {
      console.error('退出圈子失败:', err);
      error('退出失败，请重试');
    } finally {
      setIsLeaving(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      success('链接已复制到剪贴板');
    } catch (err) {
      console.error('复制链接失败:', err);
      error('复制失败，请手动复制');
    }
  };

  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/chat')) return 'chat';
    if (path.includes('/announcements')) return 'announcements';
    if (path.includes('/members')) return 'members';
    if (path.includes('/review')) return 'review';
    return 'posts';
  };

  const activeTab = getActiveTab();

  if (loading) {
    return (
      <div className="circle-detail-page">
        <Header />
        <main className="circle-detail-main">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!circle) {
    return (
      <div className="circle-detail-page">
        <Header />
        <main className="circle-detail-main">
          <div className="not-found">圈子不存在</div>
        </main>
      </div>
    );
  }

  const navItems = [
    { key: 'posts', label: '帖子区', path: `/circles/${circleId}/posts`, isParent: true },
    { key: 'chat', label: '聊天区', path: `/circles/${circleId}/chat`, isParent: true },
    { key: 'announcements', label: '公告区', path: `/circles/${circleId}/announcements` },
    { key: 'members', label: '成员区', path: `/circles/${circleId}/members` },
    ...(circle?.type === 'team' ? [{ key: 'review', label: '审核', path: `/circles/${circleId}/review` }] : []),
  ];

  const isChatActive = activeSection.type === 'chat' || location.pathname.includes('/chat/');
  const isPostsActive = activeSection.type === 'posts' || location.pathname.includes('/posts/');
  const chatSubSections = sections.chatSections || [];
  const postSubSections = sections.postSections || [];

  const isSubSectionActive = (sectionId: string, type: 'posts' | 'chat') => {
    return activeSection.type === type && activeSection.id === sectionId;
  };

  const handleSubSectionClick = (type: 'posts' | 'chat', sectionId: string, basePath: string) => {
    setActiveSection({ type, id: sectionId });
    navigate(`${basePath}/${sectionId}`);
  };

  const handleMainNavClick = (type: 'posts' | 'chat', path: string) => {
    if (type === 'posts' || type === 'chat') {
      setActiveSection({ type });
    }
    navigate(path);
  };

  return (
    <div className="circle-detail-page">
      <Header />

      <main className="circle-detail-main">
        <div className="circle-detail-container">
          <aside className="circle-sidebar">
            <div className="circle-info-card handdrawn-card">
              <div className="circle-info-header">
                <img src={circle.coverImage} alt={circle.name} className="circle-avatar" />
                <div className="circle-info-text">
                  <h2 className="circle-name">{circle.name}</h2>
                  <div className="circle-stats">
                    <span>帖子数 {circle.postCount}</span>
                    <span>成员数 {circle.memberCount}</span>
                  </div>
                </div>
              </div>
              <div className="circle-intro-box">
                <p className="circle-intro">{circle.description}</p>
              </div>
              <div className="circle-actions">
                {!isJoined ? (
                  <button
                    className="handdrawn-btn primary"
                    onClick={handleJoin}
                    disabled={isJoining}
                  >
                    {isJoining ? '加入中...' : '加入圈子'}
                  </button>
                ) : (
                  <>
                    <button className="handdrawn-btn" disabled>
                      已加入
                    </button>
                    <button 
                      className="handdrawn-btn danger"
                      onClick={() => setShowLeaveDialog(true)}
                      disabled={isLeaving}
                    >
                      退出圈子
                    </button>
                  </>
                )}
                <button className="handdrawn-btn" onClick={handleShare}>
                  分享
                </button>
              </div>
            </div>

            <ConfirmDialog
              isOpen={showLeaveDialog}
              title="退出圈子"
              content="确定要退出这个圈子吗？退出后您将不再接收该圈子的相关通知和动态。"
              confirmText="确认退出"
              cancelText="取消"
              type="danger"
              onConfirm={handleLeave}
              onCancel={() => setShowLeaveDialog(false)}
            />

            <nav className="circle-nav-menu handdrawn-card">
              {navItems.map((item) => (
                <div key={item.key} className="nav-item-wrapper">
                  <button
                    key={item.key}
                    className={`nav-menu-item ${item.isParent && isChatActive ? 'active' : item.isParent && isPostsActive ? 'active' : activeTab === item.key ? 'active' : ''}`}
                    onClick={() => {
                      if (item.key === 'chat') {
                        handleMainNavClick('chat', item.path);
                      } else if (item.key === 'posts') {
                        handleMainNavClick('posts', item.path);
                      } else {
                        navigate(item.path);
                      }
                    }}
                  >
                    {item.label}
                    {item.isParent && <span className="nav-arrow">{isChatActive || isPostsActive ? '▼' : '▶'}</span>}
                  </button>
                  {item.isParent && item.key === 'chat' && isChatActive && chatSubSections.length > 0 && (
                    <div className="chat-sub-nav">
                      {chatSubSections.map((sub: { id: string; name: string; type: string }) => {
                        const chatTypeMap: Record<string, string> = {
                          public: '公开',
                          temp: '临时',
                          anonymous: '匿名',
                          exclusive: '圈主独占',
                        };
                        return (
                          <button
                            key={sub.id}
                            className={`sub-nav-item ${isSubSectionActive(sub.id, 'chat') ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSubSectionClick('chat', sub.id, item.path);
                            }}
                          >
                            {sub.name} ({chatTypeMap[sub.type] || sub.type})
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {item.isParent && item.key === 'posts' && isPostsActive && postSubSections.length > 0 && (
                    <div className="chat-sub-nav">
                      {postSubSections.map((sub: { id: string; name: string; type: string }) => {
                        const postTypeMap: Record<string, string> = {
                          normal: '普通帖',
                          help: '求助帖',
                          recruit: '招募帖',
                          anonymous: '匿名帖',
                        };
                        return (
                          <button
                            key={sub.id}
                            className={`sub-nav-item ${isSubSectionActive(sub.id, 'posts') ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSubSectionClick('posts', sub.id, item.path);
                            }}
                          >
                            {sub.name} ({postTypeMap[sub.type] || sub.type})
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </aside>

          <div className="circle-content-area">
            <Outlet context={{ circle }} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CircleDetail;