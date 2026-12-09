// Fast pre-build check of a spec JSON so writers fix everything in one pass.
// Usage: node scripts/clone/selfcheck.mjs <slug>
import { readFileSync } from "fs";
const slug = process.argv[2];
const s = JSON.parse(readFileSync(`scripts/clone/work/${slug}.spec.json`, "utf-8"));
const raw = JSON.stringify(s);
// Deep mode (user rule 2026-12-03): generator guides that must out-list populargenerator.com.
const DEEP = new Set(readFileSync("scripts/clone/deep-slugs.txt", "utf-8").split(/\s+/).filter(Boolean)).has(slug);
const errs = [];
const words = [];
(function walk(x) { if (typeof x === "string") { if (!/^https?:/.test(x)) words.push(...x.split(/\s+/).filter(Boolean)); } else if (x && typeof x === "object") Object.values(x).forEach(walk); })(s);
const sentences = (t) => (t.replace(/\d\.\d/g, "0").match(/[.!?](\s|$)/g) || []).length;
if (/[—–]/.test(raw)) errs.push("em/en dash");
const cap = slug.match(/-under-(\d+)$/)?.[1];
const capFree = cap ? raw.split(`$${cap}`).join("").split(`$${Number(cap).toLocaleString("en-US")}`).join("") : raw;
if (/\$\d/.test(capFree)) errs.push("dollar price (only the slug's cap is allowed)");
if (!DEEP && /we tested|hands-on|we tried|in our lab|we measured|tested/i.test(raw)) errs.push("testing claim");
if (/【|\[\s*[A-Z]/.test(raw.replace(/"\[|\]"/g, ""))) errs.push("bracket text");
if (/\b\d(\.\d)?\s*(out of 5\s*)?stars?\b|\breviews? on amazon|\d[\d,]* (ratings|reviews)\b/i.test(raw)) errs.push("rating/review count");
if ((s.metaTitle || "").length > 48) errs.push(`metaTitle ${s.metaTitle.length} > 48`);
const md = (s.metaDescription || "").length; if (md < 120 || md > 160) errs.push(`metaDescription ${md} not 120-160`);
if (!/\(2026\)$/.test(s.guideTitle || "")) errs.push("guideTitle must end (2026)");
if ((s.introParagraphs || []).length !== 2) errs.push("introParagraphs must be exactly 2");
const intro = (s.introParagraphs || []).join(" ");
for (const p of s.products || []) {
  const b = p.name.split(/\s+/)[0].replace(/[^A-Za-z]/g, "");
  if (b.length > 2 && new RegExp(`\\b${b}\\b`, "i").test(intro)) errs.push(`intro names brand ${b}`);
  const paras = (p.description || "").split("\n\n");
  if (paras.length !== 3) errs.push(`${p.id}: description needs 3 paragraphs`);
  const n = sentences(p.description || ""); if (n < 6 || n > 11) errs.push(`${p.id}: ${n} sentences (want 6-11)`);
  if ((p.pros || []).length !== 4) errs.push(`${p.id}: needs 4 pros`);
  if ((p.cons || []).length < 2) errs.push(`${p.id}: needs 2-3 cons`);
  for (const c of p.specs || []) if (c.length > 24) errs.push(`${p.id}: chip "${c}" > 24 chars`);
}
const np = (s.products || []).length;
if (DEEP) for (const k of ["guideTitle", "metaTitle"]) { const m = (s[k] || "").match(/^([0-9]+) /); if (!m || +m[1] !== np) errs.push(`${k} count ${m?.[1]} != ${np} products`); } if (DEEP ? (np < 3 || np > 18) : (np < 3 || np > 7)) errs.push(`${np} products (want 3-7; 3 allowed only when fewer real machines exist)`);
for (const [k, n] of [["buyingCriteria", 6], ["specDecoder", 5], ["howWeEvaluated", 5], ["howToChoose", 6], ["faq", 6]]) if (DEEP ? (s[k] || []).length < n : (s[k] || []).length !== n) errs.push(`${k} needs ${n} entries`);
const wc = words.length; const [lo, hi] = DEEP ? [Math.max(4500, np * 230 + 2300), 9500] : [3000, 5000]; if (wc < lo || wc > hi) errs.push(`word count ${wc} (want ${lo} to ${hi})`);
console.log(errs.length ? `FIX ${slug} (${wc} words)\n  - ${errs.join("\n  - ")}` : `ok  ${slug} (${wc} words)`);
process.exit(errs.length ? 1 : 0);
