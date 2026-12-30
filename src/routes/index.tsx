import { Opportunity } from "@/components/site/Opportunity";
import { Studio, Plans } from "@/components/site/Studio";
import { createFileRoute } from "@tanstack/react-router";
import { InkFilters } from "@/components/site/InkStroke";

import { Services } from "@/components/site/Services";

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
        <Opportunity />
        <Services />
        <Plans />

        <Contact />
      </main>
      <Footer />
    </>
  );
}
