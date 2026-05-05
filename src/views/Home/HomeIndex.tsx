import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header/Header';
import { postApi } from '../../api';
import UserHoverCard from '../../components/common/UserHoverCard/UserHoverCard';
import type { Post } from '../../types/post';
import './Home.css';

const HomeIndex: React.FC = () => {
  const navigate = useNavigate();
  const [hotPosts, setHotPosts] = useState<Post[]>([]);
  const [realtimePosts, setRealtimePosts] = useState<Post[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const fetchData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const [hotRes, realtimeRes] = await Promise.all([
        postApi.getHotPosts(),
        postApi.getRealtimePosts(),
      ]);
      // PaginatedResponse 结构是 { list, pagination }，没有 .data 属性
      const hotData = hotRes?.list || [];
      const realtimeData = realtimeRes?.list || [];
      setHotPosts(Array.isArray(hotData) ? hotData : []);
      setRealtimePosts(Array.isArray(realtimeData) ? realtimeData : []);
    } catch (error) {
      console.error('获取数据失败:', error);
      setHotPosts([]);
      setRealtimePosts([]);
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (hotPosts.length <= 1) return;
    const timer = setInterval(() => {
      if (!isPaused) {
        setCurrentSlide((prev) => (prev + 1) % hotPosts.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [hotPosts.length, isPaused]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + hotPosts.length) % hotPosts.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % hotPosts.length);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData(false);
    setTimeout(() => setRefreshing(false), 500);
  };

  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="home-page">
        <Header />
        <main className="home-main">
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        </main>
      </div>
    );
  }

  const currentPost = hotPosts[currentSlide];

  return (
    <div className="home-page">
      <Header />

      <main className="home-main">
        <div className="home-container">
          <div className="home-slogan handdrawn-card">
            <span className="slogan-text">在这里，遇见懂你的人</span>
          </div>
          <section className="hot-posts-section">
            <div className="section-header">
              <h2 className="section-title">热门帖子</h2>
              <div className="slide-indicators">
                {hotPosts.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            </div>
            
            <div className="hot-posts-slider">
              {hotPosts.length > 0 && currentPost ? (
                <div
                  className="slider-content clickable"
                  onClick={() => navigate(`/circles/${currentPost.circleId}/posts`)}
                >
                  <div className="post-preview">
                    <div className="preview-avatar">
                      <UserHoverCard userId={currentPost.authorId || ''}>
                        <img src={currentPost.authorAvatar} alt={currentPost.authorName} />
                      </UserHoverCard>
                    </div>
                    <div className="preview-info">
                      <div className="preview-user">
                        <UserHoverCard userId={currentPost.authorId || ''}>
                          <span className="preview-username">{currentPost.authorName}</span>
                        </UserHoverCard>
                      </div>
                      <p className="preview-text">
                        {truncateText(currentPost.content, 60)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="slider-content empty">
                  <p>暂无热门帖子</p>
                </div>
              )}
              
              {hotPosts.length > 1 && (
                <>
                  <button className="nav-btn prev" onClick={handlePrevSlide} aria-label="上一个">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                    </svg>
                  </button>
                  <button className="nav-btn next" onClick={handleNextSlide} aria-label="下一个">
                    <svg viewBox="0 0 24 24" width="24" height="24">
                      <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                    </svg>
                  </button>
                </>
              )}
            </div>
          </section>

          <section className="realtime-posts-section handdrawn-card">
            <div className="section-header">
              <h2 className="section-title">实时帖子</h2>
              <div className="realtime-actions">
                <button
                  className={`pause-btn ${isPaused ? 'paused' : ''}`}
                  onClick={togglePause}
                  aria-label={isPaused ? '继续滚动' : '暂停滚动'}
                >
                  {isPaused ? (
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M8 5v14l11-7z"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                    </svg>
                  )}
                  <span>{isPaused ? '继续' : '暂停'}</span>
                </button>
                <button
                  className={`refresh-btn ${refreshing ? 'spinning' : ''}`}
                  onClick={handleRefresh}
                  aria-label="刷新"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path fill="currentColor" d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
                  </svg>
                  <span>刷新</span>
                </button>
              </div>
            </div>

            <div className="realtime-scroll-container">
              <div className={`realtime-scroll-track ${isPaused ? 'paused' : ''}`}>
                {[...realtimePosts, ...realtimePosts].map((post, index) => (
                  <div
                    key={`${post.id}-${index}`}
                    className="realtime-post-item clickable"
                    onClick={() => navigate(`/circles/${post.circleId}/posts`)}
                  >
                    {post.content}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default HomeIndex;