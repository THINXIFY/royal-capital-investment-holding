/**
 * Generates clearly labelled TEMPORARY placeholder images (WebP) for every
 * entry in src/data/images.ts. Replace each file with a licensed photograph.
 *   node scripts/generate-placeholders.mjs
 * Uses `sharp` (bundled with Next.js). Existing non-placeholder files are not
 * overwritten unless --force is passed.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");
// Paths that hold licensed photography (scripts/photography.json) are never overwritten.
const licensed = new Set(JSON.parse(readFileSync(resolve(root, "scripts/photography.json"), "utf8")).map((p) => p.path));

// [path, width, height, subject, motif, tone]
const images = [
  ["home/corporate-overview", 1200, 1500, "Corporate architecture", "towers", "light"],
  ["home/strategic-partnerships", 1920, 1200, "Boardroom · financial district", "columns", "light"],
  ["investments/real-estate", 1600, 1000, "Real Estate", "towers", "dark"],
  ["investments/energy-infrastructure", 1600, 1000, "Energy & Infrastructure", "arcs", "dark"],
  ["investments/oil-petroleum", 1600, 1000, "Oil & Petroleum", "columns", "warm"],
  ["investments/precious-metals", 1600, 1000, "Precious Metals", "bars", "warm"],
  ["investments/private-equity", 1600, 1000, "Private Equity", "grid", "dark"],
  ["investments/strategic-opportunities", 1600, 1000, "Strategic Opportunities", "towers", "slate"],
  ["investments/technology-artificial-intelligence", 1600, 1000, "Technology & AI", "grid", "slate"],
  ["investments/healthcare-life-sciences", 1600, 1000, "Healthcare & Life Sciences", "arcs", "slate"],
  ["investments/logistics-transportation", 1600, 1000, "Logistics & Transportation", "bars", "dark"],
  ["services/real-estate", 1400, 1000, "Real Estate", "towers", "slate"],
  ["services/wealth-management", 1400, 1000, "Wealth Management", "arcs", "dark"],
  ["services/asset-management", 1400, 1000, "Asset Management", "grid", "slate"],
  ["services/venture-marketing", 1400, 1000, "Venture Marketing", "columns", "dark"],
  ["services/mergers-acquisitions", 1400, 1000, "Mergers & Acquisitions", "bars", "slate"],
  ["services/corporate-strategic-advisory", 1400, 1000, "Corporate & Strategic Advisory", "towers", "dark"],
];

const tones = {
  dark: ["#0B1A2E", "#1F2C3D", "#A18A50"],
  slate: ["#1A2533", "#4A5563", "#A18A50"],
  warm: ["#16130D", "#3B3324", "#C2A86A"],
  light: ["#AEB8C5", "#E3E8EF", "#A18A50"],
};

function motif(kind, w, h, stroke) {
  const lines = [];
  if (kind === "towers") {
    for (let i = 0; i < 7; i++) {
      const x = w * (0.12 + i * 0.12);
      const top = h * (0.18 + ((i * 37) % 30) / 100);
      lines.push(`<rect x="${x}" y="${top}" width="${w * 0.08}" height="${h - top}" fill="none" stroke="${stroke}" stroke-opacity="0.22"/>`);
      for (let y = top + 24; y < h; y += 28) lines.push(`<line x1="${x}" x2="${x + w * 0.08}" y1="${y}" y2="${y}" stroke="${stroke}" stroke-opacity="0.08"/>`);
    }
  } else if (kind === "arcs") {
    for (let i = 1; i < 14; i++) lines.push(`<ellipse cx="${w * 0.78}" cy="${h * 0.9}" rx="${i * w * 0.06}" ry="${i * h * 0.05}" fill="none" stroke="${stroke}" stroke-opacity="${0.24 - i * 0.012}"/>`);
  } else if (kind === "columns") {
    for (let i = 0; i < 18; i++) lines.push(`<line x1="${w * (0.05 + i * 0.055)}" x2="${w * (0.05 + i * 0.055)}" y1="${h * 0.25}" y2="${h}" stroke="${stroke}" stroke-opacity="${0.06 + (i % 3) * 0.05}"/>`);
  } else if (kind === "bars") {
    for (let i = 0; i < 6; i++) lines.push(`<rect x="${w * 0.2 + i * w * 0.1}" y="${h * 0.55 - (i % 2) * h * 0.06}" width="${w * 0.085}" height="${h * 0.06}" fill="${stroke}" fill-opacity="0.10" stroke="${stroke}" stroke-opacity="0.28"/>`);
  } else {
    for (let x = 0; x < w; x += w / 16) lines.push(`<line x1="${x}" x2="${x}" y1="0" y2="${h}" stroke="${stroke}" stroke-opacity="0.07"/>`);
    for (let y = 0; y < h; y += h / 10) lines.push(`<line x1="0" x2="${w}" y1="${y}" y2="${y}" stroke="${stroke}" stroke-opacity="0.07"/>`);
  }
  return lines.join("");
}

for (const [path, w, h, subject, kind, tone] of images) {
  const target = resolve(root, "public/images", `${path}.webp`);
  if (licensed.has(path)) {
    console.log(`skip (licensed photograph) ${path}`);
    continue;
  }
  if (existsSync(target) && !force) {
    console.log(`skip (exists) ${path}`);
    continue;
  }
  const [a, b, gold] = tones[tone];
  const ink = tone === "light" ? "#091B33" : "#EEF1F6";
  // Sector cards overlay their own text, so these carry no in-image label; the card
  // shows a "Placeholder" tag driven by the manifest flag instead.
  const labelled = !path.startsWith("investments/");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="l" cx="0.7" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.10"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#l)"/>
  ${motif(kind, w, h, tone === "light" ? "#091B33" : "#D8DDE5")}
  ${labelled ? `<line x1="${w / 2 - 28}" x2="${w / 2 + 28}" y1="${h * 0.3 - 34}" y2="${h * 0.3 - 34}" stroke="${gold}" stroke-width="2"/>
  <g text-anchor="middle">
    <text x="${w / 2}" y="${h * 0.3}" font-family="Arial, sans-serif" font-size="${Math.round(w / 60)}" letter-spacing="6" fill="${ink}" fill-opacity="0.7">PLACEHOLDER IMAGE</text>
    <text x="${w / 2}" y="${h * 0.3 + w / 32}" font-family="Georgia, serif" font-size="${Math.round(w / 34)}" fill="${ink}" fill-opacity="0.85">${subject.replace(/&/g, "&amp;")}</text>
    <text x="${w / 2}" y="${h * 0.3 + w / 32 + w / 48}" font-family="Arial, sans-serif" font-size="${Math.round(w / 75)}" fill="${ink}" fill-opacity="0.55">${w} × ${h} · replace with licensed photograph</text>
  </g>` : ""}
</svg>`;
  mkdirSync(dirname(target), { recursive: true });
  await sharp(Buffer.from(svg)).webp({ quality: 78 }).toFile(target);
  console.log(`wrote ${path}.webp`);
}
