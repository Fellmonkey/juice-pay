# Juice Pay 🧃

**Un-boring finance app that teaches teens to invest starting with pocket money.**

Juice Pay is a landing page for a gamified investment platform for teens aged 13+. It combines a Frutiger Aero aesthetic (glossy gradients, candy colors, light-filled glass) with Spatial UI principles (Apple Vision Pro-inspired 3D depth, parallax, hover-reactive tilt) to make finance feel like a game rather than a chore.

---

## What it is

- **Concept:** A friendly financial app where teens invest real money (stocks, ETFs, fractional shares starting from $1), learn investing through gamified lessons, and earn rewards for milestones — all with full parental controls.
- **Visual language:** Modern Frutiger Aero — saturated candy gradients, glossy beveled buttons, realistic 3D credit cards and coins floating in a parallax scene, crystal/glass UI elements with `backdrop-blur`.
- **Key 2025 design feature:** Spatial UI — every element has depth and shadow, creating the feeling that the interface is a 3D room. Cards tilt on cursor hover using perspective transforms; floating objects track the mouse via motion spring physics.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (via `@tailwindcss/postcss`) |
| Animation | [Motion](https://motion.dev) (`motion/react`) |
| Icons | [Lucide React](https://lucide.dev) |
| Fonts | Baloo 2 (headings) + Nunito (body) via `next/font/google` |

---

## Project structure

```
app/
├── layout.tsx              # Root layout — fonts, metadata
├── page.tsx                # Page assembly (server component)
├── globals.css             # @theme tokens, keyframes, reduced-motion
└── components/
    ├── Navbar.tsx          # Floating glass navbar, scroll-reactive, mobile menu
    ├── Hero.tsx            # 3D scene — tilt card + coins + gems follow cursor
    ├── Features.tsx        # 4-column grid with tilt GlassCards
    ├── Stats.tsx           # Animated counters (spring easing)
    ├── HowItWorks.tsx      # 4-step flow with connecting line
    ├── CTA.tsx             # Full-width gradient panel with parallax blobs
    ├── Footer.tsx          # Static footer (no JS shipped)
    └── ui/
        ├── GlossyButton.tsx   # Candy-gradient button with shine sweep
        └── GlassCard.tsx      # Glassmorphic card with 3D tilt-on-hover
```

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build (static export)
npm run lint    # ESLint check
```

---

## Accessibility & performance notes

- All animations respect `prefers-reduced-motion` (animations are killed at the CSS level in `globals.css`).
- No emoji icons — SVG-only via Lucide.
- Fonts loaded via `next/font` with `display: swap` — no layout shift.
- Footer is a pure server component — zero JS shipped for it.
- `backdrop-filter: blur` is used sparingly (navbar + cards) with hardware-accelerated layers via `will-change: transform` on animated elements.
