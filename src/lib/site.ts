// Public origin for canonical URLs, the sitemap and social cards.
// Set SITE_URL at build time for the production domain.
export const siteUrl = new URL(
  process.env.SITE_URL?.trim() || "http://localhost:3000",
);
// Sub-path prefix for GitHub Pages builds ("" everywhere else).
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Prefix a public file path. next/link adds basePath itself; plain anchors,
// next/image, fetch and texture loaders do not.
export const asset = (path: string) => base + path;
// Absolute URL that keeps any sub-path in SITE_URL.
export const absolute = (path: string) =>
  siteUrl.origin + siteUrl.pathname.replace(/\/$/, "") + path;
