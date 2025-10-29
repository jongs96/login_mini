// 필요한 라이브러리와 모델을 가져옵니다.
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 사용자가 로그인했는지(유효한 토큰을 가지고 있는지) 확인하는 미들웨어
const protect = async (req, res, next) => {
  let token;

  // 요청 헤더(headers)에 authorization이 있고, 'Bearer'로 시작하는지 확인합니다.
  // JWT는 보통 'Bearer <token>' 형태로 전송됩니다.
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 'Bearer ' 부분을 잘라내고 실제 토큰 값만 추출합니다.
      token = req.headers.authorization.split(' ')[1];

      // jwt.verify를 사용해 토큰을 검증합니다.
      // 검증에 성공하면, 토큰을 만들 때 사용했던 payload(사용자 id 포함)가 반환됩니다.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 디코딩된 payload의 id를 사용해 데이터베이스에서 사용자를 찾습니다.
      // 비밀번호는 제외하고(-password) 가져옵니다.
      // 이 req.user는 이후의 모든 라우트 핸들러에서 사용 가능합니다.
      req.user = await User.findById(decoded.id).select('-password');

      // 다음 미들웨어 또는 라우트 핸들러로 제어를 넘깁니다.
      next();
    } catch (error) {
      // 토큰 검증에 실패한 경우 (예: 만료된 토큰, 잘못된 토큰 등)
      console.error('Token verification failed:', error);
      res.status(401).json({ message: '인증 실패: 유효하지 않은 토큰입니다.' });
    }
  }

  // 토큰이 아예 없는 경우
  if (!token) {
    res.status(401).json({ message: '인증 실패: 토큰이 없습니다.' });
  }
};

// protect 미들웨어를 내보냅니다.
module.exports = { protect };
