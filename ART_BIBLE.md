# TIDECALLER'S DEBT — ART BIBLE (lineage3, written before game code)

makefun anchor 3746ba17bac252e96eb937dfeaff1f8b8f00d8eb round 35105925

## Title-field scan (fresh, 600 newest, 21:06 24/12/2026)
vale 218, ember 121, lantern 100, tide 50, island 23, sail 14, sea 12, dawn 4,
fog 4, relic 3, memory 2, temple 1, ghost 0, debt 0, captain 0.
Conclusion: this concept is unlike the crowd on ghost+debt+captain+temple+relic
(<=3/600 each), but lantern/tide are crowded. Focal/title/art therefore lead with
GHOST CAPTAIN + tide changing state + DEBT ledger; the lantern is only a tool.
No generic lantern-vale imagery. Proposed submission title:
"TIDECALLER'S DEBT — a drowned captain repays the sea: the tide opens and drowns
every route, 6 relics, 6 temple windows, one black Warden (54 pictured, every
price in dawn-minutes)".

## One-sentence law
The tide is a clock that opens and drowns every route: waterLevel(t) decides
where feet may walk, where the boat may float, which relic is exposed, which of
the six temple gates is open, what each fork costs, and how much oil/dawn the
ghost captain has left to repay six Memory Relics in seven nights.

## Focal hierarchy (open-world genre) — REWRITTEN 25/12, user: "Build hero bự vậy làm gì, bounty này cái nào quan trọng k biết à?"
OPEN WORLD means the WORLD is the protagonist. Measured on every shot:
1. World + landmark + tide-state (>=75% of frame, largest masses): archipelago
   terrain with cliff strata/skirts, horizon + far-isle silhouettes + aerial
   haze, temples/places towering 320-430px, sea/reef/causeway state readable.
2. Route/fork/Warden/temple-relic: priced fork, dotted route, black Warden brig,
   altar + relic slot.
3. Captain = guide only: shot1 afoot 150px (18.8% frame height), shot2 mounted
   104px (13%), shot3 interior 184px (23%), shot4 map icon. Silhouette +
   lantern lead the eye OUT to route/temple; hero largest/brightest = FAIL.
   He is a drowned sea-captain, never a wizard: low cocked tricorn (no tall
   crown), short salt beard ending at the throat, oilskin coat, sea-boots.
   Shot1 must show a named place IN the scene (Great Wreck hull/mast/ribs
   astern on the causeway), not only its label; water/terrain carry no
   repeating chevron/confetti pattern — wave packets follow current/wind,
   terrain patches stay muted sea-grey/green, foam only on the waterline.
4. Panels/ledger hug edges, never cover landmark/route/world focal.
World systems that push back: tidal current (flood sets in, ebb out, hull
drifts), weather from the same law (high water = storm/fog, low = clear ebb,
later nights fouler), discovery (charted landmarks widen chart reveal).
Panel law (25/12 restructure, measured from layout boxes): shot1 panels
~22% of frame (debt 272x84 + clock 272x66 + tide 262x112 + task strip +
fork 3x302x140 + minimap r78), world ~78% nominal; fork price stays 42px
poster, card height 178->140. Landmarks are architecture, not toys: Bell
Temple = battered ashlar tower, buttresses, slit windows, twin-column bell
chamber, verdigris bell with cast ribs/inscription, slate gable; Dead
Lighthouse = weathered masonry, rust bands, gallery, cracked lamp room.
Captain desaturated teal-grey, scarf madder and small, lantern glow below
temple-gate/sail brightness. Four states, four palettes: dawn bared reef /
storm-ink high tide / warm interior dawn / parchment chart — shot-gate MAD
min 32.5, edge density 5.6/3.5/5.8/11.4%.

## World layers
- BG: night sky gradient, moon, far island silhouettes in haze, Dead Lighthouse
  beam, stars through fog breaks.
- MG: archipelago 4200x4200, 46 named isles, 38 reefs, 24 sunken ruins,
  6 Tide Temples (spire / dome / twin pillars / arch / stepped / bell),
  Great Wreck, Dead Lighthouse, Abandoned Fishing Village, Soul-Swallowing Rock.
- FG: foam lace on shorelines that moves with waterLevel, wet-sand sheen at low
  tide, fog banks drifting between camera and ghost, lantern glow pool.
Painterly: pre-rendered brush-stroke sea/sand/rock textures, hatching on stone,
grain + vignette, directional moonlight, cast shadows. No flat vector, no
sticker outlines, no stick/box figures, no layout copied from earlier lineages.

## Palette (one colour, one meaning)
- Cold teal-navy sea/sky = the sea's domain, danger when deep.
- Warm amber = lantern oil, safety, every price you can still pay.
- Pale cyan-white = ghost flesh/coat rim, relic glow, open temple gate.
- Black-violet = the Tide Warden (no light of its own; it eats yours).
- Bone/sand = exposed low-tide ground you may walk; dark wet rock = reef.
- Red only for dawn warning / Warden drain.

## Cast silhouettes
- Ghost captain: tall triangular coat, wide hat brim, lantern arm raised,
  tattered hem floating above ground, walk = coat-tail sway + bob.
- Tide Warden: black brig, torn sails, no lantern, violet wake, taller than
  the player's boat; readable at thumbnail by pure black mass.
- Player boat: wooden planks, cream patched sail, amber lantern at stern.

## Shot arc (4 different places/tide states, player POV chase view)
1. LOW tide: ghost on exposed reef causeway, Bell Temple + lighthouse beyond,
   dotted route, fork panel (wait/wade/sail priced), minimap, debt HUD.
2. HIGH tide: sailing in fog, Warden closing from starboard draining oil,
   counterplay banner (L douse / Space full sail), wake, tide gauge HIGH.
3. Temple gate window OPEN: returning a relic, beam + chime rings, ledger of
   decisions +/- dawn-min/oil with running total, fork for the next leg.
4. Full chart (M): revealed archipelago map + 54-pictured codex
   (18 fragments + 18 offerings + 18 fittings, each icon drawn, price + stat),
   claimed-count arithmetic printed, grade scale.

## Depth gates vs anchor (must be deeper, not level)
Catalogue 54 pictured with distinct price+stat and a generator test; fork
3 options priced from the sim in one unit (dawn-minutes + oil) at shots 1+3;
rival Warden moves, drains, steals a relic to another ruin, with counterplay;
ledger sums every decision to the total and grades S/A/B/C/D; claimed counts
are generated and printed with their arithmetic; tide drives >=5 systems.

## DEPTH+WORLD restructure (25/12, before code)
Gap vs kiencx WOOLGATHER v3 (Counting 229, 144 landmarks, 216 tasks,
28,790 lines, chase-cam road 65-75%): we are NOT_WINNING — banked +180
(gap -49), 62 named / 101 tasks / 1,086 routes / 5,236 code lines.
Weakness is structure, not polish: repayment lit a road but opened no
new playable country. Fix is one heavy restructure, no number padding:
- Six region systems, one per temple, dark until that temple is PAID,
  each with 4 named sites at real coordinates with own silhouettes and
  F verbs (24 sites: named 62->86), each site one gated task
  (tasks 101->125), each site priced route edges to its temple, the
  village and its neighbour site through the fork pricer at tide/current
  (72 edges: routes 1,086->1,158). Claimed counts only from generator.
  Bell=TOLLMARKET (oil price falls as paid roads rise, repeatable trade);
  Dome=REEF GARDEN (salvage beds exposed/respawn by tide cycle);
  Pillars=CABLE CROSSING (ferry pass cuts the sail fork -38%, consumed);
  Returning=WALKER YIELD (sites bank +15 dawn-min yield, walkers thicken);
  Stepped=LEDGER REBATE (chart reveal + codex rebate credit spent on
  fittings/offerings); Dawn=DAWN GRACE (grace charge buys half the
  seventh night, oil reserve auto-pours when the lantern starves).
  State/save/interact/ledger/fork consequences are sim functions with
  tests; shot2 shows Tollmarket open between the sails (stalls clear of
  both sails, price board readable), shot3 interior carries region
  plaques + ledger entries for three open systems, shot4 chart draws
  region sites/edges with label hierarchy (temple/region major, site
  minor with leader, clamped, no overlap) and a region strip whose
  numbers come from regionSummary().
- Terrain/rock anti-slab: cliff strata bands on slope, scree/talus
  aprons, directional slope shading (light upper-right everywhere),
  foam on the waterline, FG rocks/reeds, MG headland/tree clusters of
  mixed silhouette, BG isles in haze. Shot1 world/landmark/route >=75%
  of frame, hero 80px = 10% height. Walker lanterns are round glass
  globes with glow and a cap ring, never square boxes.
- Four states, four palettes, MAD min >40 every pair by real state:
  shot1 dawn low gold/teal exploration, shot2 storm-ink high-tide
  sailing/Warden, shot3 warm amber dark temple interior/ledger,
  shot4 bright parchment chart/codex. Palette/camera/staging/state
  differ; no banner trick.
- Chart label hierarchy + codex: major labels large, minor site labels
  small with leaders and collision placement; codex 54 pictured names
  >=15px readable at thumb25, price poster >=25px, oil whole in cell,
  overlap/cut/ellipsis = 0. Cross-shot numbers audited by hand:
  paid/night/oil/fork gross-net-banked/ledger rows sum to TOTAL/grade/
  quests/claimed named-tasks-routes-things/region counts.

## CONFLUENCE+TIDE-POST restructure (25/12, session after b8eb7be)
Gap vs kiencx WOOLGATHER v3 unchanged in kind: named 86->101 (15 named
Confluences, one per temple pair, open only when BOTH temples repaid,
toll 10-15 banked dawn-min priced from gate-window overlap + span),
tasks 125->186 (+15 confluence +46 tide-posts, one per named isle,
tide-gated by landing-stone elevation, net +2m/-1 oil, +5 toll, +15m
reveal), routes 1,158->1,234 (+30 confluence +46 tide-post priced
edges). Banked one meaning everywhere: 30 x road-nights (per-road
night-paidNight parts printed) + tolls - spent; roads lit never
multiplied in. Warden drain accounted in state (wardenDrained),
banner and chart strip quote the same total/rate. Fork no-dominant
measured: cheapest wait 1275 / wade 344 / sail 781 of 2,400 legs.
Hero 112px afoot (14%) / 96px mounted (12%), drawn last so no prop
or label swallows him; world label registry (hero bbox reserved,
claim-or-yield) keeps overlap/cut = 0. Still NOT_WINNING vs kiencx:
named 101 vs 144, tasks 186 vs 216, code ~6.5k lines vs 28,790.

## SOUNDINGS restructure (25/12, session after 2041b65)
Depth gap closed with a real system, not typed numbers: the 38 generated
reefs + 24 generated ruins are now 62 named SOUNDINGS (unique names,
own tide gate from crest/terrain elevation, toll yield 5-14 priced from
crest height / column count, dawn+oil cost, +8m reveal, ledger entry,
save round-trip, priced site->temple route edge each). Named
101->163 (10+46+6+24+15+62), tasks 186->248, routes 1,234->1,296.
Banked staging shot3/4 = 248 earned in state: roads 30x6=180 + tolls
68 gross (confluences 14+14+12, posts 5+5, soundings 11+7) - 12 costs
= +56 net ledger; one short formula =30x6 road-nights(3+2+1)+68 tolls
on sign/header/ledger/chart. Shot1 fork strip 87px incl. pill = 10.9%
of frame, chase staging lower (vs 1.18), terrace strata strokes replaced
by vertical fractures, region props diversified (sacks/weights/jars/
crates; barrels only where casks are the work). Shot2 walkers whole,
brig sail seams/rigging/rim + hull separated from water, Warden figure
0.74. Shot3 plaques 222px drawn after floor steps (chips whole), grade
one poster line, FG column right, hero oilskin hat + cropped beard
(no wizard read). Shot4 shrine/relic name plates removed (marks only),
counted strip 24/16/16/15px poster lines. Sim 224, playtest expanded
with a real F-key sounding. Verdict vs kiencx counting 229/144/216:
counts and banked now lead; chase-road frame share and hero scale
(14% vs ~7%) still trail — NOT_WINNING on art/world focal alone.

## CAMERA/WORLD FOCAL restructure (25/12, session after 7d31591)
No new counts. Shot1 is a true chase ground-plane: one paved
causeway polygon (shoelace 396k px = 38.7% of frame, 77.4% of the
lower half gross; ~25% frame visible after fork strip/minimap/pools)
vanishing to the Bell Temple door, slab rows + converging joints,
lamp rows on both curbs, five tide pools with reef teeth in the
paving either side of the walking line. Captain from BEHIND at
88px = 11% frame height (was 112px/14% front), sou'wester back +
lantern arm; minor props suppressed inside the chase corridor,
landmarks keep the edges (dome FG west, pillars MG, lighthouse BG
east), cliff buttress west with vertical fractures, OIL plate whole.
Fork strip 94px incl. pill = 11.75%. Shot2 brig sails are moonlit
slate canvas (main/jib/aft gradients + seams + dark reef bands +
leech rim + ratlines), hull foam waterline + bow wave, Warden
figure 0.94 with moon rim + bright ghost lantern whole in frame,
foreground swell bands clipped east of the banked sign. Shot3 hall
axis ax=648, big FG column west (x300), side lancet window BG west,
one banner, uneven braziers/lamps, diagonal floor nosings, hero
beard cropped to jaw + shallow-droop brim + low collar. Shot4
gate/PAID sublabels are 12.5px dark pills drawn last (foot pill
flips above its name, banked band never slices it). Numbers
unchanged: 163/248/1,296, banked +248 one formula, ledger hand-sum
+31/+12.5. MAD 41.3-56.0 all pairs, sim 224/224, playtest 57/57.
Verdict: focal gap narrowed hard (road ~5% -> 38.7% gross, hero
14% -> 11% back-view) but still NOT_WINNING vs kiencx chase road
65-75% frame share on art alone; counts/banked lead.

## ENDGAME staging + declutter (25/12, session after 7fcd32b)
Shots 3/4 are one shared night-4 endgame state (stageEndgame):
paid 5/6 on nights 2,3,3,3,4, last name carried into Dawn Spire,
banked +323 = 30x5 road-nights(2+1+1+1+0)+173 tolls (8 confluences
102 + 5 posts 25 + 5 soundings 46, costs 32m/13 oil) printed by one
formula on header/ledger/chart, sighted 78/163 (10/22/5/16/12/13),
quests 80/248, codex 24/54, sites 10/24, five regions open. Grade
A 82 by the UNCHANGED formula (100-21 nights +24/9 codex, ledger
+205 dawn-min hand-summed earlier5 -52 + last6 +257, no thefts);
night6 caps at 71 under the same formula, so A is earned by
finishing early, never by moving thresholds. Ledger panel swaps
the next-leg fork for THE LAST NAME + grade arithmetic from
gradeBreakdown terms; epitaph wall carries all five PAID tablets
compact; region plaques name the two systems past the third.
Art: shot1 east upper-half minor suppression 97% + locked minor
systems hidden in the upper half, Twin Pillars 0.60 scale/0.58
alpha + narrow footing + scaled tide posts, east haze layer,
foreground long light-streaks + lamp/captain shadows + grass/reef
invading the curbs, market counter built big with vendor/jars/cask
at 1.32 scale, captain sou'wester square-cut flap with stitch rows,
nape buckle and teal hat-band (no hair read). Shot2 west clutter
93%, pillars hazed 0.82/0.58, west walkers every other. Numbers:
163/248/1,296 kept, fork strip 11.75%, codex 54 pictured.
MAD 42.4-62.3, sim 232/232, playtest 57/57, main.ts from / exit 0.
Remaining: terrain facet rows east + under Pillars still read
diorama-ish; foreground road still brown-dominant; 2D vs kiencx 3D
and code depth (~7.8k vs 29.3k lines) still trail. Verdict vs
kiencx v4 (Counting 231/A89/sighted 31-144): banked 323>231,
sighted 47.9%>21.5%, named/tasks lead, grade A82<A89 — closer,
still NOT_WINNING on art/code depth alone.

## LEGITIMATE SPEEDRUN staging + terrain/road/chart fixes (25/12)
Grade 89 proved impossible with the real ledger (test.mjs): night>=4
caps 85; night3 caps 87.62 even crediting every toll in the game,
because two dawns write -360 each and codex costs dawn-minutes.
Paid5 night3 with shot2 paid2 is window/exposure-impossible (Horse
fetch ends E366, Letter gate E389-411, Log fetch starts E430, Spire
entry E446.8-449.2 cannot be ordered). Best feasible staging, every
mandatory leg timed <=225m/s incl. interacts, gates/exposure/oil
checked: S1 E217.6 night2 paid0 carrying Bell, oil34; Bell E235 +
Dome E254 repaid night2; S2 E396 night3 paid2 carrying Horse, oil73;
Horse E410, Log E434 repaid, Name fetched E445, S4 chart E445 and
S3 inside Dawn Spire E447.5 night3 paid4/6, Letter owed, oil89.
Ledger grouped exact: earlier16 -480m/-45 oil + last6 +87m/+12 oil
= TOTAL -393m/-33 oil. Grade by hand 100-14-393/90+9/9=82.63 -> A83.
Banked +525 = 30x2 road-nights(1+1+0+0) + 465 tolls (1 confluence
14 + 19 posts 95 + 33 soundings 326 + 30 walker), sighted 104/163
(10/27/4/15/7/41), quests 96/248, codex 9/54, sites 7/24.
Art: cliff-skirt facet rows de-gridded (hash jitter, varied width/
height, 24% cells skipped, distance haze, crest grass + shrub
silhouettes) east/below Pillars; foreground road wet grey-blue stone
(brown only lamp/dawn accents), long dawn shadows raking west, warm
rim east curb + moon rim west; chart confluence yield labels
pill-backed 12px and suppressed within 96px of YOU.
Verdict vs kiencx v4 (Counting231/A89/sighted31-144): banked
525>231, sighted 63.8%>21.5%, named163>144, tasks248>216, grade
A83<A89, paid4/6 + codex9 owned trail, 2D vs 3D + code depth trail
— NOT_WINNING on art/code, numbers lead wider.

## Pareto round 25/12 (this commit)
Frontier from the sim: paid5 night3 schedule-impossible; paid5 +
codex18 + banked<=420 night4 grade bound ~70.5 (B poster, three
dawns -1080 + cheapest legal codex18 -222 in the ledger). Balanced
point on the proven night-3 arc: codex 9->18 (9 more prefix-legal
temple offerings -142/-132, refilled 4 wreck oil draws -32/+152),
soundings 33->20 (dropped 13 lowest net/gross, frees gathering
window), walker tolls 2->4 sites (+30 on the Log leg, legs
<=225m/s in test). Paid4/6 night3, codex 18/54, banked +420
= 30x2 road-nights(1+1+0+0) + 360 tolls (14 confl + 95 posts +
191 soundings + 60 walker); the sighted tally 148/163 splits
10/43/6/24/14/51 and is earned by running markSighted (760m)
across the 23 timed arc stops, asserted place by place in
test (isle:22 and ruin:1, both off-arc, stay dark). Quests
95/248 at that point (+DAWN SPIRE charted inside its 330m
visited trigger), sites 9/24, ledger earlier16 -755/-4 + last6
+131/+12 = -624/+8, grade 100-14-624/90+18/9 = 81.07 -> A81.
Art: shot1 mint band warmed to gold reef + sky/terrain haze cut,
temples solid (alpha cap 1, pillars/lighthouse 0.95), causeway
slab facet contrast halved, fork cards 64px/0.84 alpha, hero
104px (13%); shot2 Warden sail gradient lightened two stops,
captain 112px, banked sign 372px formula 36px (storm veil 0.49,
sail planes still read); shot3 ledger rows 15px, actual grade
arithmetic printed, panel 586 tall (fork card 3 whole), hero
132px + sou'wester neck flap; shot4 codex cells 64px, price 28px,
oil 19px, counted arithmetic 16.5px. MAD 40.6-56.1 all pairs,
sim 239/239, playtest 57/57, main.ts from / exit 0.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks/
216 tasks/804 routes/sighted31-144, latest kiencx entry 05:47Z
25/12, no newer in fresh Feed): banked 420>231, sighted 57.1%>
21.5%, named 163>144, tasks 248>216, routes 1296>804, codex
18 owned pictured; grade A81<A89, paid4/6 trail, 2D vs 3D and
code-depth trail — still NOT_WINNING on art/grade, completion
gap narrowed (codex was the weakest count, now 18/54).
Remaining faults (parent eye): shot1 gold-green land shelf +
white glow blob west still artificial; shot2 storm-dark overall;
shot3 hero still long-coat/orb at small size, side panels squeeze
hall; shot4 codex price borderline at thumb25, chart +15m labels
small.

