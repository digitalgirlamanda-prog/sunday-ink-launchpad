import { MagneticLink, Reveal, SectionLabel } from "./primitives";
import { PACKAGES } from "@/lib/pricing-data";

const TIERS = [
  {
    name: "Essential",
    price: "$999",
    lead: "A serious first website, done properly.",
    turnaround: "Typical turnaround 7–10 business days, excluding client delays.",
    features: [
      "Custom website design",
      "Up to 5 pages",
      "Mobile-responsive build",
      "Contact / lead form",
      "Social integration",
      "Foundational on-page SEO",
      "Analytics setup",
      "Domain connection",
      "SSL / security setup",
      "2 revision rounds",
      "Launch support",
    ],
  },
  {
    name: "Signature",
    price: "$1,499",
    badge: "Most popular",
    lead: "Everything in Essential, built to convert harder.",
    turnaround: "Typical turnaround 10–14 business days, excluding client delays.",
    features: [
      "Up to 8 pages",
      "Elevated / custom design elements",
      "Conversion-focused structure",
      "Booking, payment or ecommerce integration where applicable",
      "Google Business integration",
      "Email / lead capture",
      "Expanded SEO foundations",
      "Enhanced interactions",
      "Analytics & conversion tracking",
      "3 revision rounds",
      "Priority launch support",
    ],
  },
  {
    name: "Elite",
    price: "From $2,499",
    lead: "Custom creative direction for a presence with more moving parts.",
    turnaround: "Custom quoted based on scope.",
    features: [
      "Up to 12 pages",
      "Custom creative direction",
      "Advanced integrations & functionality",
      "Custom forms and workflows",
      "Advanced conversion strategy",
      "Expanded SEO architecture",
      "Brand direction",
      "Launch campaign assets",
      "Priority development",
      "Strategy consultation",
      "3 revision rounds",
    ],
  },
];

const ADDONS = [
  ["Brand Starter", "$497"],
  ["Complete Brand Identity", "$997"],
  ["Brand + Website", "From $1,799"],
  ["Social Starter", "$297"],
  ["Social Management", "From $599/mo"],
  ["Website Care", "$79/mo"],
  ["Website Management", "$149/mo"],
  ["Vacation Rental Booking Management", "$149/mo"],
  ["Growth", "From $497/mo"],
];

const PROCESS = [
  ["01", "Choose your starting point", "Pick the package that fits the business you actually run — not the one you might run one day."],
  ["02", "We build the direction", "Type, imagery, voice and structure. You see a real page, not a moodboard."],
  ["03", "Refine the details", "Your revision rounds, used properly. We sweat the small type."],
  ["04", "Launch something unmistakable", "Domain, tracking, handover. Then it goes to work for you."],
];

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-ink px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[110rem]">
        <Reveal>
          <SectionLabel>Starting points</SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.1rem,6.4vw,5.4rem)] leading-[0.95] text-ivory">
            CLEAR NUMBERS. <span className="italic text-gold-foil">No mystery invoices.</span>
          </h2>
        </Reveal>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-dust">Every website includes custom design, mobile optimization, contact forms and SEO foundations. Choose by scale and what your business needs to do.</p>
        <div className="package-comparison mt-10 grid border-t border-border lg:grid-cols-3">
          {TIERS.map((t, i) => {
            const summary = PACKAGES[i];
            if (!summary) return null;
            return (
              <article key={t.name} className="package-edition min-w-0 border-b border-border py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <p className={`mb-5 text-xs uppercase ${summary.recommended ? "text-signal" : "text-dust"}`}>Edition 0{i + 1} / {summary.recommended ? "Recommended · Most popular" : i === 0 ? "The foundations" : "Custom ambition"}</p>
                <h3 className="font-display text-5xl leading-none text-ivory">{t.name}</h3>
                <p className="mt-5 font-sans text-3xl font-medium text-ivory">{summary.price}</p>
                <p className="package-audience mt-5 text-sm leading-relaxed text-dust">{summary.audience}</p>
                <dl className="mt-6 text-sm">
                  <div className="flex justify-between border-t border-border py-3"><dt className="text-dust">Pages</dt><dd className="text-ivory">Up to {summary.pages}</dd></div>
                  <div className="flex justify-between border-t border-border py-3"><dt className="text-dust">Revision rounds</dt><dd className="text-ivory">{summary.revisions}</dd></div>
                  <div className="flex justify-between gap-3 border-t border-border py-3"><dt className="text-dust">Turnaround</dt><dd className="text-right text-ivory">{summary.timeline}</dd></div>
                </dl>
                <p className="package-difference border-t border-border pt-5 text-sm leading-relaxed text-ivory">{summary.difference}</p>
                <div className="mt-7"><MagneticLink href="#start" variant={summary.recommended ? "gold" : "ghost"} className="w-full">Choose {t.name}</MagneticLink></div>
                <details className="mt-6 border-t border-border pt-5">
                  <summary className="cursor-pointer text-sm text-dust">Full inclusions</summary>
                  <p className="mt-4 text-sm leading-relaxed text-dust">{t.lead}</p>
                  <ul className="mt-4 space-y-3">
                    {(i === 1 ? [...(TIERS[0]?.features ?? []), ...t.features] : t.features).map(f => <li key={f} className="border-b border-border/50 pb-3 text-sm leading-relaxed text-ivory">{f}</li>)}
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-dust">{t.turnaround}</p>
                </details>
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-dust">Typical turnaround excludes client delays. Elite is quoted to your scope.</p>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
          <div>
            <SectionLabel>Branding &amp; ongoing</SectionLabel>
            <ul className="mt-8 columns-1 gap-12 md:columns-2">
              {ADDONS.map(([name, price]) => (
                <li
                  key={name}
                  className="group mb-6 flex items-baseline gap-3 break-inside-avoid"
                >
                  <span className="font-display text-lg leading-snug text-ivory transition-colors duration-500 group-hover:text-gold md:text-xl">
                    {name}
                  </span>
                  <span aria-hidden className="flex-1 border-b border-dotted border-border" />
                  <span className="shrink-0 text-[0.68rem] uppercase tracking-[0.2em] text-gold">
                    {price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* How it works — the experience, as a paper note */}
          <Reveal delay={120}>
            <aside
              className="paper-grain relative rotate-[-0.8deg] bg-paper p-7 text-ink md:p-10"
              style={{ boxShadow: "var(--shadow-paper)" }}
            >
              <SectionLabel tone="oxblood">How it works</SectionLabel>
              <ol className="mt-8 space-y-7">
                {PROCESS.map(([n, title, body]) => (
                  <li key={n} className="grid grid-cols-[2.2rem_1fr] gap-x-4">
                    <span className="pt-1 text-[0.62rem] tracking-[0.28em] text-ink-soft/70">
                      {n}
                    </span>
                    <div>
                      <h4 className="font-display text-xl leading-tight md:text-2xl">{title}</h4>
                      <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-9 border-t border-paper-line pt-5 text-[0.75rem] leading-relaxed text-ink-soft/80">
                Third-party software, domain, hosting/subscriptions and premium integrations are
                separate unless included in your proposal. Additional revisions outside your package
                are billed separately.
              </p>
              <span className="stamp absolute -right-2 -top-3 text-moss md:-right-4">
                No surprises
              </span>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
