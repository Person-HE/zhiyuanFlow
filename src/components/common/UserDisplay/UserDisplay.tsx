import React from 'react';
import UserHoverCard from '../UserHoverCard/UserHoverCard';
import { useAuthStore } from '../../../store/authStore';

interface UserDisplayProps {
  userId: number;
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
  const currentUserId = user?.id || 0;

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