## Round 4 25/12 (this commit)
Worked, not sighted: two tide-posts after shot2 on waypoints the
arc already stands on — Gull Rock 61m from the E437 rebate point
(depth -0.32m, detour via post 1439m <= 1800m leg budget) and
Mourning Isle 127m from the E445 Name fetch (depth -0.75m, F
again after the relic take, 127 <= other 206+20). Each -3 dawn/
-1 oil/+5 banked by the game's own interact. Quests 95->97/248,
posts 19->21/46, banked +420->+430 (60 roads + 370 tolls),
ledger -624/+8 -> -620/+6, grade A81 (81.11), sighted 148/163
unchanged (both isles already waypoint-sighted), sites 9/24,
soundings 20/62, confluences 1/6, fork -15/-23/-42, shot2 +352
unchanged. Ceiling asserted in test: after shot2 no other post
inside trigger+gate, nearest unlocked site 472m (>175), open
confluence >200m, sole sounding in trigger ruin:15 detour 794m
> 675m leg budget. Round-3 regions (stageSighted/route, sky,
terrain lift, Warden arm, canopy, road/puddle/sheen/verge/FG
streaks, brazier, sighted groups, staging/ledger) rewritten in
new structure, same values/behaviour, anchor in tool result
before first write. Art: shot1 pink west/centre shelf -> mottled
olive-teal wet mud (algae/soaked/wet-sand ribs), warmth kept
east by longitude + stronger east sky/channel reflection, MAD
1v2 held 41.3; shot4 WARDEN HUNTS ROADS pill dropped clear of
BELL TEMPLE PAID (reveals +11m confluence pill, no overlap);
shot3 compact plaques pitch 68->72, lines respaced. MAD
41.3-56.6 all pairs >40, sim 246/246, playtest 57/57, main.ts
from / exit 0, shots 232-244KiB. Verdict vs kiencx WOOLGATHER
v4 (Counting231/A89): banked 430>231, quests 97, sighted
148/163=57.1%, tasks 248>216, routes 1296>804; grade A81<A89,
paid4/6, 2D vs 3D — still NOT_WINNING on grade/art, completion
and banked lead widened. NOT submitted.

## Round 5 25/12 (this commit)
Fresh 100% close-out, numbers frozen (paid4/6 night3, codex
18/54, banked +430 with shot2 +352, sighted 148/163 split
10/43/6/24/14/51, quests 97/248, posts 21/46, sites 9/24,
soundings 20/62, confluences 1/6, ledger -620/+6, grade A81
at 81.1, fork -15/-23/-42; cross-shot drift 0). The last
round-3 credited lines were hunted by diffing that commit
file by file: 45 in test.mjs, 4 here, 1 in main.ts, 3 in
game/index.html, 0 in README. All rewritten in new structure
with identical values — test sighted proof is now table/loop
driven (arc-stop string table, per-field and per-kind assert
rows, register/implied/nearStop helpers, negative asserts
for isle:22 and snd:ruin:1 kept), 246 -> 257 checks, none
dropped. Anchor quoted in tool result before first write.
Art, same numbers: shot1 market crates are open slatted
boxes (cast shadow, shaded side face, dark mouth, goods
heap, corner battens) on a counter with shaded return face,
board shadow and lit top face; the warm east shore is wet
tidal flat (soaked mottle + draining ribs by longitude,
east sky glow strengthened to pay for it). Shot2 Warden
separates into layers at 768 — hood a value step above the
cloak with inked edge and violet rim, bigger face crescent,
violet-slate shoulder capelet, lit/shadow fold pairs,
tapered sleeve plane to the ghost lantern; west clutter
thinned again (props 0.93 -> 0.96, walkers one-in-three,
pillars alpha 0.58 -> 0.44). Shot4 codex price 26 -> 29px
near-white gold on a near-black gold-edged band, oil 19 ->
20px, 54-cell layout untouched; the +11m yield pill shifts
east with a leader when it would crowd the WARDEN HUNTS
ROADS pill, clear of both it and the BELL PAID pill above
(a straight lift was tried and rejected: it landed on PAID).
Shot3 untouched, byte-identical. MAD 41.3-56.8 all pairs
>40 (1v2 held 41.3), sim 257/257, playtest 57/57, main.ts
from / exit 0, shots 234-243KiB, full + 768 + thumb25 +
grayscale checked, overlap/crop/number drift 0. Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89, latest 05:47Z 25/12,
fresh Feed checked by parent, nothing newer): banked
430>231, sighted 148/163=57.1%, named 163>144, tasks
248>216, routes 1296>804, codex 18 pictured owned; grade
A81<A89, paid4/6, 2D vs 3D — still NOT_WINNING on
grade/art, fresh seal and completion leads are the gains.
NOT submitted.

## Round 6 25/12 (this commit)
SHOT3 HALL restructure, numbers frozen (paid4/6 night3, codex
18/54, banked +430 = 60 roads + 370 tolls with shot2 +352,
sighted 148/163 split 10/43/6/24/14/51, quests 97/248, posts
21/46, sites 9/24, soundings 20/62, confluences 1/6, ledger
-620/+6, grade A81 at 81.1, fork -15/-23/-42, next-leg fork
-24/-35/-58; cross-shot drift 0). Anchor quoted in tool result
before first write; seal mechanism untouched. Panels measured
before -> after: debt HUD 322 -> 248px, clock 322 -> 248, tide
262 -> 232, ledger 258 -> 232, region plaques 204 -> 176,
epitaph tablets 140 -> 168 (wider, type up: name 13.5 -> 14.5,
line 11 -> 12). No type shrank: banked formula, grade
arithmetic and region effects reflow to two full-height lines,
ledger rows keep 13.5/15px at 16px pitch, fork labels stay
13px condensed whole. Hall window between FG columns
x259..981 = 722px = 56% of frame (was a 320..980 window
squeezed by a mid-ground column + banner in front of the
arch, both removed). Arch outer 382 -> 480px, dawn opening
320 -> 412, altar 332 -> 396px wide with teal runner, candle
clusters, offering bowls at +-128, basin 92 -> 112px, light
column + reflection wedge down the steps + warm wash raking
both FG column inner faces; cloud strata, dawn rays, headland
and dome inside the gate so it opens on a coast. Hero
132 -> 204px = 25.5% of frame height, captain ghost: navy
double-breasted coat (short tails, boots + keys show), peaked
captain cap with gold braid, black peak and anchor badge
(sou'wester gone in the hall, kept on the road), oil lantern,
half-transparent (alpha 0.93), offering the True Name to the
basin. Small fixes: shot4 +15m yield pill shifts clear of a
lit-road shrine diamond with a leader tick (generic: any
shrine inside the pill box); shot2 Warden hood crown rounded
blunt, leaf point astern removed, value layers + violet rim
kept. Shot1 untouched. MAD 41.3-56.5 all pairs >40 (1v2 held
41.3, 2v3 43.5, 1v3 50.2), sim 257/257, playtest 57/57,
main.ts from / exit 0, shots 227-243KiB, full + 768 +
thumb25 + grayscale checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot3 lancet still reads as a
bright slit surfboard beside the banner column; brazier
flames candle-like; hero orb + lantern cluster in one hand
zone; ledger row labels still heavily condensed; shot2 storm
dark overall; shot4 codex price borderline at thumb25.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89, latest
05:47Z 25/12, fresh Feed checked by parent): banked 430>231,
sighted 148/163=57.1% vs 31/144, named 163>144, tasks
248>216, routes 1296>804, codex 18 pictured owned, hall now
focal-first at 56% window; grade A81<A89, paid4/6, 2D vs 3D
and code depth trail — still NOT_WINNING on grade/art depth,
completion + banked + hall focal are the leads. NOT submitted.

## Round 7 25/12 (this commit)
SHOT1 WEST + SHOT2 STORM FOCAL restructure, numbers frozen
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool
(no exec heredoc); seal mechanism untouched. Shot1: west/centre
shelf no longer a flat yellow-green plane — terrain low-tide
land lift pushed to the far-east band (eastness ramp
2520-3450 -> 2850-3650, west loses red/keeps blue), soaked
patches + draining ribs now span the whole shelf strongest in
the west (rib sheen teal west, warm only east), plus a painted
wet-shore layer in the chase causeway (46 soaked masses, 38
rib strokes with shadow lips, 16 algae hollows, x<700, road
skipped); the artificial white glow behind GREAT WRECK/dome is
gone (terrain distance haze 0.28 -> 0.17 deep-teal, shot1 BG
haze band 0.10 -> 0.05 cool). East sky glow + channel water
lifted to pay frame difference. Vendor stands in the clear
right bay of the stall (crates shrunk to the left bay, awning
raised y-44s -> y-54s so it clears his head, head/shoulders/
apron/arm whole behind the board, cask moved to the left foot,
lamp glow shrunk so it stops washing his face). Canopy is
three sub-clusters with sky gaps between lobes, crown base
raised so trunk/forks/bark rim show — no dab-cluster pancake.
Shot2: both sails + hulls one value step up (sail gradients,
fold lit planes 0.18 -> 0.26, belly plane on both sails, leech
rim 3.4 -> 4.1px, jib/aft canvas up, storm veil 0.36 -> 0.30,
storm sea deeper navy) so the two boats are the brightest
masses in grayscale; quay market dropped to MG (stalls alpha
0.58, market/casks/crane/scale sites alpha 0.66, OIL 7m +14
board still legible); lighthouse pushed to hazed BG
(depthF shot2 alpha 0.50, scale 0.92); Warden face crescent is
a soft gradient plane with irregular inner edge, brow shadow,
dark eye socket offset toward the ghost lamp with a dead
glint, broken mouth line — no hard pale mask ellipse. Sign
+352 untouched, no hull covered. MAD 42.1-62.3 all pairs >40
(1v2 41.3 -> 42.1, 1v3 49.8, 1v4 47.1, 2v3 44.1, 2v4 54.2,
3v4 62.3), sim 257/257, playtest 57/57, main.ts from / exit 0,
shots 217-236KiB (<=245), full + 768 + thumb25 + grayscale +
vendor/Warden crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 centre shelf behind the
pillars still a flatter green-grey band than the west; vendor
face featureless at stall scale; shot2 lighthouse now very
faint behind the OIL plate (BG by design, silhouette only);
Warden figure still rounded/cute against the brig; shot3
lancet surfboard + candle braziers and shot4 codex price at
thumb25 carried from round 6. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89, parent Feed check ~16:54 25/12, still his
latest in this competition): banked 430>231, sighted
148/163=57.1%, named 163>144, tasks 248>216, routes
1296>804, codex 18 pictured owned, storm focal + west shore
now layered; grade A81<A89, paid4/6, 2D vs 3D — still
NOT_WINNING on grade/art depth, completion + banked + focal
hierarchy are the gains. NOT submitted.

## Round 8 25/12 (this commit)
SHOT3 LANCET/BRAZIER + SHOT1 CENTRE SHELF + SHOT2 WARDEN BODY
restructure, numbers frozen (paid4/6 night3, codex18/54,
banked +430 with shot2 +352, sighted148/163, quests97/248,
posts21/46, sites9/24, soundings20/62, confluences1/6,
ledger -620/+6, grade A81, fork -15/-23/-42; cross-shot
drift 0, sign +352 untouched). Anchor quoted in tool result
before first write; all file writes via write/edit tool (no
exec heredoc); seal mechanism untouched. Shot3: the lancet
slit (30px bright surfboard) is now a 66px pointed-arch
WINDOW x290..356 apex y180 sill y496 — stone architrave with
voussoir joints, deep reveal, dawn-gradient glass (rose ->
amber -> pale gold) with headland + sea + sun glow + cloud
strata inside, diamond lead came, centre mullion splitting
two sub-lancets with their own pointed heads, two transoms,
trefoil oculus, sill ledge on corbels; its pane shape is
thrown east across the floor as a light patch split by
mullion + transom shadow bars. Braziers are real fire bowls:
92px bronze dish (rolled rim, turned bands, lit belly) on a
splayed tripod with stretcher ring and pad feet, 11 heaped
coal lumps with glowing cracks, seven flame tongues leaning
east with pale cores, rising embers, thin three-curl smoke,
floor pool + warm wash raking the altar face / FG column
beside each bowl — no candle teardrops. Shot1: centre shelf
behind the Twin Pillars (x360..800, y262..408) gets the west
shore's layering denser — 36 soaked/pale-sheen masses, 32
draining ribs with shadow lips (teal west, dawn-warm east,
centre inlet thread kept open), 15 algae hollows, plus a
dawn-sheen band at (566,342) paying back the soak darkening
so MAD 1v2 holds 42.1 (exact 42.099, round 7 42.1). Shot2:
Warden body elongated (figure scale 0.92 x 1.12, hem
anchored) with a rebuilt cloak — broad angular shoulder bar,
waist pinch both sides, flared ragged skirt with long hem
points and legs between, tail point streaming astern,
zigzag-hem capelet (scallops gone), folds converging at the
waist, taller narrower hood with straight sides; hood/face
layer separation from rounds 5-7 kept (face crescent, brow,
socket, glint untouched), ghost lamp counter-scaled round.
Lighthouse alpha 0.50 -> 0.62: masonry, rust bands and
gallery read behind the OIL plate, still BG, sails keep the
light. MAD 42.1-62.0 all pairs >40 (1v2 42.099 held,
1v3 48.9, 1v4 46.8, 2v3 43.9, 2v4 54.1, 3v4 62.0), sim
257/257, playtest 57/57, main.ts from / exit 0, shots
223-236KiB (<=245), full + 768 + thumb25 + grayscale +
lancet/brazier/Warden/lighthouse/shelf crops checked,
overlap/crop/number drift 0; shot4 byte-identical.
Remaining faults (parent eye): shot1 vendor face featureless
at stall scale, centre shelf still denser west than east;
shot2 Warden tail mostly hidden behind the aft sail, hand/
bail contact faint, storm dark overall; shot3 floor light
patch edges a touch geometric, hero orb + lantern still one
hand zone, ledger labels heavily condensed; shot4 codex
price borderline at thumb25. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89, parent Feed check ~17:04 25/12, still his
latest in this competition): banked 430>231, sighted
148/163=57.1%, named 163>144, tasks 248>216, routes
1296>804, codex 18 pictured owned, hall window/braziers +
centre shelf + gaunt Warden now layered; grade A81<A89,
paid4/6, 2D vs 3D — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 9 25/12 (this commit)
TEXT + HANDS restructure, numbers frozen (paid4/6 night3,
codex18/54, banked +430 with shot2 +352, sighted148/163,
quests97/248, posts21/46, sites9/24, soundings20/62,
confluences1/6, ledger -620/+6, grade A81, fork -15/-23/-42;
cross-shot drift 0). Anchor quoted in tool result before first
write; all file writes via write/edit tool (no exec heredoc);
seal mechanism untouched. Shot4 codex: name band returns 3px
of height (16px font unchanged) so the price band grows
24 -> 27px tall and the price glyph 29 -> 33px near-white gold
on near-black with lit top edge + strong gold rim; digits
auto-fit by measureText into x+21.5..52 and the serif m into
x+53..71.5, so no cell can overflow or lose the m under the
oil chip on any substituted font (a fixed 0.58 scale did eat
the m into an n at -39m — measured, fixed); every price ends
at the same column, m aligned down the grid; oil droplet +
21px number in a 27px chip; medallion 0.44 -> 0.40 pays the
band width; chart pill unmoved. Shot3 hero: two hands, two
diagonals — near arm raised from the right shoulder, palm up
under the True Name at shoulder height toward the altar
(cuff + brass rim clear of the palm, fingers curled short
round the orb, palm modelled with heel shade), far arm
hanging low west with the lantern at knee height, light pool
following the lamp; face/chest clear, hands ~140px apart.
Lancet floor patch feathered: panes + mullion/transom shadows
filled through same-colour shadowBlur, long edges fall off
across ~16px of stone, shadows kept soft. Ledger rows: pitch
16 -> 17px, label box 110 -> 114px at the same font sizes,
dotted leaders label -> dawn figure, 7px reclaimed from
header/TOTAL gaps so BANKED band and all below stand unmoved;
widest -751m still clears its label. Shot1 vendor gets a face
at stall scale: cap shadow, brows, eyes with soft catchlights,
nose shadow, cheek planes, beard round the jaw (grey-brown or
dark by seed), moustache + mouth line, ear, brass earring +
neckerchief or open collar — a person selling, no clown mask.
East centre shelf (x800..1010) gets the west shore's layering:
30 soak/sheen masses, 26 dawn-warm ribs with shadow lips,
12 algae hollows, east inlet thread + east channel kept open.
Measured MAD lesson: a strong dawn band there LIFTS the shelf
toward shot2's bright sails and MAD 1v2 falls (42.099 -> 41.88
at band 0.41); the sheen stays a faint texture (0.18) and the
soak carries the value, extent capped out of the far-east
dark — MAD 1v2 42.034 held. Shot2 Warden: cloak tail is two
curved prongs streaming astern past the aft sail's edge
(upper tip -174, lower -158, lit slate cloth plane inside,
moon rims on both top edges, fold lines flying out), readable
at 768 against the dark sea; hand bigger with knuckle rim +
finger separations, twin moonlit bail strands fist -> lamp
cap, lamp ring rim; hood/face layers kept, sails still the
brightest grayscale masses, hull/OIL uncovered. MAD
42.0-61.8 all pairs >40 (1v2 42.034, 1v3 48.946, 1v4 46.700,
2v3 43.932, 2v4 54.324, 3v4 61.830), sim 257/257, playtest
57/57, main.ts from / exit 0, shots 223.6-240.9KiB (<=245),
full + 768 + thumb25 + grayscale + codex-price/hero-hands/
vendor/Warden-tail/ledger/patch/east-shelf crops checked,
overlap/crop/number drift 0.
Remaining faults (parent eye): shot4 price digits narrow by
fit (tall + bright, thumb25 glyphs visible, exact digits
still work at 768); shot3 orb's east edge grazes the brazier
flame glow, forearm sleeve merges with coat at the elbow;
shot1 vendor face small at full size (reads in crop, subtle
in frame), east shelf still denser west than east; shot2 tail
fill wedge faint, bail strands merge with sleeve rim at 768,
storm dark overall. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, tasks 248>216, routes 1296>804,
codex 18 pictured owned, price/hands/face/tail now readable
at their scales; grade A81<A89, paid4/6, 2D vs 3D — still
NOT_WINNING on grade/art depth, completion + banked + focal
hierarchy are the gains. NOT submitted.

