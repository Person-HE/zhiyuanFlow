import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { Announcement } from '../../../types/circle';
import type { Circle } from '../../../types/circle';
import './Announcements.css';

interface OutletContext {
  circle: Circle;
}

const AnnouncementSection: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        // 注意：新API中没有 getAnnouncements 方法，暂时使用空数组
        // 实际应该从圈子详情或其他方式获取公告
        const data: Announcement[] = [];
        // 按置顶状态和时间排序
        const sorted = data.sort((a, b) => {
          if (a.isPinned && !b.isPinned) return -1;
          if (!a.isPinned && b.isPinned) return 1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setAnnouncements(sorted);
      } catch (error) {
        console.error('获取公告失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [circle.id]);

  // 格式化时间
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="announcement-section">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (announcements.length === 0) {
    return (
      <div className="announcement-section">
        <div className="empty-state handdrawn-card">
          <p>暂无公告</p>
        </div>
      </div>
    );
  }

  return (
    <div className="announcement-section">
      <div className="announcement-list">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className={`announcement-card handdrawn-card ${announcement.isPinned ? 'pinned' : ''}`}
          >
            {announcement.isPinned && (
              <div className="pinned-badge">置顶</div>
            )}
            <div className="announcement-header">
              <h3 className="announcement-title">{announcement.title}</h3>
            </div>
            <div className="announcement-content-box">
              <p className="announcement-text">{announcement.content}</p>
            </div>
            <div className="announcement-footer">
              <span className="announcement-time">{formatTime(announcement.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementSection;
