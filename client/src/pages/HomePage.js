import React, { useState, useEffect } from 'react';
import { getAllPosts } from '../api/posts';
import PostItem from '../components/PostItem';

const HomePage = () => {
  // 게시글 목록, 로딩 상태, 에러 상태를 관리합니다.
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 컴포넌트가 처음 렌더링될 때 한 번만 실행됩니다.
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // API를 호출하여 모든 게시글 데이터를 가져옵니다.
        const data = await getAllPosts();
        // 백엔드에서 받은 데이터 구조에 맞게 posts 배열을 상태에 저장합니다.
        setPosts(data.posts);
      } catch (err) {
        setError('게시글을 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []); // 의존성 배열이 비어있으므로, 마운트 시에만 실행됩니다.

  // 로딩 중일 때 보여줄 UI
  if (loading) {
    return <div className="text-center mt-10">로딩 중...</div>;
  }

  // 에러 발생 시 보여줄 UI
  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">모든 질문</h1>
      {/* 게시글이 있을 경우 목록을 보여줍니다. */}
      {posts.length > 0 ? (
        <div className="space-y-4">
          {/* posts 배열을 순회하며 각 post에 대해 PostItem 컴포넌트를 렌더링합니다. */}
          {posts.map((post) => (
            <PostItem key={post._id} post={post} />
          ))}
        </div>
      ) : (
        /* 게시글이 없을 경우 메시지를 보여줍니다. */
        <p className="text-center text-gray-500 mt-10">아직 질문이 없습니다. 첫 번째 질문을 등록해보세요!</p>
      )}
    </div>
  );
};

export default HomePage;