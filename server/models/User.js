// 필요한 라이브러리들을 가져옵니다.
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 사용자 정보에 대한 스키마를 정의합니다.
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, '사용자 이름을 입력해주세요.'], // 필수 입력 필드
    unique: true, // 중복될 수 없는 고유한 값
    trim: true, // 문자열 앞뒤의 공백을 제거
  },
  email: {
    type: String,
    required: [true, '이메일을 입력해주세요.'],
    unique: true,
    trim: true,
    lowercase: true, // 모든 문자를 소문자로 변환
    // 이메일 형식인지 간단하게 확인하는 정규식
    match: [/\S+@\S+\.\S+/, '유효한 이메일 형식이 아닙니다.'],
  },
  password: {
    type: String,
    required: [true, '비밀번호를 입력해주세요.'],
    minlength: [6, '비밀번호는 최소 6자 이상이어야 합니다.'], // 최소 길이
    select: false, // find, findOne 등으로 사용자를 조회할 때 기본적으로 password 필드를 제외
  },
  createdAt: {
    type: Date,
    default: Date.now, // 기본값으로 현재 날짜/시간을 설정
  },
});

// 'save' 이벤트가 발생하기 전에 실행될 미들웨어(pre-hook)를 정의합니다.
// 즉, 새로운 사용자가 데이터베이스에 저장되기 직전에 이 함수가 실행됩니다.
// (주의: findOneAndUpdate와 같은 쿼리에서는 이 훅이 실행되지 않을 수 있습니다)
UserSchema.pre('save', async function (next) {
  // 이 함수 스코프에서 'this'는 저장될 문서를 가리킵니다.
  // 만약 비밀번호 필드가 수정되지 않았다면(예: 이메일만 변경), 다음 미들웨어로 넘어갑니다.
  if (!this.isModified('password')) {
    next();
  }

  // 비밀번호를 해싱(암호화)합니다.
  // salt는 해싱의 복잡도를 높이기 위해 추가하는 임의의 문자열입니다. 10은 복잡도 수준입니다.
  const salt = await bcrypt.genSalt(10);
  // 생성된 salt를 이용해 현재 사용자의 비밀번호를 해싱하고, 그 결과를 password 필드에 다시 할당합니다.
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// 입력된 비밀번호와 데이터베이스의 해시된 비밀번호를 비교하는 메서드를 추가합니다.
UserSchema.methods.matchPassword = async function (enteredPassword) {
  // this.password는 현재 사용자의 해시된 비밀번호입니다.
  return await bcrypt.compare(enteredPassword, this.password);
};

// 스키마를 기반으로 'User' 모델을 생성하고 내보냅니다.
// Mongoose는 모델 이름('User')을 소문자 복수형으로 바꿔서 컬렉션 이름('users')을 만듭니다.
module.exports = mongoose.model('User', UserSchema);
