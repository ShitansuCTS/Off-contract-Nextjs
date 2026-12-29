import { z } from "zod";

export const productInquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(254),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(30, "Phone number is too long"),
  message: z.string().trim().min(3, "Add a short message").max(5000, "Message is too long"),
});
