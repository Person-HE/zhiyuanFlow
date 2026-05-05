import React, { useState, useEffect } from 'react';
import { Outlet, Link, useParams, useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { circleApi, adminApi, userApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import ConfirmDialog from '../../components/common/ConfirmDialog/ConfirmDialog';
import type { Circle, CircleDetailVO, CircleListVO } from '../../types/circle';
import type { MemberRole } from '../../types/user';
import './Admin.css';

const AdminDashboard: React.FC = () => {
  const { circleId } = useParams<{ circleId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [circle, setCircle] = useState<CircleDetailVO | null>(null);
  const [myCircles, setMyCircles] = useState<Circle[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchMyCircles = async () => {
      try {
        setLoading(true);
        const circlesData = await userApi.getMyCircles('created');
        const userCircles: Circle[] = circlesData.data.list.map((c: CircleListVO) => ({
          id: c.id,
          name: c.name,
          coverImage: c.coverImage,
          type: c.type,
          tags: c.tags || [],
          memberCount: c.memberCount,
          postCount: c.postCount,
          createdAt: c.createdAt,
        }));
        setMyCircles(userCircles);

        if (circleId) {
          const circleIdNum = Number(circleId);
          const foundCircle = userCircles.find(c => c.id === circleIdNum);
          if (foundCircle) {
            setCircle({
              ...foundCircle,
              ownerId: 0,
              ownerName: '',
              weeklyViews: [],
              isMember: true,
              memberRole: 'owner' as MemberRole,
            } as any);
          }
        }
      } catch (err) {
        console.error('获取我的圈子失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCircles();
  }, [circleId]);

  const adminNavItems = [
    { key: 'data', label: '数据' },
    { key: 'posts', label: '帖子管理' },
    { key: 'announcements', label: '公告管理' },
    { key: 'sections', label: '分区管理' },
  ];

  const currentPath = location.pathname.split('/').pop() || 'data';

  const getCircleTypeText = (type: string) => {
    const typeMap: Record<string, string> = {
      normal: '普通圈子',
      emotion: '情感圈子',
      team: '组队圈子',
      business: '商业圈子',
    };
    return typeMap[type] || '普通圈子';
  };

  const handleDeleteCircle = async () => {
    if (!circleId) return;

    try {
      setIsDeleting(true);
      await circleApi.deleteCircle(Number(circleId));
      success('圈子已删除');
      navigate('/circles');
    } catch (err) {
      console.error('删除圈子失败:', err);
      showError('删除圈子失败，请重试');
    } finally {
      setIsDeleting(false);
      setDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <Header />
        <main className="admin-main">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!circle) {
    return (
      <div className="admin-page">
        <Header />
        <main className="admin-main">
          <div className="error-container">
            <p>圈子不存在或暂无权限管理</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <Header />
      <main className="admin-main">
        <ConfirmDialog
          isOpen={deleteConfirm}
          title="删除圈子"
          content="确定要删除这个圈子吗？此操作不可恢复，所有帖子和成员数据将被永久删除。"
          confirmText="确认删除"
          cancelText="取消"
          type="danger"
          onConfirm={handleDeleteCircle}
          onCancel={() => setDeleteConfirm(false)}
        />
        <div className="admin-container">
          {/* 左侧边栏 */}
          <aside className="admin-sidebar">
            {/* 我的圈子列表 */}
            <div className="admin-circles-list handdrawn-card">
              <h3 className="admin-sidebar-title">我的圈子</h3>
              {myCircles.map((c) => (
                <div
                  key={c.id}
                  className={`admin-circle-item ${c.id === Number(circleId) ? 'active' : ''}`}
                  onClick={() => navigate(`/admin/circles/${c.id}`)}
                >
                  <img src={c.coverImage} alt={c.name} className="admin-circle-item-avatar" />
                  <div className="admin-circle-item-info">
                    <span className="admin-circle-item-name">{c.name}</span>
                    <span className="admin-circle-item-type">{getCircleTypeText(c.type)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 当前圈子信息 */}
            <div className="admin-circle-info handdrawn-card">
              <img
                src={circle.coverImage}
                alt={circle.name}
                className="admin-circle-avatar"
              />
              <div className="admin-circle-meta">
                <span className="admin-circle-name">{circle.name}</span>
                <span className="admin-circle-tag">{circle.tags[0] || '普通圈子'}</span>
              </div>
              <div className="admin-circle-stats">
                <div className="admin-stat">
                  <span className="admin-stat-label">成员</span>
                  <span className="admin-stat-value">{circle.memberCount}</span>
                </div>
                <div className="admin-stat">
                  <span className="admin-stat-label">帖子</span>
                  <span className="admin-stat-value">{circle.postCount}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* 右侧内容区 */}
          <div className="admin-content-area">
            {/* 顶部导航 */}
            <div className="admin-top-nav handdrawn-card">
              {adminNavItems.map((item) => (
                <Link
                  key={item.key}
                  to={`/admin/circles/${circleId}/${item.key}`}
                  className={`admin-nav-tab ${currentPath === item.key ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                className="handdrawn-btn small danger delete-circle-btn"
                onClick={() => setDeleteConfirm(true)}
                disabled={isDeleting}
              >
                {isDeleting ? '删除中...' : '删除圈子'}
              </button>
            </div>

            {/* 内容区域 */}
            <div className="admin-content">
              <Outlet context={{ circle }} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
