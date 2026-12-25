// Phase 4 audit: layout overflow, axe-core accessibility, SEO tags and
// lab performance (Chrome emulation, not physical devices).
// Usage: PREVIEW_URL=http://localhost:3001 node scripts/phase4.mjs
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.PREVIEW_URL || "http://localhost:3000";
// Sub-path for the GitHub Pages export, e.g. /Muhammad-Hamza-Shakeel.
const prefix = process.env.BASE_PATH || "";
const folder = "artifacts/session-4";
await mkdir(folder, { recursive: true });
const routes = [
  "/",
  "/projects/worknest",
  "/projects/openstudio-ai",
  "/projects/art-auction",
  "/projects/smart-kitchen",
  "/projects/whatsapp-lead-qualification",
  "/projects/solar-energy-forecasting",
];
const widths = [320, 390, 768, 1024, 1440, 1920];
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const report = { base, overflow: [], axe: [], seo: [], perf: [], errors: [] };
async function open(width, reduced, context = {}) {
  const page = await browser.newPage({
    baseURL: base,
    viewport: { width, height: width < 700 ? 844 : 900 },
    hasTouch: width < 1000,
    reducedMotion: reduced ? "reduce" : "no-preference",
    ...context,
  });
  page.on("pageerror", (e) => report.errors.push(e.message.slice(0, 200)));
  page.on("console", (m) => {
    if (m.type() === "error") report.errors.push(m.text().slice(0, 200));
  });
  return page;
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    scrollTo(0, 0);
  });
}
try {
  // 1. Horizontal overflow at six widths, every route, after full scroll.
  for (const width of widths) {
    const page = await open(width, true);
    for (const route of routes) {
      await page.goto(prefix + route);
      await scrollThrough(page);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (extra > 0) report.overflow.push({ width, route, extra });
    }
    await page.close();
    console.log("overflow", width, "done");
  }
  // 2. axe-core WCAG 2.2 AA + best practice, reduced and full motion.
  for (const [width, reduced] of [
    [390, true],
    [1440, true],
    [1440, false],
  ]) {
    const page = await open(width, reduced);
    for (const route of routes) {
      await page.goto(prefix + route);
      await page.waitForFunction(
        () => !document.documentElement.hasAttribute("data-intro"),
      );
      await scrollThrough(page);
      await page.waitForTimeout(reduced ? 300 : 1800);
      await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      const result = await page.evaluate(() =>
        // eslint-disable-next-line no-undef
        axe.run(document, {
          runOnly: [
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22aa",
            "best-practice",
          ],
        }),
      );
      for (const v of result.violations)
        report.axe.push({
          width,
          reduced,
          route,
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
        });
    }
    await page.close();
    console.log("axe", width, reduced ? "reduced" : "motion", "done");
  }
  // Keyboard: first Tab reaches the visible skip link, Enter moves focus.
  for (const width of [390, 1440]) {
    const page = await open(width, true);
    await page.goto(prefix + "/projects/worknest");
    await page.keyboard.press("Tab");
    const skip = await page.evaluate(() => {
      const el = document.activeElement;
      return { cls: el.className, top: el.getBoundingClientRect().top };
    });
    await page.keyboard.press("Enter");
    await page.waitForTimeout(400);
    const target = await page.evaluate(() => document.activeElement.id);
    report.keyboard = report.keyboard || [];
    report.keyboard.push({ width, ...skip, target });
    if (skip.cls !== "skip" || skip.top < 0 || target !== "content")
      report.errors.push("skip link failed at " + width);
    await page.close();
  }
  // 3. SEO tags in server HTML (no JavaScript).
  const seo = await browser.newContext({ javaScriptEnabled: false, baseURL: base });
  const raw = await seo.newPage();
  for (const route of [...routes, "/missing-page"]) {
    const response = await raw.goto(prefix + route);
    const data = await raw.evaluate(() => {
      const meta = (q) => document.querySelector(q)?.getAttribute("content");
      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical: document
          .querySelector('link[rel="canonical"]')
          ?.getAttribute("href"),
        ogTitle: meta('meta[property="og:title"]'),
        ogImage: meta('meta[property="og:image"]'),
        twitter: meta('meta[name="twitter:card"]'),
        robots: meta('meta[name="robots"]'),
        lang: document.documentElement.lang,
        h1: document.querySelectorAll("h1").length,
        imagesWithoutAlt: document.querySelectorAll("img:not([alt])").length,
        jsonLd: document.querySelectorAll('script[type="application/ld+json"]')
          .length,
      };
    });
    report.seo.push({ route, status: response.status(), ...data });
  }
  for (const file of ["/robots.txt", "/sitemap.xml", "/social-card.png"]) {
    const response = await raw.request.get(prefix + file);
    report.seo.push({
      route: file,
      status: response.status(),
      type: response.headers()["content-type"],
    });
  }
  await seo.close();
  console.log("seo done");
  // 4. Lab performance: cold load, cache disabled, median of five runs.
  const profiles = [
    { name: "desktop", width: 1440, cpu: 1, network: null },
    {
      name: "mobile-4xcpu-fast4g",
      width: 390,
      cpu: 4,
      network: { latency: 150, down: (1.6 * 1024 * 1024) / 8, up: 750 * 128 },
    },
  ];
  for (const profile of profiles)
    for (const route of [routes[0], routes[1], routes[2]]) {
      const runs = [];
      for (let run = 0; run < 5; run++) {
        const page = await open(profile.width, false);
        const cdp = await page.context().newCDPSession(page);
        await cdp.send("Network.enable");
        await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu });
        if (profile.network)
          await cdp.send("Network.emulateNetworkConditions", {
            offline: false,
            latency: profile.network.latency,
            downloadThroughput: profile.network.down,
            uploadThroughput: profile.network.up,
          });
        await page.addInitScript(() => {
          window.__vitals = { lcp: 0, cls: 0, tbt: 0 };
          new PerformanceObserver((l) => {
            for (const e of l.getEntries()) window.__vitals.lcp = e.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
          new PerformanceObserver((l) => {
            for (const e of l.getEntries())
              if (!e.hadRecentInput) window.__vitals.cls += e.value;
          }).observe({ type: "layout-shift", buffered: true });
          new PerformanceObserver((l) => {
            for (const e of l.getEntries())
              window.__vitals.tbt += Math.max(0, e.duration - 50);
          }).observe({ type: "longtask", buffered: true });
        });
        await page.goto(prefix + route, { waitUntil: "load" });
        await page.waitForTimeout(3500);
        runs.push(
          await page.evaluate(() => {
            const nav = performance.getEntriesByType("navigation")[0];
            const fcp = performance.getEntriesByName("first-contentful-paint")[0];
            const resources = performance.getEntriesByType("resource");
            const bytes = (filter) =>
              resources
                .filter(filter)
                .reduce((sum, r) => sum + (r.transferSize || 0), 0);
            return {
              fcp: Math.round(fcp?.startTime ?? 0),
              lcp: Math.round(window.__vitals.lcp),
              cls: +window.__vitals.cls.toFixed(4),
              tbt: Math.round(window.__vitals.tbt),
              load: Math.round(nav.loadEventEnd),
              jsKB: Math.round(
                bytes((r) => r.name.endsWith(".js") || r.initiatorType === "script") /
                  1024,
              ),
              totalKB: Math.round(
                (bytes(() => true) + (nav.transferSize || 0)) / 1024,
              ),
              requests: resources.length + 1,
            };
          }),
        );
        await page.close();
      }
      const median = (key) =>
        runs.map((r) => r[key]).sort((a, b) => a - b)[2];
      const summary = { profile: profile.name, route };
      for (const key of Object.keys(runs[0])) summary[key] = median(key);
      report.perf.push(summary);
      console.log("perf", JSON.stringify(summary));
    }
} finally {
  await browser.close();
  report.errors = Array.from(new Set(report.errors));
  await writeFile(folder + "/audit.json", JSON.stringify(report, null, 2));
  console.log(
    "overflow",
    report.overflow.length,
    "axe",
    report.axe.length,
    "errors",
    report.errors.length,
  );
}
