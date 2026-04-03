# labor.city — Claude Code Instructions

## Project

labor.city is an interactive pixel art city for developers. Builders create pixel art buildings representing their projects in a collaborative cityscape. This is a creative community space, NOT an ecosystem products platform.

## Tech Stack

- Next.js 16.2 (App Router), PixiJS, Tailwind v4, Radix UI
- TypeScript 5.7+ strict, pnpm workspaces, Node 22
- Biome.js (linting + formatting), Vitest (testing)
- next-intl for i18n (PT + EN)

## Monorepo Layout

- `apps/web` — Next.js landing + dashboard
- `apps/play` — City playground (PixiJS canvas)
- `packages/city-renderer` — PixiJS rendering engine
- `packages/ui` — Shared Radix + Tailwind components
- `packages/shared` — Types, utils, constants

## Conventions

- Biome.js for lint + format: `biome check .`
- kebab-case files, PascalCase components
- Branch prefixes: `feat/`, `fix/`, `docs/`, `chore/`
- PRs: 1 approval, all CI green, linear history
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`

## Commands

```bash
pnpm lint        # biome check .
pnpm typecheck   # tsc --noEmit
pnpm test        # vitest run
pnpm dev:web     # next dev (web app)
pnpm dev:play    # next dev (playground)
pnpm build:web   # next build (web)
pnpm build:play  # next build (play)
```

## Rules

- Do NOT add ecosystem product features — this is a pixel art city
- Always run `pnpm lint` before committing
- All user-facing strings must use next-intl (PT + EN)
- Write tests for business logic and rendering utils
