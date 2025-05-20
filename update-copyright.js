// 这个脚本直接覆盖构建文件中的版权年份
import fs from 'fs';
import path from 'path';

const distDir = './dist/public';

function updateCopyrightInFiles(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stats = fs.statSync(fullPath);
    
    if (stats.isDirectory()) {
      updateCopyrightInFiles(fullPath);
    } else if (file.endsWith('.js') || file.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // 替换英文版权信息
      content = content.replace(/© 2023 EVOCO Digital Transformation [^\.]+\./g, 
                               '© 2025 EVOCO Digital Transformation Agency. All rights reserved.');
      
      // 替换中文版权信息
      content = content.replace(/© 2023 EVOCO [^\.]+\./g, 
                               '© 2025 EVOCO 數碼轉型顧問. 版權所有.');
      
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`Updated copyright in ${fullPath}`);
    }
  }
}

try {
  updateCopyrightInFiles(distDir);
  console.log('Copyright year updated successfully in all files!');
} catch (error) {
  console.error('Error updating copyright year:', error);
}