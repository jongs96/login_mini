import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext'; // AuthProvider를 임포트합니다.

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* AuthProvider로 App 컴포넌트를 감싸줍니다. */}
    {/* 이제 App 컴포넌트와 그 모든 자식들은 AuthContext의 값들을 사용할 수 있습니다. */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);