import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { circleApi } from '../../api';
import { useToast } from '../../components/common/Toast/Toast';
import { CircleTypeMap } from '../../utils/typeMapper';
import type { Circle } from '../../types/circle';
import './CircleSquare.css';

const CircleSquare: React.FC = () => {
  const { success, error } = useToast();
  const [circles, setCircles] = useState<Circle[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'members' | 'posts'>('members');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortLoading, setSortLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isJoining, setIsJoining] = useState<string | null>(null);

  useEffect(() => {
    const fetchCircles = async () => {
      try {
        setLoading(true);
        const data = await circleApi.getCircleList(selectedType ? { type: CircleTypeMap.toBackend(selectedType) } : undefined);
        setCircles(data);
      } catch (err) {
        console.error('获取圈子列表失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCircles();
  }, [selectedType]);

  const sortedCircles = [...circles].sort((a, b) => {
    if (sortBy === 'members') {
      return b.memberCount - a.memberCount;
    } else {
      return b.postCount - a.postCount;
    }
  });

  const filteredCircles = searchKeyword
    ? sortedCircles.filter(c =>
        c.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        c.description.toLowerCase().includes(searchKeyword.toLowerCase())
      )
    : sortedCircles;

  const circleTypes = [
    { key: null, label: '全部', icon: 'all' },
    { key: 'emotion', label: '情绪发泄地', icon: 'emotion' },
    { key: 'team', label: '组队找搭子', icon: 'team' },
    { key: 'normal', label: '大佬', icon: 'normal' },
    { key: 'interest', label: '兴趣', icon: 'interest' },
    { key: 'business', label: '赚钱', icon: 'business' },
  ];

  const getCircleTypeText = (type: string) => {
    const typeMap: Record<string, string> = {
      normal: '普通圈子',
      emotion: '情感圈子',
      team: '组队圈子',
      business: '商业圈子',
    };
    return typeMap[type] || '普通圈子';
  };

  const sortOptions = [
    { key: 'members', label: '成员数' },
    { key: 'posts', label: '帖子数' },
  ];

  const handleSortChange = (key: 'members' | 'posts') => {
    setSortLoading(true);
    setSortBy(key);
    setShowSortDropdown(false);
    setTimeout(() => {
      setSortLoading(false);
    }, 300);
  };

  const handleJoinCircle = async (e: React.MouseEvent, circleId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (isJoining) return;

    try {
      setIsJoining(circleId);
      await circleApi.joinCircle(circleId);
      const data = await circleApi.getCircleList(selectedType ? { type: CircleTypeMap.toBackend(selectedType) } : undefined);
      setCircles(data);
      success('加入圈子成功');
    } catch (err) {
      console.error('加入圈子失败:', err);
      error('加入失败，请重试');
    } finally {
      setIsJoining(null);
    }
  };

  if (loading) {
    return (
      <div className="circle-square-page">
        <Header />
        <main className="circle-square-main">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="circle-square-page">
      <Header />

      <main className="circle-square-main">
        <div className="square-container">
          <div className="slogan-section">
            <span className="slogan-text">发现精彩圈子，连接志同道合的伙伴</span>
          </div>

          <div className="filter-section">
            <div className="filter-tabs">
              {circleTypes.map((type) => (
                <button
                  key={type.key || 'all'}
                  className={`filter-tab ${selectedType === type.key ? 'active' : ''}`}
                  onClick={() => setSelectedType(type.key as string | null)}
                >
                  <span className={`tab-icon ${type.icon}`}></span>
                  <span className="tab-label">{type.label}</span>
                </button>
              ))}
            </div>
            <div className="sort-control">
              <input
                type="text"
                className="search-input handdrawn-input"
                placeholder="搜索圈子..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
              <div className="sort-dropdown">
                <button
                  className="sort-dropdown-btn"
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                >
                  <span>{sortOptions.find(o => o.key === sortBy)?.label}</span>
                  <span className={`dropdown-arrow ${showSortDropdown ? 'open' : ''}`}>▼</span>
                </button>
                {showSortDropdown && (
                  <div className="sort-dropdown-menu">
                    {sortOptions.map((option) => (
                      <button
                        key={option.key}
                        className={`sort-option ${sortBy === option.key ? 'active' : ''}`}
                        onClick={() => handleSortChange(option.key as 'members' | 'posts')}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {sortLoading && (
            <div className="sort-loading">
              <div className="mini-spinner"></div>
              <span>排序中...</span>
            </div>
          )}

          <div className={`circles-grid ${sortLoading ? 'opacity-50' : ''}`}>
            {filteredCircles.length > 0 ? (
              filteredCircles.map((circle, index) => (
                <Link
                  to={`/circles/${circle.id}`}
                  key={circle.id}
                  className="circle-card handdrawn-card"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="card-main">
                    <div className="card-avatar">
                      <img src={circle.avatar} alt={circle.name} />
                    </div>
                    <div className="card-info">
                      <div className="card-title-row">
                        <h3 className="card-title">{circle.name}</h3>
                        <button
                          className="join-btn"
                          onClick={(e) => handleJoinCircle(e, circle.id)}
                          disabled={isJoining === circle.id}
                        >
                          {isJoining === circle.id ? '加入中...' : '加入'}
                        </button>
                      </div>
                      <div className="card-stats-row">
                        <div className="stat-item">
                          <span className="stat-label">成员数</span>
                          <span className="stat-value">{circle.memberCount}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">帖子数</span>
                          <span className="stat-value">{circle.postCount}</span>
                        </div>
                      </div>
                      <div className="card-tags-row">
                        <span className="tag-pill">{circle.tags[0] || '兴趣'}</span>
                        <span className="type-pill">{getCircleTypeText(circle.type)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-desc">
                    <p>{circle.description}</p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="empty-search-result">
                <div className="empty-icon">🔍</div>
                <p>未找到相关圈子</p>
                <span>换个关键词试试吧</span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CircleSquare;