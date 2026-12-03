// Cross-guide template check (added 2026-12-03 after a writer shipped generator-composed prose).
// For each given slug: % of its sentences (60+ chars, digits normalised) that also appear in 2+ OTHER
// generator/solar guides in data/guides/. Hand-written guides score 1 to 3%; FAIL above 8%.
// Usage: node scripts/clone/repeat.mjs <slug> [slug...]
import { readFileSync, readdirSync } from "fs";
const sents = (f) => new Set((readFileSync(`data/guides/${f}`, "utf-8").match(/[A-Z][^.!?"]{60,}[.!?]/g) || []).map((x) => x.replace(/\d[\d,.]*/g, "N")));
const files = readdirSync("data/guides").filter((f) => /generator|power-station/.test(f));
const cnt = new Map(); const per = new Map();
for (const f of files) { const s = sents(f); per.set(f, s); for (const x of s) cnt.set(x, (cnt.get(x) || 0) + 1); }
let bad = 0;
for (const slug of process.argv.slice(2)) {
  const s = [...(per.get(`${slug}.ts`) || [])];
  const rep = s.filter((x) => cnt.get(x) >= 3);
  const pct = s.length ? Math.round((100 * rep.length) / s.length) : 0;
  if (pct > 8) { bad++; console.log(`FAIL ${pct}% repeated  ${slug}\n  e.g. ${rep.slice(0, 2).map((x) => x.slice(0, 100)).join("\n  e.g. ")}`); } else console.log(`ok   ${pct}%  ${slug}`);
}
process.exit(bad ? 1 : 0);
