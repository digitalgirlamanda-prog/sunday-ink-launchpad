import { describe, it, expect } from "bun:test";
import { PACKAGES } from "./pricing-data";
import { inquirySchema } from "./inquiry-schema";

describe("Package comparison", () => {
  it("keeps Essential at $999 with 5 pages and 2 revisions", () => {
    expect(PACKAGES[0]).toMatchObject({ price: "$999", pages: 5, revisions: 2 });
  });
  it("keeps Signature at $1,499 with 8 pages and 3 revisions", () => {
    expect(PACKAGES[1]).toMatchObject({ price: "$1,499", pages: 8, revisions: 3, recommended: true });
  });
  it("keeps Elite from $2,499 with 12 pages and 3 revisions", () => {
    expect(PACKAGES[2]).toMatchObject({ price: "From $2,499", pages: 12, revisions: 3 });
  });
  it("recommends only Signature", () => {
    expect(PACKAGES.filter(p => p.recommended).map(p => p.name)).toEqual(["Signature"]);
  });
});

const brief = { id: "12345678-1234-4234-8234-123456789abc", name: "Test", business: "Test business", email: "test@example.com", need: "Website", budget: "Not sure yet", details: "Custom business website", url: "", website: "" };
describe("Inquiry validation", () => {
  it("accepts a complete project brief", () => expect(inquirySchema.safeParse(brief).success).toBe(true));
  it("rejects invalid email", () => expect(inquirySchema.safeParse({ ...brief, email: "invalid" }).success).toBe(false));
  it("rejects blank project details", () => expect(inquirySchema.safeParse({ ...brief, details: "   " }).success).toBe(false));
  it("rejects filled spam trap", () => expect(inquirySchema.safeParse({ ...brief, website: "spam" }).success).toBe(false));
});