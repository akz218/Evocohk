import { MailService } from '@sendgrid/mail';
import { ContactInsert } from '../shared/schema';

// 确认SendGrid API Key是否存在
if (!process.env.SENDGRID_API_KEY) {
  console.warn("警告: 未设置SENDGRID_API_KEY环境变量，邮件发送功能将不可用");
}

// 初始化SendGrid服务
const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

// 服务名称映射（用于更友好的显示）
const serviceMap: Record<string, string> = {
  'web-dev': '网站建设及品牌形象设计 / Website Development & Branding',
  'cloud': '云服务及基础架构支持 / Cloud Services & Infrastructure',
  'consulting': 'IT顾问及数字转型咨询 / IT Consulting & Digital Transformation',
  'security': '网络安全及合规性服务 / Security & Compliance Services',
  'other': '其他服务 / Other Services'
};

/**
 * 发送联系表单提交通知邮件
 * @param contactData 联系表单数据
 * @returns 发送是否成功
 */
export async function sendContactFormEmail(contactData: ContactInsert): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.error('未设置SendGrid API key，无法发送邮件');
      return false;
    }

    // 邮件正文HTML格式
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 5px;">
        <div style="background-color: #152D4A; color: white; padding: 15px; border-radius: 5px 5px 0 0;">
          <h2 style="margin: 0; font-size: 22px;">EVOCO 网站联系表单提交</h2>
        </div>
        
        <div style="padding: 20px;">
          <p style="color: #666; margin-bottom: 20px;">有新的客户通过网站联系表单提交了咨询请求，详情如下：</p>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 30%;">提交时间</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${new Date().toLocaleString('zh-HK')}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">姓名</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${contactData.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">公司名称</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${contactData.company}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">电子邮件</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">
                <a href="mailto:${contactData.email}" style="color: #1a73e8;">${contactData.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">电话号码</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${contactData.phone || '未提供'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">需要的服务</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${serviceMap[contactData.service] || contactData.service}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">详细需求</td>
              <td style="padding: 10px; border-bottom: 1px solid #eee; white-space: pre-line;">${contactData.message || '未提供'}</td>
            </tr>
          </table>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
            <p style="margin: 0; color: #666; font-size: 14px;">您可以直接回复客户邮件: <a href="mailto:${contactData.email}" style="color: #1a73e8;">${contactData.email}</a></p>
          </div>
        </div>
        
        <div style="text-align: center; padding: 15px; background-color: #f5f5f5; border-radius: 0 0 5px 5px; font-size: 12px; color: #666;">
          <p>这是一封自动发送的邮件，来自EVOCO网站联系表单系统</p>
        </div>
      </div>
    `;

    // 纯文本邮件内容（备用）
    const textContent = `
EVOCO 网站联系表单提交

提交时间: ${new Date().toLocaleString('zh-HK')}
姓名: ${contactData.name}
公司名称: ${contactData.company}
电子邮件: ${contactData.email}
电话号码: ${contactData.phone || '未提供'}
需要的服务: ${serviceMap[contactData.service] || contactData.service}
详细需求: 
${contactData.message || '未提供'}

这是一封自动发送的邮件，来自EVOCO网站联系表单系统
    `;

    // 邮件发送配置
    const message = {
      to: 'klife.ca@gmail.com', // 指定的接收邮箱
      from: {
        email: 'klife.ca@gmail.com', // 使用接收者的邮箱作为发送者（需要在SendGrid中验证）
        name: 'EVOCO Website Notification'
      },
      subject: `新的网站咨询请求: ${contactData.company}`,
      text: textContent,
      html: htmlContent,
      replyTo: contactData.email, // 设置回复邮件将直接发送给客户
    };

    // 发送邮件
    await mailService.send(message);
    console.log('联系表单邮件已成功发送');
    return true;
  } catch (error) {
    console.error('发送联系表单邮件时出错:', error);
    return false;
  }
}