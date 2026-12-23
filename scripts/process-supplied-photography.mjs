/**
 * Grades photographs supplied by the client (assets/photography/supplied/)
 * with the house look used by process-photography.mjs (≈12% desaturation +
 * a light navy soft-light pass) and writes WebP to public/images/<path>.webp.
 * Native size is kept; nothing is upscaled. Originals stay outside public/.
 *
 *   node scripts/process-supplied-photography.mjs [output paths…]
 *
 * With output paths (e.g. home-new/our-story-large), only those are written.
 */
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NAVY = { r: 9, g: 27, b: 51 };

const list = [
  ["Venture Marketing.jpg", "services/supplied/venture-marketing"],
  ["Connecting businesses.jpg", "services/supplied/connecting-businesses"],
  ["Mergers & Acquisitions.jpg", "services/supplied/mergers-acquisitions"],
  [
    "Corporate & Strategic Advisory.jpg",
    "services/supplied/strategic-advisory",
  ],
  ["Financial Objectives.jpg", "services/supplied/financial-objectives"],
  ["Corporate Strategy.jpg", "services/supplied/corporate-strategy"],
  [
    "Acquisition Opportunities.jpg",
    "services/supplied/acquisition-opportunities",
  ],
  ["Market Research.jpg", "services/supplied/market-research"],
  ["way of thinking - strategy page.jpg", "strategy/supplied/way-of-thinking"],
  ["our-story-large.jpg", "home-new/our-story-large"],
  ["our-story-small.png", "home-new/our-story-small"],
  ["united-state-of-america.png", "regions/supplied/usa"],
  ["perspective-real-estate.png", "investments/supplied/real-estate"],
  ["private-equity-img.png", "investments/supplied/private-equity"],
  [
    "commercial-property-img-real-estate.png",
    "sectors/real-estate/supplied-commercial-property",
  ],
  [
    "infrastructure-development-img.png",
    "sectors/energy-infrastructure/supplied-infrastructure-development",
  ],
  ["precious-metals-img.png", "sectors/precious-metals/supplied-markets"],
  [
    "established-business-img.png",
    "sectors/private-equity/supplied-established-businesses",
  ],
  [
    "business-transformation-img.png",
    "sectors/private-equity/supplied-business-transformation",
  ],
  [
    "strategic-acq-img.png",
    "sectors/private-equity/supplied-strategic-acquisitions",
  ],
  [
    "strategic-collaboration-img.png",
    "sectors/strategic-opportunities/supplied-strategic-collaboration",
  ],
];

const only = process.argv.slice(2);

for (const [file, path] of list) {
  if (only.length && !only.includes(path)) continue;
  const input = resolve(root, "assets/photography/supplied", file);
  const { width, height } = await sharp(input).rotate().metadata();
  const graded = await sharp(input)
    .rotate()
    .modulate({ saturation: 0.88 })
    .composite([
      {
        input: {
          create: {
            width,
            height,
            channels: 4,
            background: { ...NAVY, alpha: 0.1 },
          },
        },
        blend: "soft-light",
      },
    ])
    .toBuffer();
  const target = resolve(root, "public/images", `${path}.webp`);
  mkdirSync(dirname(target), { recursive: true });
  const info = await sharp(graded)
    .webp({ quality: 82, effort: 5 })
    .toFile(target);
  console.log(
    `${path}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`,
  );
}
