// Windows can export route segments as folders instead of the dotted
// filenames requested by the Next.js client. Leave flat exports intact.
import { copyFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";

if (process.env.GITHUB_PAGES === "true") {
  for (const file of await readdir("out", { recursive: true })) {
    const parts = file.split(sep);
    const start = parts.findIndex((part) => part.startsWith("__next."));
    if (start < 0 || start === parts.length - 1 || !file.endsWith(".txt")) continue;
    const flat = join("out", ...parts.slice(0, start), parts.slice(start).join("."));
    await copyFile(join("out", file), flat);
  }
}
