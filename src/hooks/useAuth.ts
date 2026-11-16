import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();

  const requireAuth = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return false;
    }
    return true;
  };

  const requireGuest = () => {
    if (isAuthenticated) {
      navigate('/');
      return false;
    }
    return true;
  };

  return {
    isAuthenticated,
    user,
    requireAuth,
    requireGuest,
  };
};