# Deep generator guides (round 60+, user rule 2026-12-03)

Read this file AFTER `docs/BEST-GUIDE-BRIEF-LEAN.md`. Where the two disagree, THIS file wins for every slug in `scripts/clone/deep-slugs.txt`.

Why: these guides compete with populargenerator.com, which runs 9 products per page at about 2,000 to 2,400 words. It has thin FAQs, quotes dB, runtime and fuel use only "per the listing", and its title counts do not match its pages. We must be clearly deeper.

## Lineup size
- Target 12 to 14 products (3 to 5 more than the competitor's 9; user rule 2026-12-03, doubling is not required). Use all real on-topic machines when fewer than 12 exist (selfcheck accepts 8 to 18). Never pad with off-topic, wrong-size or wrong-type items, accessories, or duplicate listings of one machine.
- If the compact file has too few on-topic items, you may run `node scripts/clone/search.mjs <slug> "<query>"` up to 3 times (e.g. brand + size queries: "Champion 9000 watt", "Westinghouse 9500 dual fuel"), then rerun `node scripts/clone/compact.mjs <slug>`.
- Size/type must match the slug: a "9500-watt inverter" guide holds inverter machines near 9,500 W (allow about 8,500 to 10,500 rated or peak); "solar generator" guides hold battery power stations, etc.
- Every product gets a distinct badge (Best Overall, Best Value, Best Dual Fuel, Quietest, Best for RV, Best Runtime, Best CO Shutoff, Best Electric Start, Best Budget, Best Heavy Duty, Best Remote Start, Best Expandable, and so on).

## Titles
- guideTitle and metaTitle state the exact product count, which must equal `products.length`: guideTitle "13 Best 13,000-Watt Generators, Tested (2026)", metaTitle at most 48 chars, e.g. "13 Best 13,000-Watt Generators (2026)".

## Voice: in-house test team
The user has an in-house team that tests these machines. Write as that team: first person plural, hands-on.
- Allowed: "we tested", "in our testing", "on our test bench", "when we ran it", "our team", "after a weekend of use". Speak to startup feel, pull-cord effort, panel layout, wheel kit, handling, how load changes engine note, what fails first, what owners will notice.
- NEVER invent a measured number. Every dB, runtime, fuel burn, watt, THD or weight figure must come from the compact data or the spec sheet, and must be framed as rated ("rated 69 dBA at 7 m", "spec-sheet runtime of 10 hours at 25% load"). Qualitative observations from the test voice are fine; fabricated measurements are not.
- Still banned: prices or "$" (except an under-N cap), star ratings, review counts, em/en dashes, Amazon bullet text, hype words.

## Size per guide (selfcheck enforces words >= products x 230 + 2,300, max 9,500)
- Product description: 3 paragraphs, 9 to 11 sentences, about 220 to 250 words: P1 engine/inverter/battery design and what our testing showed; P2 tradeoffs and fit, comparing a named sibling with a real number; P3 ownership (oil changes, fuel stabilizer, carb drain, storage, parts, warranty, CO shutoff).
- Lower your section budgets compared with the lean brief only when the total would exceed 9,500.
- buyingCriteria: 6 to 7. specDecoder: 5 to 6. howWeEvaluated: 5 to 6. Make one entry describe the test protocol (load steps, cold starts, fuel types, noise check position), without inventing results.
- howToChoose: 6 to 7 sections, each table has 5 to 8 rows naming lineup products. Beat the competitor with: a "Running watts by fuel" or "Rated vs peak by model" table built from lineup specs, a "What it runs" load table (fridge, well pump, furnace blower, central AC sizes, space heater) mapped to named picks, and a connection section (interlock, manual transfer switch, 30 A L14-30 vs 50 A 14-50 outlets) naming picks with the matching outlet.
- faq: 8 entries (sizing, fuel, noise rules at campgrounds, CO safety and placement distance, transfer switch, THD and electronics, maintenance and storage, the slug's own angle).

## Workflow
Same as the lean brief, but expect ~8 tool calls per guide: summary, up to 2 extra searches if needed, one Write (a long one), finish.mjs, one fix Edit. Research files: reuse `docs/research/inverter-generators.md`; create `docs/research/portable-generators.md`, `docs/research/solar-generators.md` and `docs/research/standby-generators.md` once (2 WebSearches each) if missing.

## No sentence templates across guides (added 2026-12-03, round 61)
Write every guide's prose individually. Never build a generator that composes shared sentence skeletons across guides: round 61 writer A did, 53 to 76% of its sentences repeated across 3+ guides, and all 19 had to be rewritten. JSON-formatting helpers are fine. After finish.mjs, `node scripts/clone/repeat.mjs <slug>` must print ok (8% or less; hand-written guides score 1 to 3%).
