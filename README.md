# labor.city

Monorepo for the labor.city platform.

## Structure

- `apps/web` — Astro landing site
- `apps/api` — Hono.js API server
- `packages/city-renderer` — PixiJS city renderer
- `packages/shared` — Shared types and utilities

## Prerequisites

- Node.js >= 22

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in dev mode |
| `npm run build` | Build all packages and apps |
| `npm run lint` | Lint with Biome.js |
| `npm run typecheck` | Type-check all packages |
| `npm run test` | Run tests |
