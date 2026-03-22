import { createBrowserRouter, Navigate } from 'react-router-dom';
import HomeIndex from '../views/Home/HomeIndex';
import Login from '../views/Auth/Login';
import Register from '../views/Auth/Register';
import CircleSquare from '../views/CircleSquare/CircleSquare';
import CircleCreate from '../views/CircleCreate/CircleCreate';
import CircleDetail from '../views/CircleDetail/CircleDetail';
import PostSection from '../views/CircleDetail/Posts/PostSection';
import ChatSection from '../views/CircleDetail/Chat/ChatSection';
import AnnouncementSection from '../views/CircleDetail/Announcements/AnnouncementSection';
import MemberSection from '../views/CircleDetail/Members/MemberSection';
import ReviewSection from '../views/CircleDetail/Review/ReviewSection';
import DirectMessage from '../views/DirectMessage/DirectMessage';
import Notification from '../views/Notification/Notification';
import Profile from '../views/Profile/Profile';
import ProfileInfo from '../views/Profile/ProfileInfo';
import MyCircles from '../views/Profile/MyCircles';
import AdminDashboard from '../views/Admin/AdminDashboard';
import DataOverview from '../views/Admin/Data/DataOverview';
import PostManagement from '../views/Admin/Posts/PostManagement';
import AnnouncementManagement from '../views/Admin/Announcements/AnnouncementManagement';
import SectionManagement from '../views/Admin/Sections/SectionManagement';
import AuthRoute from '../components/common/AuthRoute/AuthRoute';

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => (
  <AuthRoute>{children}</AuthRoute>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeIndex />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/circles',
    element: <CircleSquare />,
  },
  {
    path: '/circles/create',
    element: <ProtectedRoute><CircleCreate /></ProtectedRoute>,
  },
  {
    path: '/circles/:circleId',
    element: <ProtectedRoute><CircleDetail /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="posts" replace /> },
      { path: 'posts', element: <PostSection /> },
      { path: 'posts/:sectionId', element: <PostSection /> },
      { path: 'chat', element: <ChatSection /> },
      { path: 'chat/:sectionId', element: <ChatSection /> },
      { path: 'announcements', element: <AnnouncementSection /> },
      { path: 'members', element: <MemberSection /> },
      { path: 'review', element: <ReviewSection /> },
    ],
  },
  {
    path: '/messages',
    element: <ProtectedRoute><DirectMessage /></ProtectedRoute>,
  },
  {
    path: '/notifications',
    element: <ProtectedRoute><Notification /></ProtectedRoute>,
  },
  {
    path: '/profile',
    element: <ProtectedRoute><Profile /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="info" replace /> },
      { path: 'info', element: <ProfileInfo /> },
      { path: 'circles', element: <MyCircles /> },
    ],
  },
  {
    path: '/admin/circles/:circleId',
    element: <ProtectedRoute><AdminDashboard /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="data" replace /> },
      { path: 'data', element: <DataOverview /> },
      { path: 'posts', element: <PostManagement /> },
      { path: 'announcements', element: <AnnouncementManagement /> },
      { path: 'sections', element: <SectionManagement /> },
    ],
  },
]);