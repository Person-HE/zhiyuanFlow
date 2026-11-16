import React from 'react';
import { Link } from 'react-router-dom';
import { mockCircles } from '../../mock/data';
import Avatar from '../../components/common/Avatar/Avatar';
import './Profile.css';

const MyCircles: React.FC = () => {
  const myCreatedCircles = mockCircles.filter((c) => c.ownerId === '1');
  const myJoinedCircles = mockCircles.filter((c) => c.ownerId !== '1');

  return (
    <div className="my-circles-section">
      <div className="circles-category">
        <h3 className="category-title">我创建的圈子</h3>
        {myCreatedCircles.length > 0 ? (
          <div className="circles-grid">
            {myCreatedCircles.map((circle) => (
              <Link
                to={`/circles/${circle.id}`}
                key={circle.id}
                className="my-circle-card handdrawn-card"
              >
                <Avatar src={circle.avatar} alt={circle.name} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.name}</h4>
                  <p className="circle-stats">
                    {circle.memberCount} 成员 · {circle.postCount} 帖子
                  </p>
                </div>
                <Link
                  to={`/admin/circles/${circle.id}/data`}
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
        {myJoinedCircles.length > 0 ? (
          <div className="circles-grid">
            {myJoinedCircles.map((circle) => (
              <Link
                to={`/circles/${circle.id}`}
                key={circle.id}
                className="my-circle-card handdrawn-card"
              >
                <Avatar src={circle.avatar} alt={circle.name} size="medium" />
                <div className="circle-info">
                  <h4 className="circle-name">{circle.name}</h4>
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