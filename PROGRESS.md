# Phase 3 handoff

Work locally on feature/interactive-portfolio. The dev server uses http://localhost:3000.

1. MotionRoot.tsx, effects.ts and motion.css coordinate Lenis, ScrollTrigger, the session intro, route curtain, sticky navigation, cursor, magnetic links and normalized scene progress. The dialog handles mobile focus and escape. Native touch scrolling stays enabled. Mounted Fiber scenes stop rendering offscreen.
2. Showcase.tsx and Gallery.tsx add the pausable skills strip, inline and floating previews and WorkNest screen switching. The shared src/app/projects/[slug]/page.tsx uses src/data/profile.ts for five project narratives and architecture flows. The career timeline uses native details with CSS height transitions where supported.
3. Calendar.tsx fetches /api/activity near the viewport. The server validates hamxxay against the profile. GraphQL is preferred when GITHUB_TOKEN is configured. Public calendar HTML works without credentials. Responses are cached in process for eight hours with five minute failure backoff. Public markup may change. Failed validation displays the profile link without invented counts. No token was configured for the live run. Preferences.tsx offers copy email and a motion pause control. The footer SVG uses the shared GSAP ticker.

## Validation
- npm run typecheck, npm run lint, npm exec -- vitest run scripts/contributions.test.ts and npm run build passed.
- node scripts/phase3.mjs passed in Chrome at 1440×900, 390×844 and 768×1024 with no console errors after fixing the fallback favicon. Set SKIP_CAPTURES=1 to reuse captures. See artifacts/session-3 for screenshots and interactions.webm.
- Tested public data, a simulated unavailable response and GraphQL normalization fixtures. Authenticated GraphQL was not exercised. Windows Chrome emulation does not establish physical-device performance.

## Prior work and next phase
- Phase 1 established the responsive home, verified contact links, public/documents/CV_Hamza.pdf, typed content and project routes.
- Phase 2 created the procedural office, glass layers, devices, static posters and original SVG illustrations under src/components/three. See ASSETS.md. All booking interactions are demonstrations.
- Phase 4 remains pending for cross-browser and physical-device checks, accessibility, performance and visual refinement.
