# TIDECALLER'S DEBT — a drowned captain repays the sea

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/HALCYON1803/tidecallers-debt/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/HALCYON1803/tidecallers-debt/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

> "You owe the sea one last voyage."

Dead 47 years, the captain is carried back by the tide each night. Six Memory
Relics lie in drowned ruins across a 4.2×4.2 km archipelago (17.64 km²,
163 named places, 1,296 priced routes, 248 tasks). Six Tide Temples will take
them back — but each gate opens only in its own tide window, and the tide
opens and drowns every route: feet walk the bared reef at low water, the boat
floats the channels only at draft depth, relics surface on the ebb. Every
decision is priced at a three-way fork (wait / wade / sail) in dawn-minutes
and lantern oil, and entered in the debt ledger. Repayment is permanent:
each repaid temple lights a paved road home to the fishing village that
yields +30 dawn-minutes per night it stands lit — banked yield (B) pays
fork legs in the same unit, villagers walk the roads, the village wakes
(stalls, boats, chimney smoke), a named shrine lights at each road's
midpoint, and from two roads lit the black Tide Warden hunts the lit
roads themselves and drains faster. Each repaid temple also opens its own
region system — four named work sites (24 in all) with their own F verb:
the Bell's Tollmarket, where oil cheapens as paid roads rise; the Dome's
Reef Garden salvage beds, bared and respawned by the tide; the Pillars'
Cable Crossing ferry passes that cut the sail fork; the Returning Arch's
Walker Yield tolls banked in dawn-minutes; the Stepped Temple's Ledger
Rebate chart stones (wider chart reveal, codex credit); and the Dawn
Spire's Dawn Grace mirrors and oil reserve against the seventh dawn.
Site routes to temple, village and neighbour are priced by the same
tide/current fork pricer as every other leg. Repay two temples and the
water between them opens a named Confluence — 15 pair gates (6 choose 2),
each paying a one-time toll of 10–15 banked dawn-minutes priced from the
pair's gate-window overlap and span, with twin posts in both temples'
colours in the world, twin diamonds on the chart and the toll in the
ledger. Every one of the 46 named isles carries a tide-post on its
landing stone: raise it on the ebb (3 dawn-minutes + 1 oil, +5 banked
toll, +15 m chart reveal) or find it drowned at high water — the tide
gates the work, per landing-stone elevation. Every generated reef and
ruin is a named sounding: take the lead-line reading on the reef crest
or read the court inscription while its own depth gate is bared, and the
toll (5–14 banked dawn-minutes, priced from crest height / column count)
joins the same banked formula — drowned, it refuses by name and depth.
It also hunts your lantern light and
steals unreturned relics to far ruins — douse the light (L) or out-sail
it (Space). Pay all six before the seventh dawn.

- **Play:** open `game/index.html` in a desktop browser (offline, no assets,
  procedural WebAudio), or `node serve.ts` then http://localhost:8080
- **Controls:** WASD/arrows walk & steer · Shift run · E board/step ashore ·
  Space full sail · F take/return/offer/road + region work · L lantern · 1·2·3 fork ·
  B banked road yield pays the fork leg · M tide chart + 54-pictured codex ·
  Esc pause · mouse marks a course
- **Codex:** 54 pictured entries (18 memory fragments + 18 offerings +
  18 boat fittings), each with its own drawn icon, oil + dawn-minute price
  and stat; scale 54×6 temples×7 nights = 2,268.
- **Systems:** tide forecast + safe-window solver, a computed 1,080-route
  pricing matrix with cache plus 6 lit-road, 72 region, 30 confluence and
  46 tide-post and 62 sounding edges (1,296 priced routes), 248 enumerated
  tasks (18 road + 24 region gated on repayment, 15 confluences gated on
  both temples of the pair, 46 tide-posts and 62 soundings — 38 named
  reefs/shoals and 24 named ruin courts, each with its own tide gate,
  toll yield 5–14 and dawn/oil cost — gated by the tide itself),
  six region systems with state/save/interact consequences, road-yield
  banking/spending (banked = 30 × road-nights + tolls − spent, printed on
  sign, header, ledger and chart from one formula), village
  waking tiers, Warden road-hunting with scaled, accounted drain
  (drained oil totalled in state, banner and chart strip), codex validator with
  live aggregated effects (reach/windows/sail/burn), completion tracking
  (every named place sighted in play is unioned with visited/worked/paid
  sets and pictured glyph-by-glyph on the ledger and chart — sighted
  148/163, quests 97/248, paid 4/6, codex 18/54 in the Pareto-balanced
  night-3 speedrun staging — banked +430 = 30×2 road-nights(1+1+0+0)
  +370 tolls·4 lit (21 tide-posts: the last two, Gull Rock and
  Mourning Isle, worked on arc waypoints after shot2 — trigger,
  tide gate, detour and cost asserted in test.mjs), grade A 81 by
  the unchanged formula 100−14 nights−620/90 dawn+18/9 codex on
  the real ledger (two dawns −360 each included; test.mjs proves
  paid5+codex18+banked≤430 on night4 grades B~71, and paid5 on
  night3 is schedule-impossible),
  every staged leg timed at ≤225m/s with gates/exposure checked),
  ledger audit + grade
  breakdown, ending epitaphs, a five-state Warden machine
  (patrol/chase/drain/steal/lost-scent), and checksum save v2 with v1
  migration — every claimed count on the chart is generated, not typed.
- **Tests:** `node test.mjs` extracts the pure simulation from
  `game/index.html` and checks tide/foot/boat/gate/relic rules, fork pricing,
  Warden theft and counterplay, codex uniqueness, ledger sums, grade,
  forecast/route/task/codex/ledger/ending modules, the Warden state machine,
  road yield/spend/village/shrines/lit-road pricing/Warden reaction,
  region unlock/sites/tasks/routes/save/interact consequences,
  confluence gating/yield/ledger, tide-post tide-gate/net/reveal, Warden
  drain accounting, fork no-dominant-leg across 2,400 priced legs and
  save migration, grade-ceiling proof and staged-schedule feasibility
  (239 checks). `node playtest.mjs` plays the real script
  headlessly with keyboard events: WASD/arrows/Shift, E board/ashore, Space
  full sail, L lantern, B banked + fork, F road work, F region market verb
  (and dark-site refusal), F confluence toll, F tide-post on the ebb and
  all six relics to
  the win ending, M chart, Esc pause, Warden drain/steal + douse
  counterplay, seventh-dawn lose ending and save/reload (57 checks).
- **Build:** `main.ts` (Node 22, standard library) copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes the
  dossier with the vendored make.fun library, unchanged.

MIT licensed. Original code, art, names and sound; no external assets.
