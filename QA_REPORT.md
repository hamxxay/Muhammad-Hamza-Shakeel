# Portfolio QA | 21 December 2026

## Browser coverage

Chrome on Windows with Playwright. The production measurements came from localhost on port 3001. The final static export ran under /Muhammad-Hamza-Shakeel on port 3002.

| Check | Production | Pages preview |
| --- | --- | --- |
| Phase 3 interactions at 1440 x 900, 390 x 844 and 768 x 1024 | Passed | Passed |
| Horizontal overflow across 36 route and width combinations | 0 | 0 |
| axe-core violations across 18 scans | 0 | 0 |
| Console or page errors recorded | 0 | 0 |
| WorkNest skip link at 390 and 1440 px | Passed | Passed |

- The layout audit scrolled the homepage and five case studies at 320, 390, 768, 1024, 1440 and 1920 px. The accessibility scans used reduced motion at 390 and 1440 px and full motion at 1440 px. Tab revealed the skip link and Enter focused #content.
- Phase 3 covered mobile menu focus and Escape, anchor offsets, 3D controls, project navigation and scroll restoration, the gallery, CV download, timeline, activity and footer controls. Reduced motion and the simulated calendar outage passed. The exported snapshot held 366 days. The downloadable CV matched the reference SHA-256.
- Initial Pages testing exposed project prefetch 404s on Windows and a mobile selector that assumed a root URL. The export now supplies dotted payload filenames. Navigation and the tests handle the repository prefix. Both suites passed after these changes.
- With JavaScript disabled, all six Pages routes returned 200 with one h1, no missing image alt attributes, route-specific canonical URLs and the shared social card under the repository path. The missing route returned 404. robots.txt, sitemap.xml and opengraph-image.png returned 200.

## Performance

Medians of five cold Chrome loads per row. Desktop used 1440 px without throttling. Mobile used 390 px, 4x CPU slowdown, 150 ms latency and 1.6 Mbps down. The preview served uncompressed assets, so transfer sizes and timings are specific to these local servers.

| Build | Device | Page | FCP ms | LCP ms | CLS | Blocking ms | Transfer KiB |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Production | desktop | home | 280 | 292 | 0 | 757 | 841 |
| Production | desktop | worknest | 212 | 212 | 0 | 502 | 1096 |
| Production | desktop | art-auction | 96 | 96 | 0 | 0 | 359 |
| Production | mobile | home | 1508 | 2852 | 0.0017 | 2284 | 841 |
| Production | mobile | worknest | 1140 | 2696 | 0 | 1710 | 714 |
| Production | mobile | art-auction | 1088 | 1088 | 0 | 509 | 386 |
| Pages | desktop | home | 340 | 340 | 0 | 400 | 2153 |
| Pages | desktop | worknest | 188 | 188 | 0 | 225 | 2509 |
| Pages | desktop | art-auction | 88 | 88 | 0 | 0 | 1074 |
| Pages | mobile | home | 1916 | 3784 | 0.0014 | 422 | 1229 |
| Pages | mobile | worknest | 1180 | 4360 | 0 | 292 | 1051 |
| Pages | mobile | art-auction | 1280 | 1280 | 0 | 403 | 1074 |

Blocking time sums the portion of each observed long task above 50 ms through 3.5 seconds after load. CLS sums observed shifts without recent input. The slowest Pages mobile LCP was WorkNest at 4.36 seconds. Prioritize hosted mobile measurements of WorkNest and the homepage before further 3D optimization.

## Reproduction and limits

Run npm run typecheck, npm run lint, npm exec -- vitest run and npm run build. All passed, including three unit tests. The production server also passed npm run responsive at all six widths.

For the export, follow PROGRESS.md and serve out/ at the repository prefix with extensionless HTML resolution. Set PREVIEW_URL to the server origin and BASE_PATH to /Muhammad-Hamza-Shakeel. Run node scripts/phase3.mjs and node scripts/phase4.mjs. Inspect the JSON results in [the Pages audit](artifacts/session-4/audit.json) and [the earlier production audit](artifacts/session-4/production.json).

Chrome emulation leaves physical devices, Safari, Firefox, screen-reader testing and real-user performance unverified. Automated scans alone cannot establish WCAG conformance. The authenticated GitHub GraphQL path was only tested with fixtures.
