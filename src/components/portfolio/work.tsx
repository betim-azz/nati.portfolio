import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play } from "lucide-react";
import { Reveal } from "./motion-primitives";
import commercial from "@/assets/work-commercial.jpg";
import corporate from "@/assets/work-corporate.jpg";
import reels from "@/assets/work-reels.jpg";
import event from "@/assets/work-event.jpg";
import photo from "@/assets/work-photo.jpg";
import graphic from "@/assets/work-graphic.jpg";
import brand from "@/assets/work-brand.jpg";

type Project = {
  title: string;
  category: string;
  blurb: string;
  src: string;
  alt: string;
  ratio: string;
};

const projects: Project[] = [
  
  {
    title: "Dallol Hub Founders",
    category: "video Editing",
    blurb: "Interview series with narrative cutaways",
    src: corporate,
    alt: "Corporate video interview lit with softboxes",
    ratio: "aspect-[4/5]",
  },
  {
    title: "Fanos Reels Vol. 3",
    category: "Video Editing",
    blurb: "Vertical series that tripled reach",
    src: reels,
    alt: "Smartphone on a gimbal filming a vertical reel",
    ratio: "aspect-[4/5]",
  },
  
  
  
  {
    title: "Fanos Tech Identity",
    category: "Brand Identity",
    blurb: "Logo, stationery and brand rules",
    src: brand,
    alt: "Brand identity stationery flatlay on a dark surface",
    ratio: "aspect-[4/3]",
  },
  
];

const categories = [
  "All",
  "Video Editing",
  "Commercial Ads",
  "Corporate Videos",
  "Social Media Reels",
  "Event Coverage",
  "Photography",
  "Graphic Design",
  "Brand Identity",
];

export function Work() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Portfolio</p>
        <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
          Selected work
        </h2>
      </Reveal>

      <Reveal className="mt-9">
        <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                active === c
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-border"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className={`w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:blur-[2px] ${p.ratio}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
                <span className="text-[11px] uppercase tracking-[0.18em] text-primary">
                  {p.category}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 max-h-0 overflow-hidden text-sm text-muted-foreground opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100">
                  {p.blurb}
                </p>
              </div>
              <span className="glass absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full opacity-0 transition-all duration-500 group-hover:opacity-100">
                <Play className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
              </span>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
