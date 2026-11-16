import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../Avatar/Avatar';
import { userApi } from '../../../api/user';
import type { UserBriefInfo } from '../../../types/user';
import './UserCard.css';

interface UserCardProps {
  userId: string;
  children: React.ReactNode;
}

const UserCard: React.FC<UserCardProps> = ({ userId, children }) => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [userInfo, setUserInfo] = useState<UserBriefInfo | null>(null);

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: rect.left + rect.width / 2,
      y: rect.bottom + 10,
    });
    setVisible(true);
    fetchUserInfo();
  };

  const handleMouseLeave = () => {
    setVisible(false);
  };

  const fetchUserInfo = async () => {
    try {
      const data = await userApi.getUserBriefInfo(userId);
      setUserInfo(data);
    } catch (error) {
      console.error('Failed to fetch user info:', error);
    }
  };

  const handleMessage = () => {
    navigate(`/messages?userId=${userId}`);
  };

  return (
    <div
      className="user-card-wrapper"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {visible && userInfo && (
        <div
          className="user-card handdrawn-card"
          style={{ left: position.x, top: position.y }}
        >
          <div className="user-card-header">
            <Avatar src={userInfo.avatar} alt={userInfo.username} size="large" />
            <div className="user-card-info">
              <div className="user-card-name">{userInfo.username}</div>
              <div className="user-card-tag">{userInfo.tag}</div>
            </div>
          </div>
          <div className="user-card-bio">{userInfo.tag}</div>
          <button onClick={handleMessage} className="handdrawn-btn message-btn">
            私信
          </button>
        </div>
      )}
    </div>
  );
};

export default UserCard;