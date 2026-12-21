import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const folder = "artifacts/session-2";
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
async function create(touch = false) {
  const p = await browser.newPage({
    baseURL: "http://localhost:3000",
    hasTouch: touch,
    viewport: { width: touch ? 390 : 1440, height: touch ? 844 : 940 },
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 160));
  });
  p.on("pageerror", (e) => {
    console.log(e.message.slice(0, 140));
    errors.push(e.message.slice(0, 160));
  });
  return p;
}
try {
  for (const touch of [false, true]) {
    const page = await create(touch);
    await page.goto("/");
    for (const name of ["office", "stack", "devices"]) {
      const scene = page.locator("." + name);
      await scene.evaluate((e) => e.scrollIntoView({ block: "center" }));
      const button = scene.locator("button").nth(name === "office" ? 1 : 0);
      await button.waitFor({ timeout: 45000 });
      await page.waitForTimeout(2100);
      if (!touch || name === "office") {
        const region = await page
          .locator(
            { office: ".hero", stack: "#about", devices: ".feature" }[name],
          )
          .boundingBox();
        await page.screenshot({
          path: folder + "/" + name + (touch ? "-mobile" : "") + ".png",
          clip: {
            x: 0,
            y: Math.max(0, region.y - 80),
            width: page.viewportSize().width,
            height: region.height + 90,
          },
        });
      }
      if (touch) await button.tap({ timeout: 6000 });
      else await button.press("Enter");
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      await page.waitForTimeout(350);
      if (touch && name === "devices") {
        const phone = scene.locator("button").last();
        await phone.tap();
        assert.equal(await phone.getAttribute("aria-pressed"), "true");
      }
      if (name === "devices" && !touch) {
        for (const screen of ["dashboard", "org-chart"]) {
          if (screen === "org-chart") await button.press("Enter");
          await page.waitForTimeout(780);
          await scene.screenshot({ path: folder + "/" + screen + ".png" });
        }
      }
      console.log(name, touch ? "touch" : "keyboard");
    }
    if (!touch) {
      for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 940 });
        for (const scene of await page.locator(".scene").all()) {
          await scene.evaluate((e) => e.scrollIntoView({ block: "center" }));
          await scene.locator("button").first().waitFor();
          await page.waitForFunction(() =>
            [
              ...document.querySelectorAll(".scene[data-live=true] canvas"),
            ].every(
              (c) =>
                Math.abs(c.clientWidth - c.closest(".scene").offsetWidth) < 2,
            ),
          );
          assert.equal(
            await page.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            ),
            0,
          );
        }
        console.log(width);
      }
      await page.setViewportSize({ width: 1200, height: 900 });
      const paths = await page
        .locator(".row")
        .evaluateAll((links) => links.map((a) => a.pathname));
      for (const path of paths) {
        await page.goto(path);
        const preview = page.locator(".preview");
        await preview.scrollIntoViewIfNeeded();
        await preview.locator("svg[role=img]").waitFor();
        if (path.includes("solar")) await page.waitForTimeout(2900);
        await preview.screenshot({
          path: folder + "/" + path.split("/").pop() + ".png",
        });
        await preview.locator("button").click();
        assert.equal(
          await preview.locator("button").getAttribute("aria-pressed"),
          "true",
        );
      }
    }
    await page.close();
  }
  const p = await create();
  await p.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : original.call(this, type, ...args);
    };
  });
  await p.goto("/");
  await p.waitForTimeout(900);
  assert.equal(await p.locator("canvas").count(), 0);
  await p.locator(".hero a").first().click();
  await p.waitForURL("**/#work");
  assert.deepEqual([...new Set(errors)], []);
  console.log("Fallback and console checks passed");
} finally {
  await browser.close();
}
