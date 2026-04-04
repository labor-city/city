# labor.city — Agent Instructions

## Project Overview

labor.city is an interactive pixel art city for developers. Builders create and customize pixel art buildings that represent their projects, forming a living, collaborative cityscape. This is NOT an ecosystem products platform — it is a creative community space.

## Tech Stack

- **Framework**: Astro 5 (static site generation + React islands)
- **Rendering**: PixiJS (WebGL pixel art engine)
- **Styling**: Tailwind CSS v3
- **Language**: TypeScript 5.8+ (strict mode)
- **Package Manager**: npm workspaces
- **Build Orchestrator**: Turborepo
- **Runtime**: Node.js 22
- **Linting/Formatting**: Biome.js
- **Testing**: Playwright (e2e), axe-core (accessibility), Lighthouse CI
- **i18n**: Custom translation module (Portuguese + English)

## Monorepo Structure

```
apps/
  web/           — Astro landing page with React islands
  api/           — Backend API
tests/
  e2e/           — Playwright e2e, visual regression, accessibility tests
packages/
  city-renderer/ — PixiJS rendering engine for the city
  shared/        — Shared types, utils, constants
  assets/        — Shared static assets
```

## Conventions

- **Linting**: Run `npx biome check .` — zero warnings policy
- **File naming**: kebab-case for all files (e.g., `city-renderer.ts`)
- **Component naming**: PascalCase (e.g., `CityPreviewIsland.tsx`)
- **Branch naming**: `feat/`, `fix/`, `docs/`, `chore/` prefixes
- **PR rules**: 1 approval required, all CI must pass, linear history (rebase)
- **Commits**: Conventional commits preferred (`feat:`, `fix:`, `docs:`, `chore:`)
- **Testing**: Write tests for business logic and rendering utilities

## i18n

- Default locale: `pt` (Portuguese)
- Supported: `pt`, `en`
- Translation module in `apps/web/src/i18n/translations.ts`
- All user-facing strings must go through the `t()` helper
