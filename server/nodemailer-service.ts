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

    // 创建服务名称英文映射
    const serviceMap: Record<string, string> = {
      'digital-transformation': 'Digital Transformation Consulting',
      'website-branding': 'Website Construction and Brand Image Design',
      'automation': 'Automation Tool Implementation',
      'cloud': 'Cloud Work Environment Setup',
      'it-support': 'IT Support and Network Architecture',
      'security': 'Security and Compliance Services',
      'other': 'Other Services'
    };

    // 英文纯文本邮件内容
    const textContent = `
EVOCO Website Contact Form Submission

Submission Time: ${new Date().toLocaleString('en-US')}
Name: ${contactData.name}
Company: ${contactData.company}
Email: ${contactData.email}
Phone: ${contactData.phone || 'Not provided'}
Service Required: ${contactData.service}
Detailed Requirements: 
${contactData.message || 'Not provided'}

This is an automated message from the EVOCO website contact form system.
    `;
    
    // 去掉HTML内容，使用纯文本格式
    const htmlContent = textContent.replace(/\n/g, '<br>');

    try {
      // 发送邮件
      const info = await this.transporter.sendMail({
        from: {
          name: 'EVOCO Website',
          address: process.env.EMAIL_USER || 'noreply@evoco.hk',
        },
        to: 'info@evoco.hk',
        replyTo: contactData.email,
        subject: `Website Contact: ${contactData.company} - ${contactData.name}`,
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