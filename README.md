# Labor City — Platform

[![Labor City — Where games are born.](https://raw.githubusercontent.com/labor-city/.github/main/profile/assets/labor-city.svg)](https://labor.city/)

[Website](https://labor.city/) · [Play Numora](https://labor.city/numora/play/) · [Brand](https://github.com/labor-city/brand) · [RFCs](https://github.com/labor-city/rfcs)

## Purpose

The official web platform for an independent game development ecosystem. Genesis is the current static website; the existing Astro, Hono and PixiJS workspace is retained for evaluation and future development, not required by Genesis.

## Repository layout

| Path | Responsibility |
| --- | --- |
| apps/genesis | Current production website, Numora landing and PWA prototype |
| apps/web | Existing Astro web application |
| apps/api | Existing Hono API |
| packages/city-renderer | Existing PixiJS isometric renderer |
| packages/assets | Existing creative assets |
| packages/shared | Shared utilities |
| tests | Existing test suites |
| docs | Migration and engineering notes |

## Run Genesis locally

```sh
cd apps/genesis
python3 -m http.server 8080
```

Open http://localhost:8080/. Routes: /, /numora/, /numora/play/. For PWA testing use localhost or HTTPS.

## Deployment

Vercel project: labor-city-genesis. Git source: main. Root directory: apps/genesis. Static output: current directory. The domain alias currently serves the Git deployment; permanent project-domain association remains an infrastructure follow-up.

Verify the public routes, manifest, service worker and assets before releasing. Preserve PWA identity and progress storage across migrations.

## Existing workspace

See the root package.json for scripts. Node.js 22+ and npm are required for the existing workspace. Do not assume its historical build/test results validate Genesis.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [migration notes](docs/GENESIS-MIGRATION.md). Use reviewed PRs and include validation evidence. Keep unreleased game source and business plans private.

## License

See [LICENSE](LICENSE). Existing license terms are unchanged.
