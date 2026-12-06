// Cross-site repeated-sentence check (r74): % of a guide's 60+ char sentences found in 3+ guides site-wide. FAIL above 8%.
// Usage: node scripts/clone/r74-repeat-check.mjs <slug> [slug...]
import { readFileSync, readdirSync } from "fs";
const sents = (f) => new Set((readFileSync(`data/guides/${f}`, "utf-8").match(/[A-Z][^.!?"]{60,}[.!?]/g) || []).map((x) => x.replace(/\d[\d,.]*/g, "N")).filter((x) => !x.startsWith("GuideProduct")));
const cnt = new Map(); const P = new Map();
for (const f of readdirSync("data/guides")) { const s = sents(f); P.set(f, s); for (const x of s) cnt.set(x, (cnt.get(x) || 0) + 1); }
let bad = 0;
for (const g of process.argv.slice(2)) { const s = [...(P.get(`${g}.ts`) || [])]; const r = s.filter((x) => cnt.get(x) >= 3); const p = s.length ? Math.round((100 * r.length) / s.length) : 0; if (p > 8) { bad++; console.log(`FAIL ${p}% ${g}`); r.forEach((x) => console.log("  - " + x.slice(0, 140))); } else console.log(`ok   ${p}% ${g}`); }
process.exit(bad ? 1 : 0);
