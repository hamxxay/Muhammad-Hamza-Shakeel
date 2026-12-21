import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1800, height: 1050 },
  });
  page.on("pageerror", (e) => console.error(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 240));
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, settings) {
      return original.call(
        this,
        type,
        type === "webgl2"
          ? { ...settings, preserveDrawingBuffer: true }
          : settings,
      );
    };
  });
  await page.goto("http://localhost:3000/?poster=1");
  for (const name of ["office", "stack", "devices"]) {
    const scene = page.locator('[data-scene="' + name + '"]');

    await scene.scrollIntoViewIfNeeded();
    await scene.locator("button").first().waitFor({ timeout: 60000 });
    const data = await scene.locator("canvas").evaluate(async (canvas) => {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      return canvas.toDataURL("image/webp", 0.93).split(",")[1];
    });
    console.log(name, data.length);
    await writeFile(
      "public/images/" + name + ".webp",
      Buffer.from(data, "base64"),
    );
  }
} finally {
  await browser.close();
}