## Round 10 25/12 (this commit)
FG DEPTH + STORM LIGHT restructure, numbers frozen (paid4/6
night3, codex18/54, banked +430 with shot2 +352, sighted148/163,
quests97/248, posts21/46, sites9/24, soundings20/62,
confluences1/6, ledger -620/+6, grade A81, fork -15/-23/-42;
cross-shot drift 0). Anchor quoted in tool result before first
write; all file writes via write/edit tool (no exec heredoc);
seal mechanism untouched; NOT submitted (hidden to final-lock
06:00 27/12). Shot1 foreground depth: both bottom corners get
painterly near-camera reed/grass masses, ~145 big blades in
three value layers (back olive-teal, mid deep teal, front
near-black teal-olive, widths to 60px, tips to y~473 at the
extreme edges), centre vein + dawn rim on the east edge of
every blade, cattail seed heads with dawn fluff, dew beads
(east leaves glitter first), corner ground-shadow pooling.
West corner stays in shade (rim faint), east corner takes
first dawn (rim strong) — one light. Measured MAD lesson,
block-mapped at 64x36: dark FG gains ONLY at the extreme
corners (vs shot2's pale quay west / lamp glow east); blades
reaching toward centre cover the bright pool + lily pond whose
brightness is itself frame difference and MAD 1v2 fell
42.034 -> 41.740. Masses therefore hug the edges, dense and
tall there, thinning fast inward with tip ceilings keeping
pool boat, signpost, channel lamp, price-tag 3 and house
window whole; fork cards/hero/minimap draw after, never
covered. Hero gains a dawn-true ground: hard contact pool
under the boots, tapered cast shadow thrown west-southwest,
wet reflection streaks south toward camera (coat-dark smear,
dawn slab glints, lantern warm streak east) above the fork
strip. Vendor eye catchlights dimmed (alpha 0.62 -> 0.38,
r 0.26s -> 0.22s). Shot2 storm light: the storm moon moves
from a sliver behind the task bar to a small cloud-break in
the north-west (x390,y124, r16, torn shreds + lit under-edges,
clear of banner/temple roof/sail, dimmer than the sails); a
narrow sparkle path of 24 moon dashes runs from foreground
sea (588,746) up-east to the brig hull (778,630), wide near
camera, narrowing far; brig reflection below the keel —
dark violet-brown hull smear, five rippled pale sail columns
(main + aft), foam waterline echo — all low alpha, hull and
OIL board uncovered, storm still dark overall, sails still
brightest grayscale masses. Warden cloak tail fill one value
step up (rgba(92,110,134,0.55) -> (128,148,176,0.72) + inner
lit plane (158,176,202,0.50)); bail separates from sleeve rim
at 768: sleeve rim ends short of the fist, cuff rim dimmed,
dark halo under brighter wider bail strands. Shot3: orb hand
shifts west 10u + down 10u (oHaX 72u -> 62u, oHaY -176u ->
-166u), orb east edge clears the west brazier flame outright;
forearm separates from coat at the elbow by value + rim (dark
outline pass, sleeve plane rgba(86,116,154) one step lighter
than coat, warm rim along top + round elbow point); lantern
hand unchanged low west. Shot4 codex price digits wider:
medallion 0.40 -> 0.34 and oil chip 35.5 -> 32.5px pay the
digit column 30.5 -> 34px, scale cap 0.66 -> 0.74, digits
right-align to x+52.5 and the serif m fixed at x+53.5 (one
column down the grid for 1- and 2-digit prices), measureText
auto-fit kept, name 16px unshrunk, droplet + 20px oil number
whole in chip, no cell overflow. MAD 42.3-61.8 all pairs >40
(1v2 42.311, up from round 9 42.034; 1v3 48.689, 1v4 46.991,
2v3 43.677, 2v4 54.391, 3v4 61.839), sim 257/257, playtest
57/57, main.ts from / exit 0, shots 223.1-240.8KiB (<=245),
full + 768 + thumb25 + grayscale + FG-west/east, hero-feet,
vendor, sparkle, Warden-tail/bail, moon, orb, codex-price
crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 west blade rhythm still
even, seed heads repeat, hero reflection subtle above the
fork strip, vendor face small in frame, east shelf still
denser west than east; shot2 sparkle path faint against swell
foam (reads full-size, weak thumb25), reflection columns
subtle, tail prongs still partly streak-like east of the lamp
though the wedge is lit, storm dark overall, MAD 1v2 margin
over the 42.3 target only +0.011; shot3 forearm plane a touch
flat-bright against the coat, palm/fingers small under the
orb, ledger labels condensed; shot4 medallion icon partly
tucked behind the price band, digits wider but still
condensed (exact at 768, glyphs at thumb25). Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, FG now layered painterly depth + storm has
a moon source, reflection and sparkle; grade A81<A89, paid4/6,
2D painterly FG vs his 3D foreground grass — still
NOT_WINNING on grade/art depth, completion + banked + focal
hierarchy are the gains. NOT submitted.

## Round 11 25/12 (this commit)
ART POLISH on candidate fc1417f, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 west
leaf rhythm broken into clumps: painterly masses and chase
grass warp toward ~54/46px cluster centres (pull strongest at
the extreme west corner, weaker inward/east), each clump owns
a height factor 0.76-1.24 and lean offset, blade width +10%
repays gap area, ~14% snapped blades fold over (len x0.66,
extra lean, drooped tip); seed heads in three variants (slim
dark / standard / fat pale drooping — size, colour, tilt and
fluff count all differ) in both FG systems. East shelf
(x800..1010) denser and darker to match the west: soaks
30->38 with deep alpha 0.47->0.57, ribs 26->32 with fainter
sheen (0.44->0.33) and wider darker shadow lips, algae
12->15, pale flats dimmed, dawn band fainter (0.18->0.14),
inlet thread and east channel still open. Hero reflection one
step clearer above the fork strip: two-band coat smear
(alpha 0.43/0.24), seven dawn glints, three lantern streaks,
ending y+48, never over a fork card. Measured: shot1 edits
alone lifted MAD 1v2 42.311 -> 42.454. Shot2 Warden cloak
tail is a wider cloth wedge (prongs to -179/-164, ragged
teeth on both trailing edges, deep notch), fill one step up
(142,162,190,0.78 + inner 172,190,216,0.55), three
longitudinal fold shadow bands with lit fold lines between —
reads as flying cloth at 768, lantern whole over it. Sparkle
path contrast up without growing bright area: dark under-dash
offset south + brighter core (alpha 0.48-0.82), reflection
columns fade 0.145->0.19; sails still brightest grayscale
(mean 113 vs sea 63, sky 47.5), storm still dark, hull/OIL
uncovered. Shot3 orb hand bigger and modelled: palm
11x6.6u -> 14.5x8.4u with heel mass and hollow shade, four
thick fingers (4.0u) curling to fingertip pads on the orb's
lower third, longer thumb with pad; forearm value pulled
toward coat (86,116,154 -> 66,94,130), separation by outline
+ rim; orb still clear of the brazier flame, lantern low
west unchanged. Shot4 medallion wholly clear of the price
band: icon raised y+50->y+48 and 0.34->0.36 (disc x+2.2..18.8),
band left edge x+18->19.5, digit auto-fit column and serif m
at x+53.5 unmoved, name 16px, no cell overflow/cut in 54.
MAD 42.4-61.8 all pairs >40 (1v2 42.401, target >=42.35 met,
up from round 10 42.311; 1v3 48.717, 1v4 47.080, 2v3 43.671,
2v4 54.367, 3v4 61.846), sim 257/257, playtest 57/57,
main.ts from / exit 0, shots 223.4-241.1KiB (<=245), full +
768 + thumb25 + grayscale + west-leaf/east-shelf/hero-feet/
Warden-tail/sparkle/orb-hand/medallion crops checked,
overlap/crop/number drift 0. Remaining faults (parent eye):
shot1 clumps read but west wall still dense-uniform at
thumb25, seed variants subtle at 768, vendor face small;
shot2 tail prongs still blade-tipped though the wedge + folds
read cloth, sparkle dashes slightly ladder-regular west of
the foam, storm dark overall, MAD 1v2 margin over target
+0.051; shot3 fingers read as dark ticks under the orb at
768 (pads merge), ledger labels condensed; shot4 medallion
whole but small, digits condensed (exact at 768, glyphs at
thumb25). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804, FG
clumped painterly depth + storm moon/sparkle/reflection +
cloth tail; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth, completion
+ banked + focal hierarchy are the gains. NOT submitted.

## Round 12 25/12 (this commit)
ART POLISH on candidate ad628eb, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 west
leaf wall opens three true breathing gaps (centres 52/116/182,
front-layer width 30/28/24px): every west FG system — painterly
masses (all layers), chase grass, meadow fringe — pushes its
blades to the gap lips via one westGapPush helper (blade count
preserved, lips stack denser = clumps keep density, west lip
lean cut to ~0.36x so it never leans into the slot, east lip
leans away so the slot widens upward), and the west ground
shadow is carved out of the same columns so the bright pool
shows through; fork cards/hero/minimap/signpost uncovered
(signpost reads inside the 182 slot). Measured: shot1 edits
alone lifted MAD 1v2 42.401 -> 42.463, widening the first gap
52+-15 settled 42.444 — bright west gaps gain MAD, no east-soak
compensation needed. Seed heads pushed apart in all three FG
systems so variants read at 768: slim near-black 3.0x11 /
standard 5.2x15 / fat pale 7.4x20 (painterly; chase 2.4x9.5 /
4.2x13.5 / 6.0x18, meadow same language), colour + fluff
contrast widened (fat fluff alpha 0.98 r2.0, slim 0.28 r0.9).
Shot2 Warden cloak tail tips frayed: each prong of the wedge
ends in three separated rounded strands with notches between,
undersides sagging like wet cloth, inner lit plane ends rounded
short of the fray, rims end at the fray roots; wedge + three
fold shadow bands + lit fill (142,162,190) kept, lantern whole
over the tail. Sparkle ladder broken: per-dash hashed spacing
along the path (t jitter +-0.0375), perpendicular offset +-22px
with ~20% of dashes thrown 26-48px further off-axis, length
x0.52-1.48, tilt +-3px, satellite glints hashed side/distance;
mean length/alpha unchanged so bright area does not grow,
dashes clamped south of the hull waterline (py>=622 east of
x650), hull/OIL uncovered, sails still brightest grayscale
(main sail mean 116 vs sea 45, sky 51), storm still dark.
Shot3 orb fingers separated at 768: warm orb-light wedges in
the three inter-finger gaps, fingers spread 7.4u->8.6u apart
with differing lengths (middle longest), each finger a skin
core (208,156,108) inside a dark under-stroke so both edges
stay distinct, fingertip pads bigger own ovals (3.1x3.9u) with
warm upper rim, thumb same edge+core modelling; palm/heel
kept, orb still clear of the brazier flame, lantern low west.
Shot4 medallion 0.36->0.40 with centre x+10.5->x+10.2: disc
x+1.0..19.4 / y+38.8..57.2 clears the price band (x+19.5) and
name band (ends y+34), glyph strokes 2.6->3.2 read at 768,
digit auto-fit + serif m at x+53.5 column + name 16px unmoved,
54 cells no overflow/cut. MAD 42.4-61.9 all pairs >40 (1v2
42.436, target >=42.40 met, up from round 11 42.401; 1v3
48.722, 1v4 47.053, 2v3 43.717, 2v4 54.409, 3v4 61.885),
sim 257/257, playtest 57/57, main.ts from / exit 0, shots
224.6-241.6KiB (<=245), full + 768 + thumb25 + grayscale +
west-wall/seed-head/Warden-tail/sparkle/orb-fingers/medallion
crops checked, overlap/crop/number drift 0. Remaining faults
(parent eye): shot1 first gap (52) weaker than 116/182 — dark
reef rock sits behind it, so it reads as a notch not a bright
slot; fat pale seed heads now prominent enough to risk
confetti at thumb25; vendor face small. Shot2 tail strands
still slightly spiky at crop zoom though no blade point
remains, one off-axis sparkle dash crosses the temple arch
base west of the foam, storm dark overall, MAD 1v2 margin over
target only +0.036. Shot3 fingers separate but pads still
small at 768, ledger labels condensed. Shot4 medallion whole
and bigger but glyphs still small in cell, digits condensed
(exact at 768, glyphs at thumb25). Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248, routes
1296>804, west wall now breathes in clumps with pool slots +
frayed cloth tail + irregular sparkle; grade A81<A89, paid4/6,
2D painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are
the gains. NOT submitted.

## Round 13 25/12 (this commit)
ART POLISH on candidate 9fa3440, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 west
gap 52 now reads as a bright slot like 116/182: a dawn pool
glint column behind it (teardrop channel x34..70, y514..724,
narrow at the leaf tips widening toward camera, outer
rgba(150,214,206,0.42) + core rgba(216,246,230,0.60) + five
broken cream glints), drawn over the dark reef rock and under
the leaf masses so the pushed lips frame it, clipped to the
gap column — fork cards/hero/minimap/signpost uncovered.
Measured MAD 1v2: shot1 edits alone 42.436 -> 42.468 (first
ellipse slot), teardrop reshape settled 42.413 after widening
+ core alpha (narrow teardrop alone dipped to 42.385, bright
west slot pays MAD as round 12 measured). Fat-pale seed heads
one notch down in all three FG systems against thumb25
confetti (painterly 7.4x20/0.97 -> 6.6x18/0.90 fluff
0.98 -> 0.76, chase 6.0x18 -> 5.4x16.5/0.90 fluff capped
0.74, meadow 5.4x16 -> 4.9x14.5/0.90 fluff capped 0.72);
slim-dark/standard unchanged, three variants still separate
at 768. Shot2 Warden cloak strands blunter: tips pulled ~5
east (shorter), each strand thicker with a blunt rounded end
(two curves per tip, ~6-7 tall), notches shallower, three
strands per prong + wedge + three fold bands + lit fill
(142,162,190) + lantern whole kept; fold ends/rim/lit fold
lines pulled east with the tips so nothing pokes past a
strand. Sparkle arch-foot exclusion: any dash landing in
x<610, y640..725 (the off-axis dash at 588,692 cut the temple
arch leg west of the foam) slides east into the foam
(x652..688), satellite glints honour the same box; length/
alpha unchanged so bright area does not grow, irregular
spacing/offset/tilt kept, sails still brightest grayscale
(main sail mean ~121 vs sea ~38, sky ~64 in the check boxes),
storm dark, hull/OIL uncovered. Shot3 orb fingertip pads
clearly bigger (3.1x3.9u -> 4.0x4.9u, thumb 3.2x4.0 ->
4.0x5.0u, warm rim 1.1 -> 1.2u), light wedges between fingers
widened 1.5 -> 1.7u so the slits still read at 768, skin core
+ dark under-stroke + palm/heel kept, orb clear of the
brazier flame, lantern low west unchanged. Shot4 medallion
glyph bigger/bolder inside the 0.40 disc: glyph group scaled
1.07 (max extent ~22.5 < disc r23, fish tail 22 -> 20.5 so
nothing touches price band x+19.5 or the name band), glyph
stroke 3.2 -> 4.0, coin inner ring 1.6 -> 2.2, section sign
19 -> 21px; digit auto-fit + serif m at x+53.5 column + name
16px unmoved, 54 cells no overflow/cut. MAD 42.4-61.9 all
pairs >40 (1v2 42.413, target >=42.40 met, round 12 42.436;
1v3 48.746, 1v4 47.032, 2v3 43.706, 2v4 54.463, 3v4
61.930), sim 257/257, playtest 57/57, main.ts from / exit 0,
shots 224.3-241.7KiB (<=245), full + 768 + thumb25 +
grayscale + west-slot/seed-head/Warden-tail/sparkle-arch/
orb-fingers/medallion crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 slot 52 bright
but its teardrop point still slightly shaft-like above the
leaf tips, seed fluff dots still visible at crop zoom (no
longer confetti at thumb25), vendor face small, MAD 1v2
margin over target only +0.013; shot2 tail strands blunt but
read slightly finger/wing-like at crop zoom, storm dark
overall; shot3 pads bigger and separate but still merge a
little at 768, ledger labels condensed; shot4 glyphs bolder
but still small in cell (disc-bound), digits condensed (exact
at 768, glyphs at thumb25). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804, all
three west gaps now bright slots + blunt cloth tail + clean
sparkle; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth, completion
+ banked + focal hierarchy are the gains. NOT submitted.

## Round 14 25/12 (this commit)
ART POLISH on candidate 7fd53dd, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 slot
52 teardrop point feathered: outer + core layers now vertical
alpha gradients (0 at the point, full strength only below
y~620 between the leaf lips) and the point narrowed, so the
bright water dissolves into the leaves instead of ending in a
shaft; all three west gaps still read bright, fork/hero/
minimap/signpost uncovered. Seed fluff softened in all three
FG systems (painterly dots alpha 0.72/0.76 -> 0.46/0.50,
radius 0.9+sv*0.45 -> 0.72+sv*0.34, pulled onto the head
0.74 -> 0.58 rx; chase/meadow rim strokes alpha ~0.70 -> ~0.48,
thinner) — crop zoom reads dawn fuzz, three variants still
separate by head size/colour at 768, no confetti at thumb25.
MAD margin built with east soak/shelf one measurable notch
darker (soaks 38 -> 46, deep alpha 0.57 -> 0.64 / mid 0.47 ->
0.54, pale sheen 0.33 -> 0.28, dawn band 0.14 -> 0.11, rib
shadow lip 0.58/2.7 -> 0.64/2.9, algae 0.61 -> 0.66; inlet/
road skips unchanged, three values kept): shot1 edits alone
MAD 1v2 42.413 -> 42.462. Shot2 each of the six cloak strands
gets longitudinal cloth modelling — dark wet band along a
newly sagging underside (every strand bottom edge bows down
mid-span in silhouette + fill) and a pale fold crease root-to-
tip above it, both following the sag — reads wet cloth at
crop zoom, less finger/wing; three strands/prong + wedge +
fold bands + lit fill + lantern whole kept, sparkle arch
exclusion unchanged, sails brightest grayscale (sail box mean
~107 vs sea ~55, sky ~49), storm dark, hull/OIL uncovered.
Shot3 finger spacing one notch wider (8.6u -> 9.3u, row
shifted west, pad-edge light slit 0.6u -> 1.3u, wedges
1.7u -> 2.0u alpha 0.62 -> 0.68, thumb pad eased east+down
clear of the east finger), pads keep 4.0x4.9u + skin core +
dark under-stroke + warm rim + palm/heel, orb clear of the
brazier flame, lantern low west unchanged — fingers separate
at 768. Shot4 glyph simplified to one bold silhouette per
entry: inner detail lines removed (shard cross, leaf vein,
bowl rim, jar band, boat line, double rings, compass counter-
needle, third wave/rope arc), strokes 4.0 -> 4.8 blockier,
glyph scale 1.07 -> 1.10 with tallest shapes pulled in (max
extent ~22.6 < disc r23, clears price band x+19.5 + name
band), coin section sign 21 -> 24px, tick ring + seed pips
removed (fought the glyph at cell size; rim + top light
only); digit auto-fit + serif m at x+53.5 column + name 16px
unmoved, 54 cells no overflow/cut. MAD 42.5-61.9 all pairs
>40 (1v2 42.461, target >=42.45 met with real margin, round
13 42.413; 1v3 48.715, 1v4 47.068, 2v3 43.711, 2v4 54.459,
3v4 61.921), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 223.9-241.5KiB (<=245), full + 768 + thumb25 +
grayscale + gap52/seed-head/Warden-tail/orb-fingers/
medallion/east-shelf crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 vendor face
small, slot 52 bright but still the weakest of the three
gaps; shot2 tail strands read cloth now but the pale prongs
still hint wing at crop zoom, storm dark overall; shot3
thumb pad still close to the east finger pad, ledger labels
condensed; shot4 glyphs bolder/cleaner but still small in
cell (disc-bound), digits condensed (exact at 768, glyphs at
thumb25). Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/
144 landmarks): banked 430>231, sighted 148/163, named
163>144, quests 97/248, routes 1296>804, feathered west
slots + wet-cloth tail + separated orb fingers + simplified
bold glyphs; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth, completion
+ banked + focal hierarchy are the gains. NOT submitted.

