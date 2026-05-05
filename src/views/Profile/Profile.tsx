import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { userApi, uploadApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import { useAuthStore } from '../../store/authStore';
import type { MyCircleVO } from '../../types/user';
import type { ChangePasswordRequest, ChangeEmailRequest } from '../../types/user';
import './Profile.css';

type TabType = 'info' | 'circles';
type CircleFilter = 'all' | 'created' | 'joined';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('info');
  const [circleFilter, setCircleFilter] = useState<CircleFilter>('all');
  const [myCircles, setMyCircles] = useState<MyCircleVO[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const { success, error } = useToast();
  const { user: authUser, updateUser } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    username: '',
    bio: '',
    tag: '',
  });

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState<ChangePasswordRequest>({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [emailForm, setEmailForm] = useState<ChangeEmailRequest>({
    newEmail: '',
    verifyCode: '',
    password: '',
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isChangingEmail, setIsChangingEmail] = useState(false);

  useEffect(() => {
    const fetchUserData = () => {
      setLoading(true);
      if (authUser) {
        setFormData({
          username: authUser.username,
          bio: authUser.bio || '',
          tag: authUser.tag || '',
        });
      }
      setLoading(false);
    };
    fetchUserData();
  }, [authUser?.id, authUser?.username, authUser?.bio, authUser?.tag]);

  useEffect(() => {
    const fetchData = async () => {
      if (!authUser?.id) return;
      setLoading(true);
      try {
        const result = await userApi.getMyCircles({ role: 'all' });
        setMyCircles(result.list || []);
      } catch (err) {
        console.error('获取圈子失败:', err);
        setMyCircles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [authUser?.id]);

  const filteredCircles = myCircles;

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
        username: authUser?.username || '',
        bio: authUser?.bio || '',
        avatar: uploadResult.url,
      };
      
      await userApi.updateProfile({
        username: authUser?.username || '',
        bio: authUser?.bio || '',
      });
      updateUser({ avatar: uploadResult.url });
      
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
      await userApi.updateProfile({
        username: formData.username,
        bio: formData.bio,
        tag: formData.tag,
      });
      updateUser({
        username: formData.username,
        bio: formData.bio,
        tag: formData.tag,
      });
      success('保存成功');
    } catch (err) {
      console.error('保存失败:', err);
      error('保存失败，请重试');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      error('请填写完整信息');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      error('两次输入的密码不一致');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      error('密码长度不能少于6位');
      return;
    }

    try {
      setIsChangingPassword(true);
      const result = await userApi.changePassword(passwordForm);
      if (result.success) {
        success(result.message);
        setShowPasswordModal(false);
        setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        error(result.message);
      }
    } catch (err) {
      console.error('修改密码失败:', err);
      error('修改密码失败，请重试');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleChangeEmail = async () => {
    if (!emailForm.newEmail || !emailForm.verifyCode || !emailForm.password) {
      error('请填写完整信息');
      return;
    }

    try {
      setIsChangingEmail(true);
      const result = await userApi.changeEmail(emailForm);
      if (result.success) {
        success(result.message);
        setShowEmailModal(false);
        setEmailForm({ newEmail: '', verifyCode: '', password: '' });
      } else {
        error(result.message);
      }
    } catch (err) {
      console.error('修改邮箱失败:', err);
      error('修改邮箱失败，请重试');
    } finally {
      setIsChangingEmail(false);
    }
  };

  return (
    <div className="profile-page">
      <Header />
      <main className="profile-main">
        <div className="profile-container">
          {loading || !authUser ? (
            <div className="loading-state">加载中...</div>
          ) : (
            <>
          {/* 顶部用户信息卡片 */}
          <div className="profile-header-card handdrawn-card">
            <div className="profile-header-avatar">
              <img src={authUser.avatar} alt={authUser.username} />
            </div>
            <div className="profile-header-info">
              <div className="profile-header-top">
                <h2 className="profile-username">{authUser.username}</h2>
                <span className="profile-tag">{authUser.tag}</span>
              </div>
              <p className="profile-bio">{authUser.bio || '暂无个人简介'}</p>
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
                      <img src={authUser.avatar} alt="" className="preview-avatar" />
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
                    <div className="account-info-row">
                      <input 
                        type="text" 
                        className="form-input handdrawn-input" 
                        defaultValue={authUser.email}
                        disabled
                      />
                      <button 
                        className="change-btn"
                        onClick={() => setShowEmailModal(true)}
                      >
                        修改邮箱
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">密码</label>
                    <div className="password-info-row">
                      <input 
                        type="password" 
                        className="form-input handdrawn-input" 
                        value="********"
                        disabled
                      />
                      <button 
                        className="change-btn"
                        onClick={() => setShowPasswordModal(true)}
                      >
                        修改密码
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">标签</label>
                    <input 
                      type="text" 
                      className="form-input handdrawn-input" 
                      value={formData.tag}
                      onChange={(e) => setFormData(prev => ({ ...prev, tag: e.target.value }))}
                      placeholder="给自己添加一个标签"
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
                          key={circle.circleId}
                          to={`/circles/${circle.circleId}`}
                          className="circle-card-item handdrawn-card"
                        >
                          <div className="circle-card-main">
                            <img src={circle.coverImage || ''} alt="" className="circle-card-avatar" />
                            <div className="circle-card-info">
                              <div className="circle-card-title-row">
                                <h4 className="circle-card-name">{circle.circleName}</h4>
                                <button className="join-btn-small">进入</button>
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
                                <span className="type-pill">{circle.circleType}</span>
                              </div>
                            </div>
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

      {/* 修改密码弹窗 */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content handdrawn-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">修改密码</h3>
            <div className="form-group">
              <label className="form-label">旧密码</label>
              <input 
                type="password" 
                className="form-input handdrawn-input" 
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, oldPassword: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">新密码</label>
              <input 
                type="password" 
                className="form-input handdrawn-input" 
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">确认新密码</label>
              <input 
                type="password" 
                className="form-input handdrawn-input" 
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
              />
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowPasswordModal(false)}>取消</button>
              <button 
                className="confirm-btn handdrawn-btn primary"
                onClick={handleChangePassword}
                disabled={isChangingPassword}
              >
                {isChangingPassword ? '修改中...' : '确认修改'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 修改邮箱弹窗 */}
      {showEmailModal && (
        <div className="modal-overlay" onClick={() => setShowEmailModal(false)}>
          <div className="modal-content handdrawn-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">修改邮箱</h3>
            <div className="form-group">
              <label className="form-label">新邮箱</label>
              <input 
                type="email" 
                className="form-input handdrawn-input" 
                value={emailForm.newEmail}
                onChange={(e) => setEmailForm(prev => ({ ...prev, newEmail: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">验证码</label>
              <div className="verify-code-row">
                <input 
                  type="text" 
                  className="form-input handdrawn-input" 
                  value={emailForm.verifyCode}
                  onChange={(e) => setEmailForm(prev => ({ ...prev, verifyCode: e.target.value }))}
                />
                <button className="send-code-btn">发送验证码</button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">当前密码（验证身份）</label>
              <input 
                type="password" 
                className="form-input handdrawn-input" 
                value={emailForm.password}
                onChange={(e) => setEmailForm(prev => ({ ...prev, password: e.target.value }))}
              />
            </div>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowEmailModal(false)}>取消</button>
              <button 
                className="confirm-btn handdrawn-btn primary"
                onClick={handleChangeEmail}
                disabled={isChangingEmail}
              >
                {isChangingEmail ? '修改中...' : '确认修改'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
