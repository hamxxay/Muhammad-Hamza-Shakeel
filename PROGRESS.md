# Phase 4 handoff

Work on feature/interactive-portfolio. This is the publishing branch for hamxxay/Muhammad-Hamza-Shakeel. No merge to main is needed.

- The portfolio includes the AEO Pakistan Part-time tag, WebP project images, keyboard skip link, motion and layout fixes, social metadata, robots.txt and sitemap.xml. The two generated interfaces retain descriptive captions at the owner's request.
- GitHub Actions builds a static export for /Muhammad-Hamza-Shakeel on pushes to the feature branch, manual dispatch and a daily schedule at 03:17 UTC. The activity calendar is a build-time snapshot on Pages. The Next.js server can revalidate it every eight hours.
- Use npm run dev for local development. For Pages, set GITHUB_PAGES=true and SITE_URL=https://hamxxay.github.io/Muhammad-Hamza-Shakeel before npm run build. The postbuild script supplies dotted Next.js payload filenames when Windows creates nested directories. Only out/ is deployed.
- See QA_REPORT.md for browser results, performance measurements and remaining device coverage. See ASSETS.md for asset provenance.

## Phase 3 history

1. MotionRoot.tsx, effects.ts and motion.css coordinate Lenis, ScrollTrigger, the session intro, route curtain, sticky navigation, cursor, magnetic links and normalized scene progress. The dialog handles mobile focus and escape. Native touch scrolling stays enabled. Mounted Fiber scenes stop rendering offscreen.
2. Showcase.tsx and Gallery.tsx add the pausable skills strip, inline and floating previews and WorkNest screen switching. The shared src/app/projects/[slug]/page.tsx uses src/data/profile.ts for five project narratives and architecture flows. The career timeline uses native details with CSS height transitions where supported.
3. Calendar.tsx fetches /api/activity near the viewport. The server validates hamxxay against the profile. GraphQL is preferred when GITHUB_TOKEN is configured. Public calendar HTML works without credentials. Responses are cached in process for eight hours with five minute failure backoff. Public markup may change. Failed validation displays the profile link without invented counts. No token was configured for the live run. Preferences.tsx offers copy email and a motion pause control. The footer SVG uses the shared GSAP ticker.

### Validation
- npm run typecheck, npm run lint, npm exec -- vitest run scripts/contributions.test.ts and npm run build passed.
- node scripts/phase3.mjs passed in Chrome at 1440×900, 390×844 and 768×1024 with no console errors after fixing the fallback favicon. Set SKIP_CAPTURES=1 to reuse captures. See artifacts/session-3 for screenshots and interactions.webm.
- Tested public data, a simulated unavailable response and GraphQL normalization fixtures. Authenticated GraphQL was not exercised. Windows Chrome emulation does not establish physical-device performance.

### Prior work
- Phase 1 established the responsive home, verified contact links, public/documents/CV_Hamza.pdf, typed content and project routes.
- Phase 2 created the procedural office, glass layers, devices, static posters and original SVG illustrations under src/components/three. See ASSETS.md. All booking interactions are demonstrations.
