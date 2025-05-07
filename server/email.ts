import nodemailer from 'nodemailer';
import { ContactInsert } from '../shared/schema';

// 创建邮件发送器
const createTransporter = async () => {
  // 需要应用专用密码，而不是常规Gmail密码
  // https://support.google.com/accounts/answer/185833
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || '', // 发送邮件的Gmail地址
      pass: process.env.EMAIL_PASS || '', // Gmail应用专用密码
    },
  });
  
  return transporter;
};

export const sendContactFormEmail = async (contactData: ContactInsert): Promise<boolean> => {
  try {
    const transporter = await createTransporter();
    
    // 定义服务名称映射
    const serviceMap: Record<string, string> = {
      'web-dev': '网站建设及品牌形象设计 / Website Development & Branding',
      'cloud': '云服务及基础架构支持 / Cloud Services & Infrastructure',
      'consulting': 'IT顾问及数字转型咨询 / IT Consulting & Digital Transformation',
      'security': '网络安全及合规性服务 / Security & Compliance Services',
      'other': '其他服务 / Other Services'
    };
    
    // 准备邮件内容
    const mailOptions = {
      from: process.env.EMAIL_USER || 'no-reply@evoco.com.hk',
      to: 'klife.ca@gmail.com', // 指定的接收邮箱
      subject: `EVOCO 网站联系表单提交: ${contactData.company}`,
      html: `
        <h2>EVOCO 网站联系表单提交</h2>
        <p><strong>提交时间:</strong> ${new Date().toLocaleString('zh-HK')}</p>
        <hr>
        <p><strong>姓名:</strong> ${contactData.name}</p>
        <p><strong>公司名称:</strong> ${contactData.company}</p>
        <p><strong>电子邮件:</strong> ${contactData.email}</p>
        <p><strong>电话号码:</strong> ${contactData.phone || '未提供'}</p>
        <p><strong>需要的服务:</strong> ${serviceMap[contactData.service] || contactData.service}</p>
        <p><strong>详细需求:</strong></p>
        <p>${contactData.message || '未提供'}</p>
        <hr>
        <p>这是一封自动发送的邮件，请勿直接回复此邮件。</p>
      `
    };
    
    // 发送邮件
    await transporter.sendMail(mailOptions);
    console.log('Contact form email sent successfully');
    return true;
  } catch (error) {
    console.error('Error sending contact form email:', error);
    return false;
  }
};