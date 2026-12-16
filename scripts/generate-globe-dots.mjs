/**
 * Generates src/data/generated/globe-dots.json for the Global Perspective globe.
 *
 * Source: Natural Earth 1:110m land (public domain) via the `world-atlas`
 * package (ISC). Run manually when the sampling changes:
 *   node scripts/generate-globe-dots.mjs
 *
 * Output: flat integer array [lon*10, lat*10, region, ...]. Region codes:
 * 0 none · 1 Europe · 2 North America · 3 Asia-Pacific · 4 Middle East · 5 Africa
 * Region areas are deliberately approximate (bounding rules), used only to
 * highlight a broad market perspective, never specific locations.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { geoContains } from "d3-geo";
import { feature } from "topojson-client";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const topology = JSON.parse(readFileSync(resolve(root, "node_modules/world-atlas/land-110m.json"), "utf8"));
const land = feature(topology, topology.objects.land);

const LAT_STEP = 2.2;

function regionOf(lon, lat) {
  if (lon >= 34 && lon <= 63 && lat >= 12 && lat <= 42) return 4; // Middle East
  if (lon >= -25 && lon <= 45 && lat >= 35 && lat <= 72) return 1; // Europe
  if (lon >= -20 && lon <= 52 && lat >= -36 && lat < 37.5) return 5; // Africa
  if (lon >= -170 && lon <= -50 && lat >= 7 && lat <= 84) return 2; // North America (incl. Greenland)
  if ((lon >= 45 && lon <= 180 && lat >= -50 && lat <= 80) || (lon <= -160 && lat >= -50 && lat <= 30)) return 3; // Asia-Pacific
  return 0;
}

const out = [];
for (let lat = -58; lat <= 80; lat += LAT_STEP) {
  // Constant spacing on the sphere: fewer samples toward the poles.
  const lonStep = LAT_STEP / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
  // Offset alternate rows for a softer, less grid-like texture.
  const offset = (Math.round((lat + 58) / LAT_STEP) % 2) * (lonStep / 2);
  for (let lon = -180 + offset; lon < 180; lon += lonStep) {
    if (geoContains(land, [lon, lat])) {
      out.push(Math.round(lon * 10), Math.round(lat * 10), regionOf(lon, lat));
    }
  }
}

const target = resolve(root, "src/data/generated/globe-dots.json");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(out));
console.log(`${out.length / 3} land dots → ${target}`);
