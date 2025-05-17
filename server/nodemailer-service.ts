import nodemailer from 'nodemailer';
import { ContactInsert } from '../shared/schema';

// 创建邮件服务
export class EmailService {
  private transporter: nodemailer.Transporter;
  private isConfigured: boolean = false;

  constructor() {
    // 初始状态为未配置
    this.transporter = nodemailer.createTransport({
      host: 'localhost', // 默认值，将被覆盖
      port: 587,
      secure: false,
      auth: {
        user: '',
        pass: ''
      }
    });
  }

  // 配置邮件发送服务
  public configure(config: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
  }) {
    try {
      this.transporter = nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure, // true为465端口，false为其他端口
        auth: {
          user: config.user,
          pass: config.pass,
        },
      });
      
      this.isConfigured = true;
      console.log('Email service configured successfully');
      return true;
    } catch (error) {
      console.error('Failed to configure email service:', error);
      this.isConfigured = false;
      return false;
    }
  }
  
  // 使用Gmail配置
  public configureWithGmail(user: string, pass: string) {
    return this.configure({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      user,
      pass
    });
  }

  // 使用通用SMTP配置
  public configureWithSMTP(host: string, port: number, secure: boolean, user: string, pass: string) {
    return this.configure({
      host,
      port,
      secure,
      user,
      pass
    });
  }

  // 发送联系表单邮件
  public async sendContactForm(contactData: ContactInsert): Promise<boolean> {
    if (!this.isConfigured) {
      console.error('Email service not configured - email notification will not be sent');
      
      // 进行额外检查，如果邮件服务未配置但环境变量存在，则尝试配置
      if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
        if (process.env.EMAIL_HOST) {
          // 使用自定义SMTP
          this.configureWithSMTP(
            process.env.EMAIL_HOST,
            parseInt(process.env.EMAIL_PORT || '587'),
            process.env.EMAIL_SECURE === 'true',
            process.env.EMAIL_USER,
            process.env.EMAIL_PASSWORD
          );
        } else {
          // 默认使用Gmail
          this.configureWithGmail(
            process.env.EMAIL_USER,
            process.env.EMAIL_PASSWORD
          );
        }
        
        // 再次检查配置是否成功
        if (!this.isConfigured) {
          return false; // 如果仍未配置成功，则返回
        }
      } else {
        return false; // 如果没有必要的凭据，则返回
      }
    }

    // 创建服务名称映射
    const serviceMap: Record<string, string> = {
      'digital-transformation': '小企业数字化转型顧問服务 / Digital Transformation Consulting',
      'website-branding': '网站建设及品牌形象设计 / Website Construction and Brand Image Design',
      'automation': '自动化工具导入 / Automation Tool Implementation',
      'cloud': '云端工作环境建设 / Cloud Work Environment Setup',
      'it-support': 'IT 支援与网络架构设计 / IT Support and Network Architecture',
      'security': '资讯安全与合规方案 / Information Security and Compliance',
      'other': '其他服务 / Other Services'
    };

    // 构建HTML邮件内容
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
            <p style="margin: 0; color: #666; font-size: 14px;">您可以直接回复此邮件联系客户</p>
          </div>
        </div>
        
        <div style="text-align: center; padding: 15px; background-color: #f5f5f5; border-radius: 0 0 5px 5px; font-size: 12px; color: #666;">
          <p>这是一封自动发送的邮件，来自EVOCO网站联系表单系统</p>
        </div>
      </div>
    `;

    // 纯文本内容（备用）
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

    try {
      // 发送邮件
      const info = await this.transporter.sendMail({
        from: {
          name: 'EVOCO网站',
          address: process.env.EMAIL_USER || 'noreply@evoco.hk',
        },
        to: 'info@evoco.hk',
        replyTo: contactData.email,
        subject: `网站联系表单: ${contactData.company} - ${contactData.name}`,
        text: textContent,
        html: htmlContent,
      });

      console.log('Email sent successfully:', info.messageId);
      return true;
    } catch (error) {
      console.error('Failed to send email:', error);
      return false;
    }
  }
}

// 创建单例实例
export const emailService = new EmailService();