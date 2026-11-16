import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { adminApi } from '../../../api';
import { mockMembers, mockUsers } from '../../../mock/data';
import ConfirmDialog from '../../../components/common/ConfirmDialog/ConfirmDialog';
import type { Circle } from '../../../types/circle';
import type { CircleStats } from '../../../types/circle';
import '../Admin.css';

interface OutletContext {
  circle: Circle;
}

interface MemberWithInfo {
  id?: string;
  userId: string;
  username: string;
  avatar: string;
  contribution: number;
  role: string;
  joinedAt: string;
}

const DataOverview: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const [stats, setStats] = useState<CircleStats | null>(null);
  const [members, setMembers] = useState<MemberWithInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [removeMemberConfirm, setRemoveMemberConfirm] = useState<{ isOpen: boolean; memberId: string | null }>({
    isOpen: false,
    memberId: null,
  });
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsData, membersData] = await Promise.all([
          adminApi.getCircleStats(circle.id),
          adminApi.getMemberList(circle.id),
        ]);
        setStats(statsData);
        
        // 关联用户信息
        const membersWithInfo = membersData.map(member => {
          const user = mockUsers.find(u => u.id === member.userId);
          return {
            ...member,
            username: user?.username || '未知用户',
            avatar: user?.avatar || '',
          };
        });
        setMembers(membersWithInfo);
      } catch (error) {
        console.error('获取数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [circle.id]);

  const handleRemoveMember = async () => {
    if (!removeMemberConfirm.memberId) return;
    
    try {
      setIsRemoving(true);
      const member = members.find(m => m.id === removeMemberConfirm.memberId);
      if (member) {
        await adminApi.removeMember(member.id || '');
        setMembers(prev => prev.filter(m => m.id !== removeMemberConfirm.memberId));
      }
    } catch (error) {
      console.error('移除成员失败:', error);
    } finally {
      setIsRemoving(false);
      setRemoveMemberConfirm({ isOpen: false, memberId: null });
    }
  };

  const showRemoveConfirm = (memberId: string) => {
    setRemoveMemberConfirm({ isOpen: true, memberId });
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };

  // 获取角色显示文本
  const getRoleText = (role: string) => {
    const roleMap: Record<string, string> = {
      owner: '圈主',
      admin: '管理员',
      vip: 'VIP学员',
      member: '普通成员',
    };
    return roleMap[role] || '普通成员';
  };

  if (loading) {
    return (
      <div className="data-overview">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="data-overview">
      <ConfirmDialog
        isOpen={removeMemberConfirm.isOpen}
        title="移除成员"
        content="确定要移除该成员吗？移除后该用户将不再接收该圈子的相关通知和动态。"
        confirmText="确认移除"
        cancelText="取消"
        type="danger"
        onConfirm={handleRemoveMember}
        onCancel={() => setRemoveMemberConfirm({ isOpen: false, memberId: null })}
      />
      {/* 总览数据 */}
      <div className="overview-section">
        <div className="overview-label">总览数据</div>
        <div className="overview-content">
          <div className="overview-stats">
            <div className="stat-row">
              <span className="stat-label">总成员数</span>
              <span className="stat-value">{stats?.memberCount || 0}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">总帖子数</span>
              <span className="stat-value">{stats?.postCount || 0}</span>
            </div>
          </div>
          <div className="chart-container">
            {stats && stats.weeklyViews ? (
              <div className="stats-chart">
                <div className="chart-title">近7天浏览量趋势</div>
                <div className="chart-line-container">
                  <svg viewBox="0 0 600 200" className="chart-svg">
                    {/* 网格线 */}
                    {[0, 1, 2, 3, 4].map(i => (
                      <line
                        key={i}
                        x1="0"
                        y1={i * 50}
                        x2="600"
                        y2={i * 50}
                        stroke="#e0e0e0"
                        strokeDasharray="4"
                      />
                    ))}

                    {/* 折线 */}
                    {stats.weeklyViews.length > 1 && (
                      <polyline
                        fill="none"
                        stroke="var(--color-primary)"
                        strokeWidth="3"
                        points={stats.weeklyViews.map((day, index) => {
                          const maxCount = Math.max(...stats.weeklyViews.map(d => d.count));
                          const x = (index / (stats.weeklyViews.length - 1)) * 560 + 20;
                          const y = 180 - (day.count / (maxCount || 1)) * 160;
                          return `${x},${y}`;
                        }).join(' ')}
                      />
                    )}

                    {/* 数据点 */}
                    {stats.weeklyViews.map((day, index) => {
                      const maxCount = Math.max(...stats.weeklyViews.map(d => d.count));
                      const x = (index / (stats.weeklyViews.length - 1)) * 560 + 20;
                      const y = 180 - (day.count / (maxCount || 1)) * 160;
                      return (
                        <g key={index}>
                          <circle cx={x} cy={y} r="6" fill="var(--color-primary)" stroke="white" strokeWidth="2" />
                          <text x={x} y={y - 15} textAnchor="middle" fontSize="12" fill="var(--color-text)">
                            {day.count}
                          </text>
                          <text x={x} y={195} textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">
                            {day.date.slice(5)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            ) : (
              <div className="no-data">暂无数据</div>
            )}
          </div>
        </div>

      </div>

      {/* 成员管理 */}
      <div className="members-section">
        <div className="members-label">成员管理</div>
        <div className="members-list">
          {members.map((member) => (
            <div key={member.id} className="member-row handdrawn-card">
              {member.avatar ? (
                <img 
                  src={member.avatar} 
                  alt={member.username}
                  className="member-avatar-small"
                />
              ) : (
                <div className="member-avatar-placeholder-small"></div>
              )}
              <div className="member-info">
                <span className="member-name">{member.username}</span>
                <span className="member-contribution">贡献度: {member.contribution}</span>
                <span className="member-role">{getRoleText(member.role)}</span>
                <span className="member-joined">加入时间: {formatDate(member.joinedAt)}</span>
              </div>
              {member.role !== 'owner' && (
                <button 
                  className="handdrawn-btn small danger"
                  onClick={() => member.id && showRemoveConfirm(member.id)}
                  disabled={isRemoving}
                >
                  {isRemoving ? '移除中...' : '踢出'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataOverview;
