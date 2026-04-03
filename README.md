# labor.city — Where builders build

An interactive pixel art city where developers live, work, and build startups. labor.city is the venture studio platform — a living, collaborative cityscape where every project gets its own pixel art building.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2 |
| Renderer | PixiJS |
| Styling | Tailwind CSS v4 |
| Components | Radix UI |
| Linting/Formatting | Biome.js |
| Package Manager | pnpm workspaces |
| Language | TypeScript 5.7+ |
| Runtime | Node.js 22+ |
| Testing | Vitest |
| i18n | next-intl (PT + EN) |

## Monorepo Structure

```
labor-city/
├── apps/
│   ├── web/          # Landing page — labor.city (static export)
│   └── play/         # Interactive city — play.labor.city (SSR)
├── packages/
│   ├── city-renderer/ # PixiJS-based city rendering engine
│   ├── ui/            # Shared Radix UI component library
│   └── shared/        # Shared types, utilities, and constants
├── biome.json
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 9+

### Setup

```bash
# Clone the repo
git clone https://github.com/labor-city/city.git
cd city

# Install dependencies
pnpm install

# Start development servers
pnpm dev:web    # http://localhost:3000 — landing page
pnpm dev:play   # http://localhost:3001 — interactive city
```

### Other Commands

```bash
pnpm lint        # Biome lint + format check
pnpm typecheck   # TypeScript type check
pnpm test        # Vitest test suite
pnpm build:web   # Build landing page
pnpm build:play  # Build interactive city
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch naming conventions, PR rules, and code style guidelines.

## License

[Apache 2.0](LICENSE)
