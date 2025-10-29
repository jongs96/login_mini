const Comment = require('../models/Comment');
const Post = require('../models/Post');

// @desc    Create a new comment for a post
// @route   POST /api/posts/:postId/comments
// @access  Private
exports.createComment = async (req, res) => {
  try {
    const { body } = req.body;
    const postId = req.params.postId;

    if (!body) {
      return res.status(400).json({ message: '댓글 내용을 입력해주세요.' });
    }

    // 댓글을 추가하려는 게시글이 실제로 존재하는지 확인합니다.
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: '게시글을 찾을 수 없습니다.' });
    }

    const comment = await Comment.create({
      body,
      author: req.user._id, // 로그인한 사용자
      post: postId, // 현재 게시글
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: '서버 오류', error: error.message });
  }
};

// @desc    Get all comments for a post
// @route   GET /api/posts/:postId/comments
// @access  Public
exports.getCommentsForPost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const comments = await Comment.find({ post: postId })
      .sort({ createdAt: 'asc' }) // 오래된 순으로 정렬
      .populate('author', 'username email'); // 작성자 정보 포함

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: '서버 오류', error: error.message });
  }
};

// @desc    Update a comment
// @route   PUT /api/comments/:id
// @access  Private
exports.updateComment = async (req, res) => {
  try {
    const { body } = req.body;
    let comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: '댓글을 찾을 수 없습니다.' });
    }

    // 댓글 작성자와 로그인한 사용자가 같은지 확인
    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: '수정 권한이 없습니다.' });
    }

    if(body) comment.body = body;
    comment = await comment.save();

    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json({ message: '서버 오류', error: error.message });
  }
};

// @desc    Delete a comment
// @route   DELETE /api/comments/:id
// @access  Private
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: '댓글을 찾을 수 없습니다.' });
    }

    // 댓글 작성자와 로그인한 사용자가 같은지 확인
    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: '삭제 권한이 없습니다.' });
    }

    await comment.deleteOne();

    res.status(200).json({ message: '댓글이 성공적으로 삭제되었습니다.' });
  } catch (error) {
    res.status(500).json({ message: '서버 오류', error: error.message });
  }
};
