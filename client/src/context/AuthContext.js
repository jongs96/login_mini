import React, { createContext, useState, useContext, useEffect } from 'react';
import apiClient from '../api';

// 1. AuthContext 생성
const AuthContext = createContext(null);

// 2. AuthProvider 컴포넌트 정의
export const AuthProvider = ({ children }) => {
  // 사용자 정보 상태 (초기값: 로컬 스토리지에서 가져오거나, 없으면 null)
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('userInfo');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // 로그인 함수
  const login = async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      // 응답으로 받은 사용자 정보와 토큰을 상태에 저장
      setUser(response.data);
      // 로컬 스토리지에도 저장하여 로그인 상태를 유지
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  // 회원가입 함수
  const register = async (username, email, password) => {
    try {
      const response = await apiClient.post('/auth/register', { username, email, password });
      // 회원가입 성공 시 바로 로그인 처리
      setUser(response.data);
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      console.error('Registration failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  // 로그아웃 함수
  const logout = () => {
    // 상태와 로컬 스토리지를 모두 비움
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  // Context가 제공할 값들
  const value = {
    user,       // 현재 사용자 정보 (토큰 포함)
    isAuthenticated: !!user, // user 객체가 있으면 true, 없으면 false
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. useAuth 커스텀 훅 생성
//    다른 컴포넌트에서 쉽게 AuthContext의 값들을 사용할 수 있게 해줍니다.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
