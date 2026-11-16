import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { userApi, uploadApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import { mockUsers, mockCircles } from '../../mock/data';
import { useAuthStore } from '../../store/authStore';
import type { Circle } from '../../types/circle';
import type { User } from '../../types/user';
import './Profile.css';

type TabType = 'info' | 'circles';
type CircleFilter = 'all' | 'created' | 'joined';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const [circleFilter, setCircleFilter] = useState<CircleFilter>('all');
  const [myCircles, setMyCircles] = useState<Circle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const { success, error } = useToast();
  const { user: authUser, updateUser } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
    password: '',
  });

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      const userData = await userApi.getUserProfile(authUser?.id);
      setCurrentUser(userData);
      setFormData({
        username: userData.username,
        email: userData.email || '',
        bio: userData.bio || '',
        password: '',
      });
      setLoading(false);
    };
    fetchUserData();
  }, [authUser?.id]);

  useEffect(() => {
    const fetchData = async () => {
      if (!authUser?.id) return;
      setLoading(true);
      const circles = mockCircles.filter(c => 
        c.ownerId === authUser.id || c.memberCount > 0
      );
      setMyCircles(circles);
      setLoading(false);
    };

    fetchData();
  }, [authUser?.id]);

  const filteredCircles = myCircles.filter(circle => {
    if (circleFilter === 'created') return circle.ownerId === authUser?.id;
    if (circleFilter === 'joined') return circle.ownerId !== authUser?.id;
    return true;
  });

  const handleLogout = () => {
    window.location.href = '/';
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      error('请选择图片文件');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      error('图片大小不能超过2MB');
      return;
    }

    try {
      setIsUploadingAvatar(true);
      const uploadResult = await uploadApi.uploadAvatar(file);
      
      const updatedUser = {
        username: currentUser?.username || '',
        bio: currentUser?.bio || '',
        avatar: uploadResult.url,
      };
      
      await userApi.updateUserProfile(updatedUser, authUser?.id);
      updateUser(updatedUser);
      
      if (currentUser) {
        setCurrentUser({ ...currentUser, avatar: uploadResult.url });
      }
      
      success('头像更换成功');
    } catch (err) {
      console.error('上传头像失败:', err);
      error('上传头像失败，请重试');
    } finally {
      setIsUploadingAvatar(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSave = async () => {
    if (!formData.username.trim()) {
      error('用户名不能为空');
      return;
    }

    try {
      setIsSaving(true);
      await userApi.updateUserProfile({
        username: formData.username,
        bio: formData.bio,
        email: formData.email,
        ...(formData.password && { password: formData.password }),
      }, authUser?.id);
      success('保存成功');
      setFormData(prev => ({ ...prev, password: '' }));
    } catch (err) {
      console.error('保存失败:', err);
      error('保存失败，请重试');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <Header />
      <main className="profile-main">
        <div className="profile-container">
          {loading || !currentUser ? (
            <div className="loading-state">加载中...</div>
          ) : (
            <>
          {/* 顶部用户信息卡片 */}
          <div className="profile-header-card handdrawn-card">
            <div className="profile-header-avatar">
              <img src={currentUser.avatar} alt={currentUser.username} />
            </div>
            <div className="profile-header-info">
              <div className="profile-header-top">
                <h2 className="profile-username">{currentUser.username}</h2>
                <span className="profile-tag">{currentUser.tag}</span>
              </div>
              <p className="profile-bio">{currentUser.bio || '暂无个人简介'}</p>
            </div>
          </div>

          {/* 主体内容区 */}
          <div className="profile-body">
            {/* 左侧导航 */}
            <aside className="profile-sidebar">
              <nav className="profile-nav">
                <button 
                  className={`profile-nav-item ${activeTab === 'info' ? 'active' : ''}`}
                  onClick={() => setActiveTab('info')}
                >
                  个人信息
                </button>
                <button 
                  className={`profile-nav-item ${activeTab === 'circles' ? 'active' : ''}`}
                  onClick={() => setActiveTab('circles')}
                >
                  我的圈子
                </button>
              </nav>
              
              <button className="logout-btn" onClick={handleLogout}>
                登出
              </button>
            </aside>

            {/* 右侧内容 */}
            <div className="profile-content">
              {activeTab === 'info' && (
                <div className="profile-info-section handdrawn-card">
                  <div className="form-group">
                    <label className="form-label">头像</label>
                    <div className="avatar-upload">
                      <img src={currentUser.avatar} alt="" className="preview-avatar" />
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        style={{ display: 'none' }}
                      />
                      <button 
                        className="upload-btn"
                        onClick={handleAvatarClick}
                        disabled={isUploadingAvatar}
                      >
                        {isUploadingAvatar ? '上传中...' : '更换头像'}
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">用户名（昵称）</label>
                    <input 
                      type="text" 
                      className="form-input handdrawn-input" 
                      value={formData.username}
                      onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">账号</label>
                    <input 
                      type="text" 
                      className="form-input handdrawn-input" 
                      defaultValue={currentUser.email}
                      disabled
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">密码</label>
                    <input 
                      type="password" 
                      className="form-input handdrawn-input" 
                      placeholder="留空则不修改"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">邮箱</label>
                    <input 
                      type="email" 
                      className="form-input handdrawn-input" 
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">个人简介</label>
                    <textarea 
                      className="form-textarea handdrawn-input" 
                      rows={4}
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    />
                  </div>

                  <div className="form-actions">
                    <button 
                      className="save-btn handdrawn-btn primary"
                      onClick={handleSave}
                      disabled={isSaving}
                    >
                      {isSaving ? '保存中...' : '保存'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'circles' && (
                <div className="profile-circles-section">
                  {/* 筛选标签 */}
                  <div className="circles-filter handdrawn-card">
                    <button 
                      className={`filter-tab ${circleFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setCircleFilter('all')}
                    >
                      全部
                    </button>
                    <button 
                      className={`filter-tab ${circleFilter === 'created' ? 'active' : ''}`}
                      onClick={() => setCircleFilter('created')}
                    >
                      我创建的
                    </button>
                    <button 
                      className={`filter-tab ${circleFilter === 'joined' ? 'active' : ''}`}
                      onClick={() => setCircleFilter('joined')}
                    >
                      我参与的
                    </button>
                  </div>

                  {/* 圈子列表 */}
                  <div className="circles-list">
                    {loading ? (
                      <div className="loading-state">加载中...</div>
                    ) : filteredCircles.length > 0 ? (
                      filteredCircles.map(circle => (
                        <Link 
                          key={circle.id} 
                          to={circle.ownerId === authUser?.id ? `/admin/circles/${circle.id}/data` : `/circles/${circle.id}`}
                          className="circle-card-item handdrawn-card"
                        >
                          <div className="circle-card-main">
                            <img src={circle.avatar} alt="" className="circle-card-avatar" />
                            <div className="circle-card-info">
                              <div className="circle-card-title-row">
                                <h4 className="circle-card-name">{circle.name}</h4>
                                {circle.ownerId !== authUser?.id && (
                                  <button className="join-btn-small">进入</button>
                                )}
                              </div>
                              <div className="circle-card-stats">
                                <span className="stat-item">
                                  <span className="stat-label">成员数</span>
                                  <span className="stat-value">{circle.memberCount}</span>
                                </span>
                                <span className="stat-item">
                                  <span className="stat-label">帖子数</span>
                                  <span className="stat-value">{circle.postCount}</span>
                                </span>
                              </div>
                              <div className="circle-card-tags">
                                {circle.tags.slice(0, 2).map((tag, i) => (
                                  <span key={i} className="tag-pill">{tag}</span>
                                ))}
                                <span className="type-pill">{circle.type}</span>
                              </div>
                            </div>
                          </div>
                          <div className="circle-card-desc">
                            <p>{circle.description}</p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="empty-state handdrawn-card">
                        <p>暂无圈子</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
