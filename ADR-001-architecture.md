# ADR-001: labor.city Technical Architecture

**Status:** Accepted
**Date:** 2026-04-03
**Authors:** CTO Agent

---

## Context

labor.city is a city-builder simulation focused on labor economics. We need a technical architecture that supports real-time rendering, multiplayer state synchronization, a public landing page, and a robust API layer. The stack must be productive for a small team, leverage modern tooling, and deploy reliably.

## Decision

### Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Runtime | Node.js 22 | Native ESM, stable `fetch`, performance improvements, LTS through 2027 |
| Language | TypeScript (strict mode) | Type safety across the full stack, shared types between API and client |
| API Server | Hono.js | Lightweight, edge-ready, fast router with middleware ecosystem. Runs on Node, Bun, or edge runtimes without lock-in |
| Landing Site | Astro | Static-first with islands architecture. Fast TTFB for SEO, minimal JS shipped to the client |
| City Renderer | PixiJS | GPU-accelerated 2D WebGL/WebGPU renderer. Proven for tile-based and isometric game UIs |
| Database | Supabase (PostgreSQL) | Managed Postgres with built-in Auth, Row Level Security, Realtime subscriptions, and storage. Eliminates the need to self-host auth and pub/sub infrastructure |
| Realtime | Supabase Realtime | Postgres CDC-based channels for game state sync. Broadcasts and presence for multiplayer |

### Monorepo Structure (Turborepo)

```
labor-city/
  turbo.json
  biome.json
  package.json
  packages/
    shared/                 # Shared types, constants, utilities
      src/
        types/              # Game entities, API contracts
        constants/          # Game balance values, config
        utils/              # Pure functions used across packages
      package.json          # @labor-city/shared
  apps/
    api/                    # Hono.js API server
      src/
        routes/             # Route handlers grouped by domain
        middleware/          # Auth, rate-limiting, logging
        services/           # Business logic layer
        db/                 # Supabase client, queries, migrations
      Dockerfile
      package.json          # @labor-city/api
    web/                    # Astro landing site
      src/
        pages/              # Astro pages (SSG)
        components/         # Astro/framework components
        layouts/            # Page layouts
      package.json          # @labor-city/web
    game/                   # PixiJS city renderer + game client
      src/
        engine/             # PixiJS setup, render loop, camera
        scenes/             # Game scenes (city view, menus)
        entities/           # Visual representations of game objects
        state/              # Client-side state management
        network/            # Supabase Realtime client, sync logic
      package.json          # @labor-city/game
```

**Package naming convention:** `@labor-city/<package-name>`

**Internal dependencies:** Use Turborepo's workspace protocol (`workspace:*`) for cross-references. `shared` is a dependency of all three apps.

### Deployment Strategy

**Containerization:**
- Each app has its own `Dockerfile` with multi-stage builds (build stage + slim runtime stage).
- Base image: `node:22-alpine`.
- Turborepo's `turbo prune --scope=@labor-city/<app>` generates minimal Docker contexts.

**Hosting (recommended):**
- **API:** Fly.io or Railway for containerized Node.js with auto-scaling and global edge deployment.
- **Web (landing):** Cloudflare Pages or Vercel for static Astro output. Zero-config CDN.
- **Game:** Served as static assets from the same CDN as web, or as a sub-path of the landing site.
- **Database:** Supabase managed instance (their hosted platform). No self-managed Postgres.

**Environment management:**
- `.env` files per app, never committed. `.env.example` files checked in as templates.
- Runtime config via environment variables, validated at startup with a schema (e.g., `zod`).

### Biome.js Linting & Formatting

Single `biome.json` at the repo root applies to all packages.

```jsonc
{
  "$schema": "https://biomejs.dev/schemas/1.9.0/schema.json",
  "organizeImports": { "enabled": true },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "correctness": {
        "noUnusedImports": "error",
        "noUnusedVariables": "warn"
      },
      "suspicious": {
        "noExplicitAny": "warn"
      }
    }
  },
  "javascript": {
    "formatter": {
      "quoteStyle": "single",
      "semicolons": "always"
    }
  }
}
```

**Key decisions:**
- Biome replaces both ESLint and Prettier (single tool, faster).
- 2-space indentation, single quotes, semicolons always.
- Import organization is automatic.
- `noExplicitAny` as warn (not error) to allow pragmatic escape hatches during early development.

### CI/CD Pipeline

**CI (on every PR):**
1. `turbo check` -- TypeScript type-checking across all packages.
2. `turbo lint` -- Biome lint + format check (`biome check --no-errors-on-unmatched`).
3. `turbo test` -- Unit tests (vitest).
4. `turbo build` -- Verify all packages compile.

**CD (on merge to main):**
1. Turborepo detects affected packages via change detection.
2. Build and push Docker images only for changed apps.
3. Deploy to staging automatically.
4. Production deploy requires manual approval (or auto-deploy if tests pass, TBD based on team confidence).

**CI tooling:** GitHub Actions with Turborepo remote caching enabled.

### Code Organization Conventions

1. **File naming:** `kebab-case.ts` for all files. No `index.ts` barrel files except at package entry points.
2. **Exports:** Named exports only (no default exports). Simplifies refactoring and auto-imports.
3. **Directory structure:** Group by domain/feature, not by technical role. E.g., `routes/labor/` contains routes, schemas, and handlers for the labor domain.
4. **Shared types:** All API request/response types and game entity types live in `@labor-city/shared`. Never duplicate type definitions across packages.
5. **Database access:** All Supabase queries go through a thin service layer in `apps/api/src/services/`. No direct Supabase client usage in route handlers.
6. **Error handling:** API routes use Hono's built-in error handling middleware. Throw typed errors; the middleware maps them to HTTP responses.
7. **Testing:** Vitest for unit and integration tests. Colocate test files next to source (`*.test.ts`). E2E tests in a top-level `tests/` directory (future).

## Consequences

**Positive:**
- Single language (TypeScript) across all layers reduces context switching.
- Turborepo enables incremental builds -- only rebuild what changed.
- Supabase eliminates custom auth, realtime, and storage infrastructure.
- Biome is significantly faster than ESLint + Prettier, improving DX.
- Hono.js is portable -- we can move to edge runtimes later without rewriting.

**Risks & Mitigations:**
- **PixiJS complexity:** City rendering is the hardest subsystem. Mitigate with clear scene/entity separation and early prototyping.
- **Supabase Realtime at scale:** Realtime channels have connection limits. Mitigate by designing state sync to minimize channel count and message frequency. Monitor usage early.
- **Monorepo overhead:** Turborepo manages this well, but new contributors need onboarding. Mitigate with clear `CONTRIBUTING.md` and workspace setup scripts.

## References

- [Turborepo Docs](https://turbo.build/repo/docs)
- [Hono.js](https://hono.dev)
- [Astro](https://astro.build)
- [PixiJS](https://pixijs.com)
- [Supabase](https://supabase.com)
- [Biome.js](https://biomejs.dev)
