# labor.city — Claude Code Instructions

## Project

labor.city is an interactive pixel art city for developers. Builders create pixel art buildings representing their projects in a collaborative cityscape. This is a creative community space, NOT an ecosystem products platform.

## Tech Stack

- Astro 5 (SSG + React islands), PixiJS, Tailwind CSS v3
- TypeScript 5.8+ strict, npm workspaces, Turborepo, Node 22
- Biome.js (linting + formatting), Playwright (e2e testing)
- Custom i18n module for PT + EN

## Monorepo Layout

- `apps/web` — Astro landing page with React islands
- `apps/api` — Backend API
- `tests/e2e` — Playwright e2e, visual regression, accessibility tests
- `packages/city-renderer` — PixiJS rendering engine
- `packages/shared` — Types, utils, constants
- `packages/assets` — Shared static assets

## Conventions

- Biome.js for lint + format: `npx biome check .`
- kebab-case files, PascalCase components
- Branch prefixes: `feat/`, `fix/`, `docs/`, `chore/`
- PRs: 1 approval, all CI green, linear history
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`

## Commands

```bash
npm run lint         # biome check .
npm run typecheck    # turbo run typecheck
npm run test         # turbo run test
npm run test:e2e     # playwright tests
npm run build        # turbo run build
npm run dev          # turbo run dev
```

## Rules

- Do NOT add ecosystem product features — this is a pixel art city
- Always run `npm run lint` before committing
- All user-facing strings must use the i18n module (PT + EN)
- Write tests for business logic and rendering utils
