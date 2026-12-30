import { Studio, Plans } from "@/components/site/Studio";
import { createFileRoute } from "@tanstack/react-router";
import { InkFilters } from "@/components/site/InkStroke";
import { Shift } from "@/components/site/Shift";
import { Work } from "@/components/site/Work";
import { Services } from "@/components/site/Services";
import { Specialty } from "@/components/site/Specialty";
import { RevenueMath } from "@/components/site/RevenueMath";
import { Craft } from "@/components/site/Craft";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const TITLE = "Sunday & Ink — AI Receptionists, Automation & Web Design";
const DESCRIPTION =
  "Try an AI receptionist for your med spa, dental practice or home service business. Explore automation, custom web development and branding by Sunday & Ink.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Montserrat:wght@400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Sunday & Ink",
          slogan: "AI Receptionists, Automation & Web Design",
          description: DESCRIPTION,
          serviceType: [
            "AI receptionists",
            "Business automation",
            "Web design",
            "Brand identity",
            "Digital growth",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <InkFilters />
      <main>
        <Studio />
        <Services />
        <Plans />
        <Shift />
        <Work />

        <Specialty />
        <RevenueMath />
        <Craft />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
