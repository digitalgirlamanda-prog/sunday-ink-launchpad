import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { NEEDS, inquirySchema } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiries.functions";

import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notified, setNotified] = useState(false);
  const [reference, setReference] = useState("");
  const submissionId = useRef<string | null>(null);
  const sendInquiry = useServerFn(submitInquiry);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    submissionId.current ??= crypto.randomUUID();
    const parsed = inquirySchema.safeParse({
      ...Object.fromEntries(data),
      budget: "Not sure yet",
      details: "Industry: " + data.get("industry") + "\n" + data.get("message"),
      id: submissionId.current,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    setSending(true);
    try {
      const result = await sendInquiry({ data: parsed.data });
      setNotified(result.notified);
      setReference(result.reference);
      form.reset();
    } catch {
      setError(
        "Your inquiry could not be saved. Your details are still here — please try again, or email Amanda directly.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="start" className="brief">
      <div>
        <small>Consultation request</small>
        <h2>
          Let’s talk about <i>your business.</i>
        </h2>
        <p>Tell us where you need a hand. We’ll follow up by email to arrange a conversation.</p>
        <a href="mailto:sundayandink@gmail.com">sundayandink@gmail.com</a>
      </div>
      {reference ? (
        <div role="status">
          <h3>Request saved.</h3>
          <p>Reference {reference}</p>
          <p>
            {notified
              ? "Thank you. We’ll follow up by email."
              : "Our inbox alert is offline. Your request is stored. You can also email us directly with this reference."}
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <input hidden aria-hidden name="website" autoComplete="off" />
          <label>
            Your name
            <input name="name" required autoComplete="name" maxLength={100} />
          </label>
          <label>
            Business name
            <input name="business" required autoComplete="organization" maxLength={150} />
          </label>
          <label className="full">
            Email address
            <input type="email" name="email" required autoComplete="email" maxLength={255} />
          </label>
          <label>
            Industry
            <select name="industry" required defaultValue="">
              <option value="" disabled>
                Select industry
              </option>
              {["Dental", "Med spa", "Home services", "Hospitality", "Other"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Service interest
            <select id="need" name="need" required defaultValue="">
              <option disabled value="">
                Select service
              </option>
              {NEEDS.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="full">
            What would you like help with? (optional)
            <textarea name="message" rows={2} maxLength={4500} />
          </label>
          <div className="full">
            Please leave out customer and health information. <a href="/privacy">Privacy policy</a>
          </div>
          {error && (
            <p className="full" role="alert">
              {error}
            </p>
          )}
          <Button
            variant="signature"
            size="signature"
            className="pill full"
            disabled={sending}
            type="submit"
          >
            {sending ? "Saving…" : "Request a consultation"}
            <ArrowUpRight />
          </Button>
        </form>
      )}
    </section>
  );
}
