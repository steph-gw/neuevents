// Makes smaller WebP copies of every photo in public/images, so the site never needs
// Vercel's paid image service. Output: public/_img/<width>/<original path>.webp
// Runs before `next build` and `next dev`; copies that are already up to date are skipped.
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

const ROOT = path.resolve("public");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "_img");
export const WIDTHS = [640, 1280];
const EXT = /\.(jpe?g|png|webp)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === "source" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

async function isFresh(src, dest) {
  try {
    return (await stat(dest)).mtimeMs >= (await stat(src)).mtimeMs;
  } catch {
    return false;
  }
}

const files = await walk(SRC);
const jobs = [];
for (const file of files) {
  const rel = path.relative(ROOT, file); // images/...
  for (const w of WIDTHS) jobs.push({ file, w, dest: path.join(OUT, String(w), rel + ".webp") });
}

let made = 0;
let i = 0;
sharp.concurrency(1);
async function worker() {
  while (i < jobs.length) {
    const { file, w, dest } = jobs[i++];
    if (await isFresh(file, dest)) continue;
    await mkdir(path.dirname(dest), { recursive: true });
    await sharp(file)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w <= 640 ? 72 : 78, effort: 2 })
      .toFile(dest);
    made++;
  }
}
const t = Date.now();
await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, worker));
console.log(`[images] ${files.length} photos, ${made} new copies in ${((Date.now() - t) / 1000).toFixed(1)}s`);
