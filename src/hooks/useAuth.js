import { useAttendanceStore } from '../store/useAttendanceStore';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const useAuth = () => {
  const currentUser = useAttendanceStore((state) => state.currentUser);
  const login = useAttendanceStore((state) => state.login);
  const logout = useAttendanceStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!currentUser && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [currentUser, navigate, location.pathname]);

  return {
    user: currentUser,
    isTeacher: currentUser?.role === 'teacher',
    isStudent: currentUser?.role === 'student',
    login,
    logout
  };
};
