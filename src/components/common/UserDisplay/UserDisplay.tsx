import React from 'react';
import UserHoverCard from '../UserHoverCard/UserHoverCard';
import { useAuthStore } from '../../../store/authStore';

interface UserDisplayProps {
  userId: string;
  username: string;
  avatar: string;
  showHoverCard?: boolean;
  className?: string;
  textClassName?: string;
}

const UserDisplay: React.FC<UserDisplayProps> = ({
  userId,
  username,
  avatar,
  showHoverCard = true,
  className = '',
  textClassName = '',
}) => {
  const { user } = useAuthStore();
  const currentUserId = user?.id || '1';

  // 仅对非当前登录用户显示悬浮卡片
  const shouldShowHoverCard = showHoverCard && userId !== currentUserId;

  const content = (
    <>
      <img 
        src={avatar} 
        alt={username}
        className={className}
      />
      <span className={textClassName}>{username}</span>
    </>
  );

  if (shouldShowHoverCard) {
    return (
      <UserHoverCard userId={userId}>
        {content}
      </UserHoverCard>
    );
  }

  return <>{content}</>;
};

export default UserDisplay;
