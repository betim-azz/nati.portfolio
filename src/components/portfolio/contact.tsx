import { motion } from "motion/react";
import { Instagram, Mail, Phone } from "lucide-react";
import { Reveal, RevealGroup, Item } from "./motion-primitives";
import { MagneticButton } from "./magnetic-button";

const links = [
  {
    Icon: Mail,
    label: "Email",
    value: "natnaelabreham2005@gmail.com",
    href: "mailto:natnaelabreham2005@gmail.com",
  },
  { Icon: Phone, label: "Phone", value: "0932077017", href: "tel:+251932077017" },
  {
    Icon: Instagram,
    label: "Instagram",
    value: "@coyg_nati",
    href: "https://www.instagram.com/coyg_nati",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="glass grain relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--primary) 26%, transparent) 0%, transparent 70%)",
          }}
        />
        <Reveal className="relative">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Contact</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight">
            Let's make something <span className="text-gradient">worth watching</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Available for freelance edits, shoots, brand work and campaigns.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-10">
          <MagneticButton href="mailto:natnaelabreham2005@gmail.com">
            <Mail className="h-4 w-4" />
            Start a project
          </MagneticButton>
        </Reveal>

        <RevealGroup className="relative mt-14 grid gap-4 sm:grid-cols-3">
          {links.map(({ Icon, label, value, href }) => (
            <Item key={label}>
              <motion.a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 250, damping: 18 }}
                className="glass group flex h-full flex-col items-center gap-3 rounded-3xl p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {label}
                </span>
                <span className="break-all text-sm text-foreground/90">{value}</span>
              </motion.a>
            </Item>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 py-12 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <div>
          <p className="text-lg font-semibold">Natnael Abreham</p>
          <p className="text-sm text-muted-foreground">Creating Visual Stories That Inspire.</p>
        </div>
        <div className="flex items-center gap-3">
          {links.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Natnael Abreham. All rights reserved.
      </p>
    </footer>
  );
}
