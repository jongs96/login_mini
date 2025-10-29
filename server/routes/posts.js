const express = require('express');
const router = express.Router();
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const {
  createComment,
  getCommentsForPost,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// --- Post Routes ---

// /api/posts
router
  .route('/')
  .get(getPosts) // GET /api/posts : 모든 게시글 조회 (공개)
  .post(protect, createPost); // POST /api/posts : 새 게시글 작성 (로그인 필요)

// /api/posts/:id
router
  .route('/:id')
  .get(getPostById) // GET /api/posts/:id : 특정 게시글 조회 (공개)
  .put(protect, updatePost) // PUT /api/posts/:id : 게시글 수정 (로그인 필요 + 작성자만)
  .delete(protect, deletePost); // DELETE /api/posts/:id : 게시글 삭제 (로그인 필요 + 작성자만)

// --- Comment Routes for a Post ---

// /api/posts/:postId/comments
router
  .route('/:postId/comments')
  .post(protect, createComment) // POST /api/posts/:postId/comments : 특정 게시글에 댓글 작성 (로그인 필요)
  .get(getCommentsForPost); // GET /api/posts/:postId/comments : 특정 게시글의 모든 댓글 조회 (공개)

module.exports = router;
