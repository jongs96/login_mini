import axios from 'axios';

// axios 인스턴스를 생성합니다.
const apiClient = axios.create({
  // 모든 요청에 기본적으로 포함될 기본 URL을 설정합니다.
  // 백엔드 서버의 주소입니다.
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// 요청 인터셉터(interceptor)를 설정합니다.
// 요청을 보내기 전에 무언가를 하고 싶을 때 사용합니다.
apiClient.interceptors.request.use(
  (config) => {
    // 로컬 스토리지에서 사용자 정보를 가져옵니다.
    const userInfo = localStorage.getItem('userInfo');

    // 만약 사용자 정보와 토큰이 존재한다면,
    if (userInfo) {
      const token = JSON.parse(userInfo).token;
      if (token) {
        // 모든 요청의 Authorization 헤더에 Bearer 토큰을 추가합니다.
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    // 수정된 설정(config)을 반환하여 요청을 계속 진행합니다.
    return config;
  },
  (error) => {
    // 요청 에러 처리
    return Promise.reject(error);
  }
);

export default apiClient;