## Round 15 25/12 (this commit)
ART POLISH on candidate e8cd706, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 slot
52 lower core one notch brighter (outer 0.42 -> 0.49, core
0.60 -> 0.68, lower glints +0.06; feathered point stops
unchanged so the tip still dissolves into leaves) — three
west gaps balanced, fork/hero/minimap/signpost uncovered;
shot1 alone MAD 1v2 42.461 -> 42.463. Vendor face one
contrast notch inside the same stall size (skin #e8c49c ->
#f0d2aa, cap shadow 0.32 -> 0.42, eyes 0.85x1.05 ->
0.95x1.15 darker, brows/mouth/nose darker+thicker, beard
rim 0.35 -> 0.48, neckerchief deepened so it stops reading
as a second mouth; cheek planes kept soft, no clown face).
Shot2 pale prongs one step down (tail fill 0.78 -> 0.69
darker slate, inner lit plane 0.55 -> 0.45) plus one broad
dark fold band lengthwise down each prong (root to near the
fray, sagging, thin lit crease above it) — pale plane breaks
into cloth folds, less wing at crop zoom; three strands/
prong + wedge + fold bands + lantern whole kept, sparkle
arch exclusion unchanged, sails brightest grayscale (sail
box mean 116 vs sea 58, sky 64), storm dark, hull/OIL
uncovered. Darker tail spent MAD (1v2 42.463 -> 42.450), so
east soak/shelf half-notch darker in compensation (soaks
46 -> 49, deep 0.64 -> 0.67 / mid 0.54 -> 0.57, sheen
0.28 -> 0.26, dawn band 0.11 -> 0.10, rib lip 0.64/2.9 ->
0.67/3.0, algae 0.66 -> 0.69; inlet/road skips unchanged,
three values kept). Shot3 thumb pad one notch west+down
(16.0,-11.5 -> 13.6,-6.8) below the finger row bracing the
orb underside, dark edge crescent round the pad separating
it from the east finger pad at 768; finger spacing 9.3u,
2.0u light wedges, 4.0x4.9u pads, skin core/rim/palm/heel
kept, orb clear of the flame, lantern low west unchanged.
Shot4 medallion contrast one notch (disc one value step
darker owned+unowned, rim alpha 0.85/0.50 -> 0.98/0.82
lw 1.7 -> 2.0, dark inner ring r20.6, halo dimmed, top
light 0.85/2.2 -> 0.96/2.5) so the glyph pops at thumb25;
glyph stroke 4.8 + scale 1.10 untouched, extent still clear
of price band x+19.5 + name band, digit auto-fit + m column
x+53.5 + name 16px unmoved, 54 cells no overflow/cut. MAD
42.5-61.9 all pairs >40 (1v2 42.489, target >=42.45 met,
round 14 42.461; 1v3 48.732, 1v4 47.090, 2v3 43.691,
2v4 54.453, 3v4 61.924), sim 257/257, playtest 57/57,
main.ts from / exit 0, shots 223.8-242.1KiB (<=245), full +
768 + thumb25 + grayscale + gap52/vendor/Warden-tail/
orb-fingers/medallion crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 vendor face
still small, beard/moustache mask-like at tight zoom (reads
as a vendor head at full/768); shot2 upper pale prong behind
the lantern still hints wing, storm dark overall; shot3
hand still small at 768, ledger labels condensed; shot4
glyphs pop more but still small in cell (disc-bound), digits
condensed (exact at 768, glyphs at thumb25). Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks):
banked 430>231, sighted 148/163, named 163>144, quests
97/248, routes 1296>804, balanced west slots + cloth-fold
tail + separated thumb pad + higher-contrast medallions;
grade A81<A89, paid4/6, 2D painterly vs his 3D foreground —
still NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 16 25/12 (this commit)
ART POLISH on candidate 0de9b17, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 vendor
beard mask broken: three uneven strand notches cut into the
beard's lower edge (neckerchief shows through), two dark strand
separations inside, lit jaw plane one value step up on the east
side (alpha 0.26, under cheek value), mouth wider+thicker
(+-1.5/1.05 -> +-1.85/1.3) with a lower-lip light line; round
15 eye/brow contrast and stall size kept, fork/hero/minimap/
signpost uncovered; shot1 alone MAD 1v2 42.489 -> 42.488.
Shot2 upper-prong segment behind/past the ghost lantern one
value step down (slate gradient alpha 0.08 at the lantern root
-> 0.42 at the fray, clipped to the prong outline) plus a
second lengthwise fold pair on that segment parallel above the
round 15 band — cloth behind the lamp, less wing at crop zoom;
three strands/prong + wedge + fold bands + lantern position
kept, sparkle arch unchanged. Storm MG one saturation notch
(sky ramp #061830/#102f4c/#26586e -> #041a38/#0a2f5c/#14556e,
sea transform r0.34/g0.46/b0.88 -> r0.26/g0.47/b0.90, horizon
isles saturated with luminance held/down; first brighter
saturated pass measured MAD 1v2 42.333, so luminance was
pulled back and east soak/shelf went half-notch darker in
compensation: soaks 49 -> 52, deep 0.67 -> 0.70 / mid 0.57 ->
0.60, sheen 0.26 -> 0.24, dawn band 0.10 -> 0.09, rib lip
0.67/3.0 -> 0.70/3.1, algae 0.69 -> 0.72). Sails still
brightest grayscale (sail box mean 131.5 vs sea MG 53.0, sky
MG 45.3), hull/OIL uncovered. Shot3 forearm+hand mass ~+8%
about the wrist (forearm outline 19 -> 20.5u, sleeve 14.5 ->
15.7u, cuff 10x7.5 -> 10.8x8.1u, palm 14.5x8.4 -> 15.7x9.1u,
heel/hollow/light +8%, finger core 5.4/3.7 -> 5.8/4.0u, thumb
4.8/3.3 -> 5.2/3.6u) with finger spacing 9.3u, 2.0u light
wedges, 4.0x4.9u pads, thumb pad below the finger row, skin
core/rim/palm/heel all held; orb clear of the brazier flame,
lantern low west unchanged. Ledger labels one weight notch up
(500 -> 600, count 700 -> 800) + 0.35px letter-spacing + label
box 6px wider (count row box stays narrow so "earlier 16
entries" never touches -751m), pitch 17px + dotted leader +
every figure unmoved. Shot4 price digits less condensed:
weight 800 -> 900, glyph 33 -> 34px, condense cap 0.74 -> 0.78,
digit column 34 -> 34.8px (right-aligned x+52.5, m column
x+53.5 unmoved), oil chip one notch narrower (32.5 -> 30.5
wide, droplet+number re-centred, oil number 20 -> 19.5px);
name 16px, glyph stroke 4.8 scale 1.10 clear of price band
x+19.5 + name band, 54 cells no overflow/cut. MAD 42.6-62.0
all pairs >40 (1v2 42.571, target >=42.45 met, round 15
42.489; 1v3 48.738, 1v4 47.211, 2v3 43.917, 2v4 54.891, 3v4
62.036), sim 257/257, playtest 57/57, main.ts from / exit 0,
shots 223.8-242.0KiB (<=245), full + 768 + thumb25 + grayscale
+ vendor/tail-behind-lantern/orb-hand/ledger/medallion crops
checked, overlap/crop/number drift 0. Remaining faults (parent
eye): shot1 vendor face still tiny, beard notches read at crop
zoom only, cheek/jaw planes pale at tight zoom; shot2 tail
strands past the lantern still hint fingers/wing at crop zoom
(darker + fold-banded now, lantern glow still lifts the root),
storm still dark overall by design; shot3 hand bigger but
still small at 768, ledger labels bolder yet condensed by the
panel width; shot4 digits bolder/wider but minus tip still
rides the medallion rim, glyphs small in cell (disc-bound).
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, notched vendor beard + folded
dark prong segment + saturated storm MG + bigger orb hand +
bolder ledger/codex digits; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are
the gains. NOT submitted.

## Round 17 25/12 (this commit)
ART POLISH on candidate d731c4f, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 vendor
head (cap/face/beard together) +6% about the throat point so
the beard's lower edge + neckerchief junction stay put, torso/
stall unscaled; cheek planes one notch deeper (west shade
0.36 -> 0.44, east dawn 0.37 -> 0.44), jaw shadow 0.62 ->
0.68, lit jaw plane 0.26 -> 0.33 (still under cheek value);
round 15 eye/brow contrast + round 16 beard notches grow with
the head, fork/hero/minimap/signpost uncovered, no clown face;
shot1 alone MAD 1v2 42.571 -> 42.572. Shot2 halo east of the
ghost lantern (local -x = screen east, past the lamp toward
the fray) one notch down: dark radial overlay clipped east of
the lamp rim (alpha 0.30 -> 0 at r44), plus a thin dark scrim
between lantern and tail root clipped to the upper-prong
outline minus the lantern disc (evenodd; alpha 0.26 at the
root -> 0.02 at the fray) over the glow-lifted cloth; lantern
position/glass, sail (local x>-92), hull/OIL, sparkle arch,
storm MG luminance, prong dark gradient, both fold pairs,
3 strands/prong and wedge all stand; sails still brightest
grayscale (sail box mean 128.0 vs sea MG 72.1, sky MG 44.3);
shot2 MAD 1v2 42.572 -> 42.567, still >=42.50 so no east-soak
compensation spent (soaks52 deep0.70 held). Shot3 orb hand
same size/place (spacing 9.3u, wedge 2.0u, pads 4.0x4.9u,
thumb pad below/separate, orb clear of flame, lantern low
west, face/body uncovered): warm pad rim one notch up
(alpha 0.85 -> 0.96, width 1.2u -> 1.6u, arc widened) on all
four finger pads + thumb pad, thin warm rim down each
finger's east edge inside the dark edge, palm relic light
0.72 -> 0.80 with a brighter palm core ellipse (5.4x2.3u,
alpha 0.62) at its centre. Ledger labels shortened keeping
meaning (Tollwater confluence toll -> confluence toll,
repaid The Child's Wooden Horse -> repaid Wooden Horse,
repaid The Captain's Log -> repaid Captain's Log, walker
tolls, 4 rest sites -> walker tolls, 4 sites, road lamp,
Ledger Shrine -> Ledger Shrine lamp, price tablets rebate ->
tablets rebate) and label font one notch up in the same box
(labBase 13.5 -> 14.5, <=6-row 13 -> 14), so fitted size
actually rises instead of condensing; pitch 17px, dotted
leader, weight 600/800 + 0.35px letter-spacing and every
figure unmoved, no label touches its dawn figure. Shot4
digit column 1px east (right edge x+52.5 -> x+53.5, m column
x+53.5 -> x+54.5, still one straight column, m ends clear of
band x+74.5) and medallion centre 0.5px west (x+10.2 ->
x+9.7, disc x+0.5..18.9 clear of price band x+19.5 and name
band) — minus tip clears the disc rim by ~1.5px more; digit
weight900 34px cap0.78 right-aligned, oil chip 30.5, name
16px, glyph stroke 4.8 scale 1.10 held, 54 cells no
overflow/cut. MAD 42.6-62.0 all pairs >40 (1v2 42.567,
target >=42.50 met, round 16 42.571; 1v3 48.723, 1v4
47.207, 2v3 43.816, 2v4 54.847, 3v4 61.962), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots 223.8-242.4KiB
(<=245), full + 768 + thumb25 + grayscale + vendor/tail-
behind-lantern/orb-hand/ledger/medallion before-after crops
checked, overlap/crop/number drift 0. Remaining faults
(parent eye): shot1 vendor face still tiny under the awning
(head +6% barely perceptible at full size, beard notches +
cheek/jaw planes read at crop zoom only, red neckerchief
still hints a mouth under the beard); shot2 tail strand tips
east of the lantern still hint fingers at crop zoom (root
darker, halo east dimmer, lower prong still pale diagonal
strands), storm still dark overall by design; shot3 hand
still small at 768 (rim/core carry it, size held), ledger
labels readable at 768 now but not thumb25; shot4 minus
clear of the rim, glyphs still small in cell (disc-bound).
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, bigger vendor head + dimmer
east halo/scrimmed tail root + rimmed orb hand + readable
ledger labels + minus clear of medallion; grade A81<A89,
paid4/6, 2D painterly vs his 3D foreground — still
NOT_WINNING on grade/art depth, completion + banked + focal
hierarchy are the gains. NOT submitted.

## Round 18 25/12 (this commit)
ART POLISH on candidate 3f3b630, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 vendor
neckerchief red -> deep teal/navy (#8c3d30 -> #1c4653, knot
#12323e, beard-notch show-through follows) so it stops hinting
a second mouth under the beard, with cloth folds fanning from
the knot (dark 0.9s + lit teal 0.75s edges, knot wrap line;
fold width raised after crop check showed 0.7s vanishing into
the teal torso); thin warm counter bounce on the lower face
(alpha 0.15 ellipse + 0.10 cheek plane, mouth/moustache/eyes
draw over it, no artificial glow); round 17 head +6%, cheek/
jaw planes, beard notches, eye/brow, stall size held, fork/
hero/minimap/signpost uncovered; shot1 alone MAD 1v2
42.567 -> 42.566. Shot2 lower prong one value step down
(slate gradient 0.06 -> 0.34 toward the fray, clipped to the
lower-prong outline, root barely touched) + second lengthwise
fold pair parallel below the round 15 band (dark 0.32/3.0 +
lit crease 0.26/1.3, same sag) + both notches between lower
strands one notch deeper (apexes ~3 east in cloak outline and
wedge fill alike) so the fray reads torn cloth; round 17 east
halo dim + root scrim, upper-prong gradient, 3 strands/prong,
wedge, lantern position, sparkle arch, storm MG luminance
held, sails still brightest grayscale, hull/OIL uncovered;
shot2 MAD 1v2 back to 42.567, no east-soak compensation spent
(soaks52 deep0.70 held). Shot3 orb glow cast on the inner
(orb-facing) side of every finger pad + thumb pad (soft plane
alpha 0.52 shifted toward the orb centre + hotter core 0.45,
inside the round 17 warm rim) and a soft orb-light stroke
down each finger's inner upper shaft (0.34/1.7u, inside both
dark edges); size, spacing 9.3u, wedge 2.0u, pads 4.0x4.9u,
thumb pad below/separate, orb clear of flame, lantern low
west, face/body uncovered. Ledger label colour one contrast
notch brighter on the panel (count #b4d2d6 -> #c9e6ea,
entries #eef6f1 -> #ffffff); font 14.5, pitch 17, dotted
leader, weight 600/800 + 0.35px letter-spacing and every
figure unmoved, no label touches its number. Shot4 owned
cell ground one very light notch up (gradient 104,140,88 ->
116,152,96 top, 52,80,48 -> 60,88,54 foot) + faint light pool
behind the owned medallion only (radial alpha 0.20 -> 0,
r15) so disc/glyph separate at thumb25; unowned cells held,
digit weight900 34px cap0.78 right-aligned x+53.5, m straight
column x+54.5, medallion centre x+9.7 disc clear of price
band x+19.5 + name band, oil chip 30.5, name 16px, glyph
stroke 4.8 scale 1.10, 54 cells no overflow/cut. MAD
42.6-62.0 all pairs >40 (1v2 42.567, target >=42.50 met,
round 17 42.567; 1v3 48.730, 1v4 47.234, 2v3 43.799, 2v4
54.873, 3v4 61.964), sim 257/257, playtest 57/57, main.ts
from / exit 0, shots 223.8-242.4KiB (<=245), full + 768 +
thumb25 + grayscale + vendor/lower-tail/orb-hand/ledger/
medallion before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 vendor face
still tiny and shadowed under the awning (bounce barely
perceptible at full size, teal neckerchief now merges with
the teal torso and its folds/knot read at crop zoom only —
but no second mouth); shot2 lower prong darker/fold-banded
with deeper notches, yet upper strand tips east of the
lantern still hint pale fingers at crop zoom, storm still
dark overall by design; shot3 hand still small at 768
(inner pad glow + rim carry it, size held), ledger labels
brighter and readable at 768, not thumb25; shot4 owned
medallions separate a touch better, glyphs still small in
cell (disc-bound). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804,
teal neckerchief + bounced vendor face + darker folded
lower prong with deeper fray notches + orb-lit inner pads +
brighter ledger labels + lifted owned medallions; grade
A81<A89, paid4/6, 2D painterly vs his 3D foreground —
still NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 19 25/12 (this commit)
ART POLISH on candidate daeeec9, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 vendor:
thin warm strip on the awning underside over the vendor bay
only — counter bounce caught on the cloth just inside the front
edge (vertical gradient alpha 0.44 at the edge fading to 0 over
4.2s, clipped to the awning trapezoid, no spill over face or
background, no artificial glow; raised from 0.34 after crop
check showed it vanishing); small brass pin at the neckerchief
knot centre (r0.42s, dark rim, echoing the earring) + lit cloth
edge one notch up along both slanted sides (0.80/0.85s) so the
teal triangle separates from the teal torso; head +6%, cheek/jaw
planes, beard notches, eye/brow, stall size held, fork/hero/
minimap/signpost uncovered; shot1 alone MAD 1v2 42.567 ->
42.566. Shot2 upper strand tips east of the lantern one notch
blunter/wider (tip spans ~7 -> ~8.5, flatter end curve, all
four path copies — outline/wedge/prong-shade/scrim — moved
together), both notches between upper strands ~2 deeper
(apexes -163 -> -161), lengthwise fold bands + creases carried
to the strand tips (round 15 band into strand 2, its crease
into strand 3 across only the closed notch apex, round 16 pair
into strands 1/2); darker lower prong + its fold bands, dimmed
east halo + root scrim, upper gradient, 3 strands/prong, wedge,
lantern position, sparkle arch, storm MG luminance held, sails
still brightest grayscale, hull/OIL uncovered; MAD 1v2 held
42.566, no east-soak compensation spent (soaks52 deep0.70
held). Shot3 orb glow core on the inner pad/finger denser one
notch (alpha 0.45 -> 0.55 finger + thumb, inner plane 0.52
held); rim, size, spacing 9.3u, wedge 2.0u, pads 4.0x4.9u,
thumb pad below/separate, orb clear of flame, lantern low west,
face/body uncovered; ledger labels untouched. Shot4 owned
medallion light pool one notch denser (radial alpha 0.20 ->
0.28, r15 held); unowned cells + owned ground held, digit
weight900 34px cap0.78 right-aligned x+53.5, m straight column
x+54.5, medallion centre x+9.7 disc clear of price band x+19.5
+ name band, oil chip 30.5, name 16px, glyph stroke 4.8 scale
1.10, 54 cells no overflow/cut. MAD 42.6-62.0 all pairs >40
(1v2 42.566, target >=42.50 met; 1v3 48.728, 1v4 47.239, 2v3
43.798, 2v4 54.875, 3v4 61.967), sim 257/257, playtest 57/57,
main.ts from / exit 0, shots 223.8-242.3KiB (<=245), full +
768 + thumb25 + grayscale + vendor/upper-tail/orb-hand/
medallion before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 vendor face
still tiny under the awning (warm underside strip + lit
neckerchief V + brass pin read at crop, strip barely
perceptible at full size — by design, no glow); shot2 upper
tips blunter/wider with folds to the tips and deeper notches,
yet at crop zoom the pale strands east of the lantern can still
hint fingers, storm still dark overall by design; shot3 hand
still small at 768 (denser core + rim carry it, size held),
ledger labels readable at 768, not thumb25; shot4 owned
medallions separate a touch better, glyphs still small in cell
(disc-bound). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804, warm
awning underside + brass-pinned lit-edge neckerchief + blunter
fold-banded upper fray with deeper notches + denser orb-pad
cores + denser owned medallion pools; grade A81<A89, paid4/6,
2D painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are the
gains. NOT submitted.

## Round 20 25/12 (this commit)
ART POLISH on candidate fb11574, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 vendor
face value one local notch up under the awning: east cheek
plane 0.44 -> 0.52, lit jaw plane 0.33 -> 0.40, counter bounce
0.15 -> 0.22 with its fainter cheek plane 0.10 -> 0.15, plus a
thin warm rim (0.78 alpha, 0.8s) on the cap's dawn/east edge
and east brim top; west cheek shade, head +6%, teal
neckerchief + brass pin + lit cloth edge, beard notches,
eye/brow and stall size held, no glow, no clown face, fork/
hero/minimap/signpost uncovered; shot1 alone MAD 1v2 42.566
-> 42.567. Shot2 upper strands east of the lantern: dark wet
fold band (0.44 alpha, 3.0 wide) lengthwise along the lower
edge of each of the three upper strands inside the sagging
underside, same wet-hem language as the lower prong round 18,
plus pale fill at the strand tips one step down (prong-shade
gradient tip 0.42 -> 0.52, mid 0.26 -> 0.30, root held);
blunt/wider tips, deep notches, folds to tips, darker lower
prong, dimmed east halo + root scrim, upper gradient, 3
strands/prong, wedge, lantern position, sparkle arch and
storm MG luminance held, sails still brightest grayscale
(sail ~113-120 vs sea ~71, sky ~49), hull/OIL uncovered; MAD
1v2 42.567 -> 42.569, no east-soak compensation spent
(soaks52 deep0.70 held). Shot3 forearm + orb hand mass ~+6%
about the wrist: forearm strokes 20.5/15.7 -> 21.7/16.6u,
cuff 10.8x8.1 -> 11.4x8.6u, palm 15.7x9.1 -> 16.6x9.6u, heel
8.1x5.6 -> 8.6x5.9u, finger cores 5.8/4.0 -> 6.1/4.2, pads
4.0x4.9 -> 4.3x5.2u (thumb 4.0x5.0 -> 4.3x5.3u, cores
5.2/3.6 -> 5.5/3.8), inner glow/core/rim widths scaled with
them; pad centres, spacing 9.3u, wedge 2.0u, thumb pad below/
separate, core glow 0.55 + rim, orb clear of brazier flame,
lantern low west held, face/body uncovered; ledger labels
untouched. Shot4 glyph stroke 4.8 -> 5.2 at scale 1.10 held,
extent still inside disc r23, clear of price band x+19.5 +
name band; owned medallion pool 0.28, owned/unowned grounds
held, digit weight900 34px cap0.78 right-aligned x+53.5, m
straight column x+54.5, medallion centre x+9.7, oil chip
30.5, name 16px, 54 cells no overflow/cut. MAD 42.6-62.0 all
pairs >40 (1v2 42.569, target >=42.50 met; 1v3 48.728, 1v4
47.243, 2v3 43.798, 2v4 54.884, 3v4 61.976), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots 223.8-242.4KiB
(<=245), full + 768 + thumb25 + grayscale + vendor/upper-
tail/orb-hand/glyph before-after crops checked, overlap/
crop/number drift 0. Remaining faults (parent eye): shot1
vendor face still tiny under the awning (brighter cheek/jaw/
bounce + cap rim read at tight crop only, barely at full size
— by design, no glow, cap top mostly behind the awning
edge); shot2 upper tips darker with wet lower-edge bands,
yet at crop zoom the pale strands east of the lantern can
still hint fingers/wing, storm still dark overall by design;
shot3 hand bigger one notch but still small at 768 (pads
slightly merge, rim + core carry it), ledger labels readable
at 768, not thumb25; shot4 glyphs bolder in disc, still small
in cell (disc-bound). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804,
brighter bounced vendor face + dawn cap rim + wet-banded
darker upper fray + bigger orb hand + bolder codex glyphs;
grade A81<A89, paid4/6, 2D painterly vs his 3D foreground —
still NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 21 25/12 (this commit)
ART POLISH on candidate 4395654, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 whole
vendor figure steps down/forward 4.5s toward the counter
(~5.9px at s=1.32, arm hand compensated back up inside the
group so it still rests on the board) so cap dome + head clear
the awning front edge/shade band instead of the cap top hiding
behind it, counter board covering the lower body naturally;
stall/awning size, head +6%, east cheek 0.52/jaw 0.40/bounce
0.22/cap dawn rim, teal neckerchief + brass pin, beard
notches, eye/brow held, no glow, no clown face, fork/hero/
minimap/signpost uncovered; shot1 alone MAD 1v2 42.569 ->
42.571. Shot2 upper strands east of the lantern: slate root
membrane (0.42) webs the three strand roots into one torn-
cloth mass, west edge dipping to both notch apexes, creases
fanning root -> strand, plus a deep wedge shadow (0.58) in
each notch gap widening from apex toward the tips so the
separations read as torn depth, not gaps between fingers;
blunt/wide tips, deep notches, folds to tips, wet lower-edge
bands drawn over the membrane, darker lower prong, halo/
scrim, upper gradient, wedge, lantern position, sparkle arch
and storm MG luminance held, sails still brightest grayscale,
hull/OIL uncovered; MAD 1v2 held 42.571, no east-soak
compensation spent (soaks52 deep0.70 held). Shot3 finger
spacing 9.3u -> 9.9u symmetric about the pad-row centre (west
pad centre -13.8 -> -14.7u, east 14.1 -> 15.0u, west pad
19.7u from orb centre r20 so pads stay on the glass) and
light wedges 2.0u -> 2.3u; pad 4.3x5.2u, thumb pad below/
separate, core 0.55 + rim, hand mass round 20, orb clear of
brazier flame after the spread, lantern low west held, face/
body uncovered; ledger labels untouched. Shot4 medallion
scale 0.40 -> 0.43 with centre x+9.7 -> x+9.4 (disc
x-0.49..19.29 clear of price band x+19.5, y+38.1..57.9 clear
of name band ending y+34; pool/shadow centres follow), glyph
stroke 5.2/scale 1.10 grows with the disc; owned pool 0.28,
owned/unowned grounds held, digit weight900 34px cap0.78
right-aligned x+53.5, m straight column x+54.5, oil chip
30.5, name 16px, 54 cells no overflow/cut. MAD 42.6-62.0 all
pairs >40 (1v2 42.571, target >=42.50 met; 1v3 48.727, 1v4
47.232, 2v3 43.800, 2v4 54.892, 3v4 61.996), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots 223.8-242.6KiB
(<=245), full + 768 + thumb25 + grayscale + vendor/upper-
tail/orb-hand/medallion before-after crops checked, overlap/
crop/number drift 0. Remaining faults (parent eye): shot1
vendor head + cap now whole below the awning edge but the
face is still tiny at full size (crop-readable only, by
design, no glow); shot2 notch wedges + root membrane darken
the separations, yet the pale strand tips east of the lantern
can still hint fingers at extreme crop, storm dark by design;
shot3 pads separate by wider light slits at 768, hand still
small, ledger labels readable at 768 not thumb25; shot4
medallion/glyph one notch bigger, disc bleeds ~0.5px past the
cell's left edge into the gutter (touches nothing, reads as a
badge), glyph still small in cell. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, vendor head clear of the awning + webbed
notch-shadowed upper fray + wider-spaced orb pads + bigger
codex medallions; grade A81<A89, paid4/6, 2D painterly vs his
3D foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains. NOT
submitted.

## Round 22 25/12 (this commit)
ART POLISH on candidate d039b06, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1
mid-south causeway around the hero: thin dawn/moon reflection
glints (19 broken horizontal dashes in 7 puddle clusters, warm
0.50/teal 0.46 + fainter second line) are the main lever, with
only 7 sparse dark wet cracks (0.38) between them, all inside
the road clip clear of hero stance/fork tag 1/minimap/signpost/
vendor/temple, no artificial glow, no east brightening; shot1
alone MAD 1v2 42.571 -> 42.692. Shot2 upper strands east of
the lantern: wet tip caps on the last ~15% of each of the 3
strands (gradient 0.22 -> 0.72 darkening to the tip, ragged
uneven inner edge per strand, strand 3 compressed gradient)
plus east tip fill one more step down (prong-shade tip
0.52 -> 0.60, mid 0.30 -> 0.34, root held); root membrane,
notch wedge shadow 0.58, blunt/notch/folds/wet lower-edge
bands, darker lower prong, halo/scrim, lantern, sails
brightest grayscale, hull/OIL, sparkle arch and storm MG
held; MAD 1v2 42.692 -> 42.693, no east-soak compensation
spent (soaks52 deep0.70 held). Shot3 altar orb r19 -> 21.3
(+12%) with denser core (alpha 0.55+0.30p -> 0.72+0.24p, hot
NW core) and stronger rim (lit top arc 0.80, dark lower arc
0.58 against the light column); light rays, altar slab,
basin, braziers (orb bottom ~461 clear of basin mouth 486 and
flames), captain/orb hand, lantern and both ledgers held, no
ledger/panel text covered. Shot4 medallion centre x+9.4 ->
x+9.75, scale 0.43 -> 0.422, disc whole inside the cell
x+0.04..19.46 clear of price band x+19.5 and name band
(y+38.3..57.7), pool/shadow centres follow, glyph stroke
5.2/scale 1.10 held; digit weight900 34px cap0.78 right
x+53.5, m x+54.5, oil chip 30.5, name 16px, 54 cells no
overflow/cut. MAD 42.7-62.0 all pairs >40 (1v2 42.693,
target >=42.50 met; 1v3 48.734, 1v4 47.315, 2v3 43.799,
2v4 54.901, 3v4 61.998), sim 257/257, playtest 57/57,
main.ts from / exit 0, shots 225.0-242.5KiB (<=245), full +
768 + thumb25 + grayscale + causeway/upper-tail/orb-altar/
medallion before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 glints break
the pale slab but read slightly regular at tight crop (broken
dashes, puddle language, no glow); shot2 capped tips are
darker/soaked yet the 3 strands east of the lantern can still
hint fingers at extreme crop under the halo wash, storm dark
by design; shot3 orb bigger/denser but still small against
the arch, hand orb + ledger labels readable at 768 not
thumb25; shot4 disc now inside the cell, glyph still small in
cell (disc-bound). Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231, sighted
148/163, named 163>144, quests 97/248, routes 1296>804,
wet-glinted causeway + soaked capped upper fray + bigger
altar orb + gutter-clear medallions; grade A81<A89, paid4/6,
2D painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are
the gains. NOT submitted.

## Round 23 25/12 (this commit)
ART POLISH on candidate 518df7e, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 hero
back: thin bright dawn core on the NW crown arc, west flap
edge and west half of the flap hem, west/north yoke rim and
west sleeve top edge (stride swing kept), centre back seam
re-inked below the scarf with pale stitch dashes, belt lit
top edge + quiet stitch row + keeper loops, coat vent stitch
edges to the hem notch; hero size 120px = 15% frame held,
lantern, causeway glints, vendor, temple, fork tag and
minimap uncovered; shot1 alone MAD 1v2 42.693 -> 42.714.
Shot2 player-sail patch: square brown rect replaced by a
hand-cut irregular polygon (uneven edges, SE cast shadow),
tan canvas gradient one step closer to the cream sail
(160,126,88 -> 198,164,116, still well under the Warden
sail's moonlit value), spaced cross-stitches worked round
the whole edge and the sail fold planes (shadow + light +
crease) carried through the patch; captain, lantern,
hull/OIL, banked +352, Warden, upper fray, halo/scrim,
sparkle arch and storm MG held, sails still brightest
grayscale; MAD 1v2 42.714 -> 42.711 after the patch, final
42.715, no east-soak compensation spent (soaks52 deep0.70
held). Shot3 foreground floor: thin warm candle/brazier
reflection glints broken across the south steps and floor
(dashes widening/drifting outward toward camera, alpha
0.42 -> 0.21, plus 5 sparse centre-floor glints) and 10
offering petals + 6 gold coins at the runner's foot, all
y>=656 clear of captain, runner cloth, brazier bowls/legs,
both ledgers, panels, text and bottom banner; orb altar
r21.3, orb hand and lantern held. Shot4 glyph scale
1.10 -> 1.12 at stroke 5.2 (1.16 measured too far: max
glyph extent ~20.5x1.16=23.8 would touch/cross disc rim
r23 and the fish tail would land x+19.54 on the price band
x+19.5; at 1.12 extent 22.96 stays inside the rim, fish
tail x+19.20 clears the band, disc x+0.04..19.46 centre
x+9.75 scale0.422 and name band clear); digit weight900
34px cap0.78 right x+53.5, m x+54.5, oil chip 30.5, name
16px, 54 cells no overflow/cut. MAD exact RGB 64x36
BICUBIC 42.7-62.0 all pairs >40 (1v2 42.715, target
>=42.50 met; 1v3 48.715, 1v4 47.317, 2v3 43.819, 2v4
54.914, 3v4 61.974), sim 257/257, playtest 57/57, main.ts
from / exit 0, shots 225.1-242.5KiB (<=245), full + 768 +
thumb25 + grayscale + hero/patch/floor/codex before-after
crops checked, overlap/crop/number drift 0. Remaining
faults (parent eye): shot1 hero back detail reads at crop,
belt stitch still slightly busy at 3x crop (quiet at full/
thumb25), seam mostly under the scarf by design; shot2
patch now reads hand-stitched cloth with folds through it,
stitches still a touch regular at extreme crop; shot3
glints thin/sparse by design (petals/coins carry the floor
at 768, glints crop-level), ledger labels readable at 768
not thumb25; shot4 glyph only one small notch bigger
(1.12, rim-bound — 1.16 does not fit), still small in cell.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, rim-lit hero back +
hand-stitched sail patch + candle-glinted offering floor +
rim-clear bigger glyphs; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are
the gains. NOT submitted.

## Round 24 25/12 (this commit)
ART POLISH on candidate 75b2c73, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot2
player-sail patch: the round-23 near-square patch still read
as a stitched rosette mid-sail, so it is now a tall repair
strip along the vertical fold (~23 wide x ~44 tall, long
edges bulging unevenly east-low/west-mid so it never reads as
a hanging tag), canvas one more step toward the cream sail
(176,144,104 -> 210,182,138, still well under the Warden
sail's moonlit value, sails brightest grayscale), sparse
cross-stitches on the top hem (3, uneven) and bottom hem (2)
ONLY — stitch ring gone, long edges bare — and the fold
crease (dark plane + lit plane + crease line) running the
full height through the patch; captain, lantern, hull/OIL,
banked +352, Warden, upper fray, halo/scrim, sparkle arch
and storm MG held; shot2 alone MAD 1v2 42.715 -> 42.725, no
east-soak compensation spent (soaks52 deep0.70 held). Shot1
Bell Temple chamber: warm dawn gradient raked down the inner
arch face (0.30 at the crown dying to 0.02 at the sill, east
wall catching more, clipped inside the opening — no glow
spills), warm glint along the bell's sound-bow rim with the
hottest catch east, faint shoulder kiss under the moon rim,
and the clapper now a bronze ball on the rope end with a
dawn glint on its east face; tower/temple silhouette focal,
banner/fork/vendor/hero/minimap uncovered; shot1 MAD 1v2
42.725 -> 42.745. Shot3 offering floor: petals no longer ring
the runner foot in an even polka-dot arc — 5 cluster at the
west brazier feet, 4 sparser at the east, 3 lone strays
drifted south-east, every petal a different size (0.65-1.35)
and rotation; coins stack beside the runner (west pile 3
high, east pair, one stray by the west cluster) with glints;
all centres y>=664 clear of captain, runner cloth, brazier
bowls/legs/pads, both ledgers, panels, text and bottom
banner; orb r21.3, orb hand and lantern held. Shot4 YOU
label: thin dark halo plate 3.5px proud of the label, plate
near-opaque (0.97), label shifted 6px west off the lit route
so no route line ghosts through the text at full size or
768; gate 2s and DAWN SPIRE pills, sighted148/163 and every
number stand, codex untouched (glyph scale1.12, digit34px,
m x+54.5, oil30.5, name16px, 54 cells). MAD exact RGB 64x36
BICUBIC 42.7-62.0 all pairs >40 (1v2 42.745, target >=42.50
met; 1v3 48.673, 1v4 47.290, 2v3 43.799, 2v4 54.885, 3v4
61.978), sim 257/257, playtest 57/57, main.ts from / exit 0,
shots 225.3-242.6KiB (<=245), full + 768 + thumb25 +
grayscale + patch/bell/petal/YOU before-after crops checked,
overlap/crop/number drift 0. Remaining faults (parent eye):
shot2 patch now reads a tall hand-stitched repair, still a
touch tag-like at extreme crop (hem stitches + straightish
long edges, bulges help); shot1 bell reads (rim glint +
clapper + warm arch) but stays dark by design, clapper ball
overlaps the slit window and can hint a window light at
thumb25; shot3 petal clusters read at 768, individual petals
still small at thumb25, west cluster partly in brazier
firelight pool; shot4 YOU clean off the route, halo plate
slightly heavier than neighbouring labels by design.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, tall fold-stitched sail
repair + dawn-glinted bell chamber + brazier-foot offering
clusters + route-clear YOU plate; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy are
the gains. NOT submitted.

## Round 25 25/12 (this commit)
ART POLISH on candidate 6ebf3f6, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 moon:
the flat spotted disc is now painterly at the same place/size
(x921.6 y52 r25, clear of LOW TIDE panel and banner) — soft
western terminator gradient (dim sage west limb #b3bfb0 ->
bright east #fffbe9, shade overlay 0.38 melting to 0 by
mx+0.55mr), 7 craters as faint radial shading (centre alpha
0.30 fading out, lit east rim whisper 0.16, no hard cartoon
spots), thin halo melting into the dawn sky (radius 86 -> 64,
alpha 0.55 -> 0.42 with a mid stop), bright east limb stroke
only; storm moon keeps dimmer values under its cloud shreds;
shot1 alone MAD 1v2 42.745 -> 42.649. Shot2 Warden face: the
white oval mask is gone — feathered deep hood-interior shadow
(two passes 0.34/0.62) fills the opening, the face crescent
sinks a full value range (238,231,250@0.96 -> 126,136,162@0.66
melting to 44,50,72@0), brow shelf deeper, socket hollow
behind ONE cold bright eye slit (205,238,255, halo 0.28),
mouth barely-there, cheek sunk; east hood rim thinned to a
cold hairline (3.2 violet -> 1.7 pale), west rim against the
sail held; Warden size/place, lantern hand, captain, hull/OIL,
banked +352 and storm MG held, sails brightest grayscale
(sail gray max 211 vs face region 165); shot2 MAD 1v2
42.649 -> 42.629, no east-soak compensation spent (soaks52
deep0.70 held). Shot3 captain coat front: two long vertical
fold planes flank the button row (lantern-lit west plane peak
alpha 0.40, deep shade east plane 0.52, crease valleys 0.66
either side of the buttons, lit ridge west), belt shadow cast
on the skirt below the belt (0.52 -> 0 over 17u), dark wet
hem band (0 -> 0.62 at the edge) with a pale catch-light down
the west hem edge plus a thinner inner glint; clipped to the
coat silhouette with the body's own hem-scallop formula and
drawn before waistcoat/belt/lapels/arms, so size, pose, orb
hand, lantern, face, ledger, panels, runner and braziers are
untouched. Shot4 compass rose ~+35%: ring r31 -> 42, cardinal
points 30 -> 40, intercardinal 17 -> 23, points widened
(0.10 -> 0.15 rad) with shaded halves, 16 tick marks round
the ring (long gold cardinal, short intercardinal/minor),
inner ring, centre stud, N 15 -> 20px with dark halo over the
isle, faint dark disc under the rose; centre eased 6px west /
2px north, ring x474..558 y538..622 inside the south-east
chart, clear of banked poster, every route, label, SOUL ROCK,
YOU and codex; codex untouched (glyph scale1.12, digit34px,
m x+54.5, oil30.5, name16px, 54 cells), no number moves.
MAD exact RGB 64x36 BICUBIC 42.6-61.9 all pairs >40 (1v2
42.630, target >=42.50 met; 1v3 48.568, 1v4 47.204, 2v3
43.843, 2v4 54.875, 3v4 61.945), sim 257/257, playtest
57/57, main.ts from / exit 0, shots 225.2-242.7KiB (<=245),
full + 768 + thumb25 + grayscale + moon/warden/coat/compass
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 moon west limb reads a
touch grey-blue against the warm sky and crater mottling is
near-invisible at 768/thumb25 (faint by design); shot2 face
now very dark — eye slit is the only feature, hood-interior
shadow still hints an oval edge at extreme crop, west hood
rim thick lavender against the east hairline; shot3 coat
fold planes read at crop but stay subtle at full/768, west
hem glint partly behind the lantern arm, coat still slab-like
at thumb25; shot4 compass north/west points cross the isle
chain (dark disc carries them), N sits over isle green with
halo, ticks vanish at thumb25.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, painterly terminator moon +
shadow-sunk Warden eye slit + fold-modelled captain coat +
ticked compass rose; grade A81<A89, paid4/6, 2D painterly vs
his 3D foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 26 25/12 (this commit)
ART POLISH on candidate aa569c0, numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade A81,
fork -15/-23/-42; cross-shot drift 0). Anchor quoted in tool
result before first write; all file writes via write/edit tool;
NOT submitted (hidden to final-lock 06:00 27/12). Shot1 stall
awning (staged stall only, fold flag; other stalls keep flat
stripes): candy green-white stripes become folded cloth —
muted tones (teal #3e6a72 -> #4d6f6a, cream #e8dcc0 ->
#d9cdb2), every stripe split down its slant into a lit plane
(0-40%), a turning mid plane (40-76%) and a dark fold valley
(76-100%), a ridge catch-light where the cloth turns, a dawn
rake over the whole cloth (lit crown, shaded front edge) and
scallop shadow lobes under the front edge inside the old
shade band; awning size/place, vendor, goods and the 2 -23
tag stand; shot1 alone MAD 1v2 42.630 -> 42.620. Shot2 west
pier walkers (SHOT 2, x<300 only): coat fold planes clipped
to the cloak silhouette (west shade plane, lantern-warm
centre-to-east plane, two crease valleys, lit ridge between),
a second warm inner east rim over shoulder and coat edge,
dark separation halo behind the hood, hood fold planes
(west shade, warm east plane) with a warm east hood rim, and
a modelled face (west shade, warm east cheek) still dimmer
than the sails; size, lanterns, banked +352 sign and pier
uncovered, captain/sails still own the light; MAD 1v2 held
42.620, no east-soak compensation spent (soaks52 deep0.70
held). Shot3 west lancet: dawn rakes the glazing diagonally
over the painted headland/sea — bright north-west
(rgba 255,242,204,0.34) sinking to south-east shade
(64,24,18,0.38), so every pane carries the gradient; diamond
lead came is hand-made now, width 0.9-2.0 and alpha
0.24-0.54 varying lead to lead with a lit arris on the
heavier leads; tapering shadow under the sill/corbels down
the wall, behind captain and brazier; frame, size, mullions,
left panel, captain and braziers untouched. Shot4 codex
owned mark: the small pale check becomes a gold badge —
disc r10 at the name band's east end (centre x+cw-13, y+17,
radial gold #ffeeb4 -> #f2c14e -> #b97e1e, dark rim, NW
catch-light, drop shadow) with a bold dark check (3.4px
stroke) that reads at thumb25; clear of every name (ends
<x+83, badge starts x+87), price band, glyph scale1.12,
digit34px, m x+54.5, oil30.5, name16px and all 54 cells.
MAD exact RGB 64x36 BICUBIC 42.6-61.9 all pairs >40 (1v2
42.620, target >=42.50 met; 1v3 48.475, 1v4 47.306, 2v3
43.828, 2v4 54.981, 3v4 61.940), sim 257/257, playtest
57/57, main.ts from / exit 0, shots 225.4-244.4KiB (<=245),
full + 768 + thumb25 + grayscale + awning/walker/window/
badge before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 cream-stripe
fold valleys read a touch like brown streaks at extreme
crop and the scallop shadow is subtle at full/thumb25;
shot2 walkers stay small by design — fold creases read at
crop/768 but thumb25 is mostly lantern + silhouette, faces
still pale discs at crop; shot3 diagonal pane gradient is
subtle and lattice variation vanishes at thumb25, lower
panes stay warm from the sun glow; shot4 gold badges are
now the strongest small marks in the grid and compete a
little with price digits at thumb25, though every check,
name and price stays readable and uncut.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named 163>144,
quests 97/248, routes 1296>804, fold-cloth stall awning +
fold-modelled pier walkers + dawn-raked leaded lancet +
gold owned badges; grade A81<A89, paid4/6, 2D painterly vs
his 3D foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 27 25/12 (this commit)
RIVAL WARDEN STEALS IN-SCENE + world light, on candidate
244d4c6, numbers frozen absolute (paid4/6 night3, codex18/54,
banked +430 with shot2 +352, sighted148/163, quests97/248,
posts21/46, sites9/24, soundings20/62, confluences1/6,
ledger -620/+6, grade A81, fork -15/-23/-42; drift 0).
Anchor quoted in tool result before first write; NOT submitted.
Shot2 WARDEN DRAIN seen in the scene: the faint dashed arc
becomes a sagging stream of 26 violet oil motes from the
captain's lantern (west, r2.0, faint) sucked east into the
Warden's ghost lantern (r6.0, hot core, satellite droplets
torn off past t0.55), over a broken ribbon widening east;
dark violet seat under each mote so the west half reads on
cream sail; three broken suction arcs (r27/41/57) + inward
pull ticks round the Warden lamp, glass uncovered. Stream
sags under the OIL 7m plate, clear of captain, hulls, banked
+352 sign and the drain banner; sails stay brightest
grayscale (brig sail max 194 > mote band 190 > Warden face
161); shot2 alone MAD 1v2 42.620 -> 42.599. Shot1 hero dawn
shadow: short WSW cast becomes a long soft cast thrown
west-northwest (tip x-168,y-74, three feathered layers
alpha 0.065/0.10/0.145, head blob at the tip, alpha dying
outward) hugging the wet slabs, plus the lantern reflection
drawn out in six broken warm bands over a pale wet patch
south-east of the boots; hero size 120px/15% held, fork tag
1 -15 and bottom panel clear. Shot3 altar runner: flat mint
arc glyphs become shaded gold crescents (evenodd crescent,
gradient #fff3c4 -> #eebd63 -> #7c4e14, lit upper rim, shade
line under the belly; carved face glyphs get the same
shade/rim), a worn pale sheen runs down the runner centre
(clipped twin ellipses), and the cloth casts a soft shadow
off its foot (y642-676) and side edges onto the plinth
steps; ledger, panels, captain, braziers and orb untouched.
Shot4 next leg YOU -> DAWN SPIRE outranks old lit roads:
dark seat + fat bright-gold dashes (4.8px), filled arrowhead
on the curve tangent redrawn over the ghost's west edge
(offset NW, YOU label still on top), gate-countdown arc
r26 round the destination (sweep closes as the gate nears;
gate 2s = near-full ring, bead at the arc head), all under
temple glyphs/labels so YOU, gate 2s, DAWN SPIRE, SOUL ROCK,
compass and codex (badge, glyph1.12, digit34, m x+54.5,
oil30.5, name16px, 54 cells) stay whole. MAD repayment:
hero shadow + west motes spent 1v2 to 42.398, east soaks
repay (52 held, deep 0.70->0.88, mid 0.60->0.72, pale sheen
0.24->0.15) to 42.530. MAD exact RGB 64x36 BICUBIC all
pairs >40 (1v2 42.530 target >=42.50 met; 1v3 48.345, 1v4
47.335, 2v3 43.912, 2v4 54.950, 3v4 61.952), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots 225.1-244.6KiB
(<=245), full + 768 + thumb25 + grayscale + drain/shadow/
runner/route before-after crops checked, overlap/crop/
number drift 0. Remaining faults (parent eye): shot2 west
motes still small over the cream sail and the suction arcs
are faint at thumb25 (east half + lamp rings carry it);
shot1 NW shadow is soft against the slab stripes and reads
best at full/768, faint at thumb25; shot3 crescents read a
touch ring-like at full size and the centre sheen is subtle
under the basin glow; shot4 the YOU->DAWN leg is only ~34px
so dash/arc sit mostly under pills and ghost — arrow + east
arc crescent show, thumb25 barely. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, rival drain now visible in-scene +
dawn-cast hero + shaded runner crescents + next-leg route
emphasis; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 28 25/12 (this commit)
FOUR FLAT SURFACES MODELLED, on candidate b0579c9, numbers
frozen absolute (paid4/6 night3, codex18/54, banked +430 with
shot2 +352, sighted148/163, quests97/248, posts21/46,
sites9/24, soundings20/62, confluences1/6, ledger -620/+6,
grade A81, fork -15/-23/-42; drift 0). Anchor quoted in tool
result before first write; counted file edited only with the
write/edit tools; NOT submitted.
Shot1 BELL TEMPLE tower stops being one grey slab: west plane
catches dawn (warm gradient brightest at the west arris),
east plane sinks into shade deepening to its arris, crisp
lit/shade centre arris between them, all inside the body clip
before chamber/bell/gate so bell, diamond door, OIL label and
fork tags stay whole. Ashlar seams follow their plane (west
warm grooves with lit lower lip, east seams darker). Both
buttresses take their plane's value (west dawn-lit stone with
warm setback lips, east sunk shade) and cast three feathered
shadow layers outward onto the courtyard apron, roots buried
under the tower. Roof tile courses get a dawn rake: warm lip
along each course's east run, hottest at the eaves corner,
dying up the pitch. Shot2 hulls stop being flat brown bands:
captain hull lit strakes up top (plank bands with lit face +
dark seam, each darker toward the waterline) sinking to a
dark belly, broken cream foam teeth with real gaps at the
waterline, warm lantern reflection in broken tapering bands
on the water under the hull; Warden hull one full step darker
at every strake, foam/bow-wave turned pale violet, violet
reflection column under the ghost lamp at the stern. All
reflection/foam drawn before figures/signs/motes, so drain
motes, OIL 7m, banked +352, captain and Warden stay whole;
sails remain the brightest grayscale mass. Shot3 four PAID
plaques become parchment: gradient lit top-left sinking dark
bottom-right with a soft sheen, bright bevel lip on the top
(and west) edge, shade line under the foot, two-layer cast
shadow down the wall, and a small irregular wax seal (deep
red, lit NW crescent, tide-wave pressed in) stamped beside
the check, clear of name/epitaph and the tide glyph; three
region plaques, ledger, right panel, captain and altar
untouched. Shot4 parchment gets a smooth elliptical vignette
darkening all four corners (no fibre noise, JPEG-lean) under
chart/codex/title, and the COUNTED banner sits on the sheet:
soft cast shadow offset down-right, bevel gradient over the
panel face with a bright top lip, painted before every strip
line so words/numbers keep exact positions; codex badge,
glyph1.12, digit34, m x+54.5, oil30.5, name16px, 54 cells,
chart/compass/route untouched. No east-soak compensation
needed: dark east tower plane repaid the brighter shot2 hulls
(soaks 52, deep0.88/mid0.72/pale0.15 held). MAD exact RGB
64x36 BICUBIC all pairs >40 (1v2 42.530 -> 42.799 target
>=42.50 met; 1v3 48.194, 1v4 44.959, 2v3 44.137, 2v4 52.449,
3v4 59.186), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 225.4/227.3/226.7/244.9KiB (<=245), full + 768
+ thumb25 + grayscale + tower/hulls/cards/banner before-after
crops checked, overlap/crop/number drift 0. Remaining faults
(parent eye): shot1 buttress courtyard shadows are faint
where the causeway paving overdraws them and the plane split
reads best at full/768, soft at thumb25; shot2 captain
reflection is partly eaten by the pier/banked sign and the
Warden violet column mixes with the existing white water
lines; shot3 wax seals read as small red dots at thumb25
(clear at full/768); shot4 vignette + banner shadow spent
1v4/3v4 margin (44.959/59.186, still >40) and shot4 JPEG
244.9KiB sits close under the 245 cap. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, tower/hulls/plaques/parchment now modelled
surfaces; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 29 25/12 (this commit)
MAD MARGIN BOUGHT BACK + THREE FLAT FIELDS MODELLED, on
candidate 97491d8, numbers frozen absolute (paid4/6 night3,
codex18/54, banked +430 with shot2 +352, sighted148/163,
quests97/248, posts21/46, sites9/24, soundings20/62,
confluences1/6, ledger -620/+6, grade A81, fork -15/-23/-42;
drift 0). Anchor quoted in tool result before first write;
counted file edited only with the write/edit tools; NOT
submitted.
Shot4 parchment reclaims the margin round 28's vignette
spent: corner falloff halved (0.42 -> 0.21, mid 0.10 ->
0.05), a smooth warm radial glow brightens the sheet's heart
instead, sand tooth eased 0.16 -> 0.12 so the sheet reads
smooth and JPEG-lean, and the COUNTED banner's top bevel
catches more light (0.22 -> 0.40, lip 0.80/2.2 -> 0.96/2.8)
with every word/number unmoved; codex badge, glyph1.12,
digit34, m x+54.5, oil30.5, name16px, 54 cells,
chart/compass/route untouched. Measured right after this
fix alone: 1v4 44.959 -> 47.081, 2v4 52.449 -> 55.444, 3v4
59.186 -> 62.121, shot4 JPEG 244.9 -> 244.5KiB. Shot1 dawn
sky stops being a flat band: three thin strata lengths
(y64/92/122, cool slate bodies, dawn caught on the lower
edge with a hot thread under each) stretch over the hills
with real gaps, painted before the moon and under
panels/tower; a far haze sheet settles between the two hill
ranges and a thin warm rim grazes the near ridge's east run
only, west crest left in cool shade (lowMoon state only, so
the storm shot is untouched by this pass). Shot2 storm sky
gets weather: two rolling cloud layers scalloped across the
top (far layer higher/darker, near layer bellied), a thin
cold-lit thread under each belly hottest toward the
lightning quarter, a pale cold streak of sky under the far
cloud foot east-weighted, and midground rain thickening
toward the Warden's east — all in the sky pass behind
sails/Warden/motes/HUD, lightning struck later over the
cloud; sails remain the brightest grayscale mass. Shot3
foreground floor modelled at floor level: warm candle pools
spreading south from both brazier feet, ten sheen streaks
raking in perspective toward the altar axis, and the
captain's long soft shadow thrown south-east in three
feathered layers with head blob and boot contact shade;
altar, runner, braziers, captain, plaques, ledger and
bottom banner all draw over it. MAD exact RGB 64x36 BICUBIC
all pairs >42 (1v2 42.799 -> 42.712, floor >=42.60 held;
1v3 48.040, 1v4 47.029, 2v3 44.080, 2v4 55.511, 3v4
61.909), sim 257/257, playtest 57/57, main.ts from / exit
0, shots 227.0/227.8/228.2/244.5KiB (<=245), full + 768 +
thumb25 + grayscale + strata/cloud/floor/banner before-after
crops checked, overlap/crop/number drift 0. Remaining
faults (parent eye): shot1 strata and east rim read at
full/768 but go faint at thumb25, and the warm lower edge
sits close in value to the cream sky behind it; shot2 the
far cloud layer still merges into the top navy (the bellied
near layer + cold threads carry the read) and the MG rain
lives only in the sky band behind the brig; shot3 sheen
streaks lean a touch ray-like in the foreground and the
captain shadow's head blob lands under the bottom banner,
so the visible cast ends at the banner's top edge; shot4
JPEG 244.5KiB still sits close under the 245 cap and the
1v2 buffer is thin (42.712 vs 42.60 floor). Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks):
banked 430>231, sighted 148/163, named 163>144, quests
97/248, routes 1296>804, parchment margin reclaimed and
sky/storm/floor no longer flat fields; grade A81<A89,
paid4/6, 2D painterly vs his 3D foreground — still
NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 30 25/12 (this commit)
FOUR FLAT FIELDS MODELLED, on candidate 73c362a, numbers
frozen absolute (paid4/6 night3, codex18/54, banked +430
with shot2 +352, sighted148/163, quests97/248, posts21/46,
sites9/24, soundings20/62, confluences1/6, ledger -620/+6,
grade A81, fork -15/-23/-42; drift 0). Anchor quoted in
tool result before first write; counted file edited only
with the write/edit tools; NOT submitted.
Shot1 foreground reeds get three true depth values: far
layer pale and hazed (east far/mid paler still, dawn side),
mid layer deep teal-green, near layer near-black, wider and
denser west, the darkest mass in frame; warm dawn rim on
the east edge strengthens and widens with nearness (west
near rim 0.26 -> 0.72, east near 0.80), cattails modelled
with west shade crescent, east dawn highlight and pale
fluff tip, near clumps throw two soft root-shadow pools
west and the corner shade pooling deepens (west 0.85/198px,
gaps still carved); fork panel, hero, minimap and fork tags
untouched (HUD draws after). Shot2 west pier (paid road,
storm shot only) drops exactly one value step and cools to
storm grey (202,190,156 -> 184,180,152; centre 238,230,200
-> 218,216,190 — a deeper first cut spent MAD 1v2 to
42.405, below the 42.60 floor, and was walked back; seams
and shade carry the modelling, not a darker deck): six
longitudinal plank seams fan with the perspective, each
with a lit lip, broken wet-sheen glints run along the deck
(segment middles only, never a wire through a post), shade
rolls over both edges, a dark water streak sits under each
edge, and every pier lamp post throws a tapered shadow east
across the deck; captain, hull, banked sign and walkers
draw after and keep their values, sails still the brightest
grayscale mass. Shot3 arch sky is a deep dawn gradient, not
an orange band: violet zenith through plum and ember to a
yellow horizon (first cut too dark, 2v3 42.318; stops lifted
to 92,38,78 / 156,60,74 / 230,110,48, 2v3 back to 43.074),
sun disc low east of the altar axis (ax+84, y474, gold limb
ring, soft glow, drawn after ridge+sea so haze cannot wash
it, still under steps/headland/mullion/altar — the orb on
axis stands clear), rays and reflection column moved to the
east sun, thin far-island silhouettes on the horizon west
and east with a gap at the sun, and 42 broken horizontal
sea-sparkle glints under the horizon biased to the strip
above the altar table, brighter toward the sun column;
captain, altar, ledger and panels untouched. Shot4 chart
sea has depth: five-stop radial gradient from shallow
bright heart (37a5b4) to deep dark chart edge (0a3a52),
smooth shallow-shelf glows round five island clusters, a
deep-water edge vignette, and six faint curved current
arrows printed on the sea along the main sailing lines,
all under isles, gold routes, labels, PAID, YOU and compass;
codex badge, glyph1.12, digit34, m x+54.5, oil30.5,
name16px, 54 cells untouched; smooth gradients only, shot4
JPEG 244.5 -> 244.4KiB. MAD exact RGB 64x36 BICUBIC all
pairs >42 (1v2 42.712 -> 42.622, floor >=42.60 held with a
thin 0.022 buffer; 1v3 47.585, 1v4 47.962 >=46.5, 2v3
43.074 >42.5, 2v4 56.172, 3v4 62.006), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots
228.3/228.7/228.1/244.4KiB (<=245), full + 768 + thumb25 +
grayscale + FG/pier/arch/chart before-after crops checked,
overlap/crop/number drift 0. Remaining faults (parent
eye): shot1 far pale tips and cattail highlights read at
full/768 but go quiet at thumb25, and the west near wall is
dense enough that the bright pool slots carry more of the
depth read than the blade values; shot2 pier is still the
palest south-west mass (one step is all the MAD floor
allows) and the lamp glow pool still flattens into a pale
horizontal streak at the lower post (pre-existing); shot3
far-island slivers and sea sparkle are faint behind the
altar table at thumb25, the sun reads as a half-disc cut by
the mullion; shot4 current arrows are chart ink at full/768
and nearly invisible at thumb25, JPEG 244.4KiB still close
under the cap, 1v2 buffer thin. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, FG/pier/arch-sky/chart-sea no longer flat
fields; grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 31 25/12 (this commit)
MAD BUFFER BOUGHT BACK + LAST FLAT FIELDS MODELLED, on
candidate 42b0526 (round 30), numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2 +352,
sighted148/163, quests97/248, posts21/46, sites9/24,
soundings20/62, confluences1/6, ledger -620/+6, grade
A81, fork -15/-23/-42; drift 0). Anchor quoted in tool
result before first write; counted file edited only with
the write/edit tools; NOT submitted.
Shot1 east soak one notch deeper (52 soaks held, deep
0.88->0.92 / mid 0.72->0.76 / pale 0.15->0.12; measured
alone only +0.005 on 1v2, alpha near saturation), west
village house roof modelled in two planes (west plane
sky-lit, east shade plane one step darker than the old
flat roof, ridge seam) and the house throws a soft
three-layer shadow west across its yard to the pool's
north shore, painted at ground level so wreck hull and
house draw over it; label, stall, hero and fork tags
untouched. Shot2 pays the buffer: storm sky top one
value step darker (stops #041a38->#020e20 / #0a2f5c->
#082747, horizon held; far cloud denser/darker, near
cloud crown follows) and the east sea under the Warden's
hull is a dark trough band deepening into the south-east
corner, painted over terrain before every entity so
hull, sails, wake foam, drain motes, captain, banked
sign and minimap keep their values; lightning struck
later over the cloud, sails still the brightest
grayscale mass. 1v2 42.622 -> 42.881 (>=42.85 target).
Shot3 walls either side of the arch are modelled planes:
warm gate light on the stone nearest the architrave
falling away toward both edges, every brick course with
a lit top lip and shaded foot strongest near the arch,
and each hanging lamp throws a warm glow pool on the
wall behind it; west banner gets vertical cloth folds
(shade trough, lit ridge east of centre, crease lines
following the sway) and a soft three-layer shadow
east-down onto column and wall strip, sigil over the
folds unmoved; captain, altar, ledger, panels and PAID
cards untouched. Measured warning: a net-darker wall
spent 2v3 to 42.444 (below the 42.5 floor, toward the
storm sea), so the arch-side stone is warm-lit in
absolute terms and only the edges sink — 2v3 back to
42.744. Shot4 codex cells are diagonal planes (lit
top-left, shade bottom-right), owned ground warmer
olive than unowned rows so badge and ground layer apart,
name band shares the diagonal (warm dark owned / cool
dark unowned), a very thin bevel lip on each cell's top
edge brightest top-left clear above the 16px name caps,
broad top wash thinned; text, prices, badge, glyph,
digit34, m x+54.5, oil30.5, name16px and all 54 cell
positions unmoved; smooth gradients only, shot4 JPEG
244.4 -> 242.9KiB. MAD exact RGB 64x36 BICUBIC all pairs
>42.5 (1v2 42.881 >=42.85, 1v3 46.489, 1v4 48.267 >=47,
2v3 42.744, 2v4 57.091, 3v4 61.346), sim 257/257,
playtest 57/57, main.ts from / exit 0, shots
228.3/227.7/229.1/242.9KiB (<=245), full + 768 +
thumb25 + grayscale + house/soak/sky/trough/wall/
banner/codex before-after crops checked, overlap/crop/
number drift 0. Remaining faults (parent eye): shot1
soak notch is near-invisible at full size and the west
house shadow is mostly occluded by the wreck hull,
reading only on the yard strip north of it; shot2 far
cloud still merges into the top navy and the minimap
covers the trough's deepest SE corner; shot3 brick
courses are still large and simple, banner folds go
faint at thumb25, west lamp pool is partly behind the
lancet; shot4 the cell diagonal hides mostly under name
and price bands (band gradient + gaps carry it) and the
bevel lip vanishes at thumb25; 1v2 buffer over the
42.85 target is thin (0.031) and 2v3 is the minimum
pair at 42.744. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248, routes
1296>804, east shelf/storm sky+trough/hall walls/codex
cells no longer flat fields and the 1v2 buffer is
bought back; grade A81<A89, paid4/6, 2D painterly vs
his 3D foreground — still NOT_WINNING on grade/art
depth, completion + banked + focal hierarchy are the
gains. NOT submitted.

