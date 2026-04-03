# labor.city — Agent Instructions

## Project Overview

labor.city is an interactive pixel art city for developers. Builders create and customize pixel art buildings that represent their projects, forming a living, collaborative cityscape. This is NOT an ecosystem products platform — it is a creative community space.

## Tech Stack

- **Framework**: Next.js 16.2 (App Router)
- **Rendering**: PixiJS (WebGL pixel art engine)
- **Styling**: Tailwind CSS v4, Radix UI primitives
- **Language**: TypeScript 5.7+ (strict mode)
- **Package Manager**: pnpm workspaces
- **Runtime**: Node.js 22
- **Linting/Formatting**: Biome.js
- **Testing**: Vitest
- **i18n**: next-intl (Portuguese + English)

## Monorepo Structure

```
apps/
  web/          — Main Next.js landing + dashboard
  play/         — City playground (PixiJS canvas app)
packages/
  city-renderer/ — PixiJS rendering engine for the city
  ui/            — Shared UI components (Radix + Tailwind)
  shared/        — Shared types, utils, constants
```

## Conventions

- **Linting**: Run `biome check .` — zero warnings policy
- **File naming**: kebab-case for all files (e.g., `city-renderer.ts`)
- **Component naming**: PascalCase (e.g., `CityCanvas.tsx`)
- **Branch naming**: `feat/`, `fix/`, `docs/`, `chore/` prefixes
- **PR rules**: 1 approval required, all CI must pass, linear history (rebase)
- **Commits**: Conventional commits preferred (`feat:`, `fix:`, `docs:`, `chore:`)
- **Testing**: Write tests for business logic and rendering utilities

## i18n

- Default locale: `pt` (Portuguese)
- Supported: `pt`, `en`
- Translation files in each app under `messages/` directory
- Use `next-intl` APIs for all user-facing strings
