// Mongoose 라이브러리를 가져옵니다.
const mongoose = require('mongoose');

// 데이터베이스에 비동기적으로 연결하는 함수를 정의합니다.
const connectDB = async () => {
  try {
    // process.env.MONGO_URI에 저장된 MongoDB 연결 문자열을 사용하여 데이터베이스에 연결합니다.
    // 이 문자열은 .env 파일에서 불러옵니다.
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // 연결에 성공하면, 어떤 호스트에 연결되었는지 콘솔에 로그를 출력합니다.
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // 연결 과정에서 에러가 발생하면, 에러 메시지를 콘솔에 출력합니다.
    console.error(`Error: ${error.message}`);
    // 에러가 발생했으므로 프로세스를 종료합니다. (코드를 1로 설정하여 비정상 종료를 알림)
    process.exit(1);
  }
};

// connectDB 함수를 다른 파일에서 사용할 수 있도록 내보냅니다.
module.exports = connectDB;