## Round 32 25/12 (this commit)
2v3 BOUGHT OVER 43 + LAST EVEN FIELDS MODELLED, on
candidate fc9a5a5 (round 31), numbers frozen absolute
(paid4/6 night3, codex18/54, banked +430 with shot2
+352, sighted148/163, quests97/248, posts21/46,
sites9/24, soundings20/62, confluences1/6, ledger
-620/+6, grade A81, fork -15/-23/-42; drift 0).
Anchor quoted in tool result before first write;
counted file edited only with the write/edit tools;
MAD measured exact after each shot2/shot3 pass;
NOT submitted.
Shot3 warm-bright pays 2v3 first (lesson of round 31:
darkening shot3 toward the storm sea spends 2v3,
warming it returns it): east sun glow one notch
stronger (radius 158->178, halo alphas up, disc/
headland/mullions unchanged), the basin light column
spills warm down the runner (warm centre sheen clipped
to the cloth, crescents/trim over it) widening into a
spill trapezoid across the plinth step nosings, and a
warm rim on the architrave's inner edge (soft wide
pass under a bright thin arris on the 412 opening);
orb, captain, cards, ledger and panels untouched.
2v3 42.744 -> 43.012 measured on shot3 alone.
Shot2 storm MG stops competing warm with the sails:
market awning stripes storm-dark (cream to wet canvas
grey, red to soaked maroon) under a cold storm-dark
plane sinking to the front edge with a wet edge catch-
light, barrels in cold grey-brown shade with dull
lids, crates and grain sacks under cold shade planes,
the stall throws a three-layer cold shadow east across
the quay at ground level, and region lamp glow shrinks
(radius 86->50, alpha 0.40->0.20) so market lamps are
small bright points, globe glass/flame values kept;
OIL 7m plate, sails, drain, Warden, captain and the
+352 sign untouched, sails still the brightest
grayscale mass (west 120.7 / east 104.3 vs market MG
76.6 mean luminance). 1v2 42.881 -> 42.982 and 2v3
43.012 -> 43.186 measured on shot2.
Shot1 causeway centre modelled: both road edges sink
into layered shade strokes clipped to the carriageway,
a warm dawn streak runs up the road axis in nested
feathered trapezoids brightening toward the tower
gate, and slab seams gain perspective weight —
transverse seams at the slab rows with lit lips and
four longitudinal seams converging on the gate, all
thicker/darker toward the foreground; hero, fork tags
and panels draw after. The bright centre did not eat
1v2 (edge shade + seams compensated): 1v2 42.982 ->
43.211, floor >=42.80 held with room.
Shot4 chart isles are hills, not flat green: a smooth
diagonal plane over each isle heart, sunlit south-west
slope sinking to a shaded south-east flank, and every
isle casts a thin two-layer shadow south-east onto the
shallow sea in one pre-pass under all isles (no shadow
darkens a neighbour's land), all under routes, labels,
PAID, YOU and compass; codex badge, glyph1.12,
digit34, m x+54.5, oil30.5, name16px and all 54 cells
untouched; smooth gradients/flat alpha only, shot4
JPEG 242.9 -> 243.5KiB (<=245), 1v4 48.578 -> 48.384
(>=47.5 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2
43.211, 1v3 46.576, 1v4 48.384, 2v3 43.186 minimum,
2v4 56.878, 3v4 61.088), sim 257/257, playtest
57/57, main.ts from / exit 0, shots
229.6/227.7/230.9/243.5KiB (<=245), full + 768 +
thumb25 + grayscale + arch/market/causeway/chart
before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 the
longitudinal + transverse seams read slightly ruled/
grid-like in the near foreground and the warm axis
trapezoid's west edge is faintly visible left of the
captain; shot2 the stall's east shadow is mostly
occluded by sail boom, drain motes and hull so it
reads weak, and the MG is still busy small shapes
under the darkened awning; shot3 the basin spill on
the steps and warm runner sheen are subtle against
the cyan column, sun disc still half-cut by mullion/
headland (pre-existing); shot4 hill gradient and SE
shadow are clear on large isles at full/768 but go
quiet on small isles at thumb25, JPEG 243.5KiB still
close under the cap; 2v3 buffer over 43.0 is 0.186
and 1v2 sits 0.025 above it — the two lowest pairs
are now balanced. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248, routes
1296>804, hall dawn/storm MG/causeway axis/chart
isles no longer flat or even fields and every MAD
pair clears 43; grade A81<A89, paid4/6, 2D painterly
vs his 3D foreground — still NOT_WINNING on grade/art
depth, completion + banked + focal hierarchy are the
gains. NOT submitted.

## Round 33 25/12 (this commit)
LAST FLAT FIELDS MODELLED — PILLARS / LIGHTHOUSE / FG
COLUMNS / CHART FRAME, on candidate 01624fa (round 32),
numbers frozen absolute (paid4/6 night3, codex18/54,
banked +430 with shot2 +352, sighted148/163, quests97/248,
posts21/46, sites9/24, soundings20/62, confluences1/6,
ledger -620/+6, grade A81, fork -15/-23/-42; drift 0).
Anchor quoted in tool result before first write; counted
file edited only with the write/edit tools; MAD measured
exact after each shot1/shot2 pass; NOT submitted.
Shot1 Twin Pillars ruin modelled from the east dawn (the
old shaft gradient lit the west, against the dawn): each
shaft a curved cylinder plane, warm-lit east face through
mid stone to cool west shade, plane overlay over flutes/
seams/crack/vines, capital + base in the same east light
with lit arris and shade under the capital lip, capital
cast shadow down the shaft head, moss/damp gradient and
streaks darkening both feet and the soaked plinth, broken
entablature east-lit with dawn top line, bottom-lip shade,
cast shadow onto the capitals and a lit east fracture /
shaded west fracture, and both columns throw long layered
shadows west across grass and pool. Mean shaft value held
(dark west pays bright east): 1v2 43.211 -> 43.203, then
43.210 with the widened shadows; tower, stall and labels
untouched.
Shot2 lighthouse MG behind the OIL plate stops being a
bright centre stripe: curved cylinder plane, cold storm
light on the east face falling to west shade (same plane
reads as dawn in shot1), red bands storm-soaked darker
with dulled worn paint and darker rust weep, plane overlay
over stone and bands, gallery cast shadow on the shaft
head, gallery deck + lamp room a silhouette with cold east
rim, one small cold glow and lens glint in the dead glass,
slate cap shade-west to cold east rim, and the tower casts
a layered shadow west across the MG hill. OIL 7m plate,
sails, drain and Warden untouched; sails still the
brightest grayscale mass by far (west sail 130.9 / east
122.3 mean luminance vs lighthouse 44.6, market MG 76.5).
1v2 43.210 -> 43.237, 2v3 43.175 -> 43.180 measured.
Shot3 FG columns at both frame edges modelled as planes:
warm-lit arch face sinking to shade at the outer edge
(dir points at the arch, both columns), flutes with a lit
lip on their arch side, bevelled capital collar (y150) and
base moulding (y706) bands in frame with lit top bevel,
shade foot and cast shadow onto the shaft (the true
capital/base sat off-frame), a hanging-lamp light streak
down each inner face at its lamp's height (west 142, east
226) with the hottest catch level with the lamp, and each
column's shadow cast outward onto the wall strip beside
it (west x195..217 clear of cards ending x194, east
x1023..1034 clear of the ledger). Cards, ledger, captain
and altar untouched. Warm inner faces pay 2v3 hard:
43.180 -> 43.514 measured on shot3 alone.
Shot4 chart sits in a wooden frame: bevelled wood ring
lit top-left sinking dark bottom-right (bright top/left
arrises, dark bottom/right, groove against the panel),
three-layer shadow cast south-east onto the parchment,
thin brass corner caps with rivets, all painted before
the sea clip under every label/route/PAID/compass; codex
badge, glyph1.12, digit34, m x+54.5, oil30.5, name16px
and all 54 cells untouched; smooth gradients/flat alpha
only, shot4 JPEG 243.5 -> 230.0KiB (<=244.5), 1v4
48.459 -> 48.079 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.237
minimum, 1v3 46.706, 1v4 48.079, 2v3 43.514, 2v4 56.055,
3v4 60.760), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 229.9/228.0/233.1/230.0KiB (<=245), full +
768 + thumb25 + grayscale + pillars/lighthouse/columns/
frame before-after crops checked, overlap/crop/number
drift 0. Remaining faults (parent eye): shot1 the west
pillar's long shadow is partly occluded by rock and bush
drawn after it, reading as a dark ground strip more than
a column-shaped cast, and entablature + capital merge
into one slab mass at 768/thumb25; shot2 the lighthouse
west shadow sits mostly behind pine and market on an
already dark hill and reads faint, the cold lens glow is
a full-size-only glint (by design, sails own the light);
shot3 the capital/base are bevelled collar/moulding bands
in frame rather than true capital/base (those stay
off-frame) and the warm inner planes run bright gold at
full size, framing hard against the cards; shot4 the wood
ring is only 5px with no grain, bevel and brass corners
vanish at thumb25 leaving a dark border, and the SE
shadow's east strip is subtle; 1v2 buffer over 43.0 is
0.237 and 1v4 buffer over 47.8 is 0.279. Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks):
banked 430>231, sighted 148/163, named 163>144, quests
97/248, routes 1296>804, pillars/lighthouse/FG columns/
chart frame no longer flat fields and every MAD pair
clears 43 with 2v3 bought back to 43.514; grade A81<A89,
paid4/6, 2D painterly vs his 3D foreground — still
NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 34 25/12 (this commit)
Shot1 the west dome by the GREAT WRECK label stops being a
flat teal cap: dawn stands EAST, so the shell is a curved
plane dark in the west raking through verdigris to a warm
east rim, ribs are modelled grooves (shade west lip, lit
east lip, east ribs catching more dawn), patina weeps run
down the shell over two seam courses, the finial stem and
ball take a dawn rim, the house under the dome is
plane-shaded west-dark/east-warm under a lit cornice, its
two small windows burn warm amber in deep frames with
mullions, lit sills and frame shadows on the wall, and the
dome throws a three-layer shadow west across the pool.
Bright saturated east pays for the west shade (darkening
the west measured WORSE for 1v2 — shot2's west is dark
too); GREAT WRECK label, stall and fork tag 2 untouched,
1v2 43.237 -> 43.138 measured on shot1 alone.
Shot2 the BG twin pillars stop being flat blue columns
with a pale disc between them: each shaft, capital, base
and the entablature take a cold storm plane (cold light
east, west sunk in shade) under a haze wash thickest at
the top and a haze band on the water; the arch glow is a
gradient — hot core at the waterline, west edge dissolving
into the storm, east rim hottest, halo fading to nothing —
replacing the flat gateGlow disc and the open-gate beam
for shot2 pillars only; its light drags down the channel
in nine broken vertical streaks and both columns cast
sunk shadows into the water, broken by waterline strokes.
Dark west + dissolved glow edges pay for the small bright
core: 1v2 43.138 -> 43.129, 2v3 43.514 -> 43.542; captain,
sail, pier and banked sign untouched, sails still the
brightest grayscale mass (west sail 116.5 mean luminance
vs arch core 65.4, pillars 54.9).
Shot3 the two hanging lamps stop being flat boxes:
bevelled bronze cap and font (lit top arris, shaded
underside, arch-side bevel catch), glass a warm radial
gradient with its hot core at the flame cooling to amber
corners, mullions with lit arch-side edges, chain links
with warm rims casting their shadow on the wall behind,
an elliptical glow pool on wall/column at each lamp's own
height (west 142, east 226) and the lamp's shadow falling
down the wall away from the arch. Warm light pays 2v3:
43.542 -> 43.597 measured; cards, ledger, arch and
captain untouched.
Shot4 every chart pill sits ON the sea instead of printed
flat: a thin shadow cast south-east onto sea/island and a
bevel gradient lit along the top edge sinking to shade at
the foot (chartLabel, gate/PAID sub-pill, region pill,
confluence yield pill); a PAID pill runs one step warmer
than a waiting pill — warm bronze plate, hotter top bevel
— while gate pills stay cool. Text position and size
untouched everywhere; codex badge, glyph1.12, digit34,
m x+54.5, oil30.5, name16px and all 54 cells untouched.
Thin bright highlight lines on every pill cost ~15KiB of
JPEG (shot4 244.9KiB) and were cut — the bevel gradient
alone carries the top light: shot4 JPEG 229.7KiB (<=238),
1v4 48.079 -> 48.187 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.129
minimum, 1v3 46.738, 1v4 48.187, 2v3 43.597, 2v4 56.234,
3v4 60.739), numbers frozen (paid4/6 night3 codex18/54
banked+430 shot2+352 sighted148/163 quests97/248
posts21/46 sites9/24 soundings20/62 confluences1/6
ledger-620/+6 grade A81 fork-15/-23/-42 drift0), sim
257/257, playtest 57/57, main.ts from / exit 0, shots
230.9/227.9/233.5/229.7KiB (<=245), full + 768 + thumb25
+ grayscale + dome/pillars/lamps/chart before-after crops
checked, overlap/crop/number drift 0. Remaining faults
(parent eye): shot1 the dome's west pool shadow is mostly
off-frame/behind the house and reads as a dark ground
strip more than a dome-shaped cast, east window lower
half still sits behind the GREAT WRECK label; shot2 the
arch reflection streaks and sunk column shadows are
subtle behind reeds and waterline rings at 768, pillar
east cold edge is a full-size read; shot3 lamp shadows
are faint against the already warm wall and the west
glow pool spills a little onto the arch frame stone;
shot4 pill bevel/SE shadow are deliberately thin for
JPEG and nearly vanish at thumb25, only the PAID warmth
reads there; 1v2 buffer over 43.0 is 0.129, the thinnest
pair. Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/
144 landmarks): banked 430>231, sighted 148/163, named
163>144, quests 97/248, routes 1296>804, dome/pillars/
lamps/pills no longer flat fields and every MAD pair
clears 43; grade A81<A89, paid4/6, 2D painterly vs his
3D foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 35 25/12 (this commit)
Shot1 pays 1v2 from the WEST with light, not shade: a pale
warm dawn notch burns in the saddle between the west hills
(painted before the ridges, so only the sky gap shows it;
bright in every channel — saturated orange would drop G/B
toward the storm west and measure MAD-negative), the west
crest takes a pale warm rim along the same ridge trace
clipped west of the pillars, and the two west pools mirror
the bright sky one value step up (pale teal-gold face,
smooth radial sky-reflection sheen; east/verge pools keep
the deep face). Panels, dome, GREAT WRECK label and fork
tags draw over, untouched. One extra notch step (radius
215 -> 232, alphas up) after the first measure landed
1v2 43.333, just under the 43.35 target.
Shot2 pays 1v2 from the EAST with dark: storm troughs in
the south-east sea sink one value step deeper, the west
fold valleys of the Warden's main sail darken one step
(cloth contrast up; east leech/belly stay the brightest
grayscale mass — sail east 119.2 mean luminance vs west
fold 75.7, aft sail 102.9), and the brig's hull shadow
pools denser east-south-east on the water, drawn before
the hull so only the spill past the waterline shows.
Drain motes, Warden, OIL plate and banked sign untouched.
1v2 43.129 -> 43.382 measured after both sides (>=43.35).
Shot3 the altar plinth tiers stop being flat bands: each
tier is cut stone — warm bright tread plane on top (east
hotter), dark riser plane sinking to the foot, ashlar
seams staggered per tier with a lit seam lip, west end
plane shaded / east end warmed, a pale worn track down
the tread centre, and basin + runner shadows raking
west across the tiers under the runner's own foot shadow
and warm spill. Warm tread pays 2v3 43.569 -> 43.578;
runner, crescents, captain and ledger untouched.
Shot4 the SIGHTED banner icons sit on the strip: thin
soft shadow under each kind icon, bevel gradients lit on
top sinking to shade at the foot, bright top arris/crest/
ridge per kind, shaded feet, arc/shaft shadow copies for
the stroke icons. Counts, labels and text untouched;
codex badge, glyph1.12, digit34, m x+54.5, oil30.5,
name16px and all 54 cells untouched. Shot4 JPEG 229.7KiB
(<=238), 1v4 48.395 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.382
minimum, 1v3 46.906, 1v4 48.395, 2v3 43.578, 2v4 56.116,
3v4 60.563), numbers frozen (paid4/6 night3 codex18/54
banked+430 shot2+352 sighted148/163 quests97/248
posts21/46 sites9/24 soundings20/62 confluences1/6
ledger-620/+6 grade A81 fork-15/-23/-42 drift0), sim
257/257, playtest 57/57, main.ts from / exit 0, shots
231.3/228.2/234.9/229.7KiB (<=245), full + 768 + thumb25
+ grayscale + west/east/steps/banner before-after crops
checked, overlap/crop/number drift 0. Remaining faults
(parent eye): shot1 the notch core sits mostly behind
panel and ridge — what reads is the pale sky gap and
crest rim, not a distinct valley beam, and the west pool
face is now bright enough to compete with the wreck hull
silhouette at thumb25; shot2 the SE trough deepening is
subtle behind hull shadow and foam, and the west fold
valleys read as three even stripes at 768 rather than
irregular cloth; shot3 tread planes are uniform bright
strips with seams faint at 768, basin/runner shadow is
soft to near-invisible against the warm stone; shot4
icon bevel/shadow are full-size reads, vanishing at
thumb25 leaving the flat glyphs; 1v2 buffer over 43.35
target is 0.032, 2v3 buffer over 43.0 is 0.578. Verdict
vs kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks):
banked 430>231, sighted 148/163, named 163>144, quests
97/248, routes 1296>804, west notch/pool, east trough/
fold/hull shadow, plinth tiers and banner icons no
longer flat and 1v2 bought back over 43.35; grade
A81<A89, paid4/6, 2D painterly vs his 3D foreground —
still NOT_WINNING on grade/art depth, completion +
banked + focal hierarchy are the gains. NOT submitted.

