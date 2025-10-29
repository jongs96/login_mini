import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  // useAuth 훅으로 사용자 정보와 로그아웃 함수를 가져옵니다.
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // 로그아웃 후 로그인 페이지로 이동
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Coding-QnA
        </Link>

        <nav>
          <ul className="flex space-x-4 items-center">
            <li>
              <Link to="/" className="text-gray-600 hover:text-blue-600">홈</Link>
            </li>
            {/* user 객체가 있으면(로그인 상태) */}
            {user ? (
              <>
                <li className="text-gray-700">
                  <span className="font-semibold">{user.user.username}</span>님 환영합니다!
                </li>
                <li>
                  {/* 나중에 만들 새 글 작성 페이지로 링크 */}
                  <Link to="/new-post" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    새 질문
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                  >
                    로그아웃
                  </button>
                </li>
              </>
            ) : (
              /* user 객체가 없으면(로그아웃 상태) */
              <>
                <li>
                  <Link to="/login" className="text-gray-600 hover:text-blue-600">로그인</Link>
                </li>
                <li>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    회원가입
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;