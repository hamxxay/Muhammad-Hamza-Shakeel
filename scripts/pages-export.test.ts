import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";

it("provides dotted project payloads and preserves existing flat exports", () => {
  const cwd = mkdtempSync(join(tmpdir(), "portfolio-export-"));
  try {
    const project = join(cwd, "out", "projects", "worknest");
    const nested = join(project, "__next.projects", "$d$slug");
    mkdirSync(nested, { recursive: true });
    writeFileSync(join(nested, "__PAGE__.txt"), "payload");
    writeFileSync(join(project, "__next._tree.txt"), "tree");
    execFileSync(process.execPath, [resolve("scripts/pages-export.mjs")], {
      cwd,
      env: { ...process.env, GITHUB_PAGES: "true" },
    });
    expect(readFileSync(join(project, "__next.projects.$d$slug.__PAGE__.txt"), "utf8")).toBe("payload");
    expect(readFileSync(join(project, "__next._tree.txt"), "utf8")).toBe("tree");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