## Round 36 25/12 (this commit)
Shot1 the west pool face stays bright (lowering it eats
1v2) — the wreck hull wins the silhouette instead: hull
gradient sinks two steps deeper (#38260f -> #120a03),
planks/ribs/mast near-black, a dark reflection anchored
under the hull on the pool face broken into water streaks
(trimmed narrower after the first measure, 1v2 43.337 ->
43.374, so bright pool still pays), a thin dawn rim along
the gunwale spine and a bright foam collar at the
waterline trace the shape at thumb25. Panel, dome, GREAT
WRECK label and fork tags untouched, nothing covered.
Shot2 the Warden's west folds stop reading as three even
stripes at 768: three valleys each with own width/depth/
bow/foot landing (narrow shallow off the luff, tight deep
mid-cloth, broad soft toward the belly), asymmetric
gradient stops, lit ridge hugging each valley's east lip,
smooth belly shade pooling between folds, and the generic
fold bands + cloth seams land irregular for the Warden
only. Valleys lightened a step overall (dark west cloth
measured MAD-negative vs shot1's dark west; brighter sail
pays 1v2 and 2v3) — east leech stays brightest grayscale
(east box 118.7 vs west fold box 107.5), drain, Warden,
OIL plate and banked sign untouched.
Shot3 plinth tiers: ashlar seams cut deep (dark groove
0.88 + lit lip beside each seam, spacing irregular
74-118px per tier, never a ruled grid), tread lip bright
and offset a step lower each tier with groove shadow
under it, worn track wanders off-centre per tier with a
second scuff patch, basin + runner shadows warm brown a
full step denser raking west across every tier with a
hard core edge and basin tongue over the top tier. Tread
stays bright warm (2v3 43.569 >= 43.50); runner,
crescents, captain and ledger untouched, nothing covered.
Shot4 SIGHTED banner icons read at thumb25: strokes a
step thicker, dark outline round every silhouette (lm/
isle/site/confl/snd/shrine ring+post), top highlights
bright and wide (arris, crest, roof ridge, arc threads,
shaft edge, orb highlight). Counts/labels/text untouched;
codex badge, glyph1.12, digit34, m x+54.5, oil30.5,
name16px and all 54 cells untouched. Shot4 JPEG 229.8KiB
(<=238), 1v4 48.408 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.374
>=43.35, 1v3 46.921, 1v4 48.408, 2v3 43.569 >=43.50,
2v4 56.166, 3v4 60.581), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.5/227.9/235.4/229.8KiB (<=245), full +
768 + thumb25 + grayscale + hull/sail/tiers/banner
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 hull silhouette now
reads but the torn sail remnant is still the lightest
wreck mass and the reflection streaks are subtle at
thumb25; shot2 folds are irregular in width/curve yet
seams + reef bands still give a striped rhythm at 768,
valley depth traded for MAD margin; shot3 seam/lip read
at 768 and shadow is visible west of the runner, but the
warm spill still washes the centre tiers and tread bands
remain the brightest horizontal rhythm; shot4 icons hold
shape at thumb25 but CONFL/SND glyphs stay abstract
without their labels; 1v2 buffer over 43.35 is 0.024,
2v3 buffer over 43.50 is 0.069. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, hull silhouette/fold cloth/tier stone/
banner icons all read at their target sizes and every
MAD floor held; grade A81<A89, paid4/6, 2D painterly vs
his 3D foreground — still NOT_WINNING on grade/art
depth, completion + banked + focal hierarchy are the
gains. NOT submitted.

