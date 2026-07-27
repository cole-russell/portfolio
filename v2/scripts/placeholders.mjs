/**
 * Generates the local placeholder images in /public/images.
 * Each file is a small SVG in the site's palette, labeled with what real
 * photograph or screenshot should replace it. Re-run with: npm run placeholders
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images");
mkdirSync(outDir, { recursive: true });

// Palette: clay, sea, olive, stone, sand, aluminum on bone.
const tones = {
  clay: ["#b98268", "#a6553c"],
  sea: ["#7d959c", "#47656e"],
  olive: ["#9aa07f", "#6e7052"],
  stone: ["#b6ae9e", "#8b8370"],
  sand: ["#dccfb2", "#b5a37c"],
  aluminum: ["#b3b8ba", "#82898c"],
};

const images = [
  ["hero-atmosphere", "tall", "sea", "You at work — boat shop or on deck in Alaska", "portrait, 4:5"],
  ["bayweld-hull-rhino", "wide", "aluminum", "Rhino hull surface model, wide viewport", "16:9"],
  ["bayweld-ga-drawing", "wide", "sand", "General arrangement drawing sheet", "16:9"],
  ["bayweld-shop-floor", "standard", "clay", "Shop floor — hull sections in fabrication", "4:3"],
  ["bayweld-hull-sections", "standard", "aluminum", "Rhino sections / curvature analysis", "4:3"],
  ["taurus-at-sea", "wide", "sea", "The boat underway in the Aleutians", "16:9"],
  ["taurus-engine-room", "standard", "clay", "Engine room — main engine or RSW plant", "4:3"],
  ["taurus-deck-hydraulics", "standard", "stone", "Deck hydraulics / winch gear", "4:3"],
  ["taurus-aleutian-weather", "standard", "sea", "Aleutian weather, unedited", "4:3"],
  ["airmotor-assembly", "wide", "aluminum", "Finished air motor on the bench", "16:9"],
  ["airmotor-drawings", "standard", "sand", "A manufacturing drawing from the set", "4:3"],
  ["airmotor-machining", "standard", "stone", "Machining or parts laid out pre-assembly", "4:3"],
  ["hydrofoil-diagram", "wide", "sea", "Foil section diagram or MATLAB plot", "16:9"],
  ["structural-site", "wide", "stone", "Site photo — rebar, formwork, foundations", "16:9"],
  ["product-prototypes", "wide", "olive", "Prototype bench shot (messy is fine)", "16:9"],
  ["story-south-africa", "standard", "olive", "Home — coast, farm, or you as a kid", "4:3"],
  ["story-aleutians", "standard", "sea", "From the fishing season", "4:3"],
  ["story-homer", "standard", "clay", "Homer — the shop or the harbor", "4:3"],
  ["story-portrait", "tall", "sand", "A relaxed outdoor or shop portrait", "portrait, 4:5"],
  ["personal-surfing", "tall", "sea", "Surfing", "portrait, 4:5"],
  ["personal-mountains", "tall", "aluminum", "Hiking, mountaineering, or the bike", "portrait, 4:5"],
  ["personal-horses", "tall", "olive", "Riding / the farm", "portrait, 4:5"],
  ["personal-building", "tall", "clay", "You building something", "portrait, 4:5"],
];

const sizes = { wide: [1600, 900], standard: [1200, 900], tall: [1000, 1250] };

function svg(name, ratio, tone, label, note) {
  const [w, h] = sizes[ratio];
  const [light, dark] = tones[tone];
  const cx = w / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${light}"/>
  <path d="M0 ${h * 0.62} C ${w * 0.25} ${h * 0.54}, ${w * 0.4} ${h * 0.7}, ${w * 0.62} ${h * 0.63} S ${w} ${h * 0.68}, ${w} ${h * 0.6} V ${h} H 0 Z" fill="${dark}" opacity="0.35"/>
  <path d="M0 ${h * 0.74} C ${w * 0.3} ${h * 0.66}, ${w * 0.55} ${h * 0.82}, ${w} ${h * 0.72} V ${h} H 0 Z" fill="${dark}" opacity="0.5"/>
  <circle cx="${w * 0.78}" cy="${h * 0.24}" r="${Math.min(w, h) * 0.09}" fill="#f6f2e9" opacity="0.55"/>
  <rect x="${w * 0.06}" y="${h * 0.06}" width="${w * 0.88}" height="${h * 0.88}" fill="none" stroke="#f6f2e9" stroke-width="2" stroke-dasharray="1 10" stroke-linecap="round" opacity="0.7" rx="24"/>
  <text x="${cx}" y="${h * 0.42}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(w * 0.026)}" fill="#f6f2e9">Placeholder — ${name}.svg</text>
  <text x="${cx}" y="${h * 0.42 + w * 0.036}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="${Math.round(w * 0.02)}" fill="#f6f2e9" opacity="0.9">Replace with: ${label} (${note})</text>
</svg>\n`;
}

for (const [name, ratio, tone, label, note] of images) {
  writeFileSync(join(outDir, `${name}.svg`), svg(name, ratio, tone, label, note));
}
console.log(`Wrote ${images.length} placeholder images to public/images/`);
