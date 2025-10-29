// Post 모델과 에러 핸들링을 위한 유틸리티를 가져옵니다.
const Post = require('../models/Post');

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private (로그인 필요)
exports.createPost = async (req, res) => {
  try {
    const { title, body } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: '제목과 내용을 모두 입력해주세요.' });
    }

    // 새 게시글을 생성합니다.
    // author 필드는 protect 미들웨어에서 추가해준 req.user 객체의 id를 사용합니다.
    const post = await Post.create({
      title,
      body,
      author: req.user._id,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public (누구나)
exports.getPosts = async (req, res) => {
  try {
    // 페이지네이션을 위한 쿼리 파라미터 (예: /api/posts?page=2&limit=5)
    const page = parseInt(req.query.page, 10) || 1; // 기본 1페이지
    const limit = parseInt(req.query.limit, 10) || 10; // 한 페이지에 10개씩
    const skip = (page - 1) * limit;

    // 최신 글 순서대로, 작성자 정보를 포함하여, 페이지네이션을 적용해 게시글을 조회합니다.
    const posts = await Post.find()
      .sort({ createdAt: -1 }) // 최신순 정렬
      .skip(skip)
      .limit(limit)
      .populate('author', 'username email'); // author 필드를 이용해 User 컬렉션에서 username과 email을 가져옴

    const totalPosts = await Post.countDocuments();

    res.status(200).json({ 
      posts,
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit)
    });
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};

// @desc    Get a single post by ID
// @route   GET /api/posts/:id
// @access  Public
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username email');

    if (!post) {
      return res.status(404).json({ message: '게시글을 찾을 수 없습니다.' });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
exports.updatePost = async (req, res) => {
  try {
    const { title, body } = req.body;
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: '게시글을 찾을 수 없습니다.' });
    }

    // 게시글 작성자와 현재 로그인한 사용자가 동일한지 확인합니다.
    // post.author는 ObjectId 타입이므로, 문자열로 변환하여 비교해야 합니다.
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: '수정 권한이 없습니다.' });
    }

    // 내용이 있을 경우에만 업데이트
    if(title) post.title = title;
    if(body) post.body = body;

    post = await post.save();

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: '게시글을 찾을 수 없습니다.' });
    }

    // 게시글 작성자와 현재 로그인한 사용자가 동일한지 확인합니다.
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: '삭제 권한이 없습니다.' });
    }

    await post.deleteOne();

    res.status(200).json({ message: '게시글이 성공적으로 삭제되었습니다.' });
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};