## Round 37 25/12 (this commit)
Shot1 the torn sail remnant stops being the lightest
wreck mass: cloth dyed one warm step darker (weathered
ochre gradient), torn edge irregular with uneven notches
along foot and leech, a stitched repair patch, seam
stitch row and salt-dark stain breaking the flat cloth,
dawn thread kept only on the yard edge. Reflection
streaks under the hull run denser and longer (core alpha
up a step, streaks reaching y58, wider broken bands) so
hull + reflection read as one dark mass at thumb25.
1v2 rose 43.374 -> 43.379 on this change alone, so no
sheen-pool / dawn-notch compensation was needed; panel,
dome, GREAT WRECK label and fork tags untouched, nothing
covered.
Shot2 the Warden's seams + reef bands lose the striped
rhythm at 768: seam offsets jump unevenly (-9/+6/-4/+11),
each seam own alpha/width and broken into segments that
start/stop at uneven heights; reef bands drawn segment
by segment with alpha/width wandering along each band
and uneven band spacing/sag, never three ruled straps.
A pale stitched cloth patch low on the mast side and a
grey-blue grime smear wandering down mid-cloth break the
horizontal rhythm further. Cloth stays bright overall
(1v2 43.418, 2v3 43.582 after this change), east leech
rim untouched and still the brightest grayscale edge;
drain, Warden, OIL plate and banked sign untouched.
Shot3 tread stone texture against the warm spill:
light/dark speckle balanced pair by pair across every
tread (mean warm tread value held, it pays 2v3), chipped
lip notches with lit chip faces at irregular spacing,
short wandering cracks across tread into the riser top,
and the riser plane one step deeper for internal
contrast. 2v3 43.543 >= 43.50 held; runner, crescents,
captain and ledger untouched, nothing covered.
Shot4 CONFL/SND glyphs read without their labels: CONFL
is two arcs with a clear channel between them and small
arrowheads at the top ends pointing inward (two flows
converging), SND is the down arrow flanked by two
sound-wave arcs each side. Dark outline, top highlight
and round-36 stroke weight kept; counts/labels/text
untouched; codex badge, glyph1.12, digit34, m x+54.5,
oil30.5, name16px and all 54 cells untouched. Shot4
JPEG 229.9KiB (<=238), 1v4 48.419 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.414
>=43.35, 1v3 46.906, 1v4 48.419, 2v3 43.543 >=43.50,
2v4 56.203, 3v4 60.597), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.5/227.1/236.2/229.9KiB (<=245), full +
768 + thumb25 + grayscale + wreck/sail/tiers/icon
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 the ochre remnant
no longer outshines the hull but patch/stitch read as
mottling at wreck scale and the reflection streaks merge
into one pool shadow at thumb25 rather than distinct
streaks; shot2 the stripe rhythm is broken yet one seam
segment and the patch's dashed outline still read
slightly graphic low on the mast side, the grime smear
is subtle, and the diagonal jib still dominates the
cloth read; shot3 speckle/chips read at crop and 768
edges but the warm spill still washes the centre tiers
and tread bands remain the brightest horizontal rhythm,
cracks are a full-size read; shot4 CONFL arrowheads are
small and the arcs merge toward a () blob at thumb25,
SND waves read clearly but lean speaker/wifi more than
sounding lead; 1v2 buffer over 43.35 is 0.064, 2v3
buffer over 43.50 is 0.043. Verdict vs kiencx
WOOLGATHER v4 (Counting231/A89/144 landmarks): banked
430>231, sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, wreck cloth/reflection, Warden cloth
rhythm, tread stone and CONFL/SND glyphs all read at
their target sizes and every MAD floor held with wider
1v2 buffer than round 36; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy
are the gains. NOT submitted.

