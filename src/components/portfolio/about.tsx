import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Reveal, RevealGroup, Item } from "./motion-primitives";

const stats = [
  { value: 2, suffix: "+", label: "Years creating" },
  { value: 15, suffix: "+", label: "Projects delivered" },
  { value:4, suffix: "+", label: "Brands supported" },
  { value: 8, suffix: "+", label: "Tools mastered" },
];

const traits = ["Creativity", "Teamwork", "Communication", "Branding", "Storytelling"];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="text-4xl font-bold text-primary sm:text-5xl">
      {n}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">About</p>
          <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight">
            Storytelling first,
            <br />
            <span className="text-muted-foreground">pixels second.</span>
          </h2>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a passionate creative who blends filmmaking, branding, and digital marketing into
              content that actually moves people. From the first frame of a concept to the final
              colour grade and the campaign that carries it, I care about the whole arc of a story.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              I currently create with{" "}
              <span className="font-medium text-foreground">Dallol Hub</span> and{" "}
              <span className="font-medium text-foreground">Fanos Tech</span>, producing everything
              from event coverage and promotional films to brand systems and social campaigns.
            </p>
          </Reveal>

          <RevealGroup className="mt-8 flex flex-wrap gap-2.5">
            {traits.map((t) => (
              <Item key={t}>
                <span className="glass rounded-full px-4 py-2 text-sm text-foreground/90">{t}</span>
              </Item>
            ))}
          </RevealGroup>
        </div>
      </div>

      <RevealGroup className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Item key={s.label}>
            <div className="glass h-full rounded-3xl p-6 transition-colors duration-300 hover:bg-surface-2">
              <Counter to={s.value} suffix={s.suffix} />
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          </Item>
        ))}
      </RevealGroup>
    </section>
  );
}
