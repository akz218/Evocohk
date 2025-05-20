// 生产服务器启动脚本 - ESM格式
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { registerRoutes } from './server/routes.js';

// 获取当前文件的目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 创建Express应用
const app = express();

// 设置JSON解析
app.use(express.json());

// 静态文件服务 - 使用编译后的客户端文件
app.use(express.static(join(__dirname, 'dist')));

// 注册API路由
await registerRoutes(app);

// 将所有其他请求重定向到index.html (SPA支持)
app.get('*', (_req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

// 使用环境变量端口或默认为3000
const PORT = process.env.PORT || 3000;

// 启动服务器
app.listen(PORT, () => {
  console.log(`生产服务器在端口 ${PORT} 上运行`);
});