// Express 라이브러리에서 Router를 가져옵니다.
const express = require('express');
const router = express.Router();

// 인증 관련 컨트롤러 함수들을 가져옵니다.
const { registerUser, loginUser } = require('../controllers/authController');

// 라우터를 설정합니다.
// POST /api/auth/register 경로로 오는 요청은 registerUser 함수가 처리합니다.
router.post('/register', registerUser);

// POST /api/auth/login 경로로 오는 요청은 loginUser 함수가 처리합니다.
router.post('/login', loginUser);

// 설정된 라우터를 내보냅니다.
// 이 라우터는 server.js 파일에서 사용됩니다.
module.exports = router;
