import { db } from "@db";
import { contacts } from "@shared/schema";
import { eq } from "drizzle-orm";

export const storage = {
  // Contact form submissions
  async saveContact(contactData: typeof contacts.$inferInsert) {
    try {
      const [savedContact] = await db.insert(contacts).values(contactData).returning();
      return savedContact;
    } catch (error) {
      console.error("Error saving contact:", error);
      throw error;
    }
  },
  
  async getContactById(id: number) {
    try {
      return await db.query.contacts.findFirst({
        where: eq(contacts.id, id)
      });
    } catch (error) {
      console.error("Error getting contact:", error);
      throw error;
    }
  },
  
  async getAllContacts() {
    try {
      return await db.query.contacts.findMany({
        orderBy: (contacts, { desc }) => [desc(contacts.createdAt)]
      });
    } catch (error) {
      console.error("Error getting all contacts:", error);
      throw error;
    }
  }
};
