// Syncs data/guides.ts title with each guide module's guideTitle (needed after deepening a published guide).
// Usage: node scripts/clone/sync-titles.mjs <slug> [slug...]   (no args: every slug in deep-slugs.txt)
import { readFileSync, writeFileSync, existsSync } from "fs";
let reg = readFileSync("data/guides.ts", "utf-8");
const list = process.argv.length > 2 ? process.argv.slice(2) : [...new Set(readFileSync("scripts/clone/deep-slugs.txt", "utf-8").split(/\s+/).filter(Boolean))];
let n = 0;
for (const s of list) {
  const f = `data/guides/${s}.ts`; if (!existsSync(f)) continue;
  const gt = readFileSync(f, "utf-8").match(/guideTitle\s*=\s*("[^"]*")/)?.[1]; if (!gt) continue;
  const re = new RegExp(`title: "[^"]*",(\\s*slug: "${s}")`);
  const m = reg.match(re); if (!m || m[0].startsWith(`title: ${gt},`)) continue;
  // Function replacement: a title like "Under $100" must not be read as a "$1" group reference.
  reg = reg.replace(re, (_, tail) => `title: ${gt},${tail}`); n++;
}
writeFileSync("data/guides.ts", reg);
console.log("synced", n);
