import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactInsertSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import { emailService } from "./nodemailer-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes prefix
  const apiPrefix = "/api";
  
  // Serve static SEO files
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://evoco.hk/</loc>
    <lastmod>2025-06-10</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://evoco.hk/#services</loc>
    <lastmod>2025-06-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://evoco.hk/#about</loc>
    <lastmod>2025-06-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://evoco.hk/#contact</loc>
    <lastmod>2025-06-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
    res.set('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    const robots = `User-agent: *
Allow: /

# Sitemap
Sitemap: https://evoco.hk/sitemap.xml

# Important pages for SEO
Allow: /#services
Allow: /#about
Allow: /#contact

# Block unnecessary paths
Disallow: /node_modules/
Disallow: /src/
Disallow: /*.ts$
Disallow: /*.tsx$
Disallow: /dist/

# Crawl-delay (optional)
Crawl-delay: 1`;
    res.set('Content-Type', 'text/plain');
    res.send(robots);
  });
  
  // Contact form submission endpoint
  app.post(`${apiPrefix}/contact`, async (req: Request, res: Response) => {
    try {
      // Validate the request body against our schema
      const validatedData = contactInsertSchema.parse(req.body);
      
      // Save the contact form submission to the database
      const savedContact = await storage.saveContact({
        ...validatedData,
        createdAt: new Date()
      });
      
      // 发送电子邮件通知
      try {
        await emailService.sendContactForm(validatedData);
        console.log('Email notification sent successfully');
      } catch (emailError) {
        console.error('Failed to send email notification:', emailError);
        // 即使邮件发送失败，我们仍然继续处理表单提交
        // 只记录错误但不影响API响应
      }
      
      return res.status(201).json({
        success: true,
        message: "Contact form submitted successfully",
        data: savedContact
      });
    } catch (error) {
      console.error("Error in contact form submission:", error);
      
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: validationError.details
        });
      }
      
      return res.status(500).json({
        success: false,
        message: "An error occurred while processing your request"
      });
    }
  });
  
  // Get all contact submissions (could be protected with authentication in production)
  app.get(`${apiPrefix}/contacts`, async (_req: Request, res: Response) => {
    try {
      const contacts = await storage.getAllContacts();
      return res.status(200).json({
        success: true,
        data: contacts
      });
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({
        success: false,
        message: "An error occurred while fetching contacts"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
