# 코딩 Q&A 게시판 - 백엔드 서버

이 프로젝트는 Node.js, Express, MongoDB를 사용해 만든 간단한 Q&A 게시판의 백엔드 API 서버입니다.

## 주요 기능

- JWT 기반 사용자 인증 (회원가입, 로그인)
- 게시글 CRUD (Create, Read, Update, Delete)
- 댓글 CRUD
- API 접근 권한 제어 (로그인한 사용자, 작성자 본인 등)

## 전제 조건

- [Node.js](https://nodejs.org/) (v18 이상 권장)
- [MongoDB](https://www.mongodb.com/try/download/community) 로컬 설치 또는 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) 계정

## 설치 및 실행 방법

1.  **저장소 복제:**
    ```bash
    git clone https://github.com/your-username/coding-qna.git
    cd coding-qna/server
    ```

2.  **NPM 패키지 설치:**
    ```bash
    npm install
    ```

3.  **환경변수 설정:**
    `.env.example` 파일을 복사하여 `.env` 파일을 생성합니다.
    ```bash
    cp .env.example .env
    ```
    그 다음, `.env` 파일을 열어 자신의 환경에 맞게 값을 수정합니다. (특히 `MONGO_URI`와 `JWT_SECRET`)

4.  **개발 서버 실행:**
    ```bash
    # nodemon을 사용해 파일 변경 시 자동으로 재시작됩니다.
    npm run dev
    ```
    서버는 `http://localhost:5000` 에서 실행됩니다.

5.  **프로덕션 서버 실행:**
    ```bash
    npm start
    ```

## API 엔드포인트

| Method | URL                               | 접근 권한 | 설명                                  |
| :----- | :-------------------------------- | :-------- | :------------------------------------ |
| **Auth** |                                   |           |                                       |
| `POST` | `/api/auth/register`              | Public    | 회원가입                              |
| `POST` | `/api/auth/login`                 | Public    | 로그인                                |
| **Posts**|                                   |           |                                       |
| `GET`  | `/api/posts`                      | Public    | 모든 게시글 조회 (페이지네이션 가능)  |
| `POST` | `/api/posts`                      | Private   | 새 게시글 작성                        |
| `GET`  | `/api/posts/:id`                  | Public    | 특정 게시글 조회                      |
| `PUT`  | `/api/posts/:id`                  | Private   | 게시글 수정 (작성자만)                |
| `DELETE`| `/api/posts/:id`                  | Private   | 게시글 삭제 (작성자만)                |
| **Comments**|                               |           |                                       |
| `GET`  | `/api/posts/:postId/comments`     | Public    | 특정 게시글의 모든 댓글 조회          |
| `POST` | `/api/posts/:postId/comments`     | Private   | 특정 게시글에 댓글 작성               |
| `PUT`  | `/api/comments/:id`               | Private   | 댓글 수정 (작성자만)                  |
| `DELETE`| `/api/comments/:id`               | Private   | 댓글 삭제 (작성자만)                  |

