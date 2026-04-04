# labor.city Landing Page — Desktop Wireframe (1280px+)

## Page Structure

Full-page dark background (`neutral.900`). Vertical scroll with snap-to-section optional.
All content centered in `container-max: 1280px`.

---

## Section 1: Navigation Bar

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [logo] labor.city          Features   About   Docs   Blog   [PT|EN] [CTA]│
│  pixel logo 32x32           nav links (Space Grotesk, sm)      lang  Start │
│  height: 64px               gap: 32px between links            toggle btn  │
│  bg: neutral.900/80 + backdrop-blur-lg                                     │
│  position: fixed top, z-50                                                 │
│  border-bottom: 1px neutral.800                                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

- Logo: pixel art city icon (32x32) + "labor.city" in `Press Start 2P` at `sm` size
- Nav links: `Space Grotesk`, `sm`, `neutral.300`, hover → `white` with underline glow
- Language toggle: `[PT|EN]` pill toggle, `neutral.700` bg, active state `primary.500`
- CTA button: "Start Building" — `accent.cyan` bg, `neutral.900` text, `radius.md`, glow-cyan shadow on hover

---

## Section 2: Hero (viewport height)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                         ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄                             │
│                         ▌  ISOMETRIC CITY     ▐                             │
│                         ▌  PREVIEW CANVAS     ▐                             │
│                         ▌  (PixiJS embed)     ▐                             │
│                         ▌  800 x 450px        ▐                             │
│                         ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀                             │
│                                                                             │
│              Build your startup in the city                                 │
│              that never sleeps.                                             │
│                                                                             │
│              A gamified interactive city where devs                          │
│              live, work, and build startups.                                 │
│                                                                             │
│              [  Start Building  ]   [ Watch Demo ]                          │
│                                                                             │
│              ↓ scroll indicator (animated bounce)                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Layout details:
- Full viewport height (`min-h-screen`), centered content
- **City preview**: PixiJS canvas embedded in a container with `radius.xl`, `shadow.glow-primary` border glow
  - Size: `800x450px` desktop, responsive with aspect-ratio `16/9`
  - Floating above the text block
  - Subtle parallax on scroll (translateY)
- **Headline**: `Press Start 2P`, `hero` size (3.75rem), `white`, `text-center`
  - Gradient text effect: `primary.400` → `accent.cyan` via `bg-clip-text`
- **Subheadline**: `Inter`, `xl`, `neutral.300`, max-width `content-max`, `text-center`
- **CTA group**: Two buttons, centered, gap `spacing.4`
  - Primary: "Start Building" — `accent.cyan` bg, `neutral.900` text, `px-8 py-4`, `radius.lg`, glow-cyan hover
  - Secondary: "Watch Demo" — `transparent` bg, `neutral.300` border, `neutral.100` text, hover → `primary.500` border
- **Scroll indicator**: chevron-down icon, `neutral.400`, `animate-bounce`
- **Background**: gradient `sky-top` → `sky-bottom` with subtle star particles (CSS or canvas)

---

## Section 3: Features Grid

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                    What you can build                                       │
│                    (section heading)                                        │
│                                                                             │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                     │
│   │  [icon 48px] │  │  [icon 48px] │  │  [icon 48px] │                     │
│   │  Title       │  │  Title       │  │  Title       │                     │
│   │  2-line desc │  │  2-line desc │  │  2-line desc │                     │
│   └──────────────┘  └──────────────┘  └──────────────┘                     │
│                                                                             │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                     │
│   │  [icon 48px] │  │  Title       │  │  Title       │                     │
│   │  Title       │  │  2-line desc │  │  2-line desc │                     │
│   │  2-line desc │  │              │  │              │                     │
│   └──────────────┘  └──────────────┘  └──────────────┘                     │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Layout details:
- Section heading: `Press Start 2P`, `3xl`, `white`, centered
- Grid: 3 columns, `gap: spacing.8`
- **Feature card**:
  - `bg: neutral.800/50`, `border: 1px neutral.700`, `radius.xl`, `p: spacing.6`
  - Hover: `border-color → primary.500`, `shadow.glow-primary` (subtle), translateY(-2px)
  - Icon: 48x48 pixel art icon, `accent.cyan` or `accent.lime` tint
  - Title: `Space Grotesk`, `lg`, `semibold`, `white`
  - Description: `Inter`, `sm`, `neutral.400`, 2 lines max

