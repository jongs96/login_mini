import React from 'react';
import { Link } from 'react-router-dom';

// 게시글 목록에 표시될 단일 게시글 아이템 컴포넌트
const PostItem = ({ post }) => {
  return (
    // Link 컴포넌트로 전체를 감싸서 클릭 시 해당 게시글의 상세 페이지로 이동하도록 합니다.
    <Link 
      to={`/posts/${post._id}`}
      className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <h2 className="text-2xl font-bold mb-2 text-blue-600 truncate">{post.title}</h2>
      <p className="text-gray-700 mb-4 truncate">{post.body}</p>
      <div className="text-sm text-gray-500 flex justify-between items-center">
        <span>
          작성자: <span className="font-semibold">{post.author.username}</span>
        </span>
        <span>
          {/* 날짜 형식을 보기 좋게 바꿉니다. */}
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
};

export default PostItem;
