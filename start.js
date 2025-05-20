// 设置生产环境变量
process.env.NODE_ENV = 'production';

// 引入编译后的服务器入口文件
import './dist/index.js';