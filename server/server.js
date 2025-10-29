const express = require('express'); // import~~require
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// 데이터 모델들은 미리 가져옵니다.
const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');

dotenv.config();

const startServer = async () => {
  try {
    // --- AdminJS 라이브러리를 올바른 방식으로 비동기 import 합니다. ---
    const AdminJS = (await import('adminjs')).default;
    // express와 mongoose 어댑터는 default export가 아니므로 .default를 제거합니다.
    const AdminJSExpress = await import('@adminjs/express');
    const AdminJSMongoose = await import('@adminjs/mongoose');

    // DB 연결을 기다립니다.
    await connectDB();

    AdminJS.registerAdapter({ Resource: AdminJSMongoose.Resource, Database: AdminJSMongoose.Database });

    const app = express();

    const adminJsOptions = {
      resources: [
        {
          resource: User,
          options: {
            properties: {
              password: { isVisible: { list: false, filter: false, show: false, edit: false } },
            },
            listProperties: ['username', 'email', 'createdAt'],
          },
        },
        Post,
        Comment,
      ],
      rootPath: '/admin',
      branding: {
        companyName: 'Coding-QnA Admin',
      },
    };

    const admin = new AdminJS(adminJsOptions);
    const adminRouter = AdminJSExpress.buildRouter(admin);

    app.use(cors());
    app.use(express.json());

    app.use(admin.options.rootPath, adminRouter);
    app.get('/', (req, res) => res.send('API is running...'));
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/posts', require('./routes/posts'));
    app.use('/api/comments', require('./routes/comments'));

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`MongoDB Connected...`);
      console.log(`Server running on port ${PORT}`);
      console.log(`AdminJS started on http://localhost:${PORT}${admin.options.rootPath}`);
    });

  } catch (error) {
    console.error("\n!!! 서버 시작 중 심각한 오류 발생 !!!\n");
    console.error(error);
    process.exit(1);
  }
};

startServer();