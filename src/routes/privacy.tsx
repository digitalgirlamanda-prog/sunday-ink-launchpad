import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy policy — Sunday & Ink" }] }),
  component: Privacy,
});
function Privacy() {
  return (
    <main className="policy">
      <a href="/">← Sunday &amp; Ink</a>
      <h1>Privacy policy</h1>
      <p>
        This policy covers the Sunday &amp; Ink website, consultation requests, preview offers and
        receptionist demonstrations.
      </p>
      <h2>Inquiries</h2>
      <p>
        When you submit a form, we store your contact and business details, selected services,
        industry or preview request, any notes you provide, a timestamp and a reference number. The
        preview form may also collect an optional phone number. We use this information to answer
        you, discuss services and manage your request. Please do not submit patient records,
        financial information or confidential client details.
      </p>
      <h2>Storage and delivery</h2>
      <p>
        The public site uses ChatGPT Sites and Cloudflare infrastructure, including a private D1
        database. Authorized site administrators can review submissions. When email notifications
        are enabled, Resend delivers the request to our Gmail inbox. Direct email is handled by your
        provider and Google. Providers may process data outside your country. We use HTTPS and
        restrict database access, but no system can guarantee complete security.
      </p>
      <h2>Voice and calculators</h2>
      <p>
        Scripted samples and missed-revenue estimates run in your browser. They do not need
        microphone access. When available, a live call requires your permission and transmits audio
        to OpenAI for a real-time AI response. Use fictional details only. End the call to stop
        microphone use. You can revoke permission in browser settings. This site does not save call
        audio or transcripts in the inquiry database. Provider processing and retention are governed
        by <a href="https://openai.com/policies/privacy-policy/">OpenAI’s privacy policy</a>.
      </p>
      <h2>Technical data and links</h2>
      <p>
        Hosting providers may process IP addresses, browser details, request times, cookies and logs
        for security and operation. We count call attempts to limit usage. The portfolio loads fonts
        from Google. External links are subject to their own privacy policies. We do not sell
        inquiry details or use them for targeted advertising.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        Requests remain in our records until deleted. There is no automatic deletion schedule.
        Contact us to request access, correction or deletion, or to object to processing. We may
        verify your identity and retain information required by law. Depending on where you live you
        may have additional rights, including contacting your local privacy authority.
      </p>
      <p>
        We update this page when practices change. Contact Sunday &amp; Ink at{" "}
        <a href="mailto:sundayandink@gmail.com">sundayandink@gmail.com</a>.
      </p>
      <a href="/terms">Terms of use →</a>
    </main>
  );
}
