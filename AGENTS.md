# Portfolio conventions
Read PROGRESS.md and IMPLEMENTATION_PLAN.md before continuing. Work on feature/interactive-portfolio. Keep changes local unless asked.
Use npm, Next App Router, React server components, strict TypeScript, Tailwind and Geist. Isolate browser state. Use Lucide and Simple Icons. Reserve Three, Fiber and Drei for scenes and GSAP, ScrollTrigger, @gsap/react, Motion and Lenis for movement.
Use references/homepage-mockup.png for composition and references/CV_Hamza.pdf for facts. Edit src/data/profile.ts for content. Keep original CV downloadable. Label concepts, never invent metrics, links or contributions.
Preserve midnight surfaces, lime accents, oversized type and mobile order. Keep accessible native scrolling, keyboard support and static fallbacks. Respect reduced motion.
Run npm run typecheck, lint and build. With Chrome and npm run dev running, npm run responsive checks six widths. Use Vitest for new standalone logic when applicable.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
