# TIDECALLER'S DEBT — a drowned captain repays the sea

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/HALCYON1803/tidecallers-debt/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/HALCYON1803/tidecallers-debt/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

> "You owe the sea one last voyage."

Dead 47 years, the captain is carried back by the tide each night. Six Memory
Relics lie in drowned ruins across a 4.2×4.2 km archipelago (17.64 km²,
62 named places, 1,086 priced routes, 101 tasks). Six Tide Temples will take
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
roads themselves and drains faster. It also hunts your lantern light and
steals unreturned relics to far ruins — douse the light (L) or out-sail
it (Space). Pay all six before the seventh dawn.

- **Play:** open `game/index.html` in a desktop browser (offline, no assets,
  procedural WebAudio), or `node serve.ts` then http://localhost:8080
- **Controls:** WASD/arrows walk & steer · Shift run · E board/step ashore ·
  Space full sail · F take/return/offer/road work · L lantern · 1·2·3 fork ·
  B banked road yield pays the fork leg · M tide chart + 54-pictured codex ·
  Esc pause · mouse marks a course
- **Codex:** 54 pictured entries (18 memory fragments + 18 offerings +
  18 boat fittings), each with its own drawn icon, oil + dawn-minute price
  and stat; scale 54×6 temples×7 nights = 2,268.
- **Systems:** tide forecast + safe-window solver, a computed 1,080-route
  pricing matrix with cache plus 6 lit-road edges, 101 enumerated tasks
  (18 road tasks gated on repayment), road-yield banking/spending, village
  waking tiers, Warden road-hunting with scaled drain, codex validator with
  live aggregated effects (reach/windows/sail/burn), ledger audit + grade
  breakdown, ending epitaphs, a five-state Warden machine
  (patrol/chase/drain/steal/lost-scent), and checksum save v2 with v1
  migration — every claimed count on the chart is generated, not typed.
- **Tests:** `node test.mjs` extracts the pure simulation from
  `game/index.html` and checks tide/foot/boat/gate/relic rules, fork pricing,
  Warden theft and counterplay, codex uniqueness, ledger sums, grade,
  forecast/route/task/codex/ledger/ending modules, the Warden state machine,
  road yield/spend/village/shrines/lit-road pricing/Warden reaction and
  save migration (168 checks). `node playtest.mjs` plays the real script
  headlessly with keyboard events: WASD/arrows/Shift, E board/ashore, Space
  full sail, L lantern, B banked + fork, F road work and all six relics to
  the win ending, M chart, Esc pause, Warden drain/steal + douse
  counterplay, seventh-dawn lose ending and save/reload (52 checks).
- **Build:** `main.ts` (Node 22, standard library) copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes the
  dossier with the vendored make.fun library, unchanged.

MIT licensed. Original code, art, names and sound; no external assets.
