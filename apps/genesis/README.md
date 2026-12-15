# Genesis static production snapshot

Deploy this directory as a static Vercel project (framework Other, no build or install command). Serve locally with `python3 -m http.server 8080` from this directory. Routes: `/`, `/numora/`, `/numora/play/`. Keep PWA identity `/numora/`, scope `/numora/`, start URL `/numora/play/`, and localStorage keys stable. No credentials required. This is a snapshot of the publicly served frontend; native game sources belong in a future private repository. Existing Astro/API/PixiJS implementation is retained for evaluation, not part of Genesis runtime.
