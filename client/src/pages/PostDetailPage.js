import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPostById, deletePost, getCommentsForPost } from '../api/posts';
import { createComment, deleteComment } from '../api/comments';

const PostDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newComment, setNewComment] = useState('');

  const fetchPostDetails = async () => {
    try {
      setLoading(true);
      const [postData, commentsData] = await Promise.all([
        getPostById(id),
        getCommentsForPost(id),
      ]);
      setPost(postData);
      setComments(commentsData);
    } catch (err) {
      setError('데이터를 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  const handlePostDelete = async () => {
    if (window.confirm('정말로 이 질문을 삭제하시겠습니까?')) {
      try {
        await deletePost(id);
        navigate('/');
      } catch (err) {
        alert('삭제에 실패했습니다.');
      }
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await createComment(id, { body: newComment });
      setNewComment('');
      fetchPostDetails(); // 댓글 목록 새로고침
    } catch (err) {
      alert('댓글 작성에 실패했습니다.');
    }
  };

  const handleCommentDelete = async (commentId) => {
    if (window.confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
      try {
        await deleteComment(commentId);
        fetchPostDetails(); // 댓글 목록 새로고침
      } catch (err) {
        alert('댓글 삭제에 실패했습니다.');
      }
    }
  };

  if (loading) return <div className="text-center mt-10">로딩 중...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!post) return <div className="text-center mt-10">게시글을 찾을 수 없습니다.</div>;

  const isAuthor = isAuthenticated && user.user._id === post.author._id;

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="flex justify-between items-start">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        {isAuthor && (
          <div className="flex space-x-2">
            <Link to={`/edit-post/${id}`} className="bg-gray-200 text-gray-800 px-3 py-1 rounded text-sm hover:bg-gray-300">수정</Link>
            <button onClick={handlePostDelete} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">삭제</button>
          </div>
        )}
      </div>
      <div className="text-sm text-gray-500 mb-6">
        <span>작성자: <span className="font-semibold">{post.author.username}</span></span>
        <span className="ml-4">작성일: {new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <div className="prose max-w-none text-lg text-gray-800">
        <p className="whitespace-pre-wrap">{post.body}</p>
      </div>

      <hr className="my-8" />

      <h2 className="text-2xl font-bold mb-4">댓글</h2>
      {isAuthenticated && (
        <form onSubmit={handleCommentSubmit} className="mb-6">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder="댓글을 입력하세요..."
            required
          ></textarea>
          <button type="submit" className="mt-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700">댓글 등록</button>
        </form>
      )}

      <div className="space-y-4">
        {comments.length > 0 ? (
          comments.map(comment => (
            <div key={comment._id} className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-800">{comment.body}</p>
              <div className="text-xs text-gray-500 mt-2 flex justify-between items-center">
                <span><span className="font-semibold">{comment.author.username}</span> - {new Date(comment.createdAt).toLocaleDateString()}</span>
                {isAuthenticated && user.user._id === comment.author._id && (
                  <button onClick={() => handleCommentDelete(comment._id)} className="text-red-500 hover:underline">삭제</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">아직 댓글이 없습니다.</p>
        )}
      </div>
    </div>
  );
};

export default PostDetailPage;