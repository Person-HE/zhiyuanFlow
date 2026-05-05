import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { notificationApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import type { Notification } from '../../types/message';
import './Notification.css';

const NotificationPage: React.FC = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const pageSize = 20;

  const filters = [
    { key: 'all', label: '全部' },
    { key: 'post', label: '帖子' },
    { key: 'circle', label: '圈子' },
    { key: 'system', label: '系统' },
  ];

  const getNotificationCategory = (type: string): string => {
    const postTypes = ['like', 'comment', 'post', 'hug'];
    const circleTypes = ['circle', 'application'];
    
    if (postTypes.includes(type)) return 'post';
    if (circleTypes.includes(type)) return 'circle';
    return 'system';
  };

  const fetchNotifications = useCallback(async (currentPage: number, isLoadMore = false) => {
    try {
      setLoading(true);
      const response = await notificationApi.getNotifications({
        type: activeFilter,
        page: currentPage,
        pageSize,
      });

      const { list, pagination } = response;
      const totalCount = pagination?.total || 0;

      const filteredList = activeFilter === 'all'
        ? list
        : list.filter(n => getNotificationCategory(n.type) === activeFilter);

      if (isLoadMore) {
        setNotifications(prev => [...prev, ...filteredList]);
      } else {
        setNotifications(filteredList);
      }

      setTotal(activeFilter === 'all' ? totalCount : filteredList.length);
      setHasMore(currentPage * pageSize < totalCount);
    } catch (err) {
      console.error('获取通知失败:', err);
    } finally {
      setLoading(false);
    }
  }, [activeFilter]);

  useEffect(() => {
    setPage(1);
    fetchNotifications(1, false);
  }, [activeFilter, fetchNotifications]);

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchNotifications(nextPage, true);
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.isRead) {
      try {
        await notificationApi.markAsRead(notification.id);
        setNotifications(prev =>
          prev.map(n => (n.id === notification.id ? { ...n, isRead: true, readTime: new Date().toISOString() } : n))
        );
      } catch (err) {
        console.error('标记已读失败:', err);
      }
    }

    if (notification.sourceId) {
      const category = notification.sourceType || getNotificationCategory(notification.type);

      switch (category) {
        case 'post':
          if (notification.sourceId.startsWith('circle-')) {
            const circleId = notification.sourceId.replace('circle-', '');
            navigate(`/circles/${circleId}/posts`);
          } else {
            navigate(`/circles/${notification.sourceId}/posts`);
          }
          break;
        case 'circle':
          navigate(`/circles/${notification.sourceId}`);
          break;
        case 'system':
        default:
          break;
      }
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await notificationApi.markAsRead(notificationId);
      setNotifications(prev =>
        prev.map(n => (n.id === notificationId ? { ...n, isRead: true, readTime: new Date().toISOString() } : n))
      );
    } catch (err) {
      console.error('标记已读失败:', err);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (isMarkingAll || unreadCount === 0) return;
    try {
      setIsMarkingAll(true);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true, readTime: new Date().toISOString() })));
      await notificationApi.markAllAsRead();
      setShowSuccess(true);
      success('已全部标为已读');
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    } catch (err) {
      console.error('标记全部已读失败:', err);
      error('标记全部已读失败，请重试');
    } finally {
      setIsMarkingAll(false);
    }
  };

  const handleDelete = async (notificationId: string) => {
    try {
      await notificationApi.deleteNotification(notificationId);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      setTotal(prev => prev - 1);
      success('通知已删除');
    } catch (err) {
      console.error('删除通知失败:', err);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'comment':
        return '💬';
      case 'like':
        return '👍';
      case 'hug':
        return '🤗';
      case 'system':
        return '🔔';
      case 'circle':
        return '⭕';
      case 'application':
        return '📝';
      default:
        return '📌';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="notification-page">
      <Header />
      <main className="notification-main">
        <div className="notification-container">
          <div className="notification-sidebar handdrawn-card">
            <h2 className="notification-title-text">消息通知</h2>
          </div>

          <div className="notification-filters handdrawn-card">
            {filters.map((filter) => (
              <button
                key={filter.key}
                className={`filter-tab ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="notification-content handdrawn-card">
            <div className="notification-header-bar">
              <div className="header-left">
                <span className="notification-count">
                  {unreadCount > 0 && (
                    <>
                      <span className="unread-count-badge">{unreadCount}</span>
                      <span className="unread-label">条未读消息</span>
                    </>
                  )}
                  {unreadCount === 0 && (
                    <span className="all-read-hint">
                      <span className="check-icon">✓</span>
                      全部已读
                    </span>
                  )}
                </span>
              </div>
              <button
                className={`mark-all-read-btn ${isMarkingAll ? 'marking' : ''} ${unreadCount === 0 ? 'disabled' : ''} ${showSuccess ? 'success' : ''}`}
                onClick={handleMarkAllAsRead}
                disabled={isMarkingAll || unreadCount === 0}
              >
                {showSuccess ? (
                  <>
                    <span className="btn-icon success-icon">✓</span>
                    <span>已完成</span>
                  </>
                ) : isMarkingAll ? (
                  <>
                    <span className="btn-spinner"></span>
                    <span>处理中...</span>
                  </>
                ) : (
                  <>
                    <span className="btn-icon">✓</span>
                    <span>一键已读</span>
                  </>
                )}
              </button>
            </div>
            {loading && notifications.length === 0 ? (
              <div className="notification-loading">
                <div className="loading-spinner"></div>
                <span>加载中...</span>
              </div>
            ) : notifications.length === 0 ? (
              <div className="notification-empty">
                <span className="empty-icon">📭</span>
                <p>暂无通知</p>
              </div>
            ) : (
              <>
                <div className="notification-list">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item clickable ${!notification.isRead ? 'unread' : ''}`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="notification-icon">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="notification-body">
                        <div className="notification-header">
                          <h4 className="notification-title">{notification.title}</h4>
                          <span className="notification-time">
                            {formatTime(notification.createdAt)}
                          </span>
                        </div>
                        <p className="notification-text">{notification.content}</p>
                      </div>
                      <div className="notification-actions">
                        {!notification.isRead && (
                          <span className="unread-dot"></span>
                        )}
                        <button
                          className="delete-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(notification.id);
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {hasMore && (
                  <div className="load-more">
                    <button
                      className="handdrawn-btn small"
                      onClick={loadMore}
                      disabled={loading}
                    >
                      {loading ? '加载中...' : '加载更多'}
                    </button>
                  </div>
                )}

                <div className="notification-footer">
                  <span>共 {total} 条通知</span>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotificationPage;