import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { userApi } from '../../../api';
import type { UserBriefInfo } from '../../../types/user';
import './UserHoverCard.css';

interface UserHoverCardProps {
  userId: number;
  children: React.ReactNode;
}

const UserHoverCard: React.FC<UserHoverCardProps> = ({ userId, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [cardData, setCardData] = useState<UserBriefInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchUserData = useCallback(async () => {
    if (cardData) return;
    setLoading(true);
    try {
      const data = await userApi.getUserBriefInfo(userId);
      setCardData(data);
    } catch (error) {
      console.error('获取用户信息失败:', error);
    } finally {
      setLoading(false);
    }
  }, [userId, cardData]);

  useEffect(() => {
    if (isVisible && !cardData && !loading) {
      fetchUserData();
    }
  }, [isVisible, cardData, loading, fetchUserData]);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const cardWidth = 200;
    const cardHeight = 160;
    const gap = 8;

    let top = rect.top + (rect.height / 2) - (cardHeight / 2);
    let left = rect.right + gap;

    if (left + cardWidth > window.innerWidth - 10) {
      left = rect.left - cardWidth - gap;
    }

    if (left < 10) {
      left = 10;
    }

    if (top + cardHeight > window.innerHeight - 10) {
      top = window.innerHeight - cardHeight - 10;
    }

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
            src={cardData.avatar}
            alt={cardData.username}
            className="hover-avatar"
          />
          <div className="hover-user-info">
            <h4 className="hover-username">{cardData.username}</h4>
            <span className="hover-user-tag">{cardData.tag || '普通用户'}</span>
          </div>
        </div>

        <div className="hover-bio-section">
          <p className="hover-bio-text">{cardData.bio || '这个人很懒，还没有写简介~'}</p>
        </div>

        <div className="hover-actions">
          <Link
            to={`/messages?userId=${cardData.id}`}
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
