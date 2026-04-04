# labor.city — Component Specifications

Reference for Frontend Engineer (LAB-8). All components use Tailwind CSS classes mapped from `design/tokens.json`.

---

## 1. NavBar

**File:** `components/NavBar.astro` (or `.tsx` for interactive parts)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `locale` | `'pt' \| 'en'` | `'en'` | Current language |

### Structure:
```
<header> fixed top-0 w-full z-50
  <nav> max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between
    <Logo />                    — pixel icon + text
    <NavLinks />                — hidden on mobile (<md)
    <div.flex.gap-3>
      <LanguageToggle />
      <CTAButton size="sm" />
    </div>
    <HamburgerButton />         — visible on mobile only (md:hidden)
  </nav>
</header>
```

### States:
- **Default:** `bg-slate-900/80 backdrop-blur-lg border-b border-slate-800`
- **Scrolled:** Same (no change needed, blur handles it)
- **Mobile open:** Full-screen overlay, slide-in from right

---

## 2. Logo

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md'` | `'md'` | sm=24px, md=32px |

- Pixel art city icon (from PixelArtist assets) + "labor.city" in `Press Start 2P`
- `flex items-center gap-2`
- Text color: `text-white`
- Icon rendered as `<img>` with `image-rendering: pixelated`

---

## 3. CTAButton

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding scale |
| `href` | `string` | — | Link target |
| `fullWidth` | `boolean` | `false` | Full width on mobile |

### Variants:
- **Primary:** `bg-cyan-400 text-slate-900 font-semibold rounded-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all`
- **Secondary:** `bg-transparent border border-slate-300 text-slate-100 rounded-lg hover:border-indigo-500 transition-all`

### Sizes:
- `sm`: `px-4 py-2 text-sm`
- `md`: `px-6 py-3 text-base`
- `lg`: `px-10 py-5 text-lg`

---

## 4. HeroSection

No props — uses i18n strings.

### Structure:
```
<section> min-h-screen flex flex-col items-center justify-center
  bg: gradient from sky-top to sky-bottom
  optional: star particles (CSS pseudo-elements or <canvas>)

  <CityPreview />         — PixiJS embed container
  <h1>                    — Press Start 2P, gradient text
  <p>                     — Inter, neutral.300
  <div.cta-group>         — flex gap-4, col on mobile
    <CTAButton variant="primary" />
    <CTAButton variant="secondary" />
  </div>
  <ScrollIndicator />     — chevron icon, animate-bounce
</section>
```

---

## 5. CityPreview

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `number` | `800` | Canvas width |
| `height` | `number` | `450` | Canvas height |

- Container: `relative rounded-xl overflow-hidden shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-slate-700`
- Inner: `<canvas>` element managed by PixiJS (from CityRenderer, LAB-7)
- Aspect ratio: `aspect-[16/9]` with `w-full max-w-[800px]`
- Loading state: shimmer skeleton with `bg-slate-800 animate-pulse`
- `image-rendering: pixelated` on canvas for crisp pixel art

---

## 6. FeatureCard

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `string` | — | Icon src (pixel art) |
| `title` | `string` | — | Feature title |
| `description` | `string` | — | 2-line description |

### Structure:
```
<div> bg-slate-800/50 border border-slate-700 rounded-xl p-6
      hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]
      hover:-translate-y-0.5 transition-all duration-300

  <img> 48x48, image-rendering: pixelated, mb-4
  <h3>  Space Grotesk, text-lg, font-semibold, text-white
  <p>   Inter, text-sm, text-slate-400, line-clamp-2
</div>
```

---

## 7. ShowcaseStep

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `step` | `number` | — | Step number |
| `title` | `string` | — | Step heading |
| `description` | `string` | — | Body text |
| `image` | `string` | — | Screenshot/preview src |
| `reverse` | `boolean` | `false` | Flip image/text sides (desktop) |

### Structure:
```
<div> flex flex-col md:flex-row items-center gap-12
      {reverse && 'md:flex-row-reverse'}

  <div.image-container> flex-1
    <img> rounded-lg border border-slate-700 shadow-md
          w-full max-w-[480px] aspect-[3/2]
  </div>

  <div.text-container> flex-1
    <span> Press Start 2P, text-xs, text-cyan-400, uppercase
           "STEP {step}"
    <h3>   Space Grotesk, text-2xl, font-semibold, text-white, mt-2
    <p>    Inter, text-base, text-slate-300, mt-4
  </div>
</div>
```

