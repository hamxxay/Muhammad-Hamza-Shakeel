import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const folder = "artifacts/session-3";
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
const homeAnchor = (hash) => (url) =>
  url.pathname.replace(/\/$/, "") === (process.env.BASE_PATH || "") && url.hash === hash;
async function start(width, height, reduced = false) {
  const p = await browser.newPage({
    baseURL: process.env.PREVIEW_URL || "http://localhost:3000",
    viewport: { width, height },
    hasTouch: width < 1000,
    reducedMotion: reduced ? "reduce" : "no-preference",
    acceptDownloads: true,
  });
  p.setDefaultTimeout(13000);
  p.on("pageerror", (e) => errors.push(e.message.slice(0, 180)));
  p.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.location().url);
      errors.push(m.text().slice(0, 180));
    }
  });
  p.on("response", (r) => {
    if (r.status() >= 400) console.log(r.status(), r.url());
  });
  if (reduced)
    await p.route("**/api/activity", (r) =>
      r.fulfill({ json: { days: null } }),
    );
  await p.goto((process.env.BASE_PATH || "") + "/");
  await p.waitForFunction(() => document.fonts.status === "loaded");
  return p;
}
async function fit(p) {
  const overflow = await p.evaluate(
    () => document.documentElement.scrollWidth - innerWidth,
  );
  assert.ok(overflow <= 0, p.url() + " overflow " + overflow);
}
async function view(p, q) {
  await p
    .locator(q)
    .first()
    .evaluate((e) => e.scrollIntoView({ block: "center" }));
  await p.waitForTimeout(480);
  await fit(p);
}
async function shot(p, id) {
  if (process.env.SKIP_CAPTURES && id !== "failure") return;
  await p.screenshot({ path: folder + "/" + id + ".png" });
}
async function check(p, width) {
  const find = (q) => p.locator(q).first();
  await p.waitForFunction(
    () => !document.documentElement.hasAttribute("data-intro"),
  );
  await fit(p);
  if (width === 390) {
    await find("header>button").tap();
    await p.locator("dialog[open]").waitFor();
    await p.waitForTimeout(850);
    await shot(p, "menu");
    await p.keyboard.press("Escape");
    await p.waitForFunction(() => !document.querySelector("dialog").open);
    assert.equal(
      await p.evaluate(
        () =>
          document.activeElement === document.querySelector("header>button"),
      ),
      true,
    );
    await find("header>button").tap();
    await p.locator('dialog a[href$="#about"]').tap();
    await p.waitForURL(homeAnchor("#about"));
    await p.waitForTimeout(1300);
    assert.equal(await p.locator("dialog[open]").count(), 0);
    await view(p, ".hero");
  }
  if (width === 1440) {
    await p.locator(".office button").first().waitFor();
    await p.waitForTimeout(1600);
    await shot(p, "hero");
    await p.locator(".office button").nth(1).click();
    assert.equal(
      await p.locator(".office button").nth(1).getAttribute("aria-pressed"),
      "true",
    );
    await find(".action").hover();
    await p.waitForFunction(
      () =>
        document.documentElement.classList.contains("pointer") &&
        document.querySelector(".action").style.translate,
    );
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      find(".hero [download]").click(),
    ]);
    assert.equal(download.suggestedFilename(), "CV_Hamza.pdf");
  }
  await view(p, "#about");
  await find(".stack button").waitFor();
  await find(".stack button").press("Enter");
  assert.equal(
    await find(".stack button").getAttribute("aria-pressed"),
    "true",
  );
  await find(".marquee button").click();
  assert.equal(await find(".marquee").getAttribute("data-hold"), "true");
  await find(".marquee button").click();
  await view(p, ".hero");
  await find(".hero .action").click();
  await p.waitForURL(homeAnchor("#work"));
  await p.waitForTimeout(1300);
  const offset = await find("#work").evaluate(
    (el) => el.getBoundingClientRect().top,
  );
  assert.ok(
    Math.abs(
      offset - (await find("header").evaluate((el) => el.offsetHeight)),
    ) < 12,
    "anchor top " + offset,
  );
  await view(p, ".feature");
  for (const deck of await p.locator(".feature .deck").all()) {
    await deck.evaluate((e) => e.scrollIntoView({ block: "center" }));
    const caption = deck.locator(".deck-caption");
    const before = await caption.innerText();
    await deck.locator("button").press("Enter");
    assert.notEqual(await caption.innerText(), before);
  }
  await view(p, ".row");
  if (width === 1440) {
    await find(".row").hover();
    await find(".floating svg").waitFor();
    await p.waitForTimeout(680);
    await shot(p, "preview");
  } else {
    await find(".inspect").tap();
    await find(".inline-art svg").waitFor();
    await find(".inspect").tap();
    await p.waitForTimeout(500);
  }
  console.log(width, "home");
  const y = await p.evaluate(() => scrollY);
  await find(".row").click();
  await p.waitForURL("**/projects/art-auction");
  await find(".diagram").waitFor();
  await p.goBack();
  await p.waitForURL(homeAnchor("#work"));
  await p.waitForTimeout(900);
  assert.ok(
    Math.abs(y - (await p.evaluate(() => scrollY))) < 20,
    "restoration " + y + " vs " + (await p.evaluate(() => scrollY)),
  );
  if (width === 1440) {
    await find(".feature a").click();
    for (const name of [
      "worknest",
      "openstudio-ai",
      "art-auction",
      "smart-kitchen",
      "whatsapp-lead-qualification",
      "solar-energy-forecasting",
    ]) {
      await p.waitForURL("**/projects/" + name);
      await find(".diagram").waitFor();
      await p.waitForTimeout(650);
      assert.ok(await p.evaluate(() => scrollY < 10), "page did not reset");
      await fit(p);
      if (name === "worknest") {
        await p.getByRole("button", { name: "Staff chart" }).click();
        await p.locator('.gallery img[src*="org"]').waitFor();
      } else await view(p, ".preview");
      await view(p, ".diagram");
      if (name === "solar-energy-forecasting") await shot(p, "solar");
      await find(
        name === "solar-energy-forecasting"
          ? ".study-links a"
          : ".study-links a:last-child",
      ).click();
    }
    await p.waitForURL(homeAnchor("#work"));
  }
  await view(p, ".job");
  const summary = find(".job summary");
  await summary.press("Enter");
  await p.waitForTimeout(650);
  assert.ok(await find(".job").evaluate((el) => el.open));
  await summary.press("Enter");
  await view(p, ".calendar");
  await find(".heat button").waitFor();
  await p.waitForTimeout(1300);
  assert.ok((await p.locator(".heat button").count()) >= 365);
  await p.locator(".heat button").last().focus();
  await p.keyboard.press("ArrowLeft");
  assert.match(await find(".stats output").innerText(), /contribution/);
  await fit(p);
  if (width !== 768) await shot(p, "github-" + width);
  await view(p, "footer");
  const path = find(".wave path");
  const d = await path.getAttribute("d");
  await p.waitForTimeout(220);
  assert.notEqual(await path.getAttribute("d"), d);
  assert.equal(
    await find(".contact a").getAttribute("href"),
    "mailto:Hamza.muhammad9181@gmail.com",
  );
  await find(".preferences button:last-child").click();
  await p.waitForTimeout(100);
  const still = await path.getAttribute("d");
  await p.waitForTimeout(210);
  assert.equal(still, await path.getAttribute("d"));
  await find(".preferences button:last-child").click();
  await find('.bottom a[href="#top"]').click();
  await p.waitForTimeout(1400);
  assert.ok(await p.evaluate(() => scrollY < 2));
  assert.equal(await p.locator(".intro:visible").count(), 0);
  console.log(width, "navigation, activity, footer passed");
}
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
  ]) {
    if (process.argv[2] && +process.argv[2] !== width) continue;
    const p = await start(width, height);
    try {
      await check(p, width);
    } catch (error) {
      await shot(p, "failure");
      throw error;
    } finally {
      await p.close();
    }
  }
  const reduced = await start(390, 844, true);
  await view(reduced, ".calendar");
  await reduced
    .getByText("Contribution data is currently unavailable.")
    .waitFor();
  assert.equal(
    await reduced
      .locator("canvas,.intro:visible,.marquee button:visible")
      .count(),
    0,
  );
  assert.equal(
    await reduced.locator(".calendar+a").getAttribute("href"),
    "https://github.com/hamxxay",
  );
  await fit(reduced);
  console.log("Reduced motion and unavailable calendar passed");
} finally {
  await browser.close();
  console.log("Console errors", Array.from(new Set(errors)));
  assert.equal(errors.length, 0);
}
