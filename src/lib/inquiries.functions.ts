import { createServerFn } from "@tanstack/react-start";
import { saveBrief } from "./storage.server";
import { inquirySchema } from "./inquiry-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { website: _honeypot, ...brief } = data;
    await saveBrief(brief);
    const sender = process.env["INQUIRY_FROM"];
    const token = process.env["RESEND_API_KEY"];
    let notified = false;
    if (sender && token && process.env["ENABLE_EMAIL"] === "true") {
      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(8000),
          headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json",
            "Idempotency-Key": data.id,
          },
          body: JSON.stringify({
            from: sender,
            to: ["sundayandink@gmail.com"],
            reply_to: data.email,
            subject: "Sunday & Ink consultation — " + brief.need,
            text: Object.entries(brief)
              .map(([key, value]) => key + ": " + value)
              .join("\n"),
          }),
        });
        notified = response.ok;
      } catch {
        /* The brief is already saved. */
      }
    }
    if (!notified) console.warn("Check project_inquiries for unemailed consultation", data.id);
    return { notified, received: true, reference: data.id.slice(0, 8).toUpperCase() };
  });
