import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { Reveal } from "./motion-primitives";

const roles = [
  {
    company: "Dallol Hub",
    title: "Creative Media Team",
    period: "Present",
    items: ["Video Editing", "Videography", "Social Media Content", "Event Coverage"],
  },
  {
    company: "Fanos Tech",
    title: "Creative Designer & Digital Marketer",
    period: "Present",
    items: ["Branding", "Promotional Videos", "Social Media Marketing", "Graphic Design"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Experience</p>
        <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
          Where I create
        </h2>
      </Reveal>

      <div className="relative mt-14 pl-8 sm:pl-12">
        <motion.span
          aria-hidden="true"
          className="absolute left-[3px] top-2 w-px origin-top bg-gradient-to-b from-primary via-primary/40 to-transparent sm:left-[15px]"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ height: "100%" }}
        />
        <div className="flex flex-col gap-8">
          {roles.map((r, i) => (
            <Reveal key={r.company} delay={i * 0.12}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-7 grid h-[9px] w-[9px] place-items-center rounded-full bg-primary shadow-[0_0_0_5px_color-mix(in_oklab,var(--primary)_18%,transparent)] sm:-left-12 sm:ml-[6px]"
                />
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 240, damping: 20 }}
                  className="glass rounded-3xl p-7 sm:p-9"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
                    <h3 className="text-xl font-semibold">{r.company}</h3>
                    <span className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted-foreground">
                      {r.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-primary-soft">{r.title}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {r.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-primary"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
