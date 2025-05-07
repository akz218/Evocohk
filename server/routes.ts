import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactInsertSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes prefix
  const apiPrefix = "/api";
  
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
