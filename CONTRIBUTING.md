# Contributing to labor.city

Thank you for your interest in contributing to labor.city!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone git@github.com:YOUR_USERNAME/city.git`
3. Install dependencies: `npm install`
4. Create a feature branch: `git checkout -b feat/your-feature`

## Development

```bash
npm run dev          # Start all apps in dev mode
npm run lint         # Run Biome linter
npm run typecheck    # Run TypeScript checks
npm run test:e2e     # Run Playwright e2e tests
npm run build        # Build all packages
```

## Branch Naming

- `feat/` — New features
- `fix/` — Bug fixes
- `docs/` — Documentation changes
- `chore/` — Maintenance tasks

## Code Style

- We use [Biome.js](https://biomejs.dev/) for linting and formatting
- Files use kebab-case (e.g., `city-renderer.ts`)
- React components use PascalCase (e.g., `CityPreviewIsland.tsx`)
- TypeScript strict mode is enabled

## Pull Requests

- PRs require 1 approval before merging
- All CI checks must pass (lint, typecheck, test)
- Use linear history (rebase, no merge commits)
- Write clear, descriptive PR titles and descriptions

## License

By contributing, you agree that your contributions will be licensed under the Apache License 2.0.
