import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/portfolio/site-nav";
import { CursorGlow } from "@/components/portfolio/cursor-glow";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Skills } from "@/components/portfolio/skills";
import { Experience } from "@/components/portfolio/experience";
import { Work } from "@/components/portfolio/work";
import { Services } from "@/components/portfolio/services";
import { Testimonials } from "@/components/portfolio/testimonials";
import { Contact, SiteFooter } from "@/components/portfolio/contact";

const title = "Natnael Abreham — Video Editor, Videographer & Designer";
const description =
  "Cinematic video editing, videography, graphic design and digital marketing by Natnael Abreham. Creating visual stories that inspire.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Natnael Abreham",
          jobTitle: "Video Editor, Videographer, Graphic Designer, Digital Marketer",
          email: "natnaelabreham2005@gmail.com",
          telephone: "0932077017",
          sameAs: ["https://www.instagram.com/coyg_nati"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CursorGlow />
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
