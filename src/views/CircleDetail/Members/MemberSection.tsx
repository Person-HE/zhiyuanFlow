import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { circleApi } from '../../../api';
import { useAuthStore } from '../../../store/authStore';
import UserHoverCard from '../../../components/common/UserHoverCard/UserHoverCard';
import type { Circle, CircleMemberVO } from '../../../types/circle';
import './Members.css';

interface OutletContext {
  circle: Circle;
}

const MemberSection: React.FC = () => {
  const { circle } = useOutletContext<OutletContext>();
  const { user } = useAuthStore();
  const [members, setMembers] = useState<CircleMemberVO[]>([]);
  const [loading, setLoading] = useState(true);

  const currentUserId = user?.id || 1;

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setLoading(true);
        const result = await circleApi.getMembers(circle.id, { page: 1, size: 100 });
        setMembers(result.data.list || []);
      } catch (err) {
        console.error('获取圈子成员失败:', err);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [circle.id]);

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

  // 格式化加入时间
  const formatJoinTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN');
  };

  if (loading) {
    return (
      <div className="member-section">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="member-section">
      <div className="member-list">
        {members.map((member) => (
          <div key={member.id} className="member-item handdrawn-card">
            {member.userId !== currentUserId ? (
              <UserHoverCard userId={member.userId}>
                <div className="member-avatar clickable">
                  {member.avatar ? (
                    <img src={member.avatar} alt={member.username} />
                  ) : (
                    <div className="member-avatar-placeholder"></div>
                  )}
                </div>
              </UserHoverCard>
            ) : (
              <div className="member-avatar">
                {member.avatar ? (
                  <img src={member.avatar} alt={member.username} />
                ) : (
                  <div className="member-avatar-placeholder"></div>
                )}
              </div>
            )}
            <div className="member-info-row">
              {member.userId !== currentUserId ? (
                <UserHoverCard userId={member.userId}>
                  <span className="member-username clickable">{member.username}</span>
                </UserHoverCard>
              ) : (
                <span className="member-username">{member.username}</span>
              )}
              <span className="member-contribution">贡献度: {member.contribution}</span>
              <span className="member-role">{getRoleText(member.role)}</span>
              <span className="member-join-time">加入时间: {formatJoinTime(member.joinedAt)}</span>
            </div>
            {member.userId !== currentUserId && (
              <button className="handdrawn-btn small">私信</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemberSection;
