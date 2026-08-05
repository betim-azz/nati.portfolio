import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Reveal, RevealGroup, Item } from "./motion-primitives";

const skills = [
  { name: "Video Editing", stars: 5 },
  { name: "Videography", stars: 5 },
  { name: "Graphic Design", stars: 4 },
  { name: "Digital Marketing", stars: 4 },
  { name: "Motion Graphics", stars: 4 },
  { name: "Photography", stars: 4 },
  { name: "Adobe Premiere Pro", stars: 5 },
  { name: "After Effects", stars: 4 },
  { name: "Photoshop", stars: 5 },
  { name: "Illustrator", stars: 4 },
  { name: "CapCut", stars: 5 },
  { name: "DaVinci Resolve", stars: 4 },
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Skills</p>
        <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
          The toolkit behind the craft
        </h2>
      </Reveal>

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <Item key={s.name}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="glass group h-full rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-medium">{s.name}</h3>
                <span
                  className="flex shrink-0 gap-0.5"
                  aria-label={`${s.stars} out of 5`}
                  role="img"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < s.stars ? "fill-primary text-primary" : "text-muted-foreground/40"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </span>
              </div>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary-soft to-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.stars * 20}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          </Item>
        ))}
      </RevealGroup>
    </section>
  );
}
