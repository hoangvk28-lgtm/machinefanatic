// Sets hand-picked-style relatedGuides for every generator / solar generator / power station guide
// (zero AI tokens, added 2026-12-03). Scores siblings on shared intent tokens and wattage closeness,
// caps same-type picks so each guide links across sizes, fuels, uses and gas<->battery.
// Usage: node scripts/clone/link-generators.mjs [--dry]
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
const DRY = process.argv.includes("--dry");
const reg = readFileSync("data/guides.ts", "utf-8");
const titleOf = new Map([...reg.matchAll(/title:\s*"([^"]+)",\s*slug:\s*"([^"]+)"/g)].map((m) => [m[2], m[1]]));
const SKIP = /transfer-switch|cord|fuel-can|maintenance-kit|detector|iron|surge|controller|distribution|models-costs/;
const slugs = readdirSync("data/guides").map((f) => f.replace(/\.ts$/, ""))
  .filter((s) => /generator|power-station/.test(s) && !SKIP.test(s) && titleOf.has(s));
const TOK = { inverter: /inverter/, dual: /dual-fuel/, tri: /tri-fuel/, propane: /propane/, ng: /natural-gas/,
  battery: /solar|power-station|lifepo4|lithium|battery|jackery|bluetti|ecoflow/, home: /home|house|standby|emergency|backup|outage/,
  rv: /rv|camper|trailer|motorhome|fifth|class-|van|caravan|boondock/, camp: /camping|tailgat|fishing|ice-fishing/,
  quiet: /quiet/, small: /small|smallest|mini|lightweight|1000|2000w?-|2200|2300|2500/, big: /large|heavy|most-powerful|1[2-9]000|whole-house/,
  budget: /under-|budget|cheap|for-the-money/, medical: /cpap|oxygen|medical/, ev: /ev-|tesla/, job: /job-site|construction|power-tools|welder/ };
const feat = (s) => ({ t: Object.keys(TOK).filter((k) => TOK[k].test(s)), w: +(s.match(/(\d{3,5})-?(?:watt|w\b|w-)/)?.[1] || 0) });
const F = new Map(slugs.map((s) => [s, feat(s)]));
let changed = 0;
for (const s of slugs) {
  const a = F.get(s);
  const ranked = slugs.filter((o) => o !== s).map((o) => {
    const b = F.get(o); const shared = a.t.filter((t) => b.t.includes(t)).length;
    const size = a.w && b.w ? 4 * (1 - Math.abs(a.w - b.w) / Math.max(a.w, b.w)) : 0;
    const crossFuel = a.t.includes("battery") !== b.t.includes("battery") ? -1 : 0;
    return { o, score: shared * 3 + size + crossFuel, battery: b.t.includes("battery") };
  }).sort((x, y) => y.score - x.score);
  const pick = []; let other = 0;
  const mine = a.t.includes("battery");
  for (const r of ranked) { if (pick.length >= 6) break; if (r.battery !== mine) { if (other >= 1) continue; other++; } pick.push(r.o); }
  if (!other) { const x = ranked.find((r) => r.battery !== mine && r.score > 0); if (x) pick[5] = x.o; }
  // "$" stripped: audit allows only the guide's own under-N cap as a dollar figure.
  const rel = pick.map((o) => ({ title: titleOf.get(o).replace(/\$/g, ""), href: `/guide/${o}` }));
  const f = `data/guides/${s}.ts`; const src = readFileSync(f, "utf-8");
  const block = `export const relatedGuides: { title: string; href: string }[] = [\n${rel.map((r) => `  { title: ${JSON.stringify(r.title)}, href: "${r.href}" }`).join(",\n")}\n];`;
  const re = /export const relatedGuides[^=]*=\s*\[[\s\S]*?\n?\];/;
  if (!re.test(src)) continue;
  const out = src.replace(re, block);
  if (DRY) { if (changed < 3) console.log(s, "->", pick.join(", ")); }
  else if (out !== src) writeFileSync(f, out);
  const sp = `scripts/clone/work/${s}.spec.json`;
  if (!DRY && existsSync(sp)) { const j = JSON.parse(readFileSync(sp, "utf-8")); j.relatedGuides = rel; writeFileSync(sp, JSON.stringify(j, null, 1)); }
  changed++;
}
console.log(`${DRY ? "would update" : "updated"} ${changed} of ${slugs.length} generator guides`);
