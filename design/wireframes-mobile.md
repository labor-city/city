# labor.city Landing Page — Mobile Wireframe (<768px)

## Responsive Strategy

- Single column layout throughout
- City preview scales down to full-width with maintained 16:9 aspect ratio
- Feature grid collapses to 1 column (stacked cards)
- Navigation becomes hamburger menu
- All touch targets minimum 44x44px
- Font sizes scale down 1-2 steps from desktop

---

## Section 1: Mobile Navigation

```
┌──────────────────────────────┐
│  [logo] labor.city    [=] ☰ │
│  h: 56px                     │
│  bg: neutral.900/90          │
│  backdrop-blur-lg            │
│  position: sticky top        │
└──────────────────────────────┘
```

### Hamburger Menu (expanded):

```
┌──────────────────────────────┐
│  [logo] labor.city    [X]   │
├──────────────────────────────┤
│                              │
│   Features                   │
│   About                      │
│   Docs                       │
│   Blog                       │
│                              │
│   [PT] [EN]                  │
│                              │
│   [ Start Building ]         │
│                              │
│  bg: neutral.900/95          │
│  full-screen overlay         │
│  slide-in from right         │
│  links: Space Grotesk, lg    │
│  gap: spacing.6              │
└──────────────────────────────┘
```

- Hamburger icon: 24x24, `neutral.300`
- Menu overlay: full viewport, `bg: neutral.900/95`, backdrop-blur
- Links: `Space Grotesk`, `lg`, `neutral.100`, `py: spacing.4` each (large touch target)
- Close: X icon top-right, 44x44 touch area

---

## Section 2: Mobile Hero

```
┌──────────────────────────────┐
│                              │
│  ┌──────────────────────────┐│
│  │                          ││
│  │  ISOMETRIC CITY PREVIEW  ││
│  │  (PixiJS canvas)         ││
│  │  full-width, 16:9        ││
│  │  ~340 x 191px            ││
│  │                          ││
│  └──────────────────────────┘│
│                              │
│  Build your startup          │
│  in the city that            │
│  never sleeps.               │
│                              │
│  A gamified interactive      │
│  city where devs live,       │
│  work, and build startups.   │
│                              │
│  [ Start Building ]          │
│  [ Watch Demo     ]          │
│                              │
└──────────────────────────────┘
```

### Layout details:
- Vertical stack, centered text
- City preview: full width minus `px: spacing.4`, `radius.lg`
- Headline: `Press Start 2P`, `2xl` (scaled down from `hero`), `white`, `text-center`
- Subheadline: `Inter`, `base`, `neutral.300`, `text-center`, `px: spacing.4`
- CTAs: full-width stacked buttons, `gap: spacing.3`
  - Primary: full width, `py: spacing.4`
  - Secondary: full width, `py: spacing.4`
- No scroll indicator on mobile (CTA visible above fold)

---

## Section 3: Mobile Features

```
┌──────────────────────────────┐
│                              │
│  What you can build          │
│                              │
│  ┌──────────────────────────┐│
│  │ [icon]                   ││
│  │ Build Startups           ││
│  │ Launch companies, hire   ││
│  │ NPCs, grow revenue       ││
│  └──────────────────────────┘│
│                              │
│  ┌──────────────────────────┐│
│  │ [icon]                   ││
│  │ Code & Ship              ││
│  │ Real coding challenges   ││
│  │ integrated into gameplay ││
│  └──────────────────────────┘│
│                              │
│  ... (stacked cards)         │
│                              │
└──────────────────────────────┘
```

- Single column, full width
- Cards: full width, `mx: spacing.4`, `p: spacing.5`
- Gap between cards: `spacing.4`
- Section heading: `Press Start 2P`, `xl`, `text-center`

---

## Section 4: Mobile Showcase

```
┌──────────────────────────────┐
│                              │
│  How the city works          │
│                              │
│  STEP 1                      │
│  Claim your plot             │
│                              │
│  ┌──────────────────────────┐│
│  │                          ││
│  │  [screenshot]            ││
│  │  full-width, 16:9        ││
│  │                          ││
│  └──────────────────────────┘│
│                              │
│  Description text about how  │
│  players start their journey │
│  in the city.                │
│                              │
│  ─────────────────────────── │
│                              │
│  STEP 2                      │
│  Build your HQ               │
│  ...                         │
│                              │
└──────────────────────────────┘
```

- No alternating layout — always image below heading, text below image
- Images: full width, `radius.md`
- Step label: `Press Start 2P`, `xs`, `accent.cyan`
- Heading: `Space Grotesk`, `xl`, `white`
- Divider between steps: `1px neutral.800`, `my: spacing.12`

---

## Section 5: Mobile Tech Stack

```
┌──────────────────────────────┐
│                              │
│        Built with            │
│                              │
│  [Node]  [TS]  [PixiJS]     │
│  [Astro] [Supa] [TW]        │
│                              │
│  2x3 grid, 36px icons       │
│                              │
└──────────────────────────────┘
```

- 3-column grid instead of 6-column row
- Icons: 36x36
- Gap: `spacing.8`

---

## Section 6: Mobile CTA Banner

```
┌──────────────────────────────┐
│                              │
│  ┌──────────────────────────┐│
│  │                          ││
│  │  Ready to build          ││
│  │  your empire?            ││
│  │                          ││
│  │  Join thousands of       ││
│  │  developers already      ││
│  │  in the city.            ││
│  │                          ││
│  │  [ Start Building ]      ││
│  │                          ││
│  └──────────────────────────┘│
│                              │
└──────────────────────────────┘
```

- Full width with `mx: spacing.4`, `p: spacing.8`
- Heading: `Press Start 2P`, `lg`
- CTA: full width button

---

## Section 7: Mobile Footer

```
┌──────────────────────────────┐
│                              │
│  [logo] labor.city           │
│  A venture studio building   │
│  open-source dev tools.      │
│                              │
│  Product                     │
│   Features · Pricing ·       │
│   Roadmap                    │
│                              │
│  Company                     │
│   About · Blog · Careers     │
│                              │
│  Developers                  │
│   Docs · API · Status        │
│                              │
│  Social                      │
│   GitHub · X · Discord       │
│                              │
│  ─────────────────────────── │
│  (c) 2026 Labor.             │
│  Privacy · Terms · [PT|EN]   │
│                              │
└──────────────────────────────┘
```

- Single column, stacked sections
- Link groups: accordion or flat list
- `px: spacing.6`, `py: spacing.4`

---

## Breakpoint Summary

| Breakpoint | Layout Changes |
|------------|---------------|
| < 640px (sm) | Single column, stacked CTAs, hamburger nav, 2xl hero text |
| 640-767px | Same as sm but slightly more padding |
| 768-1023px (md) | 2-col feature grid, inline nav starts, hero text scales up |
| 1024-1279px (lg) | 3-col features, alternating showcase, full nav |
| 1280px+ (xl) | Full desktop layout as specified in desktop wireframe |
