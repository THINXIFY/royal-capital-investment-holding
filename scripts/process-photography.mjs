/**
 * Downloads the licensed photographs listed in scripts/photography.json from
 * the Pexels image CDN, applies the house grade (≈10% desaturation + a light
 * navy soft-light pass), crops to the manifest ratio and writes optimised WebP
 * to public/images/<path>.webp. Originals are not kept in the repository.
 *
 *   node scripts/process-photography.mjs            # all
 *   node scripts/process-photography.mjs <path> …   # selected, e.g. home/corporate-overview
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const list = JSON.parse(readFileSync(resolve(root, "scripts/photography.json"), "utf8"));
const only = process.argv.slice(2);

const NAVY = { r: 9, g: 27, b: 51 };

for (const item of list) {
  if (only.length && !only.includes(item.path)) continue;
  const portrait = item.height > item.width;
  const fetchWidth = portrait ? Math.round(item.width * 2) : Math.round(item.width * 1.5);
  const url = `https://images.pexels.com/photos/${item.pexelsId}/pexels-photo-${item.pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=${fetchWidth}`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${item.path}: HTTP ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());

  const base = sharp(input)
    .rotate()
    .resize(item.width, item.height, { fit: "cover", position: item.position ?? "centre" })
    .modulate({ saturation: item.saturation ?? 0.88, brightness: item.brightness ?? 1 });

  const graded = await base
    .composite([
      {
        input: { create: { width: item.width, height: item.height, channels: 4, background: { ...NAVY, alpha: item.tint ?? 0.1 } } },
        blend: "soft-light",
      },
    ])
    .toBuffer();

  const target = resolve(root, "public/images", `${item.path}.webp`);
  mkdirSync(dirname(target), { recursive: true });
  const info = await sharp(graded).webp({ quality: item.quality ?? 78, effort: 5 }).toFile(target);
  console.log(`${item.path}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}
