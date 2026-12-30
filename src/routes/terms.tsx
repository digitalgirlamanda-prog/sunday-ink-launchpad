import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of use — Sunday & Ink" }] }),
  component: Terms,
});
function Terms() {
  return (
    <main className="policy">
      <a href="/">← Sunday &amp; Ink</a>
      <h1>Terms of use</h1>
      <p>
        These terms govern use of the Sunday &amp; Ink website. By using this site you agree to
        these terms. If you disagree, please do not use the site.
      </p>
      <h2>Requests and pricing</h2>
      <p>
        Requesting a consultation or a preview rate does not reserve an appointment, start a
        subscription or authorize a charge. Prices are in US dollars. Monthly fees and one-time
        setup charges are separate. The preview offer applies only to eligible recipients during the
        period stated on that page. Final scope, start dates, usage limits, taxes, payment,
        cancellation and refund terms must be agreed separately before paid work begins. A signed
        service agreement governs that work.
      </p>
      <h2>Examples and estimates</h2>
      <p>
        June is an AI demonstration. Conversations and availability are illustrative and may contain
        errors. No appointment or emergency dispatch is made. Do not rely on June for health, safety
        or professional advice. Use fictional details, and contact local emergency services for
        emergencies.
      </p>
      <p>
        Calculations depend on assumptions. Portfolio concepts and interactive examples illustrate
        design possibilities. We do not promise rankings, call coverage, bookings or revenue
        results.
      </p>
      <h2>Permitted use</h2>
      <p>
        Use the site lawfully and only provide information you are authorized to share. Do not
        submit spam, interfere with the service, bypass limits or try to access others’ submissions.
        We may restrict abusive use. Content and designs belong to their respective owners. Viewing
        the site does not grant permission to reuse them commercially.
      </p>
      <h2>Availability and responsibility</h2>
      <p>
        Features and offers may change or be unavailable. Third-party sites have their own terms. To
        the extent permitted by law, the website is provided as available and we disclaim liability
        for indirect losses from relying on demonstrations or estimates. These terms do not restrict
        rights that cannot legally be waived.
      </p>
      <p>
        Changes apply to future use when posted. See our <a href="/privacy">privacy policy</a> or
        contact <a href="mailto:sundayandink@gmail.com">sundayandink@gmail.com</a> with questions.
      </p>
    </main>
  );
}
