# Phase 3 plan

1. Implemented Lenis, ScrollTrigger, session intro, desktop cursor, dialog navigation and scene progress in MotionRoot.tsx, effects.ts, motion.css, Navigation.tsx and three. Native touch and keyboard scrolling remain available. Typecheck, lint and mobile Work anchor passed. Next wire the reveal targets and previews.
2. Added Showcase.tsx, Gallery.tsx, typed project flows, the shared project template, career reveals and the marquee. Existing illustrations serve both pointer and inline previews. Typecheck, lint, inline preview, Art Auction and browser return passed. Next integrate activity and finish interaction checks.
3. Connect GitHub, animate the footer and check keyboard, motion preferences, touch and routes in Chrome before the production build.

## Phase 2 complete

The homepage and WorkNest case study use the procedural scenes in src/components/three. Scene.tsx handles visibility, keyboard and touch targets, reduced motion and failure recovery. View.tsx loads Fiber and Drei, projects controls and animates the camera. office.ts provides five demonstration destinations. products.ts provides four glass layers, phone focus and the laptop screen cycle. See ASSETS.md for provenance and fallback generation.

Dynamic imports, instanced furniture, capped adaptive pixel ratio, quality tiers, limited shadows and visibility gates reduce GPU work. Scenes remount on viewport reentry. Reduced motion and missing WebGL show stills. Physical device frame rates and memory have not been benchmarked.

Chrome checks passed at 360, 390, 430, 768, 1024, 1440 and 1920px using node scripts/scenes.mjs. Covered keyboard and emulated taps, canvas resizing, case study illustrations, console errors and WebGL fallback. npm run responsive covered the Phase 1 widths including 320px with reduced motion. Typecheck, lint and production build passed. See artifacts/session-2.

Phase 3 starts with ANIMATION_MANIFEST.md. Drive each data-scene element's data-progress from 0 to 1 to control camera depth and zoom, layer assembly and phone offset. Reuse Preview.tsx with a project slug for row hover. Currently mounted in the four case studies. Connect verified contribution data separately. No booking or admin service is connected.

## Session 1 archive
Implemented the responsive homepage, disclosures, mobile navigation, CV download, five static project pages and contact links. Next App Router renders server components with a client navigation toggle. npm run dev serves localhost:3000.

- Edit verified content in src/data/profile.ts and types in src/types/index.ts. Routes live under src/app and reusable sections under src/components.
- The original PDF is in public/documents. Art Auction and Smart Kitchen in public/projects are generated interface concepts. They do not document the actual UI.
- TypeScript, ESLint and production build passed. scripts/responsive.mjs checks Chrome at 320, 390, 768, 1024, 1440 and 1920px, including project routes, horizontal overflow, mobile navigation and disclosures. Homepage captures live in artifacts/session-1.
- Compared with references/homepage-mockup.png. Adjusted tablet CV action and mobile device spacing. The design follows the CV where the mockup differs.
- Session 3 connects src/components/sections/Activity.tsx to verified GitHub days. The neutral pattern represents unavailable data. Follow ANIMATION_MANIFEST.md for movement and interactions.
- Session 4 covers cross-browser, accessibility and performance audits.
