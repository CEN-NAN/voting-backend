// 加载环境变量
require('dotenv').config();

// 导入依赖
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// 导入路由
const candidateRoutes = require('./routes/candidates');
const voteRoutes = require('./routes/votes');
const commentRoutes = require('./routes/comments');

// 初始化Express应用
const app = express();

// 配置中间件
app.use(cors({
  origin: ' https://cen-nan.github.io/ce/' // 仅允许指定域名跨域访问
}));
app.use(bodyParser.json()); // 解析JSON请求

// 连接数据库
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ 数据库连接成功'))
  .catch(err => console.error('❌ 数据库连接失败:', err));

// 注册路由
app.use('/api/candidates', candidateRoutes);
app.use('/api/votes', voteRoutes);
app.use('/api/comments', commentRoutes);

// 根路由（测试用）
app.get('/', (req, res) => {
  res.send('🎉 投票系统后端API运行中');
});

// 启动服务器
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`🚀 服务器运行在 http://localhost:${port}`);
});
