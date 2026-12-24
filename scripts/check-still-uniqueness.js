const fs = require("fs");
const path = require("path");

const files = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|ts)$/.test(name)) files.push(p);
  }
}
walk("src");

const HOME_COMPONENTS = new Set([
  "src/app/page.tsx",
  "src/components/hero.tsx",
  "src/components/house-collage.tsx",
  "src/components/lifestyle-group.tsx",
  "src/components/formula-floor.tsx",
  "src/components/skin-analysis-banner.tsx",
  "src/components/devices-teaser.tsx",
  "src/components/story-section.tsx",
  "src/components/home-edit.tsx",
  "src/lib/homepage-stills.ts",
  "src/lib/house-collage.ts",
]);

const stills = [];
for (const file of files) {
  const rel = file.replace(/\\/g, "/");
  if (![...HOME_COMPONENTS].some((c) => rel.endsWith(c))) continue;
  const t = fs.readFileSync(file, "utf8");
  for (const m of t.matchAll(/["'`](\/campaign\/hd\/[^"'`]+)["'`]/g)) {
    stills.push({ file: rel, src: m[1] });
  }
}

const counts = {};
for (const { src } of stills) counts[src] = (counts[src] || 0) + 1;
const dups = Object.entries(counts).filter(([, n]) => n > 1);
const missing = Object.keys(counts).filter((src) => !fs.existsSync(path.join("public", src)));
console.log(JSON.stringify({ unique: Object.keys(counts).length, dups, missing, cream: counts["/campaign/hd/rock-cream-b.jpg"] || 0 }, null, 2));
