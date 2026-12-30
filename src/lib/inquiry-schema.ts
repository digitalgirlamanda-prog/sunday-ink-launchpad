import { PACKAGES } from "./pricing-data";
import { z } from "zod";

export const NEEDS = [
  PACKAGES[0].name,
  PACKAGES[1].name,
  PACKAGES[2].name,
  "AI receptionist",
  "Business automation",
  "Website",
  "Branding",
  "Website + Brand",
  "Vacation Rental Direct Booking",
  "Social",
  "Not sure",
] as const;
export const BUDGETS = [
  "Under $1,000",
  "$1,000 – $1,500",
  "$1,500 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export const inquirySchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  business: z.string().trim().min(1, "Please enter your business name.").max(150),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  url: z.string().trim().max(500).default(""),
  need: z.enum(NEEDS),
  budget: z.enum(BUDGETS),
  details: z.string().trim().min(1, "Please describe your project.").max(5000),
  website: z.string().max(0, "Unable to submit this inquiry.").default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