### Feature items:
1. **Build Startups** — Launch companies, hire NPCs, grow revenue
2. **Code & Ship** — Real coding challenges integrated into gameplay
3. **Own Property** — Buy land, build offices, customize your space
4. **Compete** — Leaderboards, hackathons, city events
5. **Collaborate** — Team up with other developers in-city
6. **Earn Rewards** — Achievements, badges, unlockable areas

---

## Section 4: City Preview Showcase (alternating layout)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│   ┌────────────────────────┐    How the city works                         │
│   │                        │                                                │
│   │   [screenshot/         │    Step 1: Claim your plot                     │
│   │    preview image]      │    Description text here about                 │
│   │   480 x 320            │    how players start their journey.            │
│   │                        │                                                │
│   └────────────────────────┘                                                │
│                                                                             │
│                    Build your headquarters     ┌────────────────────────┐   │
│                                                │                        │   │
│                    Step 2: Set up shop          │   [screenshot/         │   │
│                    Description text here about  │    preview image]      │   │
│                    customizing your space.       │   480 x 320            │   │
│                                                │                        │   │
│                                                └────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Layout details:
- Alternating image-left/image-right rows
- Images: `480x320px`, `radius.lg`, `border: 1px neutral.700`, subtle glow
- Heading: `Space Grotesk`, `2xl`, `semibold`, `white`
- Step label: `Press Start 2P`, `xs`, `accent.cyan`, uppercase
- Body: `Inter`, `base`, `neutral.300`
- Vertical gap between rows: `spacing.24`
- Images enter with fade-up animation on scroll (IntersectionObserver)

---

## Section 5: Tech Stack Bar

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│                    Built with                                               │
│                                                                             │
│   [Node.js]  [TypeScript]  [PixiJS]  [Astro]  [Supabase]  [Tailwind]      │
│                                                                             │
│   grayscale logos, hover → color, tooltip with name                         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

- Horizontal flex row, centered, `gap: spacing.12`
- Icons: 40x40, `neutral.500` grayscale filter, hover → full color + scale(1.1)
- Section heading: `Space Grotesk`, `sm`, `neutral.500`, uppercase, `letter-spacing: 0.1em`

---

## Section 6: CTA Banner

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                                                                     │   │
│   │          Ready to build your empire?                                │   │
│   │                                                                     │   │
│   │          Join thousands of developers already in the city.          │   │
│   │                                                                     │   │
│   │          [  Start Building — it's free  ]                           │   │
│   │                                                                     │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

- Container: `bg: gradient primary.900 → primary.800`, `radius.2xl`, `p: spacing.16`
- Subtle pixel-art border decoration (1px dashed or dotted pattern)
- Heading: `Press Start 2P`, `2xl`, `white`
- Subtext: `Inter`, `lg`, `neutral.200`
- CTA: Same primary button style as hero, larger (`px-10 py-5`)

---

## Section 7: Footer

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│   [logo] labor.city       Product    Company    Developers    Social        │
│                            Features   About      Docs          GitHub       │
│   A venture studio         Pricing    Blog       API           Twitter/X    │
│   building open-source     Roadmap    Careers    Status        Discord      │
│   dev tools.                                                                │
│                                                                             │
│   ───────────────────────────────────────────────────────────────────────   │
│   (c) 2026 Labor. All rights reserved.    Privacy   Terms   [PT|EN]        │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

- 4-column grid for link groups + 1 column for brand
- `bg: neutral.950`, `border-top: 1px neutral.800`
- Brand column: logo + tagline in `Inter`, `sm`, `neutral.500`
- Link headings: `Space Grotesk`, `sm`, `semibold`, `neutral.300`
- Links: `Inter`, `sm`, `neutral.500`, hover → `white`
- Bottom bar: flex row, `neutral.600`, `xs` text
- Language toggle repeated here for accessibility
