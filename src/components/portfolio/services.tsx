import { motion } from "motion/react";
import { Camera, Clapperboard, Film, Megaphone, PenTool, Share2, Sparkles } from "lucide-react";
import { Reveal, RevealGroup, Item } from "./motion-primitives";

const services = [
  { Icon: Film, title: "Cinematic Promos", text: "Concept-to-delivery promotional films with a filmic grade." },
  { Icon: Clapperboard, title: "Video Editing", text: "Pacing, sound design, colour and titles that hold attention." },
  { Icon: PenTool, title: "Graphic Design", text: "Posters, decks, thumbnails and print-ready collateral." },
  { Icon: Share2, title: "Social Content", text: "Reels, shorts and series built for the feed." },
  { Icon: Megaphone, title: "Marketing Campaigns", text: "Strategy, creative and reporting across channels." },
  { Icon: Sparkles, title: "Brand Identity", text: "Logo systems, type, colour and usage guidelines." },
  { Icon: Camera, title: "Photo & Video", text: "On-location shoots, events, products and portraits." },
];

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Services</p>
        <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
          How I can help
        </h2>
      </Reveal>

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ Icon, title, text }) => (
          <Item key={title}>
            <motion.div
              whileHover={{ y: -7 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              className="glass group relative h-full overflow-hidden rounded-3xl p-7"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "color-mix(in oklab, var(--primary) 40%, transparent)" }}
              />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="relative mt-6 text-lg font-semibold">{title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </motion.div>
          </Item>
        ))}
      </RevealGroup>
    </section>
  );
}
