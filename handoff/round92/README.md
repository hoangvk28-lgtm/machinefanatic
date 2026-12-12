# Round 92 handoff (Stage A done 2026-12-12)

99 best-guide slugs, from docs/rounds/r90-plus-plan.md rounds 92 + 93 + the first 3 of round 94.
Stage A (add-topics, next-batch, compact, prefilter, extra searches) is DONE. Do not re-run it; no Amazon key needed.

## Files
- `slugs.txt`: the 99 live slugs.
- `list-a.txt` (25): power tools, woodworking, paint sprayers, shop heaters.
- `list-b.txt` (23): outdoor power, pool, generators, plus floor jacks, engine hoist, air compressors.
- `list-c.txt` (23): kitchen (blenders, juicers, smokers, ovens, espresso, canners).
- `list-d.txt` (28): home machines (HVAC, fridges/freezers, well/sump pumps, sewing, treadmills, scooters).
- `work/<slug>.compact.json` + `work/<slug>.input.json`: copy them into `scripts/clone/work/` first:
  `cp handoff/round92/work/* scripts/clone/work/`

## Already decided
- Skipped (marked in source-index.json): `best-parts-washers-for-shops` (2 products in data, after extra searches).
- Dropped before Stage A as a spelling twin: `best-band-saws-for-resawing` (= `best-bandsaws-for-resawing`, kept).
- neardup: 0 vs 4,766 published.
- Thin but writable (3 to 5 items, check they are on-topic): surface-pressure-washers (4 surface cleaners), sergers-for-home-sewing (4), pizza-ovens-for-backyards (5).
- Budget slugs (cap may be named, products must be `underCap: true`): chainsaws-under-400, blenders-under-50, snowblowers-under-500, pellet-smokers-under-1000, espresso-machines-under-3000.
- Sibling sets that must stay with one writer and get distinct #1 picks: the 4 paint-sprayer slugs (list A); the 3 floor-jack slugs (list B); juicers/blenders (list C); the 2 well-pump slugs and 3 garage fridge/freezer slugs (list D).

## Per-guide workflow (writers)
Writers read ONLY `docs/BEST-GUIDE-BRIEF-LEAN.md` and `scripts/clone/work/<slug>.compact.json`. Per slug: one Write of `scripts/clone/work/<slug>.spec.json`, then `node scripts/clone/finish.mjs <slug>`, at most one fix Edit. Research once per cluster into `docs/research/<cluster>.md` (reuse existing files there first).

## Coordinator finish
register-dynamic-guide + register-new-guides for each written slug, `mark.mjs done`, `node scripts/audit-guides.mjs` (all ok), `node scripts/clone/neardup.mjs` on the written list (0), grep data/guides for `【` (0), `npx tsc --noEmit`, build, clone-log entry "Round 92", one commit that also deletes handoff/round92/, push main, then `node scripts/indexnow.mjs --diff <commit>~1`.
