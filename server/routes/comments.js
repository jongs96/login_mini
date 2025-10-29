const express = require('express');
const router = express.Router();
const {
  updateComment,
  deleteComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// /api/comments/:id
router
  .route('/:id')
  .put(protect, updateComment) // PUT /api/comments/:id : 댓글 수정 (로그인 필요 + 작성자만)
  .delete(protect, deleteComment); // DELETE /api/comments/:id : 댓글 삭제 (로그인 필요 + 작성자만)

module.exports = router;
