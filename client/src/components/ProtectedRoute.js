import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// children: 이 컴포넌트가 감싸고 있는 자식 컴포넌트나 JSX
const ProtectedRoute = ({ children }) => {
  // useAuth 훅으로 현재 로그인 상태를 가져옵니다.
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // 만약 로그인한 상태가 아니라면,
  if (!isAuthenticated) {
    // Navigate 컴포넌트를 사용해 /login 경로로 리디렉션합니다.
    // state={{ from: location }} 부분은 로그인 후 원래 가려던 페이지로 다시 돌아오게 하기 위한 옵션입니다.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 로그인한 상태라면, 자식 컴포넌트를 그대로 보여줍니다.
  return children;
};

export default ProtectedRoute;
