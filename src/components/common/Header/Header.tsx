import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import './Header.css';

const Header: React.FC = () => {
  const location = useLocation();
  const { user } = useAuthStore();
  const [managedCircleId, setManagedCircleId] = useState<number>(0);

  const currentUser = user;

  useEffect(() => {
    if (currentUser?.id) {
      setManagedCircleId(0);
    }
  }, [currentUser?.id]);

  // 判断当前页面
  const isAdminPage = location.pathname.includes('/admin/');
  const isCreatePage = location.pathname === '/circles/create';
  const isProfilePage = location.pathname.includes('/profile');

  return (
    <header className="handdrawn-header">
      <div className="header-content">
        {/* 左侧：图标和主导航 */}
        <div className="header-left">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" width="32" height="32">
                <circle cx="20" cy="20" r="18" fill="#2A3A68" stroke="#4E3B31" strokeWidth="2"/>
                <text x="20" y="26" fontSize="16" fill="#F8F4EC" textAnchor="middle">知</text>
              </svg>
            </div>
          </Link>

          <nav className="nav-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              首页
            </Link>
            <Link to="/circles" className={`nav-link ${location.pathname === '/circles' ? 'active' : ''}`}>
              圈子广场
            </Link>
            <Link 
              to={managedCircleId > 0 ? `/admin/circles/${managedCircleId}/data` : '/circles'}
              className={`nav-link ${isAdminPage ? 'active' : ''}`}
            >
              圈子管理
            </Link>
            <Link 
              to="/circles/create" 
              className={`nav-link ${isCreatePage ? 'active' : ''}`}
            >
              发布圈子
            </Link>
            <Link to="/messages" className={`nav-link ${location.pathname === '/messages' ? 'active' : ''}`}>
              私信
            </Link>
          </nav>
        </div>

        {/* 右侧：消息和用户 */}
        <div className="header-right">
          <Link to="/notifications" className={`nav-link message-link ${location.pathname === '/notifications' ? 'active' : ''}`}>
            消息
            <span className="badge">3</span>
          </Link>
          
          {/* 用户头像和用户名 - 不显示悬浮卡片 */}
          <Link to="/profile" className="user-info">
            <div className="user-avatar-small">
              <img 
                src={currentUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'} 
                alt={currentUser?.username || '用户'} 
              />
            </div>
            <span className="username">{currentUser?.username || '未登录'}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
