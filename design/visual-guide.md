# labor.city — Visual Design Guide

## Design Philosophy

labor.city is a **gamified developer city** — the visual language bridges **retro pixel art nostalgia** with **modern dark UI conventions**. Think: a neon-lit isometric city at night, viewed through a clean developer dashboard.

### Core Principles:
1. **Dark-first**: Deep slate backgrounds with high-contrast light text and neon accents
2. **Pixel + Modern**: Pixel font for display/personality, geometric sans for readability
3. **Glow, not gloss**: Neon glow effects over traditional shadows/gradients
4. **Breathing space**: Generous spacing — let the city art breathe
5. **Bilingual native**: PT/EN toggle is first-class, not an afterthought

---

## Color System

### Background Hierarchy
| Layer | Color | Usage |
|-------|-------|-------|
| Page bg | `#0F172A` (neutral.900) | Full page background |
| Card bg | `#1E293B/50` (neutral.800 @ 50%) | Cards, elevated surfaces |
| Input bg | `#334155` (neutral.700) | Form inputs, toggles |
| Divider | `#334155` (neutral.700) | Borders, separators |

### Text Hierarchy
| Level | Color | Usage |
|-------|-------|-------|
| Primary | `#FFFFFF` | Headings, important text |
| Secondary | `#CBD5E1` (neutral.300) | Subheadings, nav links |
| Tertiary | `#94A3B8` (neutral.400) | Descriptions, captions |
| Muted | `#64748B` (neutral.500) | Metadata, footer links |

### Accent Usage Rules
- **Cyan (`#22D3EE`)**: Primary CTAs, interactive highlights, step labels
- **Indigo (`#6366F1`)**: Brand identity, card hover borders, gradient bases
- **Lime (`#A3E635`)**: Success states, growth metrics, online indicators
- **Amber (`#FBBF24`)**: Achievements, coins, warning states
- **Rose (`#FB7185`)**: Notifications, errors, hearts/social

**Rule**: Never use more than 2 accent colors in the same visual group. Cyan is dominant; others support.

---

## Typography Scale

### Display (pixel personality)
- Font: `Press Start 2P`
- Use for: Hero headline, section titles, step labels, logo text
- Sizes: hero (3.75rem desktop / 1.5rem mobile), 3xl sections, xs labels
- **Always uppercase for labels** (e.g., "STEP 1")
- Letter-spacing: default (the font has built-in pixel spacing)

### Headings (modern readability)
- Font: `Space Grotesk`
- Use for: Card titles, subheadings, footer group labels, nav links
- Weight: 600 (semibold) for headings, 400 for nav
- Sizes: 2xl for showcase, lg for cards, sm for footer/nav

### Body (comfortable reading)
- Font: `Inter`
- Use for: Descriptions, paragraphs, meta text, buttons
- Weight: 400 body, 500 buttons, 600 emphasis
- Sizes: base for body, sm for cards/footer, xs for legal

### Code
- Font: `JetBrains Mono`
- Use for: Code snippets, terminal output, technical identifiers
- Weight: 400

---

## Imagery & Assets

### Pixel Art Style (coordinate with PixelArtist — LAB-6)
- **Resolution**: Assets designed at low-res (e.g., 64x64, 128x128) and rendered with `image-rendering: pixelated`
- **Palette**: Use the `city.*` token colors as base palette for pixel art
- **Isometric angle**: Standard 2:1 isometric (26.57 degrees)
- **Building style**: Chunky, colorful, 3-5 story buildings with lit/unlit windows
- **Character sprites**: 16x16 or 32x32 base, simple animations (idle, walk)

### Screenshots & Previews
- Always show in a device-less frame (just `rounded-lg border border-slate-700`)
- Aspect ratio: `3:2` for screenshots, `16:9` for video/canvas
- Subtle shadow: `shadow-md` or `shadow-lg`

### Icons
- 48x48 pixel art icons for feature cards
- Consistent style with city assets
- Single-color tint matching accent palette
- `image-rendering: pixelated` always

---

## Effects & Motion

### Glow Effects
- **Primary glow**: `box-shadow: 0 0 20px rgba(99,102,241,0.4)` — for city preview, hovered cards
- **CTA glow**: `box-shadow: 0 0 20px rgba(34,211,238,0.4)` — for primary buttons on hover
- **Window glow**: `box-shadow: 0 0 8px rgba(253,230,138,0.6)` — for lit windows in city

### Hover Interactions
- Cards: `border-color` transition + subtle translateY(-2px) + glow
- Buttons: glow intensity increase + slight scale(1.02)
- Links: color transition + underline or glow
- Tech logos: grayscale → color + scale(1.1)
- All transitions: `300ms ease` (default Tailwind)

### Scroll Animations
- Sections fade in on scroll: `opacity: 0, translateY: 16px` → `opacity: 1, translateY: 0`
- Duration: `500ms`, easing: `ease-out`
- Trigger: IntersectionObserver at `threshold: 0.1`
- Stagger: 100ms delay between cards in a grid

### City-Specific Animations
- Windows randomly toggle lit/unlit (PixiJS managed)
- Subtle star twinkle in sky background (CSS animation or canvas)
- Tiny character sprites walking (PixiJS managed)
- Scroll parallax on city preview: slight translateY offset based on scroll position

---

## Spacing Rules

- **Section padding**: `py-24` (6rem) between sections, `py-16` on mobile
- **Content max-width**: `max-w-[1280px]` (container), `max-w-[768px]` (text content)
- **Horizontal padding**: `px-4` base, `px-6` on sm+, `px-8` on lg+
- **Card internal**: `p-6` desktop, `p-5` mobile
- **Between elements in a group**: `gap-4` for tight, `gap-8` for standard, `gap-12` for loose
- **Hero → first section**: Extra `py-32` gap

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
- `neutral.300` on `neutral.900` = ~8:1 ratio (passes AAA)
- `accent.cyan` on `neutral.900` = ~9:1 ratio (passes AAA)
- Focus states: `outline: 2px solid accent.cyan`, `outline-offset: 2px`
- Reduced motion: Wrap scroll animations in `prefers-reduced-motion` media query
- PixiJS canvas: provide `aria-label="Interactive city preview"` and keyboard pause control
- Language toggle: `aria-label="Switch language"`, announce language change to screen readers
- All images: meaningful `alt` text (bilingual)

---

## i18n Considerations

- All visible text comes from i18n JSON files (PT/EN)
- `Press Start 2P` supports Latin characters (works for Portuguese)
- Headline lengths may vary — ensure containers handle wrapping gracefully
- Date formats: locale-aware
- Direction: LTR for both languages
- URL structure: `/en/...` and `/pt/...` prefixed routes (Astro i18n)

---

## File Deliverables Summary

| File | Description |
|------|-------------|
| `design/tokens.json` | Design tokens (DTCG format) — colors, typography, spacing, shadows, breakpoints |
| `design/wireframes-desktop.md` | Desktop wireframe spec (1280px+) with ASCII layouts |
| `design/wireframes-mobile.md` | Mobile wireframe spec (<768px) with responsive breakpoints |
| `design/components.md` | Component specs with props, Tailwind classes, and structure |
| `design/visual-guide.md` | This file — visual design guide, principles, effects, accessibility |
