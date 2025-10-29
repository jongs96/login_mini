const mongoose = require('mongoose');

// 게시글 정보에 대한 스키마를 정의합니다.
const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '제목을 입력해주세요.'], // 필수 입력 필드
      trim: true,
    },
    body: {
      type: String,
      required: [true, '내용을 입력해주세요.'], // 필수 입력 필드
    },
    // 작성자 필드
    author: {
      type: mongoose.Schema.Types.ObjectId, // MongoDB의 ObjectId 타입을 사용합니다.
      required: true,
      ref: 'User', // 'User' 모델을 참조합니다. 즉, 이 필드에는 User 모델의 _id가 저장됩니다.
    },
  },
  {
    // timestamps 옵션을 true로 설정하면, createdAt과 updatedAt 필드가 자동으로 추가되고 관리됩니다.
    // createdAt: 문서가 생성된 시간
    // updatedAt: 문서가 마지막으로 업데이트된 시간
    timestamps: true,
  }
);

// 스키마를 기반으로 'Post' 모델을 생성하고 내보냅니다.
// 컬렉션 이름은 'posts'가 됩니다.
module.exports = mongoose.model('Post', PostSchema);
