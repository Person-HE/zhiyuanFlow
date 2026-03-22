import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { mockUsers, mockCircles, mockMembers } from '../../../mock/data';
import type { User } from '../../../types/user';
import './UserHoverCard.css';

interface UserHoverCardProps {
  userId: string;
  children: React.ReactNode;
}

interface CircleMembership {
  circleId: string;
  circleName: string;
  circleType: string;
  role: string;
  contribution: number;
}

interface HoverCardData {
  user: User;
  memberships: CircleMembership[];
}

const UserHoverCard: React.FC<UserHoverCardProps> = ({ userId, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardData, setCardData] = useState<HoverCardData | null>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      const userMemberships = mockMembers
        .filter(m => m.userId === userId)
        .map(m => {
          const circle = mockCircles.find(c => c.id === m.circleId);
          return {
            circleId: m.circleId,
            circleName: circle?.name || '未知圈子',
            circleType: circle?.type || 'normal',
            role: m.role,
            contribution: m.contribution,
          };
        });

      setCardData({ user, memberships: userMemberships });
    }
  }, [userId]);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const cardWidth = 200;
    const cardHeight = 180;
    const gap = 8;

    let top = rect.top + (rect.height / 2) - (cardHeight / 2);
    let left = rect.right + gap;

    // 如果右侧空间不足，显示在左侧
    if (left + cardWidth > window.innerWidth - 10) {
      left = rect.left - cardWidth - gap;
    }

    // 确保不超出左边界
    if (left < 10) {
      left = 10;
    }

    // 确保不超出下边界
    if (top + cardHeight > window.innerHeight - 10) {
      top = window.innerHeight - cardHeight - 10;
    }

    // 确保不超出上边界
    if (top < 10) {
      top = 10;
    }

    setPosition({ top, left });
  }, []);

  const handleClick = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    calculatePosition();
    setIsVisible(prev => !prev);
  }, [calculatePosition]);

  const handleMouseEnter = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    calculatePosition();
    setIsVisible(true);
  }, [calculatePosition]);

  const handleMouseLeave = useCallback(() => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 150);
  }, []);

  const handleCardMouseEnter = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isVisible) {
        calculatePosition();
      }
    };

    window.addEventListener('scroll', handleScroll, true);
    window.addEventListener('resize', calculatePosition);

    return () => {
      window.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', calculatePosition);
    };
  }, [isVisible, calculatePosition]);

  useEffect(() => {
    if (!isVisible) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        const cardEl = document.querySelector('.user-hover-card-container');
        if (cardEl && !cardEl.contains(e.target as Node)) {
          setIsVisible(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isVisible]);

  if (!cardData) return <>{children}</>;

  const { user, memberships } = cardData;
  const displayMemberships = memberships.slice(0, 2);
  const remainingCount = memberships.length > 2 ? memberships.length - 2 : 0;

  const getRoleText = (role: string, circleType: string) => {
    if (circleType === 'business') {
      const roleMap: Record<string, string> = {
        owner: '圈主',
        vip: 'VIP学员',
        member: '普通学员',
      };
      return roleMap[role] || '普通学员';
    }
    const roleMap: Record<string, string> = {
      owner: '圈主',
      admin: '管理员',
      member: '普通成员',
    };
    return roleMap[role] || '普通成员';
  };

  const cardContent = (
    <div
      className="user-hover-card-container"
      style={{ top: position.top, left: position.left }}
      onClick={(e) => e.stopPropagation()}
      onMouseEnter={handleCardMouseEnter}
      onMouseLeave={handleCardMouseLeave}
    >
      <div className="user-hover-card handdrawn-card">
        <div className="hover-card-header">
          <img
            src={user.avatar}
            alt={user.username}
            className="hover-avatar"
          />
          <div className="hover-user-info">
            <h4 className="hover-username">{user.username}</h4>
            <span className="hover-user-tag">{user.tag || '普通用户'}</span>
          </div>
        </div>

        <div className="hover-bio-section">
          <p className="hover-bio-text">{user.bio || '这个人很懒，还没有写简介~'}</p>
        </div>

        <div className="hover-circles-section">
          <span className="section-label">加入的圈子</span>
          <div className="hover-memberships-list">
            {displayMemberships.map((membership, index) => (
              <div key={index} className="membership-item">
                <div className="membership-info">
                  <span className="membership-circle-name">{membership.circleName}</span>
                  <span className="membership-role">{getRoleText(membership.role, membership.circleType)}</span>
                </div>
                <span className="membership-contribution">贡献度: {membership.contribution}</span>
              </div>
            ))}
            {remainingCount > 0 && (
              <span className="more-circles">+{remainingCount} 更多</span>
            )}
          </div>
        </div>

        <div className="hover-actions">
          <Link
            to={`/messages?userId=${user.id}`}
            className="hover-btn hover-btn-primary"
            onClick={() => setIsVisible(false)}
          >
            私信
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        ref={triggerRef}
        className="user-hover-trigger"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>

      {isVisible && createPortal(cardContent, document.body)}
    </>
  );
};

export default UserHoverCard;