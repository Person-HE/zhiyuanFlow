import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useToast } from '../../components/common/Toast/Toast';
import { uploadApi, userApi } from '../../api';
import Avatar from '../../components/common/Avatar/Avatar';
import type { UpdateUserProfileRequest } from '../../types/user';
import './Profile.css';

const ProfileInfo: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  const { success, error } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    tag: user?.tag || '',
    bio: user?.bio || '',
    email: user?.email || '',
  });

  const handleAvatarClick = () => {
    console.log('点击更换头像按钮');
    console.log('fileInputRef.current:', fileInputRef.current);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    } else {
      console.error('fileInputRef.current is null');
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('handleAvatarChange 被调用');
    const file = e.target.files?.[0];
    if (!file) return;

    console.log('选择的文件:', file.name, file.type, file.size);
    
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
      
      const reader = new FileReader();
      reader.onload = async (event) => {
        const previewUrl = event.target?.result as string;
        setAvatarPreview(previewUrl);
        setAvatarFile(file);
        
        try {
          console.log('开始上传头像到服务器...');
          const uploadResult = await uploadApi.uploadAvatar(file);
          console.log('上传成功，返回URL:', uploadResult.url);
          
          const updatedUser = {
            username: user?.username || '',
            tag: user?.tag || '',
            bio: user?.bio || '',
          };

          await userApi.updateProfile(updatedUser);
          updateUser({
            ...updatedUser,
            avatar: uploadResult.url,
          });
          setAvatarPreview(null);
          setAvatarFile(null);
          success('头像更换成功');
        } catch (uploadErr) {
          console.error('上传头像失败:', uploadErr);
          error('上传头像失败，请重试');
          setAvatarPreview(null);
          setAvatarFile(null);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('处理头像失败:', err);
      error('处理头像失败');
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
    if (formData.username.length < 2 || formData.username.length > 20) {
      error('用户名长度应在2-20个字符之间');
      return;
    }

    try {
      setIsSaving(true);
      let avatarUrl = user?.avatar;

      if (avatarFile) {
        setIsUploadingAvatar(true);
        try {
          const uploadResult = await uploadApi.uploadAvatar(avatarFile);
          avatarUrl = uploadResult.url;
        } catch (uploadErr) {
          console.error('上传头像失败:', uploadErr);
          error('上传头像失败，请重试');
          return;
        } finally {
          setIsUploadingAvatar(false);
        }
      }

      const updatedUser: UpdateUserProfileRequest = {
        username: formData.username,
        tag: formData.tag,
        bio: formData.bio,
      };

      await userApi.updateProfile(updatedUser);
      updateUser({
        ...updatedUser,
        avatar: avatarUrl,
      });
      setIsEditing(false);
      setAvatarPreview(null);
      setAvatarFile(null);
      success('保存成功');
    } catch (err) {
      console.error('保存失败:', err);
      error('保存失败，请重试');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setAvatarPreview(null);
    setAvatarFile(null);
    setFormData({
      username: user?.username || '',
      tag: user?.tag || '',
      bio: user?.bio || '',
      email: user?.email || '',
    });
  };

  return (
    <div className="profile-info-section">
      <div className="section-header">
        <h2 className="section-title">个人信息</h2>
        {!isEditing ? (
          <button className="handdrawn-btn" onClick={() => setIsEditing(true)}>
            编辑
          </button>
        ) : (
          <div className="edit-actions">
            <button className="handdrawn-btn" onClick={handleCancel} disabled={isSaving}>
              取消
            </button>
            <button
              className="handdrawn-btn primary"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? '保存中...' : '保存'}
            </button>
          </div>
        )}
      </div>

      <div className="profile-info-card handdrawn-card">
        <div className="avatar-section">
          <div className="avatar-preview-container">
            <Avatar
              src={avatarPreview || user?.avatar || ''}
              alt={user?.username || ''}
              size="large"
            />
            <div className="avatar-overlay" onClick={handleAvatarClick}>
              <span>{isUploadingAvatar ? '上传中...' : '更换'}</span>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            style={{ display: 'none' }}
          />
          <button
            className="handdrawn-btn change-avatar-btn"
            type="button"
            onClick={handleAvatarClick}
            disabled={isUploadingAvatar}
          >
            {isUploadingAvatar ? '上传中...' : '更换头像'}
          </button>
        </div>

        <div className="info-form">
          <div className="form-group">
            <label className="form-label">用户名</label>
            {isEditing ? (
              <>
                <input
                  type="text"
                  className="handdrawn-input"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  maxLength={20}
                  placeholder="2-20个字符"
                />
                <span className="char-counter">{formData.username.length}/20</span>
              </>
            ) : (
              <p className="form-value">{user?.username}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">标签</label>
            {isEditing ? (
              <input
                type="text"
                className="handdrawn-input"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                placeholder="选择一个标签"
              />
            ) : (
              <p className="form-value">{user?.tag || '未设置'}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">自我介绍</label>
            {isEditing ? (
              <textarea
                className="handdrawn-input"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={4}
                maxLength={200}
                placeholder="介绍一下自己（最多200字）"
              />
            ) : (
              <p className="form-value">{user?.bio || '未填写'}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">邮箱</label>
            <p className="form-value">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
