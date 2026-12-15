# Genesis migration

Status: proposed implementation on review branch.

The existing city-builder architecture is historical context, not a mandate for the independent-games platform. Preserve it and evaluate renderer/assets individually. Genesis is static, with no database or account system. Public site showcases playable games and accurately labeled concepts. Platform is engine agnostic. Future Astro/TypeScript migration requires an ADR and regression tests. Do not publish private product plans in this public repository.

Acceptance: all three URLs return 200; store CTAs disabled; game HTML and progress keys preserved; PWA install and offline smoke tests on iOS/Android; preview review before switching Git deployment. Existing CI is not proof of Genesis quality. Keep the current Vercel production deployment until a Git-built candidate passes validation.
