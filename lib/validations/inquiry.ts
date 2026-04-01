import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().optional(),
  checkIn: z.string().min(1, "Select a check-in date."),
  checkOut: z.string().min(1, "Select a check-out date."),
  guests: z.coerce.number().int().min(1).max(8),
  message: z.string().min(10, "Please add a short message."),
  website: z.string().max(0).optional(),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;
