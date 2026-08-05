import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Reveal } from "./motion-primitives";

const items = [
  {
    quote:
      "Natnael turned a rough brief into a film that our whole team still shares. His edit rhythm and colour work are on another level.",
    name: "Maria Luna",
    role: "Marketing Lead, Dallol Hub",
    initials: "ML",
  },
  {
    quote:
      "He rebuilt our brand identity and the promo videos that followed doubled our engagement in a month. Reliable, fast, and genuinely creative.",
    name: "Tewodros Sintayehu",
    role: "Founder, Fanos Tech",
    initials: "TS",
  },
  {
    quote:
      "Our event coverage was delivered same-day and looked cinematic. Clients kept asking who shot it.",
    name: "Hanna Girma",
    role: "Event Producer",
    initials: "HG",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + items.length) % items.length);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, []);

  const t = items[i]!;

  return (
    <section className="relative mx-auto max-w-5xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Testimonials</p>
        <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
          Kind words
        </h2>
      </Reveal>

      <div className="relative mt-14 min-h-[19rem] sm:min-h-[16rem]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-[2rem] p-8 sm:p-12"
          >
            <Quote className="h-8 w-8 text-primary/60" aria-hidden="true" />
            <p className="mt-6 text-lg leading-relaxed text-foreground/90 sm:text-xl">
              "{t.quote}"
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {t.initials}
              </span>
              <span>
                <span className="block font-medium">{t.name}</span>
                <span className="block text-sm text-muted-foreground">{t.role}</span>
              </span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => go(-1)}
          className="glass grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-2">
          {items.map((it, idx) => (
            <button
              key={it.name}
              type="button"
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === i ? "w-7 bg-primary" : "w-1.5 bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => go(1)}
          className="glass grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
