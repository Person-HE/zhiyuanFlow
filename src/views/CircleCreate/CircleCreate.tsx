import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { circleApi, adminApi } from '../../api';
import type { CircleType } from '../../types/circle';
import './CircleCreate.css';

const CircleCreate: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [circleName, setCircleName] = useState('');
  const [circleType, setCircleType] = useState<CircleType | ''>('');
  const [circleDesc, setCircleDesc] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [postSections, setPostSections] = useState<{ name: string; type: string }[]>([{ name: '', type: 'normal' }]);
  const [chatSections, setChatSections] = useState<{ name: string; type: string }[]>([{ name: '', type: 'public' }]);
  const [loading, setLoading] = useState(false);

  const circleTypes: { key: CircleType; label: string; desc: string }[] = [
    { key: 'normal', label: '普通', desc: '适合一般性话题讨论和交流' },
    { key: 'emotion', label: '情绪发泄地', desc: '匿名倾诉，情感宣泄的温暖空间' },
    { key: 'team', label: '组队找搭子', desc: '寻找伙伴，一起组队学习和进步' },
    { key: 'business', label: '赚钱', desc: '商业知识分享，创业交流社区' },
  ];

  // 根据圈子类型获取可用的帖子分区类型
  const getPostSectionTypes = () => {
    switch (circleType) {
      case 'emotion':
        return [{ value: 'anonymous', label: '匿名帖' }];
      case 'team':
        return [
          { value: 'help', label: '求助帖' },
          { value: 'recruit', label: '招募帖' },
          { value: 'normal', label: '普通帖' },
        ];
      case 'normal':
      case 'business':
      default:
        return [{ value: 'normal', label: '普通帖' }];
    }
  };

  // 根据圈子类型获取可用的聊天分区类型
  const getChatSectionTypes = () => {
    switch (circleType) {
      case 'emotion':
        return [
          { value: 'public', label: '公开区' },
          { value: 'temp', label: '临时区' },
          { value: 'anonymous', label: '匿名区' },
        ];
      case 'business':
        return [
          { value: 'exclusive', label: '圈主独占' },
          { value: 'public', label: '公开区' },
        ];
      case 'normal':
      case 'team':
      default:
        return [{ value: 'public', label: '公开区' }];
    }
  };

  // 可选标签（五个预设选项）
  const availableTags = ['情绪发泄地', '组队找搭子', '大佬', '兴趣', '赚钱'];

  const handleNext = () => {
    if (step === 1) {
      if (!circleName.trim()) {
        alert('请输入圈子名称');
        return;
      }
      if (circleName.length > 100) {
        alert('圈子名称不能超过100个字符');
        return;
      }
    }

    if (step === 2 && !circleType) {
      alert('请选择圈子类型');
      return;
    }

    if (step < 3) {
      setStep(step + 1);
    } else {
      handleCreate();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleCreate = async () => {
    try {
      setLoading(true);

      const circleData = {
        name: circleName,
        description: circleDesc,
        type: circleType as CircleType,
        coverImage: undefined as string | undefined,
        tags: selectedTag ? [selectedTag] : undefined,
      };

      const newCircle = await circleApi.createCircle(circleData);
      const createdSectionIds: number[] = [];

      try {
        for (const section of postSections) {
          if (section.name.trim()) {
            const created = await adminApi.createSection({ circleId: newCircle.id, name: section.name, type: 'post' });
            createdSectionIds.push(created.id);
          }
        }

        for (const section of chatSections) {
          if (section.name.trim()) {
            const created = await adminApi.createSection({ circleId: newCircle.id, name: section.name, type: 'chat' });
            createdSectionIds.push(created.id);
          }
        }
      } catch (sectionError) {
        console.error('创建分区失败，开始回滚:', sectionError);
        await circleApi.deleteCircle(newCircle.id);
        throw new Error('分区创建失败，圈子已回滚');
      }

      alert('圈子创建成功！');
      navigate(`/circles/${newCircle.id}`);
    } catch (error) {
      console.error('创建圈子失败:', error);
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('创建圈子失败，请重试');
      }
    } finally {
      setLoading(false);
    }
  };

  const addPostSection = () => {
    setPostSections([...postSections, { name: '', type: 'normal' }]);
  };

  const removePostSection = (index: number) => {
    if (postSections.length > 1) {
      setPostSections(postSections.filter((_, i) => i !== index));
    }
  };

  const updatePostSection = (index: number, field: string, value: string) => {
    const updated = [...postSections];
    updated[index] = { ...updated[index], [field]: value };
    setPostSections(updated);
  };

  const addChatSection = () => {
    setChatSections([...chatSections, { name: '', type: 'public' }]);
  };

  const removeChatSection = (index: number) => {
    if (chatSections.length > 1) {
      setChatSections(chatSections.filter((_, i) => i !== index));
    }
  };

  const updateChatSection = (index: number, field: string, value: string) => {
    const updated = [...chatSections];
    updated[index] = { ...updated[index], [field]: value };
    setChatSections(updated);
  };

  const getSelectedTypeDesc = () => {
    return circleTypes.find(t => t.key === circleType)?.desc || '';
  };

  return (
    <div className="circle-create-page">
      <Header />

      <main className="circle-create-main">
        <div className="create-container">
          {/* 步骤指示器 */}
          <div className="create-steps handdrawn-card">
            <div className={`step-item ${step >= 1 ? 'active' : ''}`}>
              <span className="step-num">1</span>
              <span className="step-label">基本信息</span>
            </div>
            <div className={`step-item ${step >= 2 ? 'active' : ''}`}>
              <span className="step-num">2</span>
              <span className="step-label">选择类型</span>
            </div>
            <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
              <span className="step-num">3</span>
              <span className="step-label">配置分区</span>
            </div>
          </div>

          {/* 创建表单 */}
          <div className="create-form handdrawn-card">
            {step === 1 && (
              <div className="form-step">
                <h2 className="step-title">基本信息</h2>
                <div className="form-group">
                  <label className="form-label">
                    圈子名称
                    <span className="char-hint">({circleName.length}/100)</span>
                  </label>
                  <input
                    type="text"
                    className="handdrawn-input"
                    value={circleName}
                    onChange={(e) => setCircleName(e.target.value)}
                    placeholder="请输入圈子名称（最多100字）"
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">圈子简介</label>
                  <textarea
                    className="handdrawn-input textarea"
                    value={circleDesc}
                    onChange={(e) => setCircleDesc(e.target.value)}
                    placeholder="请输入圈子简介"
                    rows={4}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">圈子标签</label>
                  <div className="tags-selector">
                    {availableTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className={`tag-option ${selectedTag === tag ? 'selected' : ''}`}
                        onClick={() => setSelectedTag(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  {selectedTag && (
                    <div className="selected-tags">
                      已选择: {selectedTag}
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <h2 className="step-title">选择圈子类型</h2>
                <div className="type-grid">
                  {circleTypes.map((type) => (
                    <div
                      key={type.key}
                      className={`type-card ${circleType === type.key ? 'selected' : ''}`}
                      onClick={() => setCircleType(type.key)}
                    >
                      <span className="type-label">{type.label}</span>
                      <span className="type-desc">{type.desc}</span>
                    </div>
                  ))}
                </div>
                {circleType && (
                  <div className="selected-type-info">
                    <p>已选择：<strong>{circleTypes.find(t => t.key === circleType)?.label}</strong></p>
                    <p className="type-desc-text">{getSelectedTypeDesc()}</p>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <h2 className="step-title">配置分区</h2>
                <div className="section-config">
                  <div className="section-type-group">
                    <h3 className="subsection-title">帖子分区</h3>
                    <div className="section-list">
                      {postSections.map((section, index) => (
                        <div key={index} className="section-row-config">
                          <input
                            type="text"
                            className="section-input"
                            placeholder="分区名称"
                            value={section.name}
                            onChange={(e) => updatePostSection(index, 'name', e.target.value)}
                          />
                          <select
                            className="section-select"
                            value={section.type}
                            onChange={(e) => updatePostSection(index, 'type', e.target.value)}
                          >
                            {getPostSectionTypes().map(type => (
                              <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                          </select>
                          <button 
                            className="section-action-btn"
                            onClick={() => removePostSection(index)}
                            disabled={postSections.length <= 1}
                          >
                            −
                          </button>
                        </div>
                      ))}
                      <button className="add-section-btn" onClick={addPostSection}>
                        + 添加帖子分区
                      </button>
                    </div>
                  </div>
                  <div className="section-type-group">
                    <h3 className="subsection-title">聊天分区</h3>
                    <div className="section-list">
                      {chatSections.map((section, index) => (
                        <div key={index} className="section-row-config">
                          <input
                            type="text"
                            className="section-input"
                            placeholder="分区名称"
                            value={section.name}
                            onChange={(e) => updateChatSection(index, 'name', e.target.value)}
                          />
                          <select
                            className="section-select"
                            value={section.type}
                            onChange={(e) => updateChatSection(index, 'type', e.target.value)}
                          >
                            {getChatSectionTypes().map(type => (
                              <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                          </select>
                          <button 
                            className="section-action-btn"
                            onClick={() => removeChatSection(index)}
                            disabled={chatSections.length <= 1}
                          >
                            −
                          </button>
                        </div>
                      ))}
                      <button className="add-section-btn" onClick={addChatSection}>
                        + 添加聊天分区
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 操作按钮 */}
            <div className="form-actions">
              {step > 1 && (
                <button className="handdrawn-btn" onClick={handleBack} disabled={loading}>
                  上一步
                </button>
              )}
              <button 
                className="handdrawn-btn primary" 
                onClick={handleNext}
                disabled={loading}
              >
                {loading ? '创建中...' : step === 3 ? '完成创建' : '下一步'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CircleCreate;
