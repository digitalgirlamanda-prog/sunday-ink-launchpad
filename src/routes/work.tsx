import { Shift } from "@/components/site/Shift";
import { Work } from "@/components/site/Work";
import { Specialty } from "@/components/site/Specialty";
import { RevenueMath } from "@/components/site/RevenueMath";
import { Craft } from "@/components/site/Craft";
import { createFileRoute } from "@tanstack/react-router";
import { InkFilters } from "@/components/site/InkStroke";
export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [{ title: "Design portfolio & rental tools — Sunday & Ink" }],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Montserrat:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: () => (
    <main className="archive">
      <InkFilters />
      <div className="back">
        <a href="/">← Sunday &amp; Ink</a>
        <a href="#math">Rental calculator ↓</a>
      </div>
      <p className="back">
        Design concepts and interactive examples. These illustrate creative direction and
        hypothetical scenarios, not verified client outcomes.
      </p>
      <Work />
      <Shift />
      <Specialty />
      <RevenueMath />
      <Craft />
    </main>
  ),
});
