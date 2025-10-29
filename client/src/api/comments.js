import apiClient from './index';

// 새 댓글을 생성하는 함수 (인증 필요)
export const createComment = async (postId, commentData) => {
  try {
    const response = await apiClient.post(`/posts/${postId}/comments`, commentData);
    return response.data;
  } catch (error) {
    console.error('Error creating comment:', error);
    throw error;
  }
};

// 댓글을 수정하는 함수 (인증 필요)
export const updateComment = async (id, commentData) => {
  try {
    const response = await apiClient.put(`/comments/${id}`, commentData);
    return response.data;
  } catch (error) {
    console.error('Error updating comment:', error);
    throw error;
  }
};

// 댓글을 삭제하는 함수 (인증 필요)
export const deleteComment = async (id) => {
  try {
    const response = await apiClient.delete(`/comments/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
};
