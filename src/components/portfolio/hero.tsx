import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, Camera, Clapperboard, Play, Sparkles, Star } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import { MagneticButton } from "./magnetic-button";

const chips = [
  { label: "Video Editor", pos: "left-0 top-[26%]", delay: 0 },
  { label: "Videographer", pos: "left-[2%] top-[66%]", delay: 1.2 },
  { label: "Graphic Designer", pos: "right-[-2%] top-[32%]", delay: 0.3 },
  { label: "Motion Designer", pos: "right-[-6%] top-[52%]", delay: 0.9 },
  { label: "Digital Marketer", pos: "right-0 top-[72%]", delay: 1.5 },
];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-10 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary) 22%, transparent) 0%, transparent 70%)",
        }}
      />
      <FloatingDecor />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div style={reduced ? {} : { y: textY }}>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Hello there — welcome to my reel
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.98] tracking-tight"
          >
            <span className="text-gradient">Natnael</span>
            <br />
            <span className="text-primary">Abreham</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-3 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-primary-soft"
          >
            Video Editor · Videographer · Graphic Designer · Digital Marketer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground"
          >
            I transform ideas into compelling visual stories through cinematic editing, creative
            design, and strategic digital marketing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#work">
              View Portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Star className="h-4 w-4 text-primary" />
              Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-border shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
          >
            <motion.img
              src={portrait}
              alt="Portrait of Natnael Abreham in his editing studio"
              width={912}
              height={1104}
              className="h-full w-full object-cover"
              style={reduced ? {} : { y: imgY, scale: imgScale }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent"
            />
          </motion.div>

          {chips.map((c) => (
            <motion.span
              key={c.label}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 + c.delay * 0.2 }}
              className={`glass absolute z-10 hidden rounded-full px-3.5 py-2 text-[11px] font-medium whitespace-nowrap text-foreground/90 shadow-lg sm:block ${c.pos}`}
            >
              <motion.span
                className="flex items-center gap-1.5"
                animate={reduced ? {} : { y: [0, -7, 0] }}
                transition={{ duration: 5 + c.delay, repeat: Infinity, ease: "easeInOut" }}
              >
                <Star className="h-3 w-3 text-primary" />
                {c.label}
              </motion.span>
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingDecor() {
  const reduced = useReducedMotion();
  const items = [
    { Icon: Camera, cls: "left-[6%] top-[18%] h-10 w-10", d: 0 },
    { Icon: Play, cls: "right-[8%] top-[12%] h-8 w-8", d: 1.4 },
    { Icon: Clapperboard, cls: "left-[12%] bottom-[10%] h-9 w-9", d: 2.2 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {items.map(({ Icon, cls, d }, i) => (
        <motion.div
          key={i}
          className={`absolute text-primary/25 ${cls}`}
          animate={reduced ? {} : { y: [0, -18, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 9 + d, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className="h-full w-full" />
        </motion.div>
      ))}
      <div className="absolute inset-x-0 bottom-8 mx-auto flex max-w-5xl gap-1 px-8 opacity-[0.12]">
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="h-6 flex-1 rounded-[3px]"
            style={{
              background: i % 4 === 0 ? "var(--primary)" : "var(--foreground)",
              opacity: i % 3 === 0 ? 0.9 : 0.35,
            }}
          />
        ))}
      </div>
    </div>
  );
}
        
        