import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute'; // ProtectedRoute 임포트

// 페이지 컴포넌트들을 임포트합니다.
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PostDetailPage from './pages/PostDetailPage';
import NewPostPage from './pages/NewPostPage'; // 새 글 작성 페이지 임포트
import EditPostPage from './pages/EditPostPage'; // 방금 만든 글 수정 페이지 임포트

function App() {
  return (
    <Router>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <main className="container mx-auto p-6">
          <Routes>
            {/* 공개 라우트 */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/posts/:id" element={<PostDetailPage />} />

            {/* 보호된 라우트 */}
            <Route 
              path="/new-post" 
              element={
                <ProtectedRoute>
                  <NewPostPage />
                </ProtectedRoute>
              }
            />
            {/* 글 수정을 위한 새로운 보호된 라우트 추가 */}
            <Route 
              path="/edit-post/:id" 
              element={ 
                <ProtectedRoute>
                  <EditPostPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
