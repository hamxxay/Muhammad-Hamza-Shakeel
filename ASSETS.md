# Portfolio assets

- references/homepage-mockup.png is the supplied composition reference. The live scenes no longer sample the PNG. The original CV is copied to public/documents/CV_Hamza.pdf.
- src/components/three/office.ts, products.ts and materials.ts generate the original office, neon route, glass plates, icons and furniture. No external models, HDRIs or model licenses were needed. Three, Fiber and Drei are MIT licensed.
- public/images/{office,stack}.webp are transparent renders from those models. With localhost:3000 running, use node scripts/posters.mjs to regenerate them in Chrome. The capture page fixes the animation clock. No image service is required.
- public/projects/worknest-1440.webp and worknest-390.webp are captures of the public https://worknestpk.com/ homepage at 1440×918 and 390×805 on 21 Dec 2026. WorkNest retains rights to its branding and site imagery.
- worknest-admin.webp and worknest-org.webp are illustrative reconstructions of the supplied dashboard and staff chart, using sample figures and roles. Layouts reference the owner's WorkNest_FE frontend, including staff-org-chart.css. No live staff or account records are included.
- public/projects/openstudio-ai-{home,models,unsupervised,research}.webp are WebP conversions of the 1440 × 900 screenshots in the owner's OpenStudio AI repository (docs/images), captured from version 1.1.0 with public sample datasets.
- public/projects/openstudio-ai-390.webp is a capture of the public https://openstudio-ai.vercel.app homepage at 390×805 on 26 Dec 2026.
- public/projects/art-auction.webp and smart-kitchen.webp are WebP conversions of the AI-generated Phase 1 interface concepts. The published captions describe each interface. Artwork.tsx contains original SVG illustrations, including an illustrative solar comparison with no measured values.
- artifacts/session-2 contains review captures. Responsive full-page captures use the reduced-motion posters. Named closeups use live scenes.
## Phase 3
- public/favicon.ico wraps a 64px rasterization of the existing src/app/icon.svg for browsers that request the conventional path.
- artifacts/session-3 contains targeted Chrome screenshots and a short WebM interaction recording. Project diagrams use typed project facts, inline SVG and the existing scene and preview assets. No additional artwork downloads.
- GitHub activity is fetched from GitHub for the verified profile. Public calendar counts can differ from private profile views.

## Phase 4
- src/app/social-card.png/route.tsx generates the shared 1200 × 630 social preview at build time from src/data/profile.ts and the installed Geist fonts.
- artifacts/session-4 contains the original production audit (production.json), the Pages audit (audit.json), and review captures of the social preview and Part-time tag.
