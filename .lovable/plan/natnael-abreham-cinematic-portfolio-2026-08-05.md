# Natnael Abreham — Cinematic Portfolio

Single-page portfolio on the existing React + Vite + Tailwind stack, with Motion (Framer Motion) animation. Composition follows the reference site you shared; palette and mood follow your brief.

## How the reference is used
The reference (natnael-portfolio-1.vercel.app) is light cream with a burnt-orange accent; your brief asks for a dark `#0F0F0F` background with `#E47356`. Resolution: keep the reference's **layout and interaction language**, render it in your **dark cinematic palette** — the accent family is the same warm orange, so it translates cleanly. Say the word if you'd rather keep the light cream background instead.

Borrowed from the reference:
- Fixed transparent nav that solidifies to glass on scroll: wordmark + role subtitle left, Work / About / Services / Gallery / Contact right.
- Split hero: small pill badge ("Hello there"), oversized 3-line headline in accent color, paragraph intro, primary + secondary CTA buttons.
- Rounded portrait card with floating role chips (Video Editor, Videographer, Graphic Designer, Digital Marketer, Motion Graphics, Photographer) drifting around it.

## Note on the portrait
No portrait file came through with the message. I'll use a generated cinematic placeholder in the hero card; re-upload the photo and I'll drop it in with the same treatment.

## Design system
- Background `#0F0F0F`, accent `#E47356`, white secondary — semantic oklch tokens in `src/styles.css`.
- Space Grotesk loaded via `<link>` in the root route head.
- Large radii, soft shadows, glass surfaces (blur + faint borders), subtle grain overlay.

## Sections (single page, `/`)
1. Nav — as above, mobile drawer.
2. Hero — reference composition, plus floating camera / play-button / timeline / keyframe motifs on parallax layers.
3. About — story copy, current roles at Dallol Hub and Fanos Tech, traits (creativity, teamwork, communication, branding, storytelling), animated stat counters.
4. Skills — glass cards with star ratings and animated progress bars for all 12 skills, staggered on scroll-in.
5. Experience — vertical timeline, two roles with their bullet lists, line draws in on scroll.
6. Portfolio — filterable masonry gallery (All, Video Editing, Commercial Ads, Corporate Videos, Social Media Reels, Event Coverage, Photography, Graphic Design, Brand Identity), animated layout transitions, hover scale/blur/overlay. Generated cover images.
7. Services — seven service cards with icons and hover lift.
8. Testimonials — glass carousel with profile images, auto-advance.
9. Contact — email, phone, Instagram with animated icons; message form that opens the mail client (no backend).
10. Footer — name + "Creating Visual Stories That Inspire."

## Motion & polish
Fade-up + stagger per section, parallax, image zoom, cursor glow, magnetic buttons, smooth scrolling, reduced-motion respected.

## Technical
- Install `motion`.
- Rewrite `src/routes/index.tsx` as the page; sections as components under `src/components/portfolio/`.
- Route `head()` with portfolio-specific title, description, og/twitter tags, and Person JSON-LD.
- Images generated into `src/assets/`, lazy-loaded below the fold, alt text everywhere, single H1, semantic landmarks.
- No backend needed.