- Animate in with `opacity-0 translate-y-4` → `opacity-100 translate-y-0` on scroll (IntersectionObserver)

---

## 8. TechStackBar

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `{name: string, icon: string}[]` | — | Tech logos |

### Structure:
```
<section> py-16 text-center
  <p> Space Grotesk, text-sm, text-slate-500, uppercase, tracking-widest
      "Built with"
  <div> flex flex-wrap justify-center gap-12 mt-8
        md:flex-nowrap
    {items.map → <img> 40x40 grayscale opacity-50
                       hover:grayscale-0 hover:opacity-100 hover:scale-110
                       transition-all duration-300
                       title={name} }
  </div>
</section>
```

---

## 9. CTABanner

No props — uses i18n strings.

```
<section> py-24 px-4
  <div> max-w-[1024px] mx-auto
        bg-gradient-to-br from-indigo-900 to-indigo-800
        rounded-2xl p-16 md:p-16 p-8 text-center
        border border-indigo-700/50

    <h2>  Press Start 2P, text-2xl md:text-2xl text-lg, text-white
    <p>   Inter, text-lg, text-indigo-200, mt-4
    <CTAButton size="lg" className="mt-8" />
  </div>
</section>
```

---

## 10. Footer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `locale` | `'pt' \| 'en'` | `'en'` | Current language |

### Link Groups:
```typescript
const footerLinks = {
  product: ['Features', 'Pricing', 'Roadmap'],
  company: ['About', 'Blog', 'Careers'],
  developers: ['Docs', 'API', 'Status'],
  social: ['GitHub', 'X', 'Discord']
}
```

### Structure:
```
<footer> bg-slate-950 border-t border-slate-800

  <div.upper> max-w-[1280px] mx-auto px-4 py-12
              grid grid-cols-1 md:grid-cols-5 gap-8

    <div.brand> col-span-1 md:col-span-2
      <Logo size="sm" />
      <p> Inter, text-sm, text-slate-500, mt-2
    </div>

    {Object.entries(footerLinks).map → <div>
      <h4> Space Grotesk, text-sm, font-semibold, text-slate-300
      <ul> mt-3 space-y-2
        <li><a> Inter, text-sm, text-slate-500, hover:text-white
    }
  </div>

  <div.bottom> max-w-[1280px] mx-auto px-4 py-4
               flex flex-col md:flex-row justify-between items-center
               border-t border-slate-800 text-xs text-slate-600

    <span> (c) 2026 Labor. All rights reserved.
    <div> flex gap-4
      <a>Privacy  <a>Terms  <LanguageToggle size="sm" />
    </div>
  </div>
</footer>
```

---

## 11. LanguageToggle

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `locale` | `'pt' \| 'en'` | `'en'` | Current |
| `size` | `'sm' \| 'md'` | `'md'` | Toggle size |

```
<div> inline-flex bg-slate-700 rounded-full p-0.5
  <button> px-3 py-1 rounded-full text-xs font-medium
           active: bg-indigo-500 text-white
           inactive: text-slate-400 hover:text-slate-200
    "PT"
  </button>
  <button> same styling
    "EN"
  </button>
</div>
```

---

## 12. ScrollIndicator

No props.

```
<div> absolute bottom-8 left-1/2 -translate-x-1/2
      animate-bounce text-slate-400
      hidden md:block (hide on mobile)
  <ChevronDownIcon size={24} />
</div>
```

---

## Tailwind Config Extensions

Add to `tailwind.config.ts`:

```typescript
{
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        city: {
          'sky-top': '#0F172A',
          'sky-bottom': '#1E3A5F',
          ground: '#1A2744',
          'window-lit': '#FDE68A',
          'window-off': '#334155',
        }
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(99,102,241,0.4)',
        'glow-cyan': '0 0 20px rgba(34,211,238,0.4)',
        'glow-window': '0 0 8px rgba(253,230,138,0.6)',
      },
      animation: {
        'city-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    }
  }
}
```

## Google Fonts Import

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Press+Start+2P&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```
