// Converts howToChoose table rows written as objects ({Situation: "...", Pick: "..."}) into string arrays
// ordered by the table headers, then re-runs finish.mjs. Zero AI tokens (added 2026-12-10 for API-written specs).
// Usage: node scripts/clone/fix-table-rows.mjs <slug-list.txt>
import { readFileSync, writeFileSync } from "fs";
import { execSync } from "child_process";
const slugs = readFileSync(process.argv[2], "utf-8").split(/\r?\n/).filter(Boolean);
for (const slug of slugs) {
  const p = `scripts/clone/work/${slug}.spec.json`;
  let spec; try { spec = JSON.parse(readFileSync(p, "utf-8")); } catch { continue; }
  let changed = false;
  for (const sec of spec.howToChoose || []) {
    const t = sec.table; if (!t || !Array.isArray(t.rows)) continue;
    t.rows = t.rows.map((r) => {
      if (Array.isArray(r)) return r.map(String);
      changed = true;
      const keys = Object.keys(r);
      return (t.headers || keys).map((h, i) => String(r[h] ?? r[keys[i]] ?? ""));
    });
  }
  if (!changed) continue;
  writeFileSync(p, JSON.stringify(spec, null, 1));
  const out = execSync(`node scripts/clone/finish.mjs ${slug}`, { encoding: "utf-8" });
  console.log(slug, /audit ok/.test(out) ? "fixed" : "CHECK");
}
