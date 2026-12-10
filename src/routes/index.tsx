import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { AiHuman } from "@/components/site/AiHuman";
import { CrystalBand } from "@/components/site/CrystalBand";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { About } from "@/components/site/About";
import { Portfolio } from "@/components/site/Portfolio";
import { Pricing } from "@/components/site/Pricing";
import { Contact } from "@/components/site/Contact";
import { Marquee, Footer } from "@/components/site/Footer";

const title = "MICH Digital · Kreative hjemmesider til små virksomheder";
const description = "Kreative, brugervenlige hjemmesider med særligt fokus på små lokale virksomheder nær Solrød. AI-hastighed møder UX-design og menneskelig kreativitet.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <AiHuman />
        <CrystalBand />
        <Services />
        <Process />
        <About />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
