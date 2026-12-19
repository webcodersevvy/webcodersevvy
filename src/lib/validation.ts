import { z } from "astro/zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.email("Valid email is required"),
  projectType: z.string().trim().min(1, "Project type is required"),
  budget: z.string().trim().optional().default(""),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)"),
  whiteLabel: z.boolean().default(false),
  website: z.string().max(0).optional(),
});

export type Inquiry = z.infer<typeof inquirySchema>;
