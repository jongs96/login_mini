const mongoose = require('mongoose');

// 댓글 정보에 대한 스키마를 정의합니다.
const CommentSchema = new mongoose.Schema(
  {
    // 이 댓글이 속한 게시글의 ID
    post: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Post', // 'Post' 모델을 참조합니다.
    },
    // 댓글 작성자의 ID
    author: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // 'User' 모델을 참조합니다.
    },
    // 댓글 내용
    body: {
      type: String,
      required: [true, '댓글 내용을 입력해주세요.'],
    },
  },
  {
    // createdAt과 updatedAt 필드를 자동으로 관리합니다.
    timestamps: true,
  }
);

// 스키마를 기반으로 'Comment' 모델을 생성하고 내보냅니다.
// 컬렉션 이름은 'comments'가 됩니다.
module.exports = mongoose.model('Comment', CommentSchema);