## Round 38 25/12 (this commit)
Shot1 the wreck patch/stitch reads as one repair at
wreck scale, not mottling: ONE large pale-canvas patch
plane covering half the torn remnant with a clear
quadrilateral shape a value step up from the ochre
(bright west pays 1v2), six sparse oversized dark
stitches round its edge, and the small seam row + salt
stain (the mottling) removed. The reflection stops
merging into one pool shadow at thumb25: the dark
ellipse thins to a faint anchor, six dark streaks stand
apart staggered, and bright pool water shows in the
gaps between them, each streak reading on its own.
Panel, dome, GREAT WRECK label and fork tags untouched,
nothing covered. 1v2 43.394 after this change alone.
Shot2 the diagonal jib stops swallowing the cloth read
as a flat slab: shade follows its belly (radial crest
bright NW, falling SE toward the foot), fold ribbons
curve with the belly at irregular widths, seams fan
unevenly and break, and the sagging foot gets a lit
lower rim over a shade curl so the cloth reads curved
under load. The patch dashed outline becomes one solid
irregular line wandering in/out of the cloth edge
(tear patches likewise), and the low mast-side seam
segment drops to half alpha so it sinks into the cloth.
Cloth stays bright overall, east leech rim untouched
and still the brightest grayscale edge; drain, Warden,
OIL plate and banked sign untouched. A centred belly
crest cost 2v3 (43.274); moving the crest NW with shade
deepening SE restored spatial contrast against shot3
(1v2 43.555, 2v3 43.566 with shot3 done).
Shot3 long diagonal shadows thrown by the two braziers
fall across the tiers (warm brown, small area, tapering,
hard core edge, stopping clear of the runner) breaking
the horizontal tread rhythm, and the middle tier's warm
spill falls off clearly toward its ends instead of
washing the whole band. Tread lip at both ends of every
tier one step brighter (warm tread pays 2v3). Runner,
crescents, captain and ledger untouched, nothing
covered. 2v3 43.575 >= 43.50 held.
Shot4 CONFL channel widened (arc centres +-6.2, radius
down) and arrowheads grown clear with tips clear of
centre, so the pair stops merging into a () blob at
thumb25; SND reads as a sounding lead, not speaker/
wifi — vertical plumb line with alternating depth ticks
and the bellied lead weight at its foot, side waves
shrunk to small water marks at the line's head. Dark
outline, top highlight and round 36-37 stroke weight
kept; counts/labels/text untouched; codex badge,
glyph1.12, digit34, m x+54.5, oil30.5, name16px and
all 54 cells untouched. Shot4 JPEG 229.9KiB (<=238),
1v4 48.400 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.555
>=43.35, 1v3 46.906, 1v4 48.400, 2v3 43.575 >=43.50,
2v4 56.229, 3v4 60.586), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.6/227.4/236.4/229.9KiB (<=245), full +
768 + thumb25 + grayscale + wreck/Warden/tiers/icon
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot1 the patch plane
and stitch read at crop but the remnant is still tiny
in frame and the reflection streaks compete with the
foam collar at thumb25; shot2 the jib belly/foot rim
read curved at 768 and the patch outline is no longer
graphic, yet the jib still dominates the Warden cloth
mass and the grime smear stays subtle; shot3 diagonal
brazier shadows and middle-tier falloff read at crop,
tread bands remain the brightest horizontal rhythm at
thumb25; shot4 CONFL channel/arrowheads and SND plumb
line/weight read without labels at banner size, depth
ticks are a full-size read; 1v2 buffer over 43.35 is
0.205, 2v3 buffer over 43.50 is 0.075. Verdict vs
kiencx WOOLGATHER v4 (Counting231/A89/144 landmarks):
banked 430>231, sighted 148/163, named 163>144, quests
97/248, routes 1296>804, wreck patch/reflection, jib
belly, tier shadows and CONFL/SND glyphs all read at
their target sizes and every MAD floor held with wider
buffers than round 37; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy
are the gains. NOT submitted.

## Round 39 25/12 (this commit)
Shot2 the Warden's theft reads at 768/thumb25, not only
full size: drain motes a full step larger and hotter
along the same sagging captain-to-Warden curve (30
motes, radius up ~35%, brighter violet body and core
under sail value), small gold oil drops riding under
the stream in oil's own colour so what is stolen is
named by the picture, suction rings round the ghost
lantern grown (30/47/66) with thicker strokes and
longer inward ticks, and a local violet glow round
lantern and hand — local only, never a broad wash
(broad darkening eats MAD). Drain text, OIL plate,
banked sign and both sails uncovered; east leech
still the brightest grayscale mass. 1v2 43.540,
2v3 43.642 after this change alone.
Shot1 the fork cards stop reading as one heavy slab
band at the frame foot: each card is a lit plane,
bright teal top edge sinking through mid shade to a
dark foot, with a bevel catch-light on the top edge,
a shaded foot line and a thin cast shadow lifting the
card off the FG reeds behind it. THE FORK header pill
one plane lighter with its own top catch-light and a
thinner gold rim. Bright card tops pay 1v2; prices,
keys, formula lines, hero and causeway focal
untouched. 1v2 43.721 after.
Shot3 the captain stays support west of the temple
focal but stops being one blue slab at thumb25: fold
planes follow the two lights — dawn rakes the east
shoulder and upper coat warm from the arch, the low
west lantern warms the west skirt, centre falls to
shade, each plane carried by a diagonal crease with
its lit ridge. Dawn rim runs over the cap crown to
the east side and down the east shoulder/coat edge,
fainter lantern rim west. His shadow throws longer
and a step denser east across the wood planks in
three feathered layers (a hard core line read as a
scroll on the floor and was cut), and the lantern
pool round his boots is a warmer, wider pool on the
floor in the offering pose only. Runner, crescents,
altar and ledger untouched, nothing covered.
2v3 43.668 >= 43.50 held.
Shot4 codex price digits hold their own against the
gold owned badge at thumb25: dark outline and cast
shadow seat every digit on its band, and a white
highlight clipped to the cap tops lifts the digits a
value step above badge gold; the unit m gets the same
shadow seat. Badge size and colour, price/oil numbers
and names unchanged; codex glyph1.12, digit34,
m x+54.5, oil30.5, name16px and all 54 cells
untouched. Shot4 JPEG 229.7KiB (<=238),
1v4 48.347 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.722
>=43.35, 1v3 47.260, 1v4 48.347, 2v3 43.668 >=43.50,
2v4 56.410, 3v4 60.711), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.1/228.0/236.6/229.7KiB (<=245), full +
768 + thumb25 + grayscale + drain/fork/captain/codex
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot2 the violet stream
and lantern glow read at thumb25 but the gold oil drops
are a 768 read and the suction rings merge into the
glow at thumb25; shot1 card-top gradient lifts the
slab yet title contrast on the bright top is thinner
than the price row and the header pill still sits dark
against the reeds; shot3 dawn/lantern coat planes and
rims read at crop and 768 but the coat is still one
blue mass at thumb25 and the feathered shadow merges
with the floor sheen streaks; shot4 digit highlight
reads two-tone at full size and the gold badge still
competes in owned rows, digits now win on value;
1v2 buffer over 43.35 is 0.372, 2v3 buffer over 43.50
is 0.168. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, rival theft, fork plane, captain
light planes and codex digit value all read at their
target sizes and every MAD floor held with wider
buffers than round 38; grade A81<A89, paid4/6, 2D
painterly vs his 3D foreground — still NOT_WINNING on
grade/art depth, completion + banked + focal hierarchy
are the gains. NOT submitted.

## Round 40 25/12 (this commit)
Shot2 the suction rings stop merging into the lantern
glow at thumb25: the broad violet glow is pulled in
tight (radius 96 to 60, alpha roughly halved) and the
three faint rings become TWO sharp rings (32/52), each
a bright violet core seated on a wider dark-violet
under-stroke so the edge separates from sail, cloak
and glow alike; inward ticks get the same dark seat.
Gold oil drops under the stream are fewer, larger and
hotter (every third mote, radius up ~60%, brighter gold
with a near-white core on a dark seat) so the stolen
oil reads as gold specks at thumb25 and clearly at 768.
Motes, drain text, OIL plate and banked sign uncovered;
east leech still the brightest grayscale mass.
1v2 43.693, 2v3 43.619 after this change alone.
Shot1 fork titles hold contrast on the bright card top:
dark outline plus cast shadow seat the white caps, card
top plane stays bright (it pays 1v2). THE FORK header
pill is a full plane brighter (teal lift, cast seat on
the reeds) with a bold gold rim, so it separates from
the dark reeds at thumb25; pill text keeps a dark
shadow seat. Prices, keys, formula lines, hero and
causeway untouched. 1v2 43.699 after.
Shot3 the captain's coat breaks into masses instead of
one blue block at thumb25: east dawn plane brighter
and warmer and carried down the east skirt where arm
and lapel no longer cover it, west side sunk deeper
(shade plane shoulder to skirt, lantern warmth thinned),
centre shade between them. Waistcoat-sash, belt band
with bright top catch-light and buckle, and the sash
scarf are a value step brighter (captain pose only) so
a warm band cuts the coat in two. Floor shadow core
one step denser and a touch narrower (0.41/20 over
0.27/37 over 0.18/54, head/contact shade up) so it
separates from the sheen streaks without a hard scroll
edge. Captain stays support; runner, crescents, altar
and ledger untouched, nothing covered.
2v3 43.626 >= 43.50 held.
Shot4 codex digit highlight is soft, not two-tone:
the hard-clipped white cap band becomes a low-alpha
white gradient fading down the digit (0.40 to 0), no
clip edge at full size. Owned badge one step
desaturated with a thin dark rim and a fainter rim
catch-light, so the digit wins on value in owned rows.
Numbers and names unchanged; codex glyph1.12, digit34,
m x+54.5, oil30.5, name16px and all 54 cells
untouched. Shot4 JPEG 230.0KiB (<=238),
1v4 48.230 (>=47.8 held).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.699
>=43.35, 1v3 47.277, 1v4 48.230, 2v3 43.626 >=43.50,
2v4 56.147, 3v4 60.612), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.4/228.9/236.7/230.0KiB (<=245), full +
768 + thumb25 + grayscale + rings/fork/captain/codex
before-after crops checked, overlap/crop/number drift 0.
Remaining faults (parent eye): shot2 the two rings now
read as a violet target at thumb25 and the glow no
longer swallows them, but the gold oil drops are still
specks at thumb25 (clear at 768/crop) and the ring
east arc crosses the lantern glass; shot1 title
contrast and pill separation hold at thumb25, yet the
bright teal pill is now the lightest HUD element at the
frame foot and the title outline is heavy at full size;
shot3 east-warm/west-deep planes, bright belt band and
denser shadow core read at crop and 768, but the coat
is still mostly one blue mass at thumb25 (east plane
partly covered by arm/orb) and the sheen streaks keep
their parallel rhythm beside the shadow; shot4 digit
highlight is soft at full size and digits win value
over the muted badge, badge check still reads gold in
owned rows; 1v2 buffer over 43.35 is 0.349, 2v3 buffer
over 43.50 is 0.126. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, suction rings, fork contrast, captain
plane split and codex digit value all read at their
target sizes and every MAD floor held; grade A81<A89,
paid4/6, 2D painterly vs his 3D foreground — still
NOT_WINNING on grade/art depth, completion + banked +
focal hierarchy are the gains. NOT submitted.

## Round 41 25/12 (this commit)
Shot2 oil drops stop being specks: six drops only
(was ten), each a big long teardrop hanging under the
stream (taller than wide, hot gold core, dark seat
halo plus a dark seat outline round the gold) so the
stolen oil reads as gold beads at thumb25 and plainly
at 768; phase keeps the eastmost drop west of the
cloak/rings. The suction rings' east arc now BREAKS
at the lantern glass — a clean gap due east on both
rings (wider on the inner ring that crossed the
glass, narrower on the outer), bright violet core
kept, no arc cuts the glass. Drain text, OIL plate
and banked sign uncovered; east leech still the
brightest grayscale mass.
1v2 43.697, 2v3 43.617 after this change alone.
Shot1 THE FORK pill plane half a step down (teal
lifted less, catch-light softened) so it is no longer
the lightest HUD element at the frame foot; gold rim
and cast seat still separate it from the reeds.
Fork title outline thinned 3.4 to 2.2 so it stops
reading heavy at full size, cast shadow seat kept
for contrast on the bright card top. Numbers, text
and keys unmoved. 1v2 43.679 after.
Shot3 east warm plane carried down to the hem: dawn
gradient a step stronger at skirt depth plus its own
east skirt plane below the arm/orb (belt to hem,
brightest at the east edge, lit hem edge and fold
ridge) where nothing covers it, so the coat splits
warm-east / deep-west instead of one blue mass at
768 and crop. Floor sheen streaks irregular per
streak (hash-seeded length, width, alpha, foot
jitter — some die mid-floor, some rake to the frame
foot) breaking the parallel rhythm beside the
captain's shadow. Captain stays support; runner,
crescents, altar and ledger untouched, nothing
covered. 2v3 43.620 >= 43.50 held.
Shot4 owned badge face matte and a step duller (no
pale gold hotspot, rim catch-light thinned) with the
check in dark bronze, so the badge stops competing
with the owned-row price digit; digit soft highlight
kept and still wins on value. Numbers and names
unchanged; codex glyph1.12, digit34, m x+54.5,
oil30.5, name16px and all 54 cells untouched.
Shot4 JPEG 229.7KiB (<=238), 1v4 48.193 (>=47.8).
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.679
>=43.35, 1v3 47.282, 1v4 48.193, 2v3 43.620 >=43.50,
2v4 56.126, 3v4 60.613), numbers frozen (paid4/6 night3
codex18/54 banked+430 shot2+352 sighted148/163
quests97/248 posts21/46 sites9/24 soundings20/62
confluences1/6 ledger-620/+6 grade A81 fork-15/-23/-42
drift0), sim 257/257, playtest 57/57, main.ts from /
exit 0, shots 231.4/229.0/236.2/229.7KiB (<=245), full +
768 + thumb25 + grayscale + drops-ring/fork/captain/
codex before-after crops checked, overlap/crop/number
drift 0.
Remaining faults (parent eye): shot2 six gold
teardrops and the ring gap at the glass read at crop
and 768, at thumb25 the drops are gold beads rather
than specks but still small; shot1 pill no longer
the lightest foot element and title outline is
lighter, pill text contrast is the next thing to
watch if the plane drops further; shot3 warm east
skirt splits the coat at crop/768 yet the captain is
still mostly a blue mass at thumb25, and the sheen
streaks, though irregular in length/alpha now, still
form broad diagonal wedges east of the shadow;
shot4 badge is matte bronze and digits win value,
badge check still the warmest mark in owned rows;
1v2 buffer over 43.35 is 0.329, 2v3 buffer over
43.50 is 0.120. Verdict vs kiencx WOOLGATHER v4
(Counting231/A89/144 landmarks): banked 430>231,
sighted 148/163, named 163>144, quests 97/248,
routes 1296>804, oil teardrops, ring glass gap, pill
value, captain skirt plane and matte badge all read
at their target sizes and every MAD floor held;
grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.

## Round 42 25/12 (this commit)
Four world surfaces not ground recently, one per shot.
Shot1 BELL TEMPLE tower is the focal and its planes
finally agree with the dawn: east stone face warm
saturated amber brightening to the east arris, west
face in deep cool shade, ashlar seams and buttresses
taking their plane's value, centre arris lit east /
shade west. Roof tile rake lines now RUN DOWN both
pitches (dark groove + warm lip east, faint cool cut
west) over the courses, east roof plane warm slate,
west plane cool shade. Bell chamber deep warm inside:
amber wash, radial glow heart behind the bell so it
hangs as a dark silhouette in lit air, lit east inner
wall, sunk west wall, east column dawn-warm, east arch
rim hot. The door diamond throws a warm diamond glow
pool down the causeway in road perspective (layered,
hottest heart, diamond echo at its widest, tip dying
before fork tag 1); hero, OIL plate, labels and fork
uncovered. 1v2 dipped to 43.325 on the first pass
(tower also stands in shot2's background, so the flip
partly cancels) and was paid back inside the same
surfaces: saturated amber east, deeper west shade,
brighter saturated pool.
Shot2 captain's boat: cream sail belly a full step
brighter (hotter east belly crest gradient, warm foot,
leech rim cream-bright), fold bands irregular and
bowing hard with the belly curve, valleys deeper
against the bright cloth. Emblem patch deep-sewn:
weathered dark canvas, deeper cast shadow, tide
diamond in deep teal thread with gold heart over two
wave stitches, every thread shadow-grooved, deep
cross-stitches round hems AND long edges. Hull plank
planes split harder: lit top strakes fading strake by
strake to a deep wide waterline belly. Real foam bow
wave at the stem: layered crest, curls up the stem,
spray east, wave V opening astern. Captain, drain,
OIL plate and banked sign uncovered; Warden east
leech still the brightest grayscale mass (sampled max
gray 211 Warden sail vs 188 captain sail).
Shot3 sky through the arch: dawn gradient warmer and
more saturated, sun disc now a gradient (white-hot
heart, gold body, orange limb, bright upper limb)
inside a wider warm halo with a distinct amber ring;
cloud strata are irregular torn ribbons (hash-bumped
edges, own length/height, two bands broken), plum
shadow face with hot amber underside; headlands in
two depth layers — far ridge hazed warm-violet with
dawn haze pooled at its waterline and a lit crest,
near east mass deep cool with dawn rim plus a lower
west shoulder. Altar/orb keep focal; captain, runner
cards and ledger untouched, all inside the arch clip.
2v3 43.445 -> 44.192 after this shot.
Shot4 chart sea: depth contour rings round every
large isle (three rings following that isle's own
coastline shape, tightening/brightening to shore,
dark seat inside the innermost; generic centre
ellipses thinned to pay JPEG), route dash glow
clearer (NEXT-leg dash halo under the dark seat,
hotter core; lit-road glow wider/hotter; region
dashes stronger), island SE shadow one step deeper
and a touch further south-east. Pills, labels and
numbers whole; codex badge/glyph1.12/digit34/m
x+54.5/oil30.5/name16px/54 cells untouched.
MAD exact RGB 64x36 BICUBIC all pairs >43 (1v2 43.419
>=43.35, 1v3 47.802, 1v4 48.447 >=47.8, 2v3 44.192
>=43.50, 2v4 56.299, 3v4 61.133), numbers frozen
(paid4/6 night3 codex18/54 banked+430 shot2+352
sighted148/163 quests97/248 posts21/46 sites9/24
soundings20/62 confluences1/6 ledger-620/+6 grade
A81 fork-15/-23/-42 drift0), sim 257/257, playtest
57/57, main.ts from / exit 0, shots
231.9/230.7/235.7/231.7KiB (<=245, shot4 <=238),
full + 768 + thumb25 + grayscale + tower/sail/arch/
chart before-after crops checked, overlap/crop/number
drift 0.
Remaining faults (parent eye): shot1 tower plane
split, chamber glow and roof rake read at crop/768,
but the causeway pool is still a faint warm wash at
thumb25 (diamond echo reads, pool body barely);
shot2 sail belly/folds, emblem diamond and bow foam
read at crop/768, emblem is a small dark mark at
thumb25 and hull belly may now be a touch heavy
against the pier; shot3 strata are irregular in edge
but their vertical spacing still hints a rhythm, sun
disc stays mostly behind the altar (halo carries it);
shot4 contour rings read round large isles at crop,
faint at 768 and absent on small isles by design;
1v2 buffer over 43.35 is only 0.069 (render is
deterministic, animT frozen), 2v3 buffer 0.692.
Verdict vs kiencx WOOLGATHER v4 (Counting231/A89/144
landmarks): banked 430>231, sighted 148/163, named
163>144, quests 97/248, routes 1296>804, tower planes,
sail emblem, arch strata/headlands and chart contours
all read at target sizes and every MAD floor held;
grade A81<A89, paid4/6, 2D painterly vs his 3D
foreground — still NOT_WINNING on grade/art depth,
completion + banked + focal hierarchy are the gains.
NOT submitted.
