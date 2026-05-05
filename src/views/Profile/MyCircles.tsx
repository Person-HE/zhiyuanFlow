import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { userApi } from '../../api';
import Avatar from '../../components/common/Avatar/Avatar';
import type { MyCircleVO } from '../../types/user';
import './Profile.css';

const MyCircles: React.FC = () => {
  const [createdCircles, setCreatedCircles] = useState<MyCircleVO[]>([]);
  const [joinedCircles, setJoinedCircles] = useState<MyCircleVO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyCircles = async () => {
      try {
        setLoading(true);
        const result = await userApi.getMyCircles({ role: 'all' });
        const circles = result.list || [];
        // 根据角色区分：owner/admin 为创建的，member 为加入的
        setCreatedCircles(circles.filter(c => c.role === 'owner' || c.role === 'admin'));
        setJoinedCircles(circles.filter(c => c.role === 'member'));
      } catch (err) {
        console.error('获取我的圈子失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCircles();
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
              <Link
                to={`/circles/${circle.circleId}`}
                key={circle.circleId}
                className="my-circle-card handdrawn-card"
              >
                <Avatar src={circle.coverImage || ''} alt={circle.circleName} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.circleName}</h4>
                  <p className="circle-stats">
                    {circle.memberCount} 成员 · {circle.postCount} 帖子
                  </p>
                </div>
                <Link
                  to={`/admin/circles/${circle.circleId}/data`}
                  className="manage-btn handdrawn-btn"
                  onClick={(e) => e.stopPropagation()}
                >
                  管理
                </Link>
              </Link>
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
              <Link
                to={`/circles/${circle.circleId}`}
                key={circle.circleId}
                className="my-circle-card handdrawn-card"
              >
                <Avatar src={circle.coverImage || ''} alt={circle.circleName} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.circleName}</h4>
                  <p className="circle-stats">
                    {circle.memberCount} 成员 · {circle.postCount} 帖子
                  </p>
                </div>
              </Link>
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