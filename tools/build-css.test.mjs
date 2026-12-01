import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { expect, test } from "vite-plus/test";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("production CSS avoids backdrop effects and includes mobile and reduced-motion rules", async () => {
  await build({ root: projectRoot });

  const assetDirectory = path.join(projectRoot, "dist", "assets");
  const cssFiles = (await readdir(assetDirectory)).filter((file) => file.endsWith(".css"));
  const css = (
    await Promise.all(cssFiles.map((file) => readFile(path.join(assetDirectory, file), "utf8")))
  ).join("\n");
  expect(css.includes("backdrop-filter")).toBe(false);
  expect(css.includes("@media (width<=650px)")).toBe(true);
  expect(css.includes("min-height:44px")).toBe(true);
  expect(css.includes("@media (prefers-reduced-motion:reduce)")).toBe(true);
  expect(css.includes("background-color:var(--dark-text-color)")).toBe(true);
});
