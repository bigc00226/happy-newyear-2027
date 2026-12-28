import { Backdrop } from "@/components/atmosphere/Backdrop";
import { ParticleField } from "@/components/atmosphere/ParticleField";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Achievements } from "@/components/sections/Achievements";
import { Challenge } from "@/components/sections/Challenge";
import { Closing } from "@/components/sections/Closing";
import { Greeting } from "@/components/sections/Greeting";
import { Hero } from "@/components/sections/Hero";
import { Overture } from "@/components/sections/Overture";
import { Portfolio } from "@/components/sections/Portfolio";
import { Services } from "@/components/sections/Services";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { siteConfig } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  sameAs: [siteConfig.links.works, siteConfig.links.profile],
  knowsAbout: ["Web Development", "Web System Development", "AI Development", "Mobile Application Development"],
};

export default function Home() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip-link">
        本文へスキップ
      </a>
      <Backdrop />
      <ParticleField />
      <Header />
      <main id="main">
        <Overture>
          <Hero />
          <Greeting />
        </Overture>
        <Achievements />
        <Challenge />
        <Services />
        <Portfolio />
        <Closing />
      </main>
      <Footer />
    </MotionProvider>
  );
}
