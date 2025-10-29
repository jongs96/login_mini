
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPostById, updatePost } from '../api/posts';
import { useAuth } from '../context/AuthContext';

const EditPostPage = () => {
  // React Router의 훅을 사용하여 URL 파라미터(id)와 페이지 이동(navigate) 기능을 가져옵니다.
  const { id } = useParams();
  const navigate = useNavigate();

  // 인증 컨텍스트에서 현재 로그인된 사용자 정보를 가져옵니다.
  const { user } = useAuth();

  // 폼 필드를 위한 상태(제목, 본문)
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  // 로딩 및 에러 처리를 위한 상태
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 컴포넌트가 렌더링될 때, 그리고 id나 user가 변경될 때 실행되는 useEffect 훅
  useEffect(() => {
    // 게시글 데이터를 불러오는 비동기 함수
    const fetchPost = async () => {
      try {
        // API를 호출하여 특정 ID의 게시글 정보를 가져옵니다.
        const post = await getPostById(id);

        // --- 권한 확인 ---
        // 게시글 작성자의 ID와 현재 로그인된 사용자의 ID가 다를 경우,
        // 에러 메시지를 설정하고 수정을 중단합니다.
        if (post.author._id !== user?.user._id) {
          setError('이 게시글을 수정할 권한이 없습니다.');
          setLoading(false);
          return;
        }

        // 게시글 정보를 성공적으로 불러오면, 폼 상태를 업데이트합니다.
        setTitle(post.title);
        setBody(post.body);
      } catch (err) {
        // API 호출 중 에러가 발생하면 에러 메시지를 설정합니다.
        setError('게시글을 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        // 데이터 로딩이 성공하든 실패하든, 로딩 상태를 false로 변경합니다.
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, user]); // id나 user 값이 변경될 때마다 이 훅을 다시 실행합니다.

  // 폼 제출 시 실행되는 핸들러 함수
  const handleSubmit = async (e) => {
    // 폼의 기본 제출 동작(페이지 새로고침)을 막습니다.
    e.preventDefault();
    
    // 제목이나 본문이 비어있는지 확인합니다.
    if (!title || !body) {
      alert('제목과 내용을 모두 입력해주세요.');
      return;
    }

    try {
      // API를 호출하여 게시글을 수정합니다.
      await updatePost(id, { title, body });
      // 수정이 성공하면, 해당 게시글의 상세 페이지로 사용자를 이동시킵니다.
      navigate(`/posts/${id}`);
    } catch (err) {
      // 수정 중 에러가 발생하면 콘솔에 에러를 출력하고 사용자에게 알립니다.
      console.error('Failed to update post:', err);
      alert('게시글 수정에 실패했습니다.');
    }
  };

  // --- UI 렌더링 ---
  if (loading) {
    return <div className="text-center mt-10">로딩 중...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">질문 수정하기</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-lg font-medium text-gray-700">
            제목
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="body" className="block text-lg font-medium text-gray-700">
            내용
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows="10"
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            수정 완료
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPostPage;
