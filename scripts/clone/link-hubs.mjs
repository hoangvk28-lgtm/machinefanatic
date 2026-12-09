// Hub-and-spoke internal links (zero AI tokens, added 2026-12-09 for Clarity-driven round 81).
// Spokes: relatedGuides = their spec's slug list (hub first), resolved to {title, href}, dead slugs dropped.
// Hubs: relatedGuides = all live spokes pointing at them (max 8), then the hub's old list.
// Usage: node scripts/clone/link-hubs.mjs <done-list.txt> [--dry]
import { readFileSync, writeFileSync, existsSync } from "fs";
const [listFile] = process.argv.slice(2);
const DRY = process.argv.includes("--dry");
const reg = readFileSync("data/guides.ts", "utf-8");
const titleOf = new Map([...reg.matchAll(/title:\s*"([^"]+)",\s*slug:\s*"([^"]+)"/g)].map((m) => [m[2], m[1]]));
const live = (s) => titleOf.has(s) && existsSync(`data/guides/${s}.ts`);
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const RE = /export const relatedGuides: \{ title: string; href: string \}\[\] = \[[\s\S]*?\n\];/;
const block = (slugs) => `export const relatedGuides: { title: string; href: string }[] = [\n${slugs.map((s) => `  { title: "${esc(titleOf.get(s))}", href: "/guide/${s}" }`).join(",\n")}\n];`;
const oldList = (src) => [...(src.match(RE)?.[0] ?? "").matchAll(/href: "\/guide\/([^"]+)"/g)].map((m) => m[1]);
const spokes = readFileSync(listFile, "utf-8").split(/\r?\n/).filter(Boolean).filter(live);
const hubSpokes = new Map();
for (const s of spokes) {
  const spec = JSON.parse(readFileSync(`scripts/clone/work/${s}.spec.json`, "utf-8"));
  const rel = (spec.relatedGuides || []).map((r) => (typeof r === "string" ? r : (r.href || "").replace("/guide/", ""))).filter((r) => r !== s && live(r));
  if (!rel.length) continue;
  const hub = rel[0];
  (hubSpokes.get(hub) || hubSpokes.set(hub, []).get(hub)).push(s);
  const f = `data/guides/${s}.ts`, src = readFileSync(f, "utf-8");
  if (!RE.test(src)) { console.log("no block", s); continue; }
  if (!DRY) writeFileSync(f, src.replace(RE, block([...new Set(rel)].slice(0, 6))));
  console.log(`spoke ${s} -> ${rel.slice(0, 6).join(", ")}`);
}
for (const [hub, list] of hubSpokes) {
  const f = `data/guides/${hub}.ts`, src = readFileSync(f, "utf-8");
  if (!RE.test(src)) { console.log("no block", hub); continue; }
  let merged = [...new Set([...list, ...oldList(src)])].filter((x) => x !== hub && live(x));
  if (merged.length < 4) { // pad thin hubs with same-noun siblings so the auto related list is not lost
    const tail = hub.split("-").slice(-2).join("-");
    for (const s of titleOf.keys()) { if (merged.length >= 4) break; if (s !== hub && s.endsWith(tail) && !merged.includes(s) && live(s)) merged.push(s); }
  }
  merged = merged.slice(0, 8);
  if (!DRY) writeFileSync(f, src.replace(RE, block(merged)));
  console.log(`hub ${hub} <- ${merged.join(", ")}`);
}
