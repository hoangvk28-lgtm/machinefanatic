# Competitor SERP study: long-tail machine keywords (2026-12-10)

## Method and limits
- Bing and Yahoo block scripted queries (Bing returns results for only the first word, Yahoo returns an empty page). DuckDuckGo answered 2 queries and then rate-limited. Both DDG and Yahoo draw most results from Bing's index, so the study used the WebSearch tool (US results) for 8 long-tail machine keywords and the 2 DDG pages as a Bing-family proxy. Re-check a sample by hand in a real browser on Bing before betting a cluster on it.
- Keywords sampled: electric log splitter for home use, rear tine tiller for clay soil, 2-stage snow blower for long gravel driveway, mini lathe for hobbyist, gas wood chipper shredder for homeowners, dust collector for small woodworking shop, stump grinder for homeowners, walk-behind brush mower.
- Topic harvest: full sitemaps of findingdulcinea.com, homegrail.com, inspectandtest.net, logsplitterlab.com, woodturningonline.com (11,833 `best-*` slugs).
- machinefanatic.com did not appear in any sampled SERP.

## Who ranks (4 tiers)
1. **Big publishers**: bobvila.com (in 7 of 8 SERPs, often 2-3 URLs), popsci.com, bestreviews.com (also syndicated on products.ktla.com), thisoldhouse.com, familyhandyman.com, reviewed.com, consumerreports.org.
2. **Niche affiliate sites**: findingdulcinea.com (very long-tail slugs: "best-two-stage-snow-blowers-for-gravel-driveways", "best-stump-grinders-for-diy-removal"), homegrail.com, logsplitterlab.com, owntheyard.com, harvesttotable.com, inspectandtest.net, woodturningonline.com.
3. **Parasite / expired-domain spam**: lynnbarsigianphotography.com, digitalnpq.org, onlycaptions.com, kayakcambria.com, vintagevinylnews.com, narcosis-the-game.com, thirstybear.com. Titles like "7 Best Rear Tine Tillers for Hard Soil (November 2026)". Bing ranks them for the longest tails.
4. **Retailers, makers, forums**: homedepot.com buying guides, lowes.com product pages, tractorsupply.com, echo-usa.com, briggsandstratton.com, drpower.com, rent.cat.com, tractorbynet.com threads (dominate "walk behind brush mower").

## What to learn from them
- **Exact long-tail match in slug, H1 and title.** findingdulcinea and the parasite sites win the longest tails only because the page title repeats the full phrase ("for gravel driveways", "for DIY removal").
- **Situation-specific verdicts.** Bob Vila and Popular Science explain why a type fits a situation (two-stage auger does not touch gravel; counter-rotating tines and 200cc+ for clay; 1 HP / 800 CFM for a one-man shop) and then name a model. Search engines quote these sentences.
- **Rent-vs-buy and cost framing.** Stump grinder SERPs reward rental cost per day and a break-even point; HomeAdvisor and Angi rank on it.
- **Owner voice.** tractorbynet threads rank because they carry real-use detail (weight on slopes, fatigue after hours). Buyer-feedback themes in our prose close part of that gap.
- **Fresh month in the title.** Spam sites put "(November 2026)" in titles and Bing rewards freshness. Our "(2026)" plus a visible updated date is the honest version.
- **Brand and spec spokes.** Woodturningonline and homegrail split one cluster into many pages (mini metal lathe, metal lathes for hobbyists, midi wood lathe, wood lathe chucks).

## Their weaknesses we can beat
- **Thin or fake proof.** Parasite pages copy Amazon bullets and contradict each other on rank (the BestEquip 7x14 is "best overall" on one and missing on another). Our spec-grounded comparisons across a fixed lineup are stronger.
- **Stale pages.** Bob Vila "best-dust-collectors-2025", Fine Woodworking 1996, issuu "2021" lathe lists still rank. A 2026 page with current listings is an easy win.
- **Wrong machine mix.** Big publishers list one gas and one electric unit together, which does not answer an "electric for home use" query. One machine type per page is our default.
- **No decision tools.** Few competitors have "by yard size", "by soil", "by branch diameter" tables. Our howToChoose tables are a real differentiator; keep every row tied to a named pick.
- **Forum-only SERPs.** "walk behind brush mower" and similar farm/acreage tails have no good guide page at all. These are the cheapest wins.
- **Our gaps to fix:** we have no head pages for several core nouns (best-chainsaws, best-concrete-mixers, best-rear-tine-tillers, bare best-lawn-mowers), while competitors rank them. Hubs then lend weight to our long-tail spokes.

## 500 candidate topics
- File: `docs/rounds/competitor-topics-500.txt`. Built from the 11,833 harvested slugs: machine-noun filter, noise filter (accessories, hand tools, personal care, electronics), synonym-qualifier dedupe against published + todo + skipped slugs, then `neardup.mjs` = 0 hits. Slugs on two competitor sites and shorter (head-ier) slugs are listed first.
- Still needed at round time (pass 2 eyeball, the list is not final): in-list twins such as heat-presses-for-t-shirts / heat-presses-for-tshirt-makers / heat-press-machines-for-shirts, vinyl-cutters-for-small-business(es), dust-collectors-for-small-shops / -for-woodworking-shops; a few non-machine leftovers (e.g. pruning-shears-for-arthritic-hands); and prefilter will skip topics with fewer than 3 real machines.
