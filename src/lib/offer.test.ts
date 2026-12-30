import { describe, it, expect } from "vitest";
import { PACKAGES } from "./pricing-data";
import { inquirySchema } from "./inquiry-schema";

it("pairs monthly rates with setup fees", () =>
  expect(PACKAGES.map((p) => [p.name, p.price, p.setup])).toEqual([
    ["Essentials", "$749", "$1,499"],
    ["AI Receptionist Pro", "$1,499", "$2,999"],
    ["Business Automation Suite", "$2,499", "$4,999"],
  ]));

const brief = {
  id: "12345678-1234-4234-8234-123456789abc",
  name: "Test",
  business: "Test business",
  email: "test@example.com",
  need: "Website",
  budget: "Not sure yet",
  details: "Custom business website",
  url: "",
  website: "",
};
describe("Inquiry validation", () => {
  it("accepts a complete project brief", () =>
    expect(inquirySchema.safeParse(brief).success).toBe(true));
  it("rejects invalid email", () =>
    expect(inquirySchema.safeParse({ ...brief, email: "invalid" }).success).toBe(false));
  it("rejects blank project details", () =>
    expect(inquirySchema.safeParse({ ...brief, details: "   " }).success).toBe(false));
  it("rejects filled spam trap", () =>
    expect(inquirySchema.safeParse({ ...brief, website: "spam" }).success).toBe(false));
});
