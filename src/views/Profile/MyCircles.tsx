import { userApi } from '../../api';
import Avatar from '../../components/common/Avatar/Avatar';
import type { CircleListVO } from '../../types/circle';
import './Profile.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../components/common/Toast/Toast';

const MyCircles = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const [createdCircles, setCreatedCircles] = useState<CircleListVO[]>([]);
  const [joinedCircles, setJoinedCircles] = useState<CircleListVO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCircles = async () => {
      try {
        setLoading(true);
        const [createdRes, joinedRes] = await Promise.all([
          userApi.getMyCircles('created'),
          userApi.getMyCircles('member'),
        ]);
        setCreatedCircles(createdRes.data.list || []);
        setJoinedCircles(joinedRes.data.list || []);
      } catch (err) {
        console.error('获取圈子列表失败:', err);
        error('获取圈子列表失败');
      } finally {
        setLoading(false);
      }
    };

    fetchCircles();
  }, []);

  if (loading) {
    return (
      <div className="my-circles-section">
        <div className="loading-state">加载中...</div>
      </div>
    );
  }

  return (
    <div className="my-circles-section">
      <div className="circles-category">
        <h3 className="category-title">我创建的圈子</h3>
        {createdCircles.length > 0 ? (
          <div className="circles-grid">
            {createdCircles.map((circle) => (
              <div
                key={circle.id}
                className="my-circle-card handdrawn-card"
              >
                <Avatar src={circle.coverImage || ''} alt={circle.name} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.name}</h4>
                  <p className="circle-stats">
                    {circle.memberCount} 成员 · {circle.postCount} 帖子
                  </p>
                </div>
                <button
                  className="manage-btn handdrawn-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/admin/circles/${circle.id}/data`);
                  }}
                >
                  管理
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-text">暂无创建的圈子</p>
        )}
      </div>

      <div className="circles-category">
        <h3 className="category-title">我加入的圈子</h3>
        {joinedCircles.length > 0 ? (
          <div className="circles-grid">
            {joinedCircles.map((circle) => (
              <div
                key={circle.id}
                className="my-circle-card handdrawn-card"
                onClick={() => navigate(`/circles/${circle.id}`)}
              >
                <Avatar src={circle.coverImage || ''} alt={circle.name} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.name}</h4>
                  <p className="circle-stats">
                    {circle.memberCount} 成员 · {circle.postCount} 帖子
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-text">暂无加入的圈子</p>
        )}
      </div>
    </div>
  );
};

export default MyCircles;