// 필요한 라이브러리와 모델을 가져옵니다.
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// JWT를 생성하는 헬퍼 함수
const generateToken = (id) => {
  // jwt.sign(payload, secret, options)
  // payload: 토큰에 담을 정보
  // secret: 토큰을 서명할 때 사용할 비밀키 (.env 파일에 저장)
  // options: 토큰의 만료 시간 등
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // 30일 동안 유효한 토큰
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
  console.log('Register user request received:', req.body);
  try {
    // 클라이언트 요청의 body에서 username, email, password를 추출합니다.
    const { username, email, password } = req.body;

    // 필수 정보가 누락되었는지 확인합니다.
    if (!username || !email || !password) {
      return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
    }

    // 이메일이나 사용자 이름이 이미 존재하는지 확인합니다.
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: '이미 존재하는 이메일 또는 사용자 이름입니다.' });
    }

    // 새로운 사용자를 생성합니다.
    // 비밀번호는 User 모델의 pre-save 훅에서 자동으로 해싱됩니다.
    const user = await User.create({
      username,
      email,
      password,
    });

    // 사용자가 성공적으로 생성되면, 토큰과 함께 사용자 정보를 응답합니다.
    res.status(201).json({
      message: '회원가입 성공!',
      token: generateToken(user._id),
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};

// @desc    Auth user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 필수 정보가 누락되었는지 확인합니다.
    if (!email || !password) {
      return res.status(400).json({ message: '이메일과 비밀번호를 모두 입력해주세요.' });
    }

    // 이메일로 사용자를 찾습니다.
    // 비밀번호는 기본적으로 조회되지 않으므로, .select('+password')를 추가하여 명시적으로 가져옵니다.
    const user = await User.findOne({ email }).select('+password');

    // 사용자가 존재하고, 입력된 비밀번호가 데이터베이스의 해시된 비밀번호와 일치하는지 확인합니다.
    // (이를 위해 User 모델에 비밀번호 비교 메서드를 추가해야 합니다.)
    if (user && (await user.matchPassword(password))) {
      // 일치하면 토큰과 함께 사용자 정보를 응답합니다.
      res.status(200).json({
        message: '로그인 성공!',
        token: generateToken(user._id),
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    } else {
      // 사용자가 없거나 비밀번호가 틀렸을 경우
      res.status(401).json({ message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
    }
  } catch (error) {
    res.status(500).json({ message: '서버 오류가 발생했습니다.', error: error.message });
  }
};
