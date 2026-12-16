# IsteriSihat — Astro

Women's intimate wellness education platform. Hand-drawn animation-first design.

## Stack

- **Astro 7** — static site generator, zero JS by default
- **Poppins** — display font (headings)
- **Inter** — body font
- **Inline SVG** — hand-drawn animated illustrations
- **CSS custom properties** — design tokens (Plum / Orchid / Porcelain)

## Structure

```
src/
├── layouts/BaseLayout.astro        Base HTML shell + scroll observer
├── components/
│   ├── Navbar.astro                Glass-morphism fixed nav
│   ├── Hero.astro                  Bold animated couple illustration
│   ├── TechniqueCard.astro         Reusable card (36 techniques)
│   ├── PositionCard.astro          Position card (24 positions)
│   ├── ScrollStory.astro           Scroll-driven pleasure curve
│   ├── StatBar.astro               Percentage bar
│   ├── VideoShowcase.astro         Dual-mode video previews
│   ├── Features.astro              Features + CTA
│   └── Footer.astro                Plum footer
├── data/
│   ├── techniques-essentials.json  12 foundational techniques
│   ├── techniques-explore.json     24 advanced techniques
│   ├── icons-all.ts                Combined icon map
│   ├── icons-essentials.ts         12 essential technique SVG icons
│   ├── icons-explore1.ts           12 explore technique SVG icons
│   ├── icons-explore2.ts           12 explore technique SVG icons
│   ├── positions.json              24 position definitions
│   └── categories.json             9 category definitions
├── styles/
│   ├── tokens.css                  Design tokens (60/30/10 palette)
│   ├── animations.css              25 keyframes + utility classes
│   └── global.css                  Reset, sections, grids, buttons
├── assets/brand/                   Logo + pattern SVGs
└── pages/
    ├── index.astro                 Landing page
    └── posisi/index.astro          Positions page
```

## Commands

```sh
npm run dev       # Start dev server
npm run build     # Build to dist/
npm run preview   # Preview production build
```

## Brand Colours

| Token          | Hex       | Role               |
|----------------|-----------|--------------------|
| `--plum`       | `#4A1530` | Background (60%)   |
| `--porcelain`  | `#FCFAF6` | Light canvas       |
| `--orchid`     | `#D065A5` | Accent (10%)       |
| `--orchid-text`| `#A63A7C` | Accessible on white|
| `--black`      | `#1C1C1C` | Text (30%)         |

## Animation Roadmap (220 total)

- [x] 36 technique card unique animated icons (SVG)
- [x] Hero couple draw-in sequence (staggered 8-layer)
- [x] 4 video showcase animated previews
- [x] 5 background petal drift loops
- [x] 1 scroll-driven pleasure curve (Staging)
- [x] 24 position card abstract couple placeholders
- [x] 25 CSS keyframe animations (tokens)
- [ ] 36 technique-specific Lottie full demos
- [ ] 36 mood loop animations
- [ ] 24 position-specific illustrations
- [ ] 24 position detail close-ups
- [ ] 11 more category intro animations
- [ ] 3 more scroll-driven storytelling sequences
