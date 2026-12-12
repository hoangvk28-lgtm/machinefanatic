# Round 93 handoff (Stage A done 2026-12-12)

100 best-guide slugs from docs/rounds/r90-plus-plan.md (round 94 from its 4th slug, round 95, round 96, first slugs of round 97).
Stage A (add-topics, next-batch, prefilter, compact, extra searches) is DONE. Do not re-run it; no Amazon key needed.
Round 92 (handoff/round92) is separate; if it is still unwritten, finish it first or run it in parallel without touching its files.

## Files
- `slugs.txt`: the 100 slugs.
- `list-a.txt` (26): power tools (sanders, saws, drill presses, chainsaws, grinders), welding (MIG, plasma, spool guns, carts, fiber laser), jacks and winches.
- `list-b.txt` (25): outdoor power (mowers, blowers, generators, pool, pond, patio heaters, ice fishing, RV), shop vacuums, air compressors, paint sprayers.
- `list-c.txt` (25): kitchen (juicers, blenders, smokers, pellet grills, dehydrators, canners, espresso, ovens) + floor/car vacuums and carpet extractors.
- `list-d.txt` (24): home machines (HVAC, heat pumps, heaters, stoves, freezers, water softeners, sump/cistern pumps, scooters, sewing, multimeters).
- `work/<slug>.compact.json` + `work/<slug>.input.json`: copy them first: `cp handoff/round93/work/* scripts/clone/work/`

## Already decided
- Dropped before Stage A as twins of round 92 slugs: drill-press-for-metal (= drill-presses-for-metalworking), chop-saws-for-metal-cutting (= metal-chop-saws), air-compressors-for-garage-use (= air-compressors-for-garages). neardup: 0 (vs published + round 92).
- `best-spool-guns-for-aluminum-welding`: compact.json has 0 items because the junk filter drops "spool gun" titles, but input.json holds 12 real spool guns (Miller Spoolmate 150, Lincoln Magnum PRO 100SG, ARCCAPTAIN, VEVOR, AWT). Writer picks ASINs from input.json; finish.mjs reads both files.
- `best-overland-refrigerators-for-serious-adventurers`: prefilter said SKIP, but an extra search added real 12V fridges (Dometic CFX2/CFX5, ICECO VL45/VL75, Feelfunn). Write it; drop the tray and cover listings.
- Thin but writable (4 to 5 items, check on-topic): outdoor-wood-stoves-for-patios, professional-sod-cutter-machine, stump-grinders-for-diy-removal, ice-augers-for-thick-ice, vertical-pellet-smokers-for-jerky.
- Budget slugs (cap may be named, only `underCap: true` products): air-compressors-under-500, table-saws-under-200, stick-vacuums-under-200, plasma-cutters-under-1000, mig-welders-under-1000, dog-treadmills-under-500.
- Sibling sets, same writer, distinct #1 picks: the 3 sander slugs, 2 MIG slugs, 3 jack slugs (list A); 2 shop-vac slugs, 3 patio/outdoor heater slugs, 2 pool vacuum slugs (list B); juicer/blender slugs, 2 dehydrator slugs, smokers (list C); 2 mini-split slugs, 2 air purifier slugs, cabin heaters (list D).

## Per-guide workflow (writers)
Writers read ONLY `docs/BEST-GUIDE-BRIEF-LEAN.md` and `scripts/clone/work/<slug>.compact.json` (input.json only for the spool-gun slug). Per slug: one Write of `scripts/clone/work/<slug>.spec.json`, then `node scripts/clone/finish.mjs <slug>`, at most one fix Edit. Research once per cluster into `docs/research/<cluster>.md` (reuse existing files first).

## Coordinator finish
register-dynamic-guide + register-new-guides per written slug, `mark.mjs done` / `mark.mjs skip`, `node scripts/audit-guides.mjs` (all ok), `node scripts/clone/neardup.mjs` on the written list (0), 0 `【` in data/guides, `npx tsc --noEmit`, build, clone-log entry "Round 93", one commit that also deletes handoff/round93/, push main, then `node scripts/indexnow.mjs --diff <commit>~1`.
