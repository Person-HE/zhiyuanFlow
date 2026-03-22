import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { postApi } from '../../../api';
import { mockUsers } from '../../../mock/data';
import { useToast } from '../../../components/common/Toast/Toast';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import type { Circle } from '../../../types/circle';
import type { Post } from '../../../types/post';
import '../Admin.css';

interface OutletContext {
  circle: Circle;
}

const PostManagement: React.FC = () => {
  const navigate = useNavigate();
  const { circle } = useOutletContext<OutletContext>();
  const { success, error: showError } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; postId: string | null }>({
    isOpen: false,
    postId: null,
  });
  const pageSize = 10;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await postApi.getPostsByCircleId(circle.id);
        setPosts(data);
      } catch (err) {
        console.error('获取帖子失败:', err);
        setError('加载帖子失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [circle.id]);

  const getUserInfo = (userId: string) => {
    return mockUsers.find(u => u.id === userId) || { username: '未知用户', avatar: '', tag: '' };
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

  const handleDeletePost = async () => {
    if (!deleteConfirm.postId) return;

    try {
      setIsDeleting(true);
      await postApi.deletePost(deleteConfirm.postId);
      setPosts(prev => prev.filter(p => p.id !== deleteConfirm.postId));
      success('帖子删除成功');
    } catch (err) {
      console.error('删除帖子失败:', err);
      showError('删除失败，请重试');
    } finally {
      setIsDeleting(false);
      setDeleteConfirm({ isOpen: false, postId: null });
    }
  };

  const handlePostClick = (postId: string) => {
    navigate(`/circles/${circle.id}/posts`, { state: { postId } });
  };

  const getFilteredPosts = () => {
    switch (circle.type) {
      case 'emotion':
        return posts.filter(p => p.type === 'anonymous');
      case 'team':
        return posts.filter(p => ['normal', 'help', 'recruit'].includes(p.type));
      case 'business':
      case 'normal':
      default:
        return posts.filter(p => p.type === 'normal');
    }
  };

  const filteredPosts = getFilteredPosts();
  const totalPages = Math.ceil(filteredPosts.length / pageSize);
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  if (loading) {
    return (
      <div className="post-management">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>正在加载帖子...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-management">
        <div className="error-state">
          <div className="error-icon">!</div>
          <p>{error}</p>
          <button className="handdrawn-btn" onClick={() => window.location.reload()}>
            重新加载
          </button>
        </div>
      </div>
    );
  }

  const renderTable = () => {
    switch (circle.type) {
      case 'emotion':
        return (
          <table className="post-table">
            <thead>
              <tr>
                <th>帖子内容</th>
                <th>用户</th>
                <th>抱抱数</th>
                <th>回复数</th>
                <th>发布时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPosts.map((post) => (
                <tr key={post.id}>
                  <td className="post-content-cell">
                    <div
                      className="post-content-text clickable"
                      onClick={() => handlePostClick(post.id)}
                    >
                      {post.content}
                    </div>
                  </td>
                  <td>
                    <span className="anonymous-user">匿名用户</span>
                  </td>
                  <td>{post.hugs || 0}</td>
                  <td>{post.comments?.length || 0}</td>
                  <td>{formatDate(post.createdAt)}</td>
                  <td>
                    <button
                      className="handdrawn-btn small danger"
                      onClick={() => setDeleteConfirm({ isOpen: true, postId: post.id })}
                      disabled={isDeleting}
                    >
                      {isDeleting ? '删除中...' : '删除'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case 'team':
        return (
          <table className="post-table">
            <thead>
              <tr>
                <th>帖子内容</th>
                <th>用户</th>
                <th>回复数/投递数</th>
                <th>帖子类型</th>
                <th>发布时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPosts.map((post) => {
                const user = getUserInfo(post.authorId);
                return (
                  <tr key={post.id}>
                    <td className="post-content-cell">
                      <div
                        className="post-content-text clickable"
                        onClick={() => handlePostClick(post.id)}
                      >
                        {post.content}
                      </div>
                    </td>
                    <td>
                      <UserHoverCard userId={post.authorId}>
                        <span className="table-username">{user.username}</span>
                      </UserHoverCard>
                    </td>
                    <td>{post.comments?.length || 0}</td>
                    <td>{post.type === 'help' ? '求助' : post.type === 'recruit' ? '招募' : '普通'}</td>
                    <td>{formatDate(post.createdAt)}</td>
                    <td>
                      <button
                        className="handdrawn-btn small danger"
                        onClick={() => setDeleteConfirm({ isOpen: true, postId: post.id })}
                        disabled={isDeleting}
                      >
                        {isDeleting ? '删除中...' : '删除'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );

      case 'business':
      case 'normal':
      default:
        return (
          <table className="post-table">
            <thead>
              <tr>
                <th>帖子内容</th>
                <th>用户</th>
                <th>点赞数</th>
                <th>拉踩数</th>
                <th>回复数</th>
                <th>发布时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPosts.map((post) => {
                const user = getUserInfo(post.authorId);
                return (
                  <tr key={post.id}>
                    <td className="post-content-cell">
                      <div
                        className="post-content-text clickable"
                        onClick={() => handlePostClick(post.id)}
                      >
                        {post.content}
                      </div>
                    </td>
                    <td>
                      <UserHoverCard userId={post.authorId}>
                        <span className="table-username">{user.username}</span>
                      </UserHoverCard>
                    </td>
                    <td>{post.likes || 0}</td>
                    <td>{post.dislikes || 0}</td>
                    <td>{post.comments?.length || 0}</td>
                    <td>{formatDate(post.createdAt)}</td>
                    <td>
                      <button
                        className="handdrawn-btn small danger"
                        onClick={() => setDeleteConfirm({ isOpen: true, postId: post.id })}
                        disabled={isDeleting}
                      >
                        {isDeleting ? '删除中...' : '删除'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );
    }
  };

  return (
    <div className="post-management">
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="删除帖子"
        content="确定要删除该帖子吗？此操作无法撤销。"
        confirmText="删除"
        cancelText="取消"
        type="danger"
        onConfirm={handleDeletePost}
        onCancel={() => setDeleteConfirm({ isOpen: false, postId: null })}
      />

      <div className="post-list-header">
        <h3 className="post-list-title">帖子管理</h3>
        <span className="post-count">共 {filteredPosts.length} 条帖子</span>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p>暂无帖子</p>
          <span className="empty-hint">该圈子还没有发布任何帖子</span>
        </div>
      ) : (
        <>
          <div className="post-table-container handdrawn-card">
            {renderTable()}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="handdrawn-btn small"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                上一页
              </button>
              <span className="page-info">{currentPage} / {totalPages}</span>
              <button
                className="handdrawn-btn small"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                下一页
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostManagement;