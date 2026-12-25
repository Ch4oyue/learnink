import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Screenshot artifacts live inside the repo (gitignored), so the suites run on
// any machine. CI can redirect them with PLAYWRIGHT_SCREENSHOT_DIR.
const root = (
  process.env.PLAYWRIGHT_SCREENSHOT_DIR ??
  fileURLToPath(new URL("../../../test-results/screenshots/", import.meta.url))
).replace(/\/+$/, "");

export function shotDir(subdir = ""): string {
  const dir = subdir ? `${root}/${subdir.replace(/^\/+/, "")}` : root;
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function shotPath(name: string): string {
  return `${shotDir()}/${name}`;
}
