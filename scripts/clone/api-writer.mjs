// Writes guide specs by calling the Claude Messages API directly (added 2026-12-09), so the run is billed
// to an API key's credits instead of a Claude Code subscription. Same rules as the Sonnet writers:
// system prompt = docs/BEST-GUIDE-BRIEF-LEAN.md (prompt-cached), input = <slug>.compact.json, then finish.mjs.
// One automatic fix turn if finish.mjs does not print "audit ok". Skips slugs already written.
// Usage (Git Bash, repo root):  export ANTHROPIC_API_KEY=...;  node scripts/clone/api-writer.mjs scripts/clone/work/r82.live.txt
// Optional env: MODEL (default claude-sonnet-5-5), LIMIT (max guides this run).
import { readFileSync, writeFileSync, existsSync, appendFileSync } from "fs";
import { execSync } from "child_process";

const KEY = process.env.ANTHROPIC_API_KEY;
if (!KEY) { console.error("Set ANTHROPIC_API_KEY first."); process.exit(1); }
const MODEL = process.env.MODEL || "claude-sonnet-5-5";
const LIMIT = Number(process.env.LIMIT || 1e9);
const [listFile] = process.argv.slice(2);
if (!listFile) { console.error("usage: node scripts/clone/api-writer.mjs <slug-list.txt>"); process.exit(1); }

const brief = readFileSync("docs/BEST-GUIDE-BRIEF-LEAN.md", "utf-8");
const SYSTEM = [{ type: "text", cache_control: { type: "ephemeral" }, text: brief + `

API MODE (you have no tools): reply with ONLY the complete spec JSON object, no markdown fences, no commentary.
The coordinator saves it as scripts/clone/work/<slug>.spec.json and runs finish.mjs. LENGTH IS CHECKED BY SCRIPT: total 3,200 to 3,500 words, never above 3,700. Keep each product description near 230 words and FAQ answers near 80 words.
If the data has fewer than 3 real on-topic machines, reply with exactly: SKIP: <reason>
Hard rules: no em/en dashes, no 【, no prices or dollar figures (except an under-N cap), no star ratings or review counts,
never "tested", "we tested", "hands-on", "fastest"; metaTitle <= 48 chars; metaDescription 120-160 chars; guideTitle ends with (2026);
intros are category framing only (no brand or model names, no spec numbers); vary sentence openings.` }];

const LOG = "scripts/clone/work/api-writer.log";
const SKIPF = "scripts/clone/skip-api.txt";
let inTok = 0, outTok = 0, cacheRead = 0;

async function call(messages) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 32000, system: SYSTEM, messages }),
    });
    const j = await r.json();
    if (r.ok) {
      inTok += j.usage?.input_tokens || 0; outTok += j.usage?.output_tokens || 0; cacheRead += j.usage?.cache_read_input_tokens || 0;
      return j.content.map((c) => c.text || "").join("");
    }
    const msg = j.error?.message || r.status;
    if (/credit balance/i.test(msg)) throw new Error("CREDIT: " + msg);
    console.log(`  API ${r.status} ${msg}, retry ${attempt}`);
    await new Promise((res) => setTimeout(res, 5000 * attempt));
  }
  throw new Error("API failed 4 times");
}

const parse = (t) => { const s = t.indexOf("{"), e = t.lastIndexOf("}"); return JSON.parse(t.slice(s, e + 1)); };
const finish = (slug) => { try { return execSync(`node scripts/clone/finish.mjs ${slug}`, { encoding: "utf-8", stdio: "pipe" }); } catch (e) { return (e.stdout || "") + (e.stderr || ""); } };

const slugs = readFileSync(listFile, "utf-8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
let done = 0;
for (const slug of slugs) {
  if (done >= LIMIT) break;
  if (existsSync(`data/guides/${slug}.ts`)) continue;
  if (existsSync(SKIPF) && readFileSync(SKIPF, "utf-8").includes(slug + ":")) continue;
  const compact = readFileSync(`scripts/clone/work/${slug}.compact.json`, "utf-8");
  console.log(`[${done + 1}] ${slug}`);
  const specPath = `scripts/clone/work/${slug}.spec.json`;
  const messages = [{ role: "user", content: `Slug: ${slug}\nCompact data:\n${compact}\n\nWrite the spec JSON for this guide.` }];
  try {
    let text, out;
    // Resume: a spec from an earlier failed run is fixed, not rewritten from scratch (saves ~20k output tokens).
    let prev = null;
    try { prev = JSON.parse(readFileSync(specPath, "utf-8")); } catch {}
    if (prev && prev.products) {
      text = JSON.stringify(prev);
      out = finish(slug);
    } else {
      text = await call(messages);
      if (/^\s*SKIP:/.test(text)) { appendFileSync(SKIPF, `${slug}: ${text.trim().slice(5).trim()}\n`); console.log("  skip"); continue; }
      writeFileSync(specPath, JSON.stringify(parse(text), null, 1));
      out = finish(slug);
    }
    for (let fix = 1; fix <= 3 && !/audit ok/.test(out); fix++) {
      const wc = Number((out.match(/\((\d+) words\)/) || [])[1] || 0);
      const hint = wc > 3800 ? `It is ${wc} words; cut about ${wc - 3400} words (shorten descriptions and FAQ answers) to land near 3,400.`
        : wc && wc < 3000 ? `It is ${wc} words; add about ${3300 - wc} words of real specifics to land near 3,300.` : "";
      messages.length = 1;
      messages.push({ role: "assistant", content: text }, { role: "user", content: `finish.mjs output:\n${out.slice(-3000)}\n${hint}\nFix every problem and reply with the full corrected spec JSON only.` });
      text = await call(messages);
      writeFileSync(specPath, JSON.stringify(parse(text), null, 1));
      out = finish(slug);
    }
    const ok = /audit ok/.test(out);
    appendFileSync(LOG, `${slug}\t${ok ? "ok" : "FAIL"}\n`);
    console.log(ok ? "  audit ok" : "  FAIL (see log): " + out.slice(-400));
    done++;
  } catch (e) {
    appendFileSync(LOG, `${slug}\tERROR ${e.message}\n`);
    console.log("  ERROR " + e.message);
    if (String(e.message).startsWith("CREDIT")) break;
  }
  console.log(`  tokens so far: in ${inTok}, cache-read ${cacheRead}, out ${outTok}`);
}
console.log("Done. Coordinator next: register, mark done, link-hubs, audit, build, commit.");
