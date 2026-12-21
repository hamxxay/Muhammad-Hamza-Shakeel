import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const folder = "artifacts/session-2";
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    baseURL: process.env.PREVIEW_URL || "http://localhost:3000",
  });
  const errors = [];
  await page.emulateMedia({ reducedMotion: "reduce" });
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const routes = await page
      .locator('a[href^="/projects/"]')
      .evaluateAll((links) => links.map((a) => a.pathname));
    if (routes.length !== 5) throw Error("Missing projects");
    async function check() {
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (extra > 0) errors.push([width, page.url(), extra]);
    }
    await check();
    await page.screenshot({
      path: folder + "/" + width + ".png",
      fullPage: true,
    });
    if (width < 700) {
      await page.locator("header > button").click();
      await page.locator("dialog nav a").first().click();
      await page.waitForURL("**/#work");
    }
    await page.locator("summary").first().click();
    await page.locator(".job summary").first().click();
    await check();
    for (const path of routes) {
      const response = await page.goto(path);
      if (!response.ok()) errors.push(path);
      await check();
    }
    console.log(width, "checked");
  }
  if (errors.length) throw Error(JSON.stringify(errors));
} finally {
  await browser.close();
}
