// Rebuilds work/<slug>.input.json for an ALREADY PUBLISHED guide so it can be deepened:
// picks = the guide's current ASINs (live data), candidates = fresh keyword searches.
// Usage: node scripts/clone/refresh-inputs.mjs <slug> ["extra query" ...]
import { readFileSync, writeFileSync, existsSync } from "fs";
import { token, getItems, search, sleep } from "./env.mjs";
const [slug, ...extra] = process.argv.slice(2);
const src = readFileSync(`data/guides/${slug}.ts`, "utf-8");
const asins = [...new Set([...src.matchAll(/amazon\.com\/dp\/([A-Z0-9]{10})/g)].map((m) => m[1]))];
const row = JSON.parse(readFileSync("scripts/clone/source-index.json", "utf-8")).find((r) => r.slug === slug);
const kw = row?.mainKeyword?.replace(/^best /, "") || slug.replace(/^best-/, "").replace(/-/g, " ");
const cat = src.match(/categorySlug: "([^"]*)"/)?.[1] || row?.category || "shop-garage";
const tok = await token();
const picks = asins.length ? await getItems(tok, asins) : []; await sleep(1100);
const have = new Set(picks.map((i) => i.asin)); const candidates = [];
for (const q of [kw, `best ${kw}`, ...extra]) {
  for (const i of await search(tok, q)) if (!have.has(i.asin)) { have.add(i.asin); candidates.push(i); }
  await sleep(1100);
}
writeFileSync(`scripts/clone/work/${slug}.input.json`, JSON.stringify({ guideSlug: slug, categorySlug: cat, mainKeyword: kw, sourceTitle: row?.title || slug, picks, candidates }, null, 1));
console.log(slug, picks.length, "current,", candidates.length, "candidates", existsSync(`scripts/clone/work/${slug}.spec.json`) ? "(old spec kept)" : "");
