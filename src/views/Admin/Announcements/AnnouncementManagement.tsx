import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { adminApi } from '../../../api';
import { useToast } from '../../../components/common/Toast/Toast';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';
import type { Circle, Announcement } from '../../../types/circle';
import '../Admin.css';

interface OutletContext {
  circle: Circle;
}

const AnnouncementManagement: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const { success, error } = useToast();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; id: string | null }>({
    isOpen: false,
    id: null,
  });

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true);
        // 注意：新API中没有 getAnnouncements 方法，暂时使用空数组
        // 实际应该从其他方式获取公告列表
        const data: Announcement[] = [];
        setAnnouncements(data);
      } catch (err) {
        console.error('获取公告失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [circle.id]);

  const handlePublish = async () => {
    if (!newAnnouncement.title.trim() || !newAnnouncement.content.trim()) {
      error('请填写完整的公告标题和内容');
      return;
    }

    try {
      setIsSubmitting(true);
      const announcement = await adminApi.createAnnouncement(circle.id, {
        circleId: circle.id,
        title: newAnnouncement.title,
        content: newAnnouncement.content,
      });
      setAnnouncements(prev => [announcement, ...prev]);
      setNewAnnouncement({ title: '', content: '' });
      success('公告发布成功');
    } catch (err) {
      console.error('发布公告失败:', err);
      error('发布公告失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm.id) return;

    try {
      await adminApi.deleteAnnouncement(deleteConfirm.id);
      setAnnouncements(prev => prev.filter(a => a.id !== deleteConfirm.id));
      success('公告删除成功');
    } catch (err) {
      console.error('删除公告失败:', err);
      error('删除公告失败，请重试');
    } finally {
      setDeleteConfirm({ isOpen: false, id: null });
    }
  };

  const handleTogglePin = async (announcementId: string, currentPinStatus: boolean) => {
    try {
      await adminApi.updateAnnouncement(announcementId, { isPinned: !currentPinStatus });
      setAnnouncements(prev =>
        prev.map(a =>
          a.id === announcementId ? { ...a, isPinned: !currentPinStatus } : a
        )
      );
      success(currentPinStatus ? '已取消置顶' : '已设置为置顶');
    } catch (err) {
      console.error('更新公告失败:', err);
      error('更新公告失败，请重试');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="announcement-management">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="announcement-management">
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="删除公告"
        content="确定要删除该公告吗？此操作无法撤销。"
        confirmText="删除"
        cancelText="取消"
        type="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, id: null })}
      />

      <div className="announcement-form handdrawn-card">
        <span className="announcement-form-label">发布公告</span>
        <div className="announcement-form-fields">
          <input
            type="text"
            className="handdrawn-input"
            placeholder="公告标题"
            value={newAnnouncement.title}
            onChange={(e) => setNewAnnouncement(prev => ({ ...prev, title: e.target.value }))}
            disabled={isSubmitting}
          />
          <textarea
            className="announcement-form-input handdrawn-input"
            placeholder="公告内容"
            value={newAnnouncement.content}
            onChange={(e) => setNewAnnouncement(prev => ({ ...prev, content: e.target.value }))}
            rows={4}
            disabled={isSubmitting}
          />
        </div>
        <button
          className="handdrawn-btn announcement-form-btn primary"
          onClick={handlePublish}
          disabled={isSubmitting || !newAnnouncement.title.trim() || !newAnnouncement.content.trim()}
        >
          {isSubmitting ? '发布中...' : '发布'}
        </button>
      </div>

      <div className="announcement-table-container handdrawn-card">
        <table className="announcement-table">
          <thead>
            <tr>
              <th>公告标题</th>
              <th>公告内容</th>
              <th>发布时间</th>
              <th>置顶</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {announcements.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">暂无公告</td>
              </tr>
            ) : (
              announcements.map((announcement) => (
                <tr key={announcement.id}>
                  <td className="announcement-title-cell">
                    {announcement.isPinned && <span className="pin-icon">📌</span>}
                    {announcement.title}
                  </td>
                  <td className="announcement-content-cell">
                    {announcement.content.slice(0, 50)}
                    {announcement.content.length > 50 ? '...' : ''}
                  </td>
                  <td>{formatDate(announcement.createdAt)}</td>
                  <td>
                    <button
                      className={`handdrawn-btn small pin-btn ${announcement.isPinned ? 'active' : ''}`}
                      onClick={() => handleTogglePin(announcement.id, announcement.isPinned)}
                    >
                      {announcement.isPinned ? '已置顶' : '置顶'}
                    </button>
                  </td>
                  <td>
                    <button
                      className="handdrawn-btn small delete-btn danger"
                      onClick={() => setDeleteConfirm({ isOpen: true, id: announcement.id })}
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnnouncementManagement;