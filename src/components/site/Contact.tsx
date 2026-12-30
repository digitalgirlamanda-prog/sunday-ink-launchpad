import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { NEEDS, BUDGETS, inquirySchema } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiries.functions";
import { Reveal, SectionLabel } from "./primitives";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const fieldClass =
  "w-full border-0 border-b border-paper-line bg-transparent px-0 py-3 text-ink placeholder:text-ink-soft/50 transition-colors duration-500 focus:border-oxblood focus:outline-none";

export function Contact() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notified,setNotified]=useState(false)
  const [reference, setReference] = useState("");
  const submissionId = useRef<string | null>(null);
  const sendInquiry = useServerFn(submitInquiry);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    submissionId.current ??= crypto.randomUUID();
    const parsed = inquirySchema.safeParse({ ...Object.fromEntries(data), id: submissionId.current });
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
      setError("Your inquiry could not be saved. Your details are still here — please try again, or email Amanda directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="start" className="surface-grain relative overflow-hidden bg-ink px-5 py-24 md:px-10 md:py-36">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[-10rem] left-[-4rem] select-none font-display text-[32rem] italic leading-none text-gold/[0.05]"
      >
        &amp;
      </span>
      <div className="relative mx-auto grid max-w-[110rem] gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <Reveal>
            <SectionLabel>Request a consultation</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,7vw,6rem)] leading-[0.9] text-ivory">
              LET&rsquo;S MAKE YOUR BUSINESS{" "}
              <span className="italic text-gold-foil">hard to forget.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              Tell us about the business and what you need it to do. We&rsquo;ll come back with a
              straight answer on scope, timeline and the right starting point.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <a href="mailto:sundayandink@gmail.com" className="rule-draw mt-8 inline-block text-sm text-gold">
              Not sure where to start? Email Amanda directly.
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          {/* The brief sheet */}
          <div className="relative">
            {reference ? (
              <div role="status" className="paper-grain bg-paper p-8 text-ink md:p-12">
                <p className="text-xs uppercase text-ink-soft">Sunday &amp; Ink — brief received</p>
                <h3 className="mt-6 font-display text-4xl leading-tight">Your project starts here.</h3>
                <p className="mt-6 text-sm leading-relaxed text-ink-soft">Your consultation request is saved. {notified ? "We’ll reply by email." : <a className="underline" href="mailto:sundayandink@gmail.com">Email notification unavailable. Contact Amanda directly with your reference.</a>}</p>
                <p className="mt-6 border-t border-paper-line pt-4 text-xs text-ink-soft">Reference {reference}</p>
                <Button variant="signature" size="signature" className="signature-ink mt-8 w-full" onClick={() => { setReference(""); submissionId.current = null; }}>
                  <span className="signature-label">Send another inquiry</span>
                  <span className="signature-direction" aria-hidden><ArrowUpRight /></span>
                </Button>
              </div>
            ) : <form
              onSubmit={onSubmit}
              className="paper-grain relative rotate-[-0.5deg] space-y-7 bg-paper p-6 text-ink md:p-10"
              style={{ boxShadow: "var(--shadow-paper)" }}
            >
              <p className="text-[0.55rem] uppercase tracking-[0.34em] text-ink-soft/60">
                Sunday &amp; Ink — project brief
              </p>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Leave this empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    Name
                  </label>
                  <input id="name" name="name" required maxLength={100} autoComplete="name" className={fieldClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="business" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    Business name
                  </label>
                  <input id="business" name="business" required maxLength={150} className={fieldClass} placeholder="Business name" />
                </div>
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required maxLength={255} autoComplete="email" className={fieldClass} placeholder="you@business.com" />
                </div>
                <div>
                  <label htmlFor="url" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    Website / social <span className="text-ink-soft/50">(optional)</span>
                  </label>
                  <input id="url" name="url" maxLength={500} className={fieldClass} placeholder="link" />
                </div>
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="need" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    What do you need?
                  </label>
                  <select id="need" name="need" required defaultValue="" className={`${fieldClass} [&>option]:bg-paper`}>
                    <option value="" disabled>
                      Select one
                    </option>
                    {NEEDS.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                    Approximate budget
                  </label>
                  <select id="budget" name="budget" required defaultValue="" className={`${fieldClass} [&>option]:bg-paper`}>
                    <option value="" disabled>
                      Select a range
                    </option>
                    {BUDGETS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="details" className="text-[0.6rem] uppercase tracking-[0.3em] text-oxblood">
                  Project description
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  maxLength={5000}
                  className={`${fieldClass} resize-none`}
                  placeholder="What are you selling, who buys it, and what isn't working right now?"
                />
              </div>

              {error && <p role="alert" className="text-sm leading-relaxed text-oxblood">{error}</p>}
              <Button
                variant="signature"
                size="signature"
                type="submit"
                disabled={sending}
                className="signature-ink w-full"
              >
                <span aria-hidden className="signature-amp">&amp;</span>
                <span className="signature-label">{sending ? "Sending your brief…" : "Request a consultation"}</span>
                <span className="signature-direction" aria-hidden><ArrowUpRight /></span>
              </Button>
              <p className="text-xs text-ink-soft">Sent directly and securely. No commitment.</p>
            </form>}
            <span className="stamp absolute -top-3 right-4 text-gold">New project</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
