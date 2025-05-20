// 生产环境入口文件
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { registerRoutes } from './server/routes.js';

// 获取当前文件路径
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 创建Express应用
const app = express();

// 设置JSON解析中间件
app.use(express.json());

// 提供静态文件服务
app.use(express.static(path.join(__dirname, 'dist')));

// 注册API路由
const server = await registerRoutes(app);

// 所有其他请求重定向到index.html (支持SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// 启动服务器
const PORT = process.env.PORT || 3000;
console.log(`服务器启动在端口 ${PORT}`);

// 导出服务器实例 (帮助Replit识别应用程序)
export default server;