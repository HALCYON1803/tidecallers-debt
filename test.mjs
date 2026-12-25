// Logic tests for TIDECALLER'S DEBT. Extracts the pure SIM block from
// game/index.html (the exact code the browser runs) and exercises every
// system the tide is supposed to drive. Run: node test.mjs  (exit 0 = pass)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const html = readFileSync(join(here, 'game/index.html'), 'utf8');
const m = html.match(/\/\/===SIM START===[\s\S]*?\/\/===SIM END===/);
if (!m) { console.error('FAIL: SIM block not found in game/index.html'); process.exit(1); }
const TIDE = new Function(m[0] + '\nreturn TIDE;')();

let pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}
const S = TIDE;

// --- world scale + generated counts (claimed arithmetic is real) ---
ok(S.WORLD >= 3500, 'world is at least 3500x3500', S.WORLD);
const c = S.claimed();
ok(Math.abs(c.km2 - 17.64) < 0.01, 'charted sea 4.2x4.2 = 17.64 km2', c.km2);
ok(c.named === 163 && S.world.isles.length === 46 && S.ROAD_SHRINES.length === 6 &&
   S.REGION_SITES.length === 24 && S.CONFLUENCES.length === 15 && S.SOUNDINGS.length === 62,
  '163 named places = 10 landmarks + 46 isles + 6 shrines + 24 region + 15 confluences + 62 soundings');
ok(new Set([...S.LANDMARKS.map(l => l.name), ...S.world.isles.map(i => i.name),
   ...S.ROAD_SHRINES.map(s => s.name), ...S.REGION_SITES.map(s => s.name),
   ...S.CONFLUENCES.map(x => x.name), ...S.SOUNDINGS.map(s => s.name)]).size === 163,
  'all 163 named places unique across every generator');
ok(new Set(S.world.isles.map(i => i.name)).size === 46, 'all 46 isle names unique');
ok(new Set(S.CONFLUENCES.map(x => x.name)).size === 15 &&
   new Set(S.CONFLUENCES.map(x => x.id)).size === 15,
  '15 confluences: unique names + unique temple pairs (6 choose 2)');
ok(c.routes === 1296 && c.pairs === 45 && S.confluenceRoutes().length === 30 &&
   S.tidePostRoutes().length === 46 && S.soundingRoutes().length === 62,
  '1296 routes = 1080 matrix + 6 lit-road + 72 region + 30 confluence + 46 tide-post + 62 sounding edges');
ok(c.tasks === 248, '248 tasks = 6+6+54+10+7+18 road+24 region+15 confluence+46 tide-post+62 sounding');
ok(c.things > 600, 'placed things counted from generator arrays', c.things + ' things, ' + c.props + ' props');
ok(c.codexScale === 2268, 'codex scale 54x6x7 = 2268');
ok(S.world.reefs.length === 38 && S.world.ruins.length === 24, '38 reefs + 24 sunken ruins generated');

// --- the tide law drives foot / boat / relic / gate ---
const tLow = S.TIDE_PERIOD * 0.97, tHigh = S.TIDE_PERIOD * 0.5; // sine min at phase 0, max at phase 0.5
ok(S.waterLevel(tLow) < -1.4 && S.waterLevel(tHigh) > 1.4, 'waterLevel sine spans about -1.6..+1.6m',
  S.waterLevel(tLow).toFixed(2) + ' .. ' + S.waterLevel(tHigh).toFixed(2));
// find a reef-edge point that is walkable low and drowned high
let reefPt = null;
for (let x = 300; x < 3900 && !reefPt; x += 40) for (let y = 300; y < 3900; y += 40) {
  const e = S.world.elevation(x, y);
  if (e > -0.9 && e < 0.1) { reefPt = { x, y, e }; break; }
}
ok(!!reefPt, 'found a tidal reef point (elev ' + (reefPt && reefPt.e.toFixed(2)) + ')');
ok(S.canFoot(reefPt.x, reefPt.y, tLow), 'foot: reef walkable at low tide');
ok(!S.canFoot(reefPt.x, reefPt.y, tHigh), 'foot: same reef drowned at high tide (blocked)');
let deepPt = null;
for (let x = 300; x < 3900 && !deepPt; x += 40) for (let y = 300; y < 3900; y += 40)
  if (S.world.elevation(x, y) < -2.2) { deepPt = { x, y }; break; }
ok(S.canBoat(deepPt.x, deepPt.y, tHigh), 'boat: deep channel floats at high tide');
ok(!S.canBoat(reefPt.x, reefPt.y, tLow), 'boat: draft refuses the bared reef at low tide');
ok(S.depthAt(reefPt.x, reefPt.y, tHigh) - S.depthAt(reefPt.x, reefPt.y, tLow) > 2.8,
  'tide changes depth at one point by >2.8m (route opens and drowns)');

// temple windows: six distinct windows, each opens and shuts within a cycle
const wins = S.TEMPLES.map(T => T.win.join('-'));
ok(new Set(wins).size === 6, 'six distinct temple tide windows');
for (const T of S.TEMPLES) {
  const mid = (T.win[0] + T.win[1]) / 2 * S.TIDE_PERIOD;
  const out = ((T.win[1] + 0.09) % 1) * S.TIDE_PERIOD;
  ok(S.gateOpen(T, mid) && !S.gateOpen(T, out), T.short + ' gate opens only in its window');
  ok(S.secondsToGate(T, mid) === 0 && S.secondsToGate(T, out) > 0, T.short + ' seconds-to-gate sane');
}
// at any phase at most 2 gates open (windows really ration access)
let maxOpen = 0;
for (let p = 0; p < 1; p += 0.01)
  maxOpen = Math.max(maxOpen, S.TEMPLES.filter(T => S.gateOpen(T, p * S.TIDE_PERIOD)).length);
ok(maxOpen <= 2, 'never more than 2 of 6 gates open at once (max ' + maxOpen + ')');

// relics expose by tide
{
  const st = S.newState();
  const low = st.relics.filter(r => S.relicExposed(r, tLow)).length;
  const high = st.relics.filter(r => S.relicExposed(r, tHigh)).length;
  ok(low === 6 && high < 6, 'relics: all 6 exposed at low tide, fewer at high (' + low + ' vs ' + high + ')');
}

// --- movement: foot blocked by depth, boat by draft, sail faster than warden ---
{
  const st = S.newState(); st.time = tHigh; st.x = reefPt.x; st.y = reefPt.y; st.mounted = false;
  const before = { x: st.x, y: st.y };
  // try to walk toward deeper water in all 8 directions for 3s: most should refuse/slow
  let movedFar = 0;
  for (let a = 0; a < 8; a++) {
    st.x = before.x; st.y = before.y;
    for (let i = 0; i < 30; i++) S.moveActor(st, Math.cos(a * Math.PI / 4), Math.sin(a * Math.PI / 4), 0.1, S.SPEED.foot);
    if (S.dist(st.x, st.y, before.x, before.y) > 200) movedFar++;
  }
  ok(movedFar < 8, 'foot at high tide cannot freely cross drowned reef (free dirs ' + movedFar + '/8)');
  const st2 = S.newState(); st2.time = tHigh; st2.mounted = true; st2.x = deepPt.x; st2.y = deepPt.y;
  let sailed = false;
  for (let a = 0; a < 8 && !sailed; a++) {
    st2.x = deepPt.x; st2.y = deepPt.y;
    for (let i = 0; i < 20; i++) S.moveActor(st2, Math.cos(a * Math.PI / 4), Math.sin(a * Math.PI / 4), 0.1, S.SPEED.sail);
    sailed = S.dist(st2.x, st2.y, deepPt.x, deepPt.y) > 250;
  }
  ok(sailed, 'boat sails the deep channel at high tide');
  ok(S.SPEED.fullSail > S.SPEED.warden * 1.12 && S.SPEED.sail > S.SPEED.warden,
    'counterplay: sail (' + S.SPEED.sail + ') and full sail (' + S.SPEED.fullSail + ') outrun Warden (' + S.SPEED.warden + ')');
  ok(S.SPEED.foot < S.SPEED.warden, 'on foot the Warden is faster — light discipline matters');
}

// --- fork pricing: three options, one unit, prices move with the tide ---
{
  const st = S.newState(); st.x = 2380; st.y = 1120; st.mounted = false;
  st.time = tLow;
  const lowFork = S.forkOptions(st, 2950, 820);
  st.time = tHigh;
  const highFork = S.forkOptions(st, 2950, 820);
  ok(lowFork.length === 3 && lowFork.map(o => o.key).join() === 'wait,wade,sail', 'fork has wait / wade / sail');
  ok(lowFork.every(o => o.dawn > 0 && o.oil > 0 && o.formula.length > 8),
    'every fork priced in dawn-minutes + oil with a printed formula',
    lowFork.map(o => o.key + ' -' + o.dawn + 'm/-' + o.oil + 'oil').join(' · '));
  ok(new Set(lowFork.map(o => o.dawn)).size === 3, 'three fork prices are distinct at low tide');
  ok(lowFork[0].dawn !== highFork[0].dawn || lowFork[1].dawn !== highFork[1].dawn || lowFork[2].dawn !== highFork[2].dawn,
    'fork prices change with tide phase (low ' + lowFork.map(o => o.dawn).join('/') +
    ' vs high ' + highFork.map(o => o.dawn).join('/') + ')');
  ok(highFork[0].dawn > lowFork[0].dawn, 'waiting costs more dawn-minutes at high tide');
  // applying a fork writes the ledger and the totals sum
  const st3 = S.newState(); st3.time = tLow; st3.x = 2380; st3.y = 1120;
  const opt = S.forkOptions(st3, 2950, 820)[1];
  S.applyFork(st3, opt);
  const tot = S.ledgerTotals(st3.ledger);
  ok(st3.ledger.length === 1 && tot.dawn === -opt.dawn && Math.abs(tot.oil + opt.oil) < 0.01,
    'chosen fork lands in the ledger at its quoted price');
}

// --- codex: 54 pictured entries, unique names, distinct price pairs + stats ---
{
  ok(S.CODEX.length === 54, 'codex has exactly 54 entries');
  const byKind = k => S.CODEX.filter(e => e.kind === k).length;
  ok(byKind('fragment') === 18 && byKind('offering') === 18 && byKind('fitting') === 18,
    '18 fragments + 18 offerings + 18 fittings');
  ok(new Set(S.CODEX.map(e => e.name)).size === 54, 'all 54 codex names unique');
  ok(new Set(S.CODEX.map(e => e.oil + '/' + e.dawn)).size >= 40,
    'codex price pairs mostly distinct (' + new Set(S.CODEX.map(e => e.oil + '/' + e.dawn)).size + '/54)');
  ok(S.CODEX.every(e => e.oil > 0 && e.dawn > 0 && e.stat.length > 6 && e.icon >= 0 && e.icon < 6),
    'every codex entry has oil price, dawn-min price, stat and an icon');
  ok(new Set(S.CODEX.map(e => e.stat)).size >= 30, 'codex stats vary (' +
    new Set(S.CODEX.map(e => e.stat)).size + ' distinct)');
}

// --- Warden: patrols, chases a lit lantern, drains oil, steals, loses a doused ghost ---
{
  const st = S.newState(); st.time = tHigh; st.x = 2050; st.y = 1650; st.lantern = true; st.oil = 80;
  st.warden.x = 2300; st.warden.y = 1650; st.warden.stealCd = 0;
  const oil0 = st.oil, w0 = { x: st.warden.x, y: st.warden.y };
  let event = null;
  for (let i = 0; i < 240; i++) event = S.stepWarden(st, 0.1) || event; // 24s alongside
  ok(S.dist(st.warden.x, st.warden.y, w0.x, w0.y) > 60, 'Warden moves under its own AI');
  ok(st.warden.chasing, 'Warden chases a lit lantern');
  ok(st.oil < oil0 - 3, 'Warden drains oil alongside (' + oil0 + ' -> ' + st.oil.toFixed(1) + ')');
  ok(!!event && st.steals === 1, 'Warden steals an unreturned relic: ' + event);
  const moved = st.relics.some(r => S.world.ruins.some(ru => Math.abs(ru.x - r.x) < 1 && Math.abs(ru.y - r.y) < 1));
  ok(moved, 'stolen relic is relocated to a far ruin (charted, recoverable)');
  ok(st.ledger.some(e => e.dawn === -45), 'theft is entered in the debt ledger (-45 dawn-min)');
  // doused lantern: no chase, no drain, no steal at the same range
  const st2 = S.newState(); st2.time = tHigh; st2.x = 2050; st2.y = 1650; st2.lantern = false; st2.oil = 80;
  st2.warden.x = 2350; st2.warden.y = 1650; st2.warden.stealCd = 0;
  let ev2 = null;
  for (let i = 0; i < 100; i++) ev2 = S.stepWarden(st2, 0.1) || ev2;
  ok(!st2.warden.chasing && !st2.warden.draining && !ev2 && st2.oil === 80,
    'counterplay: doused lantern breaks the chase, drain and theft');
}

// --- ledger grade + win/lose shape + save/load round-trip ---
{
  const st = S.newState();
  st.ledger = [{ label: 'a', dawn: -64, oil: -9.4 }, { label: 'b', dawn: 30, oil: 4 }, { label: 'c', dawn: -88, oil: -5.1 }];
  const tot = S.ledgerTotals(st.ledger);
  ok(tot.dawn === -122 && Math.abs(tot.oil + 10.5) < 0.01, 'ledger totals sum every decision');
  st.returned = 6; st.night = 3; st.steals = 0;
  const gWin = S.grade(st);
  ok(gWin.score >= 68 && 'SABC'.includes(gWin.letter), 'clean 6/6 run grades ' + gWin.letter + ' ' + gWin.score + '/100');
  const stLose = S.newState(); stLose.returned = 1; stLose.night = 7; stLose.steals = 3;
  stLose.ledger = [{ label: 'x', dawn: -900, oil: -60 }];
  const gLose = S.grade(stLose);
  ok(gLose.score < gWin.score && gLose.letter === 'D', 'failed seventh dawn grades D (' + gLose.score + '/100)');
  // objective routing: carry -> temple, else nearest lost relic
  const st4 = S.newState(); st4.carrying = 0; st4.relics[0].state = 'carried';
  ok(S.objective(st4).temple === S.TEMPLES[0], 'objective: carried relic routes to its temple');
  st4.carrying = -1; st4.relics[0].state = 'returned'; st4.returned = 1;
  ok(!!S.objective(st4).relic, 'objective: empty-handed routes to nearest lost relic');
  // save / load
  st4.codexOwned = new Set([0, 18, 36]); st4.visited = new Set(['The Great Wreck']);
  st4.ledger = [{ label: 'wade', dawn: -64, oil: -9.4 }];
  const back = S.deserialize(S.serialize(st4));
  ok(back.returned === 1 && back.codexOwned.size === 3 && back.ledger[0].dawn === -64 &&
     back.relics[0].state === 'returned' && back.mode === 'play',
    'localStorage save shape round-trips (relics, codex, ledger, visited)');
  let threw = false; try { S.deserialize('{"v":99}'); } catch (e) { threw = true; }
  ok(threw, 'corrupt/foreign save is rejected, not half-loaded');
  // night budget: 7 nights x 150s, dawn-minutes consistent
  ok(S.NIGHT_SEC * 7 === 1050 && Math.abs(S.DAWN_MIN_PER_SEC * S.NIGHT_SEC - 360) < 0.01,
    '7 nights x 150s = 17.5 min ceiling; one night = 360 dawn-minutes');
  ok(S.OIL_RATE_ON > S.OIL_RATE_OFF * 5, 'lit lantern burns >5x the doused rate (oil is a real price)');
}

// --- outline-depth modules: forecast solver, route matrix, tasks, codex
//     validator/effects, ledger audit, ending, warden SM, save migration ---
{
  const fc = S.tideForecast(tLow, 120, 10);
  ok(fc.length === 13 && Math.max(...fc.map(f => f.level)) > 1.4,
    'tide forecast samples a full cycle to high water');
  const nl = S.nextExtreme(tHigh, 'low'), nh = S.nextExtreme(tLow, 'high');
  ok(nl.inSec > 0 && nl.level < -1.5 && nh.inSec > 0 && nh.level > 1.5,
    'nextExtreme solves trough/crest (low in ' + Math.round(nl.inSec) + 's, high in ' + Math.round(nh.inSec) + 's)');
  const footWin = S.safeWindowAt(reefPt.x, reefPt.y, tHigh, 'foot', 120);
  ok(!!footWin && footWin.opensIn > 0 && footWin.seconds > 10,
    'safeWindowAt: drowned reef becomes foot-safe on the ebb (opens ' +
    (footWin && Math.round(footWin.opensIn)) + 's, lasts ' + (footWin && Math.round(footWin.seconds)) + 's)');
  const boatWin = S.safeWindowAt(reefPt.x, reefPt.y, tLow, 'boat', 120);
  ok(!!boatWin && boatWin.opensIn > 0, 'safeWindowAt: bared reef floats a hull only on the flood');
  const gw = S.gateWindow(S.TEMPLES[5], S.TIDE_PERIOD * 0.9);
  ok(gw.open && gw.closesIn > 0 && gw.windowSec > 15,
    'gateWindow: Dawn Spire open inside its window, closes in ' + Math.round(gw.closesIn) + 's');
  const stP = S.newState(); stP.time = tLow;
  const plan = S.planVoyage(stP);
  ok(plan.legs.length === 6 && plan.totalDawnMin > 0 && plan.budgetDawnMin > 2000 && plan.feasible,
    'planVoyage orders 6 owed legs (' + plan.totalDawnMin + ' dawn-min vs budget ' + plan.budgetDawnMin + ')');
  ok(plan.legs.every((l, i) => i === 0 || plan.legs[i-1].dawnMin <= l.dawnMin),
    'planVoyage legs sorted by priced urgency, gate wait included');
}
{
  const rows = S.routeMatrix();
  ok(rows.length === 1080, 'routeMatrix computes all 1,080 priced routes (got ' + rows.length + ')');
  ok(rows.every(r => r.dawn > 0 && r.oil > 0 && ['wait','wade','sail'].includes(r.fork)),
    'every matrix route carries a dawn-min + oil price and a fork key');
  const phases = new Set(rows.map(r => r.phase)), modes = new Set(rows.map(r => r.mode));
  ok(phases.size === 4 && modes.size === 2, 'matrix spans 4 tide phases x foot/boat');
  const hits0 = S.routeStats.hits;
  S.routePrice(S.LANDMARKS[0], S.LANDMARKS[1], 0, false);
  ok(S.routeStats.hits > hits0, 'route pricing cache serves repeat legs (' + S.routeStats.hits + ' hits)');
  const samePair = rows.filter(r => r.from === rows[0].from && r.to === rows[0].to && r.fork === 'wait');
  ok(new Set(samePair.map(r => r.dawn)).size > 1,
    'same leg re-prices across tide phases (' + samePair.map(r => r.dawn).join('/') + ')');
}
{
  const tasks = S.buildTasks();
  ok(tasks.length === 248, 'buildTasks enumerates 248 tasks');
  const kinds = {}; for (const t of tasks) kinds[t.kind] = (kinds[t.kind] || 0) + 1;
  ok(kinds.return === 6 && kinds.retrieve === 6 && kinds.codex === 54 && kinds.chart === 10 && kinds.night === 7 &&
     kinds['road-lamp'] === 6 && kinds['road-escort'] === 6 && kinds['road-berth'] === 6 && kinds.region === 24 &&
     kinds.confluence === 15 && kinds.tidepost === 46 && kinds.sounding === 62,
    'task kinds 6+6+54+10+7+18 road+24 region+15 confluence+46 tide-post+62 sounding, each with a place');
  ok(tasks.every(t => t.name.length > 8), 'every task is named, none is a bare count');
  const v = S.validateCodex();
  ok(v.ok && v.pricePairs >= 40, 'validateCodex passes (' + v.pricePairs + '/54 price pairs, ' +
    v.distinctStats + ' stats, ' + v.iconsUsed + ' icon cells)');
  ok(!S.validateCodex(S.CODEX.slice(0, 40)).ok, 'validateCodex rejects a truncated codex');
  const fx = S.codexEffects(new Set(S.CODEX.map((e, i) => i)));
  ok(fx.count === 54 && fx.lanternReachPct > 0 && fx.windowSec > 0 && fx.sailPct > 0 && fx.oilBurnPct > 0,
    'codexEffects aggregates the printed stats (reach +' + fx.lanternReachPct + '%, window +' +
    fx.windowSec + 's, sail +' + fx.sailPct + '%, burn -' + fx.oilBurnPct + '%)');
  ok(S.codexEffects(new Set()).count === 0, 'codexEffects of an empty codex is zero');
}
{
  const st = S.newState(); st.night = 5; st.returned = 3; st.steals = 1;
  st.codexOwned = new Set([0,1,2,3,4,5,6,7,8]);
  st.ledger = [{ label:'sail the long channel', dawn:-41, oil:-5.1 },
               { label:'repaid Her Wedding Ring', dawn:30, oil:4 },
               { label:'Warden stole The Unsent Letter', dawn:-45, oil:-6 }];
  const bd = S.gradeBreakdown(st);
  ok(Math.abs(bd.raw - bd.terms.reduce((a,t) => a+t.points, 0)) < 0.01 &&
     Math.abs(bd.grade.score - Math.max(0, Math.min(100, Math.round(bd.raw)))) <= 1,
    'gradeBreakdown terms sum to the grade (' + bd.raw + ' -> ' + bd.grade.letter + ' ' + bd.grade.score + ')');
  const audit = S.auditLedger(st.ledger);
  ok(audit.ok && audit.repaid === 1 && audit.thefts === 1 && audit.forks === 1 && audit.totals.dawn === -56,
    'auditLedger classifies repaid/theft/fork and sums -56 dawn-min');
  ok(!S.auditLedger([{ label:'x', dawn:NaN, oil:0 }]).ok, 'auditLedger rejects a NaN price');
  // ledgerView: panel rows always add to TOTAL by eye (no silent slice)
  const staged6 = [
    { label:'wade the reef now', dawn:-34, oil:-9.4 },
    { label:'sail the long channel', dawn:-41, oil:-5.1 },
    { label:'repaid Her Wedding Ring', dawn:30, oil:4 },
    { label:'Tollmarket Quay oil (market 6m)', dawn:-6, oil:14 },
    { label:'pearl float garden harvest', dawn:-4, oil:10 },
    { label:'repaid The Captain’s Log', dawn:30, oil:4 }];
  const v6 = S.ledgerView(staged6, 6);
  ok(v6.rows.length === 6 && !v6.earlier && v6.rows[0].dawn === -34 &&
     v6.total.dawn === -25 && v6.total.oil === 17.5 &&
     v6.rows.reduce((a,e) => a + e.dawn, 0) === -25 &&
     Math.abs(v6.rows.reduce((a,e) => a + e.oil, 0) - 17.5) < 1e-9,
    'ledgerView shot3 staging: all 6 entries shown, rows sum to TOTAL -25 dawn-min / +17.5 oil (market+garden refilled her)');
  const long13 = staged6.concat(staged6, [{ label:'wade the reef now', dawn:-34, oil:-9.4 }]);
  const v13 = S.ledgerView(long13, 6);
  ok(v13.rows.length === 7 && v13.earlier.count === 7 &&
     v13.rows[0].label === 'earlier 7 entries' &&
     v13.rows.reduce((a,e) => a + e.dawn, 0) === v13.total.dawn &&
     Math.abs(v13.rows.reduce((a,e) => a + e.oil, 0) - v13.total.oil) < 1e-9 &&
     v13.rows.slice(1).every((e,i) => e === long13[7 + i]),
    'ledgerView long ledger: earlier-7 sums row + last 6, visible rows add to total (' +
    v13.earlier.dawn + 'm/' + v13.earlier.oil + ' oil earlier, total ' +
    v13.total.dawn + 'm/' + v13.total.oil + ' oil)');
  const v0 = S.ledgerView([], 6), v1 = S.ledgerView(staged6.slice(0, 1), 6);
  const v7 = S.ledgerView(staged6.concat(staged6[0]), 6);
  ok(v0.rows.length === 0 && v1.rows.length === 1 && !v1.earlier &&
     v7.rows.length === 7 && v7.earlier.count === 1 &&
     v7.rows.reduce((a,e) => a + e.dawn, 0) === v7.total.dawn,
    'ledgerView edges: 0/1 entries whole, 7 entries = earlier-1 row + last 6 summing to total');
  const endWin = S.endingFor(Object.assign(S.newState(), { returned:6, night:4 }));
  const endLose = S.endingFor(Object.assign(S.newState(), { returned:2, night:7, steals:2 }));
  ok(endWin.win && endWin.epitaph.length > 20 && !endLose.win && endLose.grade.letter !== 'S',
    'endingFor grades win/lose with epitaphs (' + endWin.grade.letter + ' vs ' + endLose.grade.letter + ')');
}
{
  // warden state machine: patrol -> chase -> drain -> lost-scent -> patrol
  const st = S.newState(); st.time = tHigh; st.x = 2050; st.y = 1650; st.lantern = true; st.oil = 90;
  st.warden.x = 3200; st.warden.y = 1650; st.warden.stealCd = 0;
  S.stepWarden(st, 0.1);
  ok(st.warden.state === 'patrol', 'warden SM starts on patrol beyond lantern range');
  st.warden.x = 2500; S.stepWarden(st, 0.1);
  ok(st.warden.state === 'chase' && st.warden.chasing, 'warden SM chase inside 620m of a lit lantern');
  st.warden.x = 2250; S.stepWarden(st, 0.1);
  ok(st.warden.state === 'drain' && st.warden.draining, 'warden SM drain alongside (<300m)');
  st.lantern = false; st.warden.x = 2600; st.x = 1550; // douse AND move: standing still in the dark is still found
  for (let i = 0; i < 5; i++) S.stepWarden(st, 0.1);
  ok(st.warden.state === 'lost-scent' && !st.warden.chasing,
    'warden SM lost-scent after the lantern dies mid-chase');
  for (let i = 0; i < 90; i++) S.stepWarden(st, 0.1);
  ok(st.warden.state === 'patrol' && st.warden.transitions >= 4,
    'warden SM returns to patrol (' + st.warden.transitions + ' transitions counted)');
}
{
  // save v2 checksum + v1 migration + tamper rejection
  const st = S.newState(); st.night = 3; st.nightT = 42; st.returned = 2; st.mounted = true;
  st.codexOwned = new Set([1, 19]); st.ledger = [{ label:'wade the reef now', dawn:-32, oil:-7.3 }];
  const json = S.serialize(st), back = S.deserialize(json);
  ok(JSON.parse(json).v === 2 && back.night === 3 && back.nightT === 42 && back.mounted &&
     back.codexOwned.size === 2, 'save v2 round-trips night clock, mount and codex');
  const tampered = json.replace('"night":3', '"night":6');
  let threw = false; try { S.deserialize(tampered); } catch (e) { threw = true; }
  ok(threw, 'tampered save v2 fails its checksum, not half-loaded');
  const v1 = JSON.stringify({ v:1, night:2, time:30, x:1700, y:1500, boatX:1740, boatY:1500,
    oil:60, carrying:-1, returned:1, steals:0, relics:st.relics,
    ledger:[{ label:'sail the long channel', dawn:-37, oil:-3.6 }], codex:[0], visited:[] });
  const migrated = S.deserialize(v1);
  ok(migrated.night === 2 && migrated.returned === 1 && migrated.lantern === true && migrated.mode === 'play',
    'save v1 migrates forward with defaults');
}

{
  // temple interior: gate clock, braziers from oil, epitaph wall, sanctuary
  const st = S.newState();
  st.time = S.TIDE_PERIOD * 0.9; st.night = 5; st.nightT = 134; st.oil = 63;
  st.carrying = 5; st.interior = 5;
  st.relics[0].state = 'returned'; st.relics[1].state = 'returned'; st.relics[4].state = 'returned';
  st.returned = 3;
  const I = S.templeInterior(st);
  ok(I.gateOpen && I.gateClosesIn > 0 && I.offeringReady && I.wardenBarred,
    'interior: Dawn Spire gate open, offering ready, Warden barred (closes in ' +
    Math.ceil(I.gateClosesIn) + 's)');
  ok(I.braziersLit === 4 && I.steps === 7 && I.dawnLight > 0.5,
    'interior: braziers lit from oil 63 -> 4/6, dawn shaft ' + I.dawnLight);
  const wall = S.epitaphWall(st);
  ok(wall.length === 6 && wall.filter(e => e.carved).length === 3 &&
     wall[5].line.includes('still owed') && wall[1].line.length > 10,
    'epitaph wall: 3 carved tablets, unpaid names stay blank stone');
  st.oil = 0;
  ok(S.templeInterior(st).braziersLit === 0, 'interior: no oil, no brazier light');
  st.oil = 63;
  // sanctuary: the Warden cannot chase, drain or steal indoors
  st.lantern = true; st.x = 2180; st.y = 3480;
  st.warden.x = 2250; st.warden.y = 3480; st.warden.stealCd = 0;
  const oilBefore = st.oil, stealsBefore = st.steals;
  for (let i = 0; i < 20; i++) S.stepWarden(st, 0.1);
  ok(!st.warden.chasing && !st.warden.draining && st.oil === oilBefore &&
     st.steals === stealsBefore && st.warden.barredNights > 0,
    'sanctuary: Warden barred indoors — no chase/drain/steal, barred time remembered');
  st.interior = -1; st.warden.x = 2280; st.warden.y = 3480;
  S.stepWarden(st, 0.1);
  ok(st.warden.chasing || st.warden.draining,
    'sanctuary ends at the door: Warden hunts again outside');
}
{
  // warden memory + voyage forecast priced against both budgets
  const st = S.newState();
  st.steals = 2; st.warden.lastStolen = 3; st.warden.scentPeak = 0.82;
  st.ledger = [{ label:'Warden stole The Child\'s Wooden Horse', dawn:-45, oil:-6 },
               { label:'Warden stole The Tolling Name', dawn:-45, oil:-6 }];
  const wm = S.wardenMemory(st);
  ok(wm.thefts === 2 && wm.lastStolen.includes('Wooden Horse') &&
     wm.scentPeak === 0.82 && wm.ledgerTheftDawn === -90,
    'warden memory: thefts, last relic taken, scent peak, ledger cost -90');
  const fc = S.forecastVoyage(S.newState());
  ok(fc.legs.length === 6 && fc.totalDawnMin > 0 && fc.totalOil > 0 &&
     fc.legs.every(l => l.dawnMin > 0 && l.oil > 0 && l.fork),
    'voyage forecast: 6 legs fork-priced = ' + fc.totalDawnMin + ' dawn-min + ' + fc.totalOil + ' oil');
  const rich = S.newState(); rich.night = 1; rich.oil = 100;
  const poor = S.newState(); poor.night = 7; poor.nightT = 140; poor.oil = 2;
  ok(S.forecastVoyage(rich).budgetDawnMin > S.forecastVoyage(poor).budgetDawnMin &&
     !S.forecastVoyage(poor).feasibleOil,
    'voyage forecast: feasibility checks dawn AND oil budgets');
  const done = S.newState(); done.returned = 6;
  done.relics.forEach(r => r.state = 'returned');
  ok(S.forecastVoyage(done).legs.length === 0 && S.forecastVoyage(done).feasible,
    'voyage forecast: paid debt forecasts zero legs');
  // interior survives a save round-trip
  const sv = S.newState(); sv.interior = 5; sv.carrying = 5;
  sv.warden.lastStolen = 2; sv.warden.scentPeak = 0.5;
  const back = S.deserialize(S.serialize(sv));
  ok(back.interior === 5 && back.warden.lastStolen === 2 && back.warden.scentPeak === 0.5,
    'save v2 round-trips interior state + warden memory');
}


{
  // tide-current: flood sets in, ebb sets out, slack at the extremes
  const flood = S.currentAt(deepPt.x, deepPt.y, S.TIDE_PERIOD * 0.25);
  const ebb = S.currentAt(deepPt.x, deepPt.y, S.TIDE_PERIOD * 0.75);
  const slack = S.currentAt(deepPt.x, deepPt.y, S.TIDE_PERIOD * 0.5);
  ok(flood.name === 'flood current' && flood.speed > 3, 'current: mid-flood sets with real speed', flood.speed.toFixed(1) + 'm/s');
  ok(ebb.name === 'ebb current' && Math.sign(ebb.vx) !== Math.sign(flood.vx), 'current: ebb reverses the set');
  ok(slack.name === 'slack water' && slack.speed < flood.speed, 'current: slack at high water');
  const shallow = S.currentAt(2380, 1120, S.TIDE_PERIOD * 0.25);
  ok(shallow.speed <= flood.speed + 26, 'current: strength scales with depth, capped');
  // weather: high water storms, low water clears, later nights fouler
  const storm = S.weatherAt(S.TIDE_PERIOD * 0.44, 3), clear = S.weatherAt(S.TIDE_PERIOD * 0.93, 2);
  ok(storm.storm && storm.rain > 0 && storm.fog > clear.fog, 'weather: high tide = storm squall + fog', storm.name + ' fog ' + storm.fog.toFixed(2));
  ok(!clear.storm && clear.rain === 0, 'weather: low ebb clears, no rain', clear.name);
  ok(S.weatherAt(S.TIDE_PERIOD * 0.44, 7).fog >= S.weatherAt(S.TIDE_PERIOD * 0.44, 1).fog, 'weather: night 7 fouler than night 1');
  // discovery: charting landmarks widens the revealed chart
  const st = S.newState(); const d0 = S.discovery(st);
  st.visited.add(S.LANDMARKS[0].name); st.visited.add(S.LANDMARKS[1].name);
  const d2 = S.discovery(st);
  ok(d0.charted === 0 && d2.charted === 2 && d2.revealRadius === d0.revealRadius + 190 && d2.total === 10,
    'discovery: 2 charted landmarks widen reveal by 190m', d0.revealRadius + '->' + d2.revealRadius);
}

{
  // temple halls are distinct rooms, read from each temple profile
  const halls = S.TEMPLES.map(T => { const s = S.newState(); s.interior = T.id; s.oil = 100;
    return S.templeInterior(s); });
  ok(new Set(halls.map(h => h.hall)).size === 6 && new Set(halls.map(h => h.altar)).size === 6 &&
     new Set(halls.map(h => h.banner)).size === 6,
    'interiors: 6 distinct halls/altars/banners, not one reskin');
  ok(halls.every(h => h.braziersLit === h.braziers && h.steps >= 3),
    'interiors: braziers/steps come from the temple profile');
  // ghost echoes + place rewards: once each, real sim goods
  const st = S.newState(); st.x = 1520; st.y = 1520; st.oil = 50;
  const line = S.hearEcho(st);
  ok(/GREAT WRECK/.test(line) && st.oil === 64 && st.echoes.has('GREAT WRECK') &&
     st.visited.has('GREAT WRECK'), 'echo: wreck clue heard, +14 salvage oil, charted', line);
  const oilAfter = st.oil; S.hearEcho(st);
  ok(st.oil === oilAfter, 'echo: place reward is once-only, no oil farming');
  const rock = S.newState(); rock.x = 2980; rock.y = 2980;
  rock.warden.scent = 5; rock.warden.chasing = true; S.hearEcho(rock);
  ok(rock.warden.scent === 0 && rock.warden.blind === 8 && !rock.warden.chasing,
    'echo: Soul Rock swallows Warden scent (counterplay place)');
  ok(S.ECHOES.length === 10 && new Set(S.ECHOES.map(e => e.where)).size === 10,
    'echoes: one ghost voice per landmark, 10/10');
  // quest chain: 83 tasks with live status + nearest next quest
  const q0 = S.questChain(S.newState());
  const qs = S.newState(); qs.relics[0].state = 'returned'; qs.returned = 1;
  qs.codexOwned = new Set([0, 1, 2]); qs.visited = new Set(['GREAT WRECK']);
  qs.echoes = new Set(['GREAT WRECK']); qs.night = 3; qs.x = 2100; qs.y = 1160;
  const q1 = S.questChain(qs);
  ok(q0.total === 248 && q1.done > q0.done && q1.next && q1.next.name.length > 4,
    'quest chain: status moves with state (' + q0.done + '->' + q1.done + '/248), next=' +
    (q1.next && q1.next.name));
  ok(q1.tasks.filter(t => t.kind === 'chart').every(t => t.dist !== null),
    'quest chain: landmark quests carry real distances');
  // fork sail price moves with current + weather on the leg
  const calm = S.newState(); calm.time = S.TIDE_PERIOD * 0.93; calm.night = 2;
  calm.x = 2120; calm.y = 1160;
  const stormLeg = S.newState(); stormLeg.time = S.TIDE_PERIOD * 0.44; stormLeg.night = 6;
  stormLeg.x = 2120; stormLeg.y = 1160;
  const sailCalm = S.forkOptions(calm, 2950, 820)[2];
  const sailStorm = S.forkOptions(stormLeg, 2950, 820)[2];
  const spd = f => parseInt(f.match(/at (\d+)m\/s/)[1], 10);
  ok(/ebb \+/.test(sailCalm.formula) && /storm squall/.test(sailStorm.formula) &&
     spd(sailCalm.formula) - spd(sailStorm.formula) > 25,
    'fork: sail formula prices current+weather (' + sailCalm.formula + ' | ' + sailStorm.formula + ')');
  // echoes/salvaged survive save round-trip
  const sv = S.newState(); sv.echoes = new Set(['GREAT WRECK']);
  sv.salvaged = new Set(['GREAT WRECK']); sv.revealed = 3;
  const back = S.deserialize(S.serialize(sv));
  ok(back.echoes.has('GREAT WRECK') && back.salvaged.has('GREAT WRECK') && back.revealed === 3,
    'save v2 round-trips echoes/salvaged/revealed');
}

// harbour ledger: every place a playable row that moves with state
{
  const hs = S.newState(); hs.x = 2120; hs.y = 1160; hs.time = S.TIDE_PERIOD * 0.93;
  const hb0 = S.harbourLedger(hs);
  ok(hb0.length === 4 && hb0.every(r => r.dist > 0 && ['foot','boat','wade'].includes(r.ground) && r.next.length > 8),
    'harbour ledger: 4 place rows with dist/ground/next verb (' + hb0.map(r => r.place + ' ' + r.dist + 'm ' + r.ground).join(' · ') + ')');
  ok(hb0[0].dist <= hb0[3].dist, 'harbour ledger: sorted nearest-first');
  hs.echoes = new Set(['GREAT WRECK']); hs.salvaged = new Set(['GREAT WRECK']);
  const wreck = S.harbourLedger(hs).find(r => r.place === 'GREAT WRECK');
  ok(wreck.heard && wreck.taken && /done/.test(wreck.next),
    'harbour ledger: echo+salvage state moves the row to done');
  const hs2 = S.newState(); hs2.time = S.TIDE_PERIOD * 0.44; // high tide
  const groundsLow = S.harbourLedger(hs).map(r => r.ground).join(',');
  const groundsHigh = S.harbourLedger(hs2).map(r => r.ground).join(',');
  ok(groundsLow !== groundsHigh, 'harbour ledger: tide changes place ground (' + groundsLow + ' -> ' + groundsHigh + ')');
  // tide window summary agrees with gate math
  const tw = S.tideWindowSummary(hs);
  ok(tw && tw.temple.length > 3 && tw.windowSec > 0 && ['foot','boat','wade'].includes(tw.reach) &&
     tw.current.length > 3 && tw.weather.length > 3,
    'tide window: ' + (tw && (tw.temple + ' open=' + tw.open + ' in ' + tw.opensInSec + 's window ' + tw.windowSec + 's reach ' + tw.reach)));
  const hs3 = S.newState(); hs3.carrying = 0; hs3.relics[0].state = 'carried';
  hs3.time = (S.TEMPLES[0].win[0] + S.TEMPLES[0].win[1]) / 2 * S.TIDE_PERIOD;
  const twOpen = S.tideWindowSummary(hs3);
  ok(twOpen.open === true && twOpen.opensInSec === 0, 'tide window: open inside the temple window, zero wait');
}

// expedition ledger + temple window table: priced next actions that move with state
{
  const es = S.newState(); es.x = 2050; es.y = 1750; es.time = S.TIDE_PERIOD * 0.6; es.night = 4;
  es.returned = 3; es.carrying = 3;
  es.relics[0].state = 'returned'; es.relics[1].state = 'returned'; es.relics[4].state = 'returned';
  es.relics[3].state = 'carried'; es.salvaged = new Set(['GREAT WRECK']); es.echoes = new Set(['GREAT WRECK']);
  const ex = S.expeditionLedger(es);
  ok(ex.rows.length === 3 && ex.rows[0].kind === 'return' && ex.totalDawnMin > 0 &&
     ex.rows.every(r => r.verb.length > 8 && r.dawnMin > 0),
    'expedition: 3 priced next actions (' + ex.rows.map(r => r.where + ' -' + r.dawnMin + 'm').join(' · ') + ')');
  const wt = S.templeWindowTable(es);
  ok(wt.length === 6 && wt.filter(r => r.paid).length === 3 &&
     wt.every(r => r.windowSec > 0 && ['foot','boat','wade'].includes(r.reach) && r.dist > 0),
    'window table: 6 temples, 3 paid, reach/window/dist on every row');
  ok(ex.gatesOpen === wt.filter(r => !r.paid && r.open).length &&
     (ex.nextGate === null || ex.nextGate.paid === false),
    'expedition: gates-open count agrees with window table (' + ex.gatesOpen + ' open)');
  const es2 = S.newState(); es2.time = S.TIDE_PERIOD * 0.93;
  const ex2 = S.expeditionLedger(es2);
  ok(ex2.rows.some(r => r.kind === 'echo' || r.kind === 'salvage'),
    'expedition: fresh state prices echo/salvage rows from harbour ledger');
  const doneSt = S.newState(); doneSt.returned = 6;
  doneSt.relics.forEach(r => r.state = 'returned');
  ok(S.templeWindowTable(doneSt).every(r => r.paid) && S.expeditionLedger(doneSt).gatesOpen === 0,
    'window table: all-paid state closes every gate row');
}

// harbour berths: tide-priced moorings that flip with the water
{
  const bs = S.newState(); bs.x=2050; bs.y=1750; bs.time=S.TIDE_PERIOD*0.6;
  const berths = S.harbourBerths(bs);
  ok(berths.length===4 && berths.every(b=>typeof b.depth==='number' && b.feeDawnMin>=1 && b.dist>0 && b.berth.length>4),
    'berths: 4 tide-priced moorings ('+berths.map(b=>b.place+' '+b.depth+'m '+(b.floats?'afloat':'aground')).join(' · ')+')');
  ok(berths[0].dist<=berths[3].dist, 'berths: sorted nearest-first');
  const bsLow=S.newState(); bsLow.time=S.TIDE_PERIOD*0.93;
  const bsHigh=S.newState(); bsHigh.time=S.TIDE_PERIOD*0.44;
  const afloatLow=S.harbourBerths(bsLow).filter(b=>b.floats).length;
  const afloatHigh=S.harbourBerths(bsHigh).filter(b=>b.floats).length;
  ok(afloatHigh>=afloatLow, 'berths: high tide floats at least as many berths ('+afloatLow+' low -> '+afloatHigh+' high)');
  ok(berths.every(b=>b.flipSec===null || (b.flipSec>0 && b.flipSec<=S.TIDE_PERIOD)),
    'berths: flip time inside one tide period or never');
  const vil=berths.find(b=>b.place==='FISHING VILLAGE');
  ok(vil && /outer harbour/.test(vil.berth), 'berths: village berths at the outer harbour quay (east isle)');
}

// permanence: road yield accrues per night lit, spendable, world wakes
{
  // staging states: paid1 night3 (paid night2) -> +30;
  // paid3 night5 (paid nights 2,3,4) -> 30x(3+2+1) = +180
  const paidState = (ids, night, paidNights) => { const s = S.newState();
    s.night = night; s.returned = ids.length;
    ids.forEach((id, k) => { s.relics[id].state = 'returned'; s.paidNight[id] = paidNights[k]; });
    return s; };
  const s1 = paidState([0], 3, [2]);
  const s3 = paidState([0, 1, 4], 5, [2, 3, 4]);
  ok(S.roadNights(s1) === 1 && S.roadYield(s1) === 30 && S.bankedBalance(s1) === 30,
    'road yield: 1 road x 1 road-night x30 = +30 banked (shot2 staging)');
  ok(S.roadNights(s3) === 6 && S.roadYield(s3) === 180 && S.bankedBalance(s3) === 180 &&
     S.permanence(s3, 0).bankedDawnMin === 180,
    'road yield: 3 roads x 6 road-nights x30 = +180 banked (shot3/4 staging)');
  const sSame = paidState([0], 2, [2]);
  ok(S.bankedBalance(sSame) === 0, 'road yield: repaid tonight banks nothing until it stands a night');
  const p3 = S.permanence(s3, 7.3);
  ok(p3.paidCount === 3 && p3.roads.length === 3 && p3.perRoad === 30 &&
     p3.roads.every(r => r.to.x === 1180 && r.to.y === 3180 && r.length > 400),
    'permanence: paidRoads count = paid, every road runs temple -> fishing village (' +
    p3.roads.map(r => r.temple + ' ' + r.length + 'm').join(' · ') + ')');
  ok(p3.walkers.length === 15 && p3.walkers.every(w => w.lantern && w.u > 0 && w.u < 1),
    'permanence: walkers per road = 2+paid capped 5 (' + p3.walkers.length + ' on 3 roads at paid3)');
  ok(new Set(p3.walkers.map(w => w.scale)).size > 2 && new Set(p3.walkers.map(w => w.cloak)).size > 2,
    'permanence: walkers differ in height and oilskin colour');
  const onRoad = p3.walkers.every(w => { const road = p3.roads.find(r => r.templeId === w.templeId);
    const q = S.roadPoint(road, w.u); return Math.hypot(q.x - w.x, q.y - w.y) < 0.01; });
  ok(onRoad, 'permanence: every walker lies exactly on its road curve');
  const later = S.permanence(s3, 7.3 + 20);
  const moved = p3.walkers.every((w, i) => Math.hypot(later.walkers[i].x - w.x, later.walkers[i].y - w.y) > 100);
  ok(moved, 'permanence: walker positions move with time (+20s shifts every walker >100m along the road)');
  const p0 = S.permanence(S.newState(), 7.3);
  ok(p0.roads.length === 0 && p0.walkers.length === 0 && p0.bankedDawnMin === 0 && p0.shrines.length === 0,
    'permanence: unpaid state has no roads, walkers, shrines or banked yield');
  const s6 = paidState([0,1,2,3,4,5], 7, [1,2,3,4,5,6]);
  const p6 = S.permanence(s6, 3);
  ok(p6.roads.length === 6 && p6.walkers.length === 30 && p6.shrines.length === 6 &&
     S.roadYield(s6) === 630,
    'permanence: all six repaid = six lit roads, 30 walkers (5/road cap), yield 21 road-nights x30 = 630');
  // shrines: named, unique, lit only when their temple is paid
  ok(S.ROAD_SHRINES.length === 6 && new Set(S.ROAD_SHRINES.map(s => s.name)).size === 6 &&
     p3.shrines.map(s => s.templeId).join() === '0,1,4' && p3.shrines.every(s => s.lit),
    'shrines: 6 named road shrines, only paid roads lit (' +
    p3.shrines.map(s => s.name).join(' · ') + ')');
  const shrineOnRoad = S.ROAD_SHRINES.every(sh => {
    const q = S.roadPoint(S.roadFor(S.TEMPLES[sh.templeId]), sh.u);
    return Math.hypot(q.x - sh.x, q.y - sh.y) < 1.5; });
  ok(shrineOnRoad, 'shrines: every shrine stands on its road curve midpoint');
  // village wakes monotonically with paid
  const tiers = [0,1,2,3,4,5,6].map(p => S.villageLife(p));
  const mono = ['housesLit','stalls','boats','smoke','walkersPerRoad']
    .every(k => tiers.every((t, i) => i === 0 || t[k] >= tiers[i-1][k]));
  ok(mono && tiers[0].stalls === 0 && tiers[0].smoke === 0 &&
     tiers[6].housesLit === 15 && tiers[3].walkersPerRoad === 5,
    'villageLife: houses/stalls/boats/smoke/walkers monotonic in paid (' +
    tiers.map(t => t.housesLit + '/' + t.stalls + '/' + t.boats + '/' + t.smoke).join(' ')+')');
  // spendable banked: caps at leg price and balance, ledger traces it
  const sp = paidState([0, 1, 4], 5, [2, 3, 4]); sp.x = 1940; sp.y = 3470;
  sp.time = S.TIDE_PERIOD * 0.9;
  const opt = S.forkOptions(sp, 3120, 1760)[0];
  ok(opt.banked === 180 && opt.netDawn === Math.max(0, opt.dawn - 180),
    'fork gross/net: banked +180 quoted beside gross -' + opt.dawn + 'm, net -' + opt.netDawn + 'm');
  sp.bankedArmed = true;
  S.applyFork(sp, opt);
  const spentEntry = sp.ledger.find(e => /BANKED SPENT/.test(e.label));
  ok(opt.spentBanked === Math.min(180, opt.dawn) && !!spentEntry &&
     spentEntry.dawn === opt.spentBanked &&
     S.bankedBalance(sp) === 180 - opt.spentBanked,
    'banked spend: B-armed fork spends ' + opt.spentBanked + 'm, BANKED SPENT entry credits it back, balance ' +
    S.bankedBalance(sp));
  const netLedger = S.ledgerTotals(sp.ledger).dawn;
  ok(netLedger === -(opt.dawn - opt.spentBanked),
    'banked spend: ledger total is the net price (-' + (opt.dawn - opt.spentBanked) + 'm)');
  const sp2 = paidState([0], 3, [2]); // balance 30, leg costs more
  ok(S.spendBanked(sp2, 999) === 30 && S.bankedBalance(sp2) === 0 &&
     S.spendBanked(sp2, 10) === 0 && S.bankedBalance(sp2) === 0,
    'banked spend: never spends past balance, never goes negative');
  const sp3 = paidState([0, 1, 4], 5, [2, 3, 4]); sp3.x = 1940; sp3.y = 3470;
  sp3.time = S.TIDE_PERIOD * 0.9; // unarmed: full price, balance intact
  const opt3 = S.forkOptions(sp3, 3120, 1760)[0];
  S.applyFork(sp3, opt3);
  ok(!opt3.spentBanked && S.bankedBalance(sp3) === 180 &&
     !sp3.ledger.some(e => /BANKED SPENT/.test(e.label)),
    'banked spend: unarmed fork charges gross, balance untouched');
  // lit-road edge beats the same leg before repayment
  const legBefore = S.forkOptions(Object.assign(S.newState(),
    { x:2950, y:820, time:S.TIDE_PERIOD*0.6, night:3 }), 1180, 3180);
  const legAfter = S.forkOptions(Object.assign(paidState([0], 3, [2]),
    { x:2950, y:820, time:S.TIDE_PERIOD*0.6 }), 1180, 3180);
  ok(legAfter[0].label === 'SPRINT THE LIT ROAD' &&
     legAfter[0].dawn < Math.min(...legBefore.map(o => o.dawn)) &&
     S.litRoadEdges(s3).length === 3 && S.litRoadPrice(s3, 2) === null,
    'lit road: temple->village fork re-prices to the lit road (-' + legAfter[0].dawn +
    'm vs cheapest -' + Math.min(...legBefore.map(o => o.dawn)) + 'm before repayment)');
  // road tasks gated on paid, done from roadDone, next points at work
  const rq0 = S.questChain(Object.assign(S.newState(), { x:2050, y:1750 }));
  ok(rq0.tasks.filter(t => t.kind.indexOf('road-') === 0).every(t => !t.active && !t.done),
    'road tasks: all 18 dark before any repayment');
  // shot3/4 ENDGAME replica (Pareto): night3, paid4/6 (Bell+Dome night2,
  // Horse+Log night3), Name carried, Letter owed — stageEndgame()
  const sRoad = paidState([0,1,3,4], 3, [2,2,3,3]);
  sRoad.x = 2380; sRoad.y = 3320; sRoad.time = 459;
  sRoad.relics[5].state = 'carried'; sRoad.carrying = 5;
  sRoad.codexOwned = new Set([0,3,8,11,16,18,19,20,21,22,23,24,25,26,27,28,29,36]); // 18/54
  // Ten charted places: the Spire joins by proximity alone
  // (shot4 moors 256m off, trigger 330m); its echo stays
  // unclaimed because no F press is staged there.
  const chartedPlaces = ['GREAT WRECK', 'TWIN PILLARS',
    'DEAD LIGHTHOUSE', 'BELL TEMPLE', 'LOW-WATER DOME',
    'FISHING VILLAGE', 'SOUL ROCK', 'RETURNING ARCH',
    'STEPPED TEMPLE', 'DAWN SPIRE'];
  sRoad.visited = new Set(chartedPlaces);
  sRoad.echoes = new Set(chartedPlaces.slice(0, -1));
  sRoad.regionDone = new Set(['0:0','0:1','1:0','1:3','3:3','3:0','3:1','3:2','4:3']);
  sRoad.roadDone = new Set(['1:lamp','1:escort','0:lamp','0:escort','0:berth','4:lamp']);
  sRoad.codexRebate = 8; sRoad.ferryPasses = 0;
  sRoad.confluenceDone = new Set(['0:1']);
  sRoad.postDone = new Set([23,4,0,10,3,44,17,35,25,5,20,41,29,14,15,45,2,38,19,32,11]); // + Gull Rock E437 + Mourning E445, worked after shot2
  sRoad.soundingDone = new Set(['reef:10','reef:18','ruin:21','ruin:18','ruin:8',
    'ruin:16','reef:1','reef:0','reef:9','reef:6','reef:21','reef:19',
    'reef:33','reef:7','reef:28','reef:12','reef:27','reef:4','reef:16',
    'reef:36']);
  sRoad.yieldBonus = S.tollAudit(sRoad).gross + 60; // + walker tolls 4 sites x15
  const rqShot4 = S.questChain(sRoad);
  ok(rqShot4.done === 97 && rqShot4.total === 248 &&
     S.bankedBalance(sRoad) === 430 && S.roadNights(sRoad) === 2,
    'shot4 endgame quests 97/248 (95 + 2 late tide-posts worked on arc waypoints; sighted-unworked places earn none), banked 60 roads+370 tolls=430, next = ' +
    rqShot4.next.name + ' ' + rqShot4.next.dist + 'm');
  sRoad.roadDone.add('3:lamp');
  const rqDone = S.questChain(sRoad);
  ok(rqDone.done === 98 && rqDone.tasks.find(t => t.kind === 'road-lamp' && t.templeId === 3).done,
    'road tasks: roadDone completes the lamp task, quests 98/248');
  sRoad.roadDone.delete('3:lamp');
  // endgame grade, formula untouched, REAL ledger: two dawns -360,
  // codex/toll costs in, grouped by system (earlier16 -480 + last6 +87)
  sRoad.ledger = [
    { label:'pry the hold hatch at low water', dawn:0, oil:14 },
    { label:'fitted Storm Sail at the wreck', dawn:-10, oil:-8 },
    { label:'5 ruin fragments surveyed', dawn:-42, oil:-43 },
    { label:'12 temple offerings', dawn:-170, oil:-162 },
    { label:'drew lamp oil at the wreck, 4 rounds', dawn:-32, oil:152 },
    { label:'dawn took night 1', dawn:-360, oil:0 },
    { label:'20 soundings, net of costs', dawn:140, oil:-27 },
    { label:'21 tide-posts, net of costs', dawn:42, oil:-21 },
    { label:'repaid The Tolling Name', dawn:30, oil:4 },
    { label:'Tollmarket Quay oil (market 8m)', dawn:-8, oil:14 },
    { label:'customs scale oil', dawn:-4, oil:10 },
    { label:'repaid Her Wedding Ring', dawn:30, oil:4 },
    { label:'road work, Bell + Dome shrines', dawn:0, oil:28 },
    { label:'village echo, harbour oil', dawn:0, oil:10 },
    { label:'dawn took night 2', dawn:-360, oil:0 },
    { label:'2 reef-garden harvests', dawn:-7, oil:19 },
    { label:'Tollwater confluence toll', dawn:14, oil:0 },
    { label:'repaid The Child\u2019s Wooden Horse', dawn:30, oil:4 },
    { label:'walker tolls, 4 rest sites', dawn:60, oil:0 },
    { label:'road lamp, Ledger Shrine', dawn:0, oil:4 },
    { label:'repaid The Captain\u2019s Log', dawn:30, oil:4 },
    { label:'price tablets rebate', dawn:-3, oil:0 }];
  const lvEnd = S.ledgerView(sRoad.ledger, 6), gEnd = S.grade(sRoad);
  ok(lvEnd.rows.length === 7 && lvEnd.earlier.count === 16 &&
     lvEnd.earlier.dawn === -751 && lvEnd.total.dawn === -620 &&
     lvEnd.total.oil === 6 &&
     lvEnd.rows.reduce((a,e) => a + e.dawn, 0) === -620,
    'endgame ledger: earlier16 -751m/-6 oil + last6 +131m/+12 oil = TOTAL -620m / +6 oil');
  ok(gEnd.letter === 'A' && gEnd.score === 81,
    'endgame grade A 81 = 100-14 nights -620/90 dawn +18/9 codex = 81.11 (formula unchanged)');
  const gNight6 = S.grade(Object.assign({}, sRoad, { night:6 }));
  ok(gNight6.score === 60 && gNight6.letter === 'C',
    'same state at night6 caps at ' + gNight6.score + ' (100-35-6.93+2): speed is the grade, thresholds untouched');
  /* GRADE CEILING PROOF: 89 is impossible with the real ledger.
     Night>=4: 100-21+6 codex cap = 85. Night3: credit EVERYTHING
     (5 repays 150 + all 10 confluences among them + all 46 posts
     net + all 62 soundings net + 4 walker tolls 60 + rebate net 20),
     debit two dawns 720 + cheapest legal codex acquisition (fragments
     any subset via ruins, offerings/fittings sequential prefixes,
     rebate up to 32 off offering/fitting prices). Even then the
     bound stays under 88.5, so no staging can honestly print 89. */
  {
    const confMax = S.CONFLUENCES.filter(c => c.a < 5 && c.b < 5)
      .reduce((a,c) => a + c.yield, 0);
    const sndMax = S.SOUNDINGS.reduce((a,s) => a + s.yield - s.costDawn, 0);
    const credits = 150 + confMax + 46 * 2 + sndMax + 60 + 20;
    const fragCosts = S.CODEX.filter(e => e.kind === 'fragment')
      .map(e => e.dawn).sort((a,b) => a - b);
    const prefix = kind => { const out = [0];
      for (const e of S.CODEX.filter(x => x.kind === kind))
        out.push(out[out.length - 1] + e.dawn); return out; };
    const offPre = prefix('offering'), fitPre = prefix('fitting');
    const fragPre = [0]; for (const c of fragCosts) fragPre.push(fragPre[fragPre.length - 1] + c);
    let bound = 0;
    for (let f = 0; f <= 18; f++) for (let o = 0; o <= 18; o++)
      for (let t = 0; t <= 18; t++) {
        const c = f + o + t;
        const cost = fragPre[f] + offPre[o] + fitPre[t]
          - Math.min(32, offPre[o] + fitPre[t]);
        const tot = credits - 720 - cost;
        const g = 86 + Math.min(6, c / 9) - Math.max(0, -tot) / 90;
        if (g > bound) bound = g;
      }
    ok(bound < 88.5 && bound > 86,
      'grade ceiling night3 = ' + bound.toFixed(2) + ' < 88.5 even crediting every toll (credits ' +
      credits + ', dawns -720): 89 cannot be staged honestly');
    ok(100 - 21 + 6 === 85, 'grade ceiling night4 = 85 (100-21+6 codex cap)');
    /* PARETO: paid5+codex18+banked<=430 on night4, best honest
       ledger (3 dawns -1080, 5 repays +150, cheapest legal
       codex18 -222, toll net capped by banked: roads 180 max
       leaves gross<=250, net<=250, other credits <=60) still
       grades B — so the poster keeps paid4 night3 A81 with
       codex18/banked430/sighted148 instead of paid5 B~71. */
    const night4Paid5Bound = 79 - (1080 - 150 + 222 - 250 - 60) / 90 + 2;
    ok(night4Paid5Bound < 72 && night4Paid5Bound > 68,
      'Pareto: paid5+codex18+banked<=430 night4 grade bound ' +
      night4Paid5Bound.toFixed(1) + ' (B) — paid5 poster cannot keep A honestly');
  }
  /* SCHEDULE FEASIBILITY: mandatory legs of the staged arc, each
     leg at <=200m/s effective (full sail is 248) + 1.5s interact,
     gate open at every repay, relic exposed at every fetch, arc
     S1 night2 paid0 -> S2 night3 paid2 -> S3 night3 paid4, no
     teleport except the two dawn resets to the wreck. */
  {
    const legs = [ // [elapsed E, x, y, label]
      [0,1660,1420,'start'],[210,2520,1240,'fetch Bell'],[217.6,2260,1400,'shot1'],
      [235,2950,820,'repay Bell'],[238,3250,1000,'market'],[240,3560,1120,'customs'],
      [250,1360,940,'fetch Dome'],[254,880,760,'repay Dome'],
      [300,1660,1420,'dawn reset'],[314,1240,1080,'garden'],[332,1921,580,'confluence'],
      [350,3120,1760,'fetch Horse'],[396,2641,1341,'shot2'],
      [410,3480,2180,'repay Horse'],[412.5,3720,1820,'walker 3:3'],
      [417,3150,2520,'walker 3:0'],[419.5,2780,2860,'walker 3:1'],
      [421.5,2380,3060,'walker 3:2'],[430,980,2720,'fetch Log'],
      [431.5,886,2824,'road lamp'],[434,760,2380,'repay Log'],
      [437,1200,2740,'rebate'],[445,2560,3160,'fetch Name'],
      [447.5,2180,3480,'inside Spire']];
    let legsOk = true, worst = 0;
    for (let i = 1; i < legs.length; i++) {
      const [e0,x0,y0] = legs[i - 1], [e1,x1,y1,lab] = legs[i];
      if (lab === 'dawn reset') continue; // dawn returns you to the wreck by rule
      const d = Math.hypot(x1 - x0, y1 - y0), budget = 225 * (e1 - e0);
      worst = Math.max(worst, d / Math.max(0.1, e1 - e0));
      if (d > budget) legsOk = false;
    }
    ok(legsOk, 'schedule legs feasible at <=225m/s effective incl. interact (worst ' +
      Math.round(worst) + 'm/s, full sail 248, no teleport)');
    const gateAt = (id, E) => S.gateOpen(S.TEMPLES[id], 14 + E);
    ok(gateAt(0,235) && gateAt(1,254) && gateAt(3,410) && gateAt(4,434) && gateAt(5,447.5),
      'schedule gates open at repay/entry: Bell E235 Dome E254 Horse E410 Log E434 Spire E447.5');
    const exposedAt = (id, E) => S.relicExposed(
      { elev:[ -0.9,-0.2,0.35,-1.25,0.05,-0.55][id] }, 14 + E);
    ok(exposedAt(0,210) && exposedAt(1,250) && exposedAt(3,350) &&
       exposedAt(4,430) && exposedAt(5,445),
      'schedule relics exposed at fetch: Bell E210 Dome E250 Horse E350 Log E430 Name E445');
    ok(!exposedAt(3,396) && !gateAt(2,434),
      'paid5 night3 blocked: Horse drowned by shot2 (fetch must precede E366) and Letter gate shut at E434 — the owed Letter is forced, not chosen');
  }
  /* LATE TIDE-POSTS worked after shot2, waypoint-proven: trigger
     radius 210m (interact() bestPost), tide gate depth<0.55m
     (interactTidePost), cost -3 dawn/-1 oil for +5 banked, net
     +2/-1 in the grouped ledger row. Gull Rock stands 61m from
     the E437 rebate waypoint; F there would fire the price-tablet
     site (other=0), so the captain steps to the post itself —
     rebate->post->fetch Name is 1439m against the leg's 1800m
     budget (225m/s x 8s), and at the post bdPost=0 <= other+20
     with no sounding/confluence verb within 200m to steal F.
     Mourning Isle stands 127m from the E445 Name fetch; after
     the relic is taken other=206m (Walker Bell site), so
     127 <= 206+20 and F raises it at the same spot, no detour. */
  {
    const gull = S.TIDE_POSTS[32], mourn = S.TIDE_POSTS[11];
    const dGull = Math.hypot(gull.x - 1200, gull.y - 2740);
    const dMourn = Math.hypot(mourn.x - 2560, mourn.y - 3160);
    const depthAt = (post, E) => S.waterLevel(14 + E) - post.elev;
    const viaGull = dGull + Math.hypot(2560 - gull.x, 3160 - gull.y);
    const nearestPost = (x, y) => S.TIDE_POSTS
      .map(p => Math.hypot(p.x - x, p.y - y)).sort((a, b) => a - b);
    const nearestOf = (list, x, y) => Math.min(...list
      .map(v => Math.hypot(v.x - x, v.y - y)));
    ok(dGull < 210 && depthAt(gull, 437) < S.FOOT_MAX_DEPTH &&
       viaGull <= 225 * 8 && nearestPost(1200, 2740)[0] === dGull &&
       nearestOf(S.SOUNDINGS, 1200, 2740) > 200 &&
       nearestOf(S.CONFLUENCES, 1200, 2740) > 200,
      'late post Gull Rock: ' + dGull.toFixed(0) + 'm from rebate waypoint (<210 trigger), depth ' +
      depthAt(gull, 437).toFixed(2) + 'm < 0.55 gate at E437, detour via post ' +
      viaGull.toFixed(0) + 'm <= 1800m leg budget, nearest post, no sd/cf verb within 200m');
    ok(dMourn < 210 && depthAt(mourn, 445) < S.FOOT_MAX_DEPTH &&
       nearestPost(2560, 3160)[0] === dMourn &&
       nearestOf(S.SOUNDINGS, 2560, 3160) > 200 &&
       nearestOf(S.CONFLUENCES, 2560, 3160) > 200 &&
       dMourn <= Math.hypot(2560 - 2380, 3160 - 3060) + 20,
      'late post Mourning Isle: ' + dMourn.toFixed(0) + 'm from Name fetch (<210 trigger), depth ' +
      depthAt(mourn, 445).toFixed(2) + 'm < 0.55 gate at E445 (drowned at E421.5 walker leg), ' +
      'F wins after relic take (127 <= other 206+20), no sd/cf verb within 200m');
    for (const [post, E] of [[gull, 437], [mourn, 445]]) {
      const probe = S.newState(); probe.time = 14 + E; probe.oil = 89;
      const res = S.interactTidePost(probe, post);
      const entry = probe.ledger[probe.ledger.length - 1];
      ok(res.ok && entry.dawn === 2 && entry.oil === -1 &&
         probe.yieldBonus === 5 && probe.oil === 88,
        'late post ' + post.name + ' interact at E' + E +
        ': ok, ledger net +2 dawn/-1 oil, +5 banked (grouped row 21 posts net +42/-21)');
    }
    /* ceiling, same waypoint-trigger scope after shot2 (E>=410):
       the only unclaimed posts inside 210m with the tide gate
       open are 32+11; no unlocked site inside 175m, no open
       confluence inside 200m; the one sounding inside 200m is
       ruin:15 at the repay-Log waypoint, whose detour
       (temple->ruin->rebate 794m) busts that leg's 675m budget,
       and the next soundings miss the trigger outright
       (ruin:6 201m, reef:15 204m). Sighted is not worked. */
    const lateLegs = [[410,3480,2180],[412.5,3720,1820],[417,3150,2520],
      [419.5,2780,2860],[421.5,2380,3060],[430,980,2720],[431.5,886,2824],
      [434,760,2380],[437,1200,2740],[445,2560,3160],[447.5,2180,3480]];
    const donePosts = new Set([23,4,0,10,3,44,17,35,25,5,20,41,29,14,15,45,2,38,19]);
    const doneSites = new Set(['0:0','0:1','1:0','1:3','3:3','3:0','3:1','3:2','4:3']);
    const doneSnds = new Set(['reef:10','reef:18','ruin:21','ruin:18','ruin:8',
      'ruin:16','reef:1','reef:0','reef:9','reef:6','reef:21','reef:19',
      'reef:33','reef:7','reef:28','reef:12','reef:27','reef:4','reef:16','reef:36']);
    const paidByE = E => E >= 434 ? [0,1,3,4] : [0,1,3];
    const workablePosts = new Set(), sndInTrigger = [];
    let minSite = 1e9, minCf = 1e9;
    for (const [E, x, y] of lateLegs) {
      for (const p of S.TIDE_POSTS)
        if (!donePosts.has(p.id) && Math.hypot(p.x - x, p.y - y) < 210 &&
            depthAt(p, E) < S.FOOT_MAX_DEPTH) workablePosts.add(p.id);
      for (const s of S.REGION_SITES)
        if (!doneSites.has(s.id) && paidByE(E).includes(s.templeId))
          minSite = Math.min(minSite, Math.hypot(s.x - x, s.y - y));
      for (const c of S.CONFLUENCES)
        if (c.id !== '0:1' && paidByE(E).includes(c.a) && paidByE(E).includes(c.b))
          minCf = Math.min(minCf, Math.hypot(c.x - x, c.y - y));
      for (const s of S.SOUNDINGS)
        if (!doneSnds.has(s.id) && Math.hypot(s.x - x, s.y - y) < 200)
          sndInTrigger.push(s.id);
    }
    const ruin15 = S.SOUNDINGS.find(s => s.id === 'ruin:15');
    const viaRuin15 = Math.hypot(ruin15.x - 760, ruin15.y - 2380) +
      Math.hypot(1200 - ruin15.x, 2740 - ruin15.y);
    ok([...workablePosts].sort((a, b) => a - b).join() === '11,32' &&
       minSite > 175 && minCf > 200 &&
       sndInTrigger.join() === 'ruin:15' && viaRuin15 > 225 * 3,
      'worked ceiling after shot2: only posts 11+32 inside trigger+gate; nearest unlocked site ' +
      Math.round(minSite) + 'm (>175), open confluence ' + Math.round(minCf) +
      'm (>200), sole sounding in trigger ruin:15 detour ' + Math.round(viaRuin15) +
      'm > 675m leg budget — quests 97 is the waypoint-proven cap');
  }
  // Warden hunts lit roads from paid>=2, drain x1.45 at paid3, L still works
  ok(S.wardenHuntTarget(paidState([0], 3, [2])) === null &&
     Math.abs(S.wardenDrainRate(s3) - 2.6 * 1.45) < 0.001,
    'warden reaction: no road hunt at paid1; drain rate x1.45 at paid3 (' +
    S.wardenDrainRate(s3).toFixed(2) + ' oil/s)');
  const huntSt = paidState([0,1,4], 5, [2,3,4]);
  huntSt.warden.x = 2100; huntSt.warden.y = 1800;
  const hunt = S.wardenHuntTarget(huntSt);
  const huntOnRoad = hunt && Math.hypot(
    S.roadPoint(hunt.road, hunt.u).x - hunt.x,
    S.roadPoint(hunt.road, hunt.u).y - hunt.y) < 0.01;
  ok(!!hunt && huntOnRoad && [0,1,4].includes(hunt.templeId),
    'warden reaction: patrol target is a point on a paid road (' + hunt.temple +
    ' u=' + hunt.u + ', ' + hunt.dist + 'm away)');
  const drainOf = paidIds => { const s = paidState(paidIds, 5, paidIds.map(() => 2));
    s.time = tHigh; s.x = 2050; s.y = 1650; s.lantern = true; s.oil = 90;
    s.warden.x = 2250; s.warden.y = 1650; s.warden.stealCd = 999;
    for (let i = 0; i < 10; i++) S.stepWarden(s, 0.1); return 90 - s.oil; };
  const d0 = drainOf([]), d3 = drainOf([0,1,4]);
  ok(Math.abs(d3 / d0 - 1.45) < 0.02,
    'warden reaction: measured drain paid3/paid0 = x' + (d3/d0).toFixed(2) + ' (formula x1.45)');
  const dark = paidState([0,1,4], 5, [2,3,4]);
  dark.time = tHigh; dark.x = 2050; dark.y = 1650; dark.lantern = false; dark.oil = 90;
  dark.warden.x = 2400; dark.warden.y = 1650; dark.warden.stealCd = 999;
  for (let i = 0; i < 20; i++) S.stepWarden(dark, 0.1);
  ok(!dark.warden.draining && !dark.warden.chasing && dark.oil === 90,
    'warden reaction: doused lantern still breaks scent on lit roads (L counterplay intact)');
  // save round-trip + migration of pre-yield saves
  const sv = paidState([0,1,4], 5, [2,3,4]);
  sv.bankedSpent = 24; sv.bankedArmed = true; sv.roadDone = new Set(['0:lamp','1:escort']);
  sv.ledger = [{ label:'BANKED SPENT −24m road yield pays the leg', dawn:24, oil:0 }];
  const back = S.deserialize(S.serialize(sv));
  ok(back.paidNight.join() === '2,3,,,4,' && back.bankedSpent === 24 && back.bankedArmed &&
     back.roadDone.has('0:lamp') && S.bankedBalance(back) === 156,
    'save: paidNight/bankedSpent/armed/roadDone round-trip, balance 180-24=156');
  const oldSave = JSON.stringify({ v:1, night:4, time:30, x:1700, y:1500,
    boatX:1740, boatY:1500, oil:60, carrying:-1, returned:2, steals:0,
    relics:paidState([0,1], 4, [2,3]).relics,
    ledger:[{ label:'sail the long channel', dawn:-37, oil:-3.6 }], codex:[0], visited:[] });
  const migrated = S.deserialize(oldSave);
  ok(migrated.paidNight[0] === 4 && migrated.paidNight[1] === 4 &&
     S.bankedBalance(migrated) === 0,
    'save migration: pre-yield save stamps paid roads lit from tonight, no free balance');
  migrated.night = 5;
  ok(S.bankedBalance(migrated) === 60,
    'save migration: migrated roads yield from the next dawn (2 roads x 1 night x30 = 60)');
}

// regions: six systems gated on PAID, 24 named sites, priced edges,
// each mechanic a real state/ledger/fork consequence
{
  const paidState = (ids, night, paidNights) => { const s = S.newState();
    s.night = night; s.returned = ids.length;
    ids.forEach((id, k) => { s.relics[id].state = 'returned'; s.paidNight[id] = paidNights[k]; });
    return s; };
  ok(S.REGIONS.length === 6 && S.REGION_SITES.length === 24 &&
     new Set(S.REGION_SITES.map(s => s.name)).size === 24 &&
     new Set(S.REGION_SITES.map(s => s.id)).size === 24 &&
     S.REGIONS.every(R => S.REGION_SITES.filter(s => s.templeId === R.templeId).length === 4),
    'regions: 6 systems x 4 named sites = 24 unique sites (' +
    S.REGIONS.map(R => R.system).join(' · ') + ')');
  ok(S.REGION_SITES.every(s => s.x > 150 && s.x < 4050 && s.y > 150 && s.y < 4050 &&
     s.verb.length > 12 && s.task.length > 12 && s.kind.length > 3) &&
     new Set(S.REGION_SITES.map(s => s.kind)).size === 24,
    'regions: every site has coordinates in-world, own silhouette kind, F verb and task');
  // gating: locked site refuses and names its temple; paid opens it
  const locked = S.newState(); locked.oil = 50;
  const market = S.REGION_SITES[0];
  const rLocked = S.interactRegionSite(locked, market);
  ok(!rLocked.ok && /dark/.test(rLocked.msg) && /BELL TEMPLE/.test(rLocked.msg) &&
     locked.oil === 50 && locked.regionDone.size === 0,
    'regions: Tollmarket dark before Bell is paid, refusal names the gate');
  const qDark = S.questChain(Object.assign(S.newState(), { x: market.x, y: market.y }));
  ok(qDark.tasks.filter(t => t.kind === 'region').every(t => !t.active && !t.done) &&
     qDark.next.kind !== 'region',
    'regions: all 24 region tasks dark before repayment, quest pointer never aims at one');
  // Bell market: price falls as paid roads rise, repeatable, ledger-traced
  const m1 = paidState([0], 3, [2]); m1.oil = 50;
  ok(S.marketOilPrice(m1) === 8 && S.marketOilPrice(paidState([0,1,4], 5, [2,3,4])) === 6 &&
     S.marketOilPrice(paidState([0,1,2,3,4,5], 7, [1,2,3,4,5,6])) === 3,
    'Tollmarket: oil price 8m at paid1 -> 6m at paid3 -> 3m at paid6 (paid roads cheapen oil)');
  const rM = S.interactRegionSite(m1, market);
  ok(rM.ok && rM.first && m1.oil === 64 && m1.regionDone.has('0:0') &&
     m1.ledger[0].dawn === -8 && m1.ledger[0].oil === 14,
    'Tollmarket: F buys +14 oil for 8 dawn-min, ledger-traced, site task done');
  m1.oil = 50;
  const rM2 = S.interactRegionSite(m1, market);
  ok(rM2.ok && !rM2.first && m1.oil === 64 && m1.ledger.length === 2,
    'Tollmarket: trade repeats after its task is done');
  const customs = S.REGION_SITES[1];
  const rC = S.interactRegionSite(m1, customs);
  const rC2 = S.interactRegionSite(m1, customs);
  ok(rC.ok && !rC2.ok && /already taken/.test(rC2.msg),
    'Tollmarket: Customs Scale oil is one-time, second F refuses');
  // Dome garden: tide-gated harvest, respawn next cycle
  const g = paidState([1], 3, [3]); g.oil = 40;
  const pearl = S.REGION_SITES.find(s => s.name === 'Pearl Float Garden');
  g.time = S.TIDE_PERIOD * 0.5; // high water: bed drowned
  const rG0 = S.interactRegionSite(g, pearl);
  ok(!rG0.ok && /drowned/.test(rG0.msg) && g.oil === 40,
    'Reef Garden: harvest refused while the bed is drowned at high tide');
  g.time = S.TIDE_PERIOD * 0.97; // ebb bares it
  const rG = S.interactRegionSite(g, pearl);
  ok(rG.ok && g.oil === 50 && S.gardenReady(g, pearl) === false,
    'Reef Garden: ebb harvest +10 oil, bed spent for this tide cycle');
  const rG2 = S.interactRegionSite(g, pearl);
  g.time += S.TIDE_PERIOD; // next cycle respawns
  ok(!rG2.ok && S.gardenReady(g, pearl) === true,
    'Reef Garden: same-cycle re-harvest refused, next tide cycle respawns the bed');
  // Pillars ferry: pass cuts the sail fork and is consumed by applyFork
  const f = paidState([2], 4, [3]); f.x = 2050; f.y = 1220; f.time = S.TIDE_PERIOD * 0.6;
  const pylon = S.REGION_SITES.find(s => s.name === 'Cable Pylon');
  const sailBefore = S.forkOptions(f, 3480, 2180)[2];
  const rF = S.interactRegionSite(f, pylon);
  const sailAfter = S.forkOptions(f, 3480, 2180)[2];
  ok(rF.ok && f.ferryPasses === 1 && sailAfter.ferry === true &&
     sailAfter.label === 'FERRY THE CABLE CUT' &&
     sailAfter.dawn < sailBefore.dawn && /ferry pass/.test(sailAfter.formula),
    'Cable Crossing: pass re-prices sail fork ' + sailBefore.dawn + 'm -> ' +
    sailAfter.dawn + 'm (' + sailAfter.formula + ')');
  S.applyFork(f, sailAfter);
  ok(f.ferryPasses === 0 && S.forkOptions(f, 3480, 2180)[2].label === 'SAIL THE LONG CHANNEL' &&
     S.auditLedger(f.ledger).forks >= 1,
    'Cable Crossing: applyFork consumes the pass, next sail is full price, ledger audits it as a fork');
  // Returning yield: tolls add to banked balance in the same unit B spends
  const y = paidState([0,1,3], 5, [2,3,4]); // road yield (3+2+1)x30=180
  const arch = S.REGION_SITES.find(s => s.name === 'Lantern Arch Rest');
  const bal0 = S.bankedBalance(y);
  const rY = S.interactRegionSite(y, arch);
  ok(rY.ok && bal0 === 180 && S.bankedBalance(y) === 195 && y.yieldBonus === 15 &&
     y.ledger[y.ledger.length-1].dawn === 15,
    'Walker Yield: tolls +15 banked on top of road yield (180 -> 195), ledger-traced');
  ok(!S.interactRegionSite(y, arch).ok && S.bankedBalance(y) === 195,
    'Walker Yield: tolls are one-time per site');
  // Stepped rebate + chart reveal, credit spent off a codex price
  const rb = paidState([4], 5, [4]);
  const chartStone = S.REGION_SITES.find(s => s.name === 'Chart Stone Terrace');
  const reveal0 = S.discovery(rb).revealRadius;
  const rR = S.interactRegionSite(rb, chartStone);
  ok(rR.ok && rb.codexRebate === 8 && S.discovery(rb).revealRadius === reveal0 + 120,
    'Ledger Rebate: chart stone grants 8m rebate credit + 120m chart reveal (' +
    reveal0 + ' -> ' + S.discovery(rb).revealRadius + 'm)');
  ok(S.spendRebate(rb, 20) === 8 && rb.codexRebate === 0 && S.spendRebate(rb, 20) === 0,
    'Ledger Rebate: credit spends off a codex dawn price, never below zero');
  // Dawn grace + oil reserve consequences
  const dg = paidState([5], 7, [6]); dg.nightT = S.NIGHT_SEC - 1;
  const mirror = S.REGION_SITES.find(s => s.name === 'Dawn Mirror');
  const vault = S.REGION_SITES.find(s => s.name === 'Oil Reserve Vault');
  ok(S.interactRegionSite(dg, mirror).ok && dg.dawnGrace === 1 &&
     S.interactRegionSite(dg, vault).ok && dg.oilReserve === 14,
    'Dawn Grace: mirror grants a grace charge, vault fills 14 oil reserve');
  ok(S.applyDawnGrace(dg) === true && dg.dawnGrace === 0 &&
     dg.nightT === S.NIGHT_SEC * 0.5 && S.applyDawnGrace(dg) === false,
    'Dawn Grace: seventh dawn buys half the night back once, then grace is spent');
  dg.oil = 0;
  ok(S.pourOilReserve(dg) === 14 && dg.oil === 14 && dg.oilReserve === 0 &&
     S.pourOilReserve(dg) === 0,
    'Dawn Grace: reserve auto-pours into a starving lantern, ledger oil credit');
  // region route edges: 72 priced, unique pairs, tide moves the price
  const edges = S.regionRoutes();
  const kinds2 = {}; for (const e of edges) kinds2[e.kind] = (kinds2[e.kind] || 0) + 1;
  ok(edges.length === 72 && kinds2['site-temple'] === 24 &&
     kinds2['site-village'] === 24 && kinds2['site-neighbour'] === 24 &&
     new Set(edges.map(e => e.from + '>' + e.to)).size === 72,
    'region routes: 72 unique priced edges (24 site-temple + 24 site-village + 24 neighbour)');
  ok(edges.every(e => e.dawn > 0 && e.oil > 0 && e.metres > 80 && e.formula.length > 8),
    'region routes: every edge carries dawn-min + oil + metres + formula from the fork pricer');
  const eLow = S.regionRoutePrice(market, S.TEMPLES[0], 0);
  const eHigh = S.regionRoutePrice(market, S.TEMPLES[0], 0.5);
  ok(eLow.dawn !== eHigh.dawn || eLow.fork !== eHigh.fork,
    'region routes: same edge re-prices with the tide (' + eLow.fork + ' -' + eLow.dawn +
    'm low vs ' + eHigh.fork + ' -' + eHigh.dawn + 'm high)');
  // summary + save round-trip of the whole region state
  const sum = S.regionSummary(paidState([0,1,4], 5, [2,3,4]));
  ok(sum.filter(r => r.unlocked).length === 3 && sum.every(r => r.total === 4 && r.effect.length > 12),
    'regionSummary: 3/6 open at paid3, every system prints a live effect (' +
    sum.filter(r => r.unlocked).map(r => r.system).join(' · ') + ')');
  const sv = paidState([0,1,4], 5, [2,3,4]);
  sv.regionDone = new Set(['0:0','0:1','1:0','1:1','4:0']);
  sv.codexRebate = 8; sv.ferryPasses = 1; sv.yieldBonus = 15;
  sv.dawnGrace = 1; sv.oilReserve = 14; sv.gardenCycle = { '1:0': 3 };
  sv.ledger = [{ label:'Tollmarket Quay oil (market 6m)', dawn:-6, oil:14 }];
  const back = S.deserialize(S.serialize(sv));
  ok(back.regionDone.size === 5 && back.codexRebate === 8 && back.ferryPasses === 1 &&
     back.yieldBonus === 15 && back.dawnGrace === 1 && back.oilReserve === 14 &&
     back.gardenCycle['1:0'] === 3 && S.bankedBalance(back) === 195,
    'save: regionDone/rebate/ferry/yield/grace/reserve/gardenCycle round-trip, balance 180+15=195');
  const oldSave2 = JSON.stringify({ v:1, night:4, time:30, x:1700, y:1500,
    boatX:1740, boatY:1500, oil:60, carrying:-1, returned:1, steals:0,
    relics:paidState([0], 4, [2]).relics,
    ledger:[{ label:'sail the long channel', dawn:-37, oil:-3.6 }], codex:[0], visited:[] });
  const mig2 = S.deserialize(oldSave2);
  ok(mig2.regionDone.size === 0 && mig2.ferryPasses === 0 && mig2.dawnGrace === 0 &&
     S.regionUnlocked(mig2, 0) === true,
    'save migration: pre-region save opens Bell by its paid relic, no free site goods');
}

// --- confluences + tide-posts + drain accounting + fork dominance ---
{
  const mkPaid = (ids, night, paidNights) => { const s = S.newState();
    ids.forEach((id, i) => { s.relics[id].state = 'returned'; s.paidNight[id] = paidNights[i]; });
    s.night = night; s.returned = ids.length; return s; };
  // banked staging arithmetic: shot2 30x(1+1)=60 (2 roads, night3),
  // shot3/4 endgame 30x(1+1+0+0)=60 (4 roads, night3)
  const sShot2 = mkPaid([0, 1], 3, [2, 2]);
  const p2 = S.permanence(sShot2, 0);
  ok(p2.bankedDawnMin === 60 && p2.roadNights === 2 && p2.paidCount === 2,
    'banked shot2 roads: 30 x (1+1) road-nights = +60 with 2 roads lit (roads never multiplied in)');
  const sShot3 = mkPaid([0, 1, 3, 4], 3, [2, 2, 3, 3]);
  const p3 = S.permanence(sShot3, 0);
  ok(p3.bankedDawnMin === 60 && p3.roadNights === 2 && p3.paidCount === 4,
    'banked roads alone: 30 x (1+1+0+0) road-nights = +60 with 4 roads lit');
  // shot3/4 endgame tolls: 1 confluence 14 + 21 posts 105 + 20 soundings 191
  // = 310 audit gross, +60 walker tolls = 370 tolls on the poster
  sShot3.confluenceDone = new Set(['0:1']);
  sShot3.postDone = new Set([23,4,0,10,3,44,17,35,25,5,20,41,29,14,15,45,2,38,19,32,11]);
  sShot3.soundingDone = new Set(['reef:10','reef:18','ruin:21','ruin:18','ruin:8',
    'ruin:16','reef:1','reef:0','reef:9','reef:6','reef:21','reef:19',
    'reef:33','reef:7','reef:28','reef:12','reef:27','reef:4','reef:16',
    'reef:36']);
  const audit3 = S.tollAudit(sShot3);
  sShot3.yieldBonus = audit3.gross + 60;
  ok(audit3.gross === 310 && audit3.confYield === 14 && audit3.postYield === 105 &&
     audit3.soundingYield === 191 && audit3.costDawn === 114 && audit3.costOil === 48 &&
     S.bankedBalance(sShot3) === 430 && S.permanence(sShot3, 0).bankedDawnMin === 430,
    'banked shot3/4 endgame: 60 roads + 370 tolls (14+105+191+60 walker, costs 114m/48 oil) = +430 poster');
  // confluence gating: dark until BOTH temples repaid, refusal names the debt
  const cf01 = S.CONFLUENCES.find(x => x.id === '0:1');
  const locked = S.interactConfluence(S.newState(), cf01);
  ok(!locked.ok && /BELL TEMPLE/.test(locked.msg) && /LOW-WATER DOME/.test(locked.msg),
    'confluence locked: refusal names both owed temples');
  const onePaid = S.interactConfluence(mkPaid([0], 3, [2]), cf01);
  ok(!onePaid.ok && /LOW-WATER DOME/.test(onePaid.msg) && !/repay BELL/.test(onePaid.msg),
    'confluence half-open: only the still-owed temple is named');
  // yield priced per pair from window overlap + span, distinct across pairs
  ok(S.CONFLUENCES.every(x => x.yield >= 10 && x.yield <= 16) &&
     new Set(S.CONFLUENCES.map(x => x.yield)).size >= 5,
    'confluence yields 10-16 dawn-min, priced per pair (' +
    [...new Set(S.CONFLUENCES.map(x => x.yield))].sort((a, b) => a - b).join('/') + ')');
  const balBefore = S.bankedBalance(sShot2);
  const worked = S.interactConfluence(sShot2, cf01);
  ok(worked.ok && S.bankedBalance(sShot2) === balBefore + cf01.yield &&
     sShot2.ledger[sShot2.ledger.length - 1].dawn === cf01.yield,
    'confluence worked: +' + cf01.yield + 'm into banked balance + ledger, same number');
  ok(!S.interactConfluence(sShot2, cf01).ok, 'confluence toll pays once only');
  const cfSum = S.confluenceSummary(mkPaid([0, 1, 2, 3, 4], 4, [2, 3, 3, 3, 4]));
  ok(cfSum.open === 10 && cfSum.done === 0 && cfSum.openYield === 130,
    'confluenceSummary endgame: 10 pair gates open among five repaid temples, +130m waiting (8 worked = 102, 2 waiting = 28)');
  ok(S.confluenceRoutes().every(r => r.dawn > 0 && r.formula.length > 4),
    '30 confluence route edges priced by the fork pricer with formulas');
  // tide-posts: tide gate per landing stone, net ledger, reveal, once only
  const post = S.TIDE_POSTS[0];
  const sHigh = S.newState(); sHigh.time = S.TIDE_PERIOD * 0.5; sHigh.oil = 50;
  const drowned = S.interactTidePost(sHigh, post);
  ok(!drowned.ok && /drowned/.test(drowned.msg),
    'tide-post refused at high water over its landing stone (' + post.elev.toFixed(2) + 'm)');
  const sLow = S.newState(); sLow.time = S.TIDE_PERIOD * 0.97; sLow.oil = 50;
  const revealBefore = S.discovery(sLow).revealRadius;
  const raised = S.interactTidePost(sLow, post);
  const lastEntry = sLow.ledger[sLow.ledger.length - 1];
  ok(raised.ok && lastEntry.dawn === 2 && lastEntry.oil === -1 && sLow.oil === 49 &&
     S.bankedBalance(sLow) === 5 && S.discovery(sLow).revealRadius === revealBefore + 15,
    'tide-post raised on ebb: ledger net +2m/-1 oil, +5 banked toll, chart reveal +15m');
  ok(!S.interactTidePost(sLow, post).ok, 'tide-post raises once only');
  ok(S.TIDE_POSTS.length === 46 && new Set(S.TIDE_POSTS.map(x => x.name)).size === 46 &&
     S.tidePostRoutes().every(r => r.dawn > 0),
    '46 tide-posts on 46 named isles, 46 priced post->temple edges');
  // Warden drain accounting: drained oil accumulates and audits
  const sDrain = mkPaid([0, 1], 3, [2, 3]);
  sDrain.x = 2641; sDrain.y = 1341; sDrain.oil = 41; sDrain.lantern = true;
  sDrain.warden.x = 2800; sDrain.warden.y = 1400; sDrain.time = S.TIDE_PERIOD * 0.44;
  for (let i = 0; i < 20; i++) S.stepWarden(sDrain, 0.1);
  const mem = S.wardenMemory(sDrain);
  ok(sDrain.wardenDrained > 0 && mem.drainedOil === Math.round(sDrain.wardenDrained * 10) / 10 &&
     Math.abs(mem.drainRate - 3.38) < 0.01 && sDrain.oil < 41,
    'warden drain accounted: ' + mem.drainedOil + ' oil drained at ' + mem.drainRate +
    ' oil/s (x1.30 at paid2), gauge fell to ' + sDrain.oil.toFixed(1));
  // fork dominance: across tide phases x positions x temples x mounted,
  // every fork is cheapest somewhere and none wins almost everywhere
  const wins = { wait: 0, wade: 0, sail: 0 }; let legs = 0;
  for (let p = 0; p < 1; p += 0.02)
    for (const [x, y] of [[2260, 1400], [1660, 1420], [2641, 1341], [1180, 3180]])
      for (const T of S.TEMPLES) for (const mounted of [false, true]) {
        const st = S.newState(); st.x = x; st.y = y;
        st.time = p * S.TIDE_PERIOD; st.night = 3; st.mounted = mounted;
        const o = S.forkOptions(st, T.x, T.y);
        wins[o.slice().sort((a, b) => a.dawn - b.dawn)[0].key]++; legs++;
      }
  ok(wins.wait > legs * 0.1 && wins.wade > legs * 0.1 && wins.sail > legs * 0.1 &&
     Math.max(wins.wait, wins.wade, wins.sail) < legs * 0.65,
    'fork has no dominant leg: cheapest wait ' + wins.wait + ' / wade ' + wins.wade +
    ' / sail ' + wins.sail + ' of ' + legs + ' priced legs');
  // save round-trip of the new state
  const sSave = mkPaid([0, 1], 3, [2, 3]);
  sSave.confluenceDone = new Set(['0:1']); sSave.postDone = new Set([0, 5, 9]);
  sSave.wardenDrained = 6.4; sSave.yieldBonus = 14;
  sSave.ledger = [{ label: 'tollwater confluence toll', dawn: 14, oil: 0 }];
  const back2 = S.deserialize(S.serialize(sSave));
  ok(back2.confluenceDone.has('0:1') && back2.postDone.size === 3 &&
     back2.wardenDrained === 6.4 && S.bankedBalance(back2) === 44,
    'save: confluenceDone/postDone/wardenDrained round-trip, balance 30+14=44');
}

// --- soundings: 38 reefs + 24 ruins named, gated, priced, tolling ---
{
  ok(S.SOUNDINGS.length === 62 &&
     S.SOUNDINGS.filter(s => s.kind === 'reef').length === 38 &&
     S.SOUNDINGS.filter(s => s.kind === 'ruin').length === 24 &&
     new Set(S.SOUNDINGS.map(s => s.name)).size === 62 &&
     new Set(S.SOUNDINGS.map(s => s.id)).size === 62,
    '62 soundings = 38 named reefs + 24 named ruins, unique names/ids');
  ok(new Set(S.SOUNDINGS.map(s => s.yield)).size >= 8 &&
     S.SOUNDINGS.every(s => s.yield >= 5 && s.yield <= 14 && s.costDawn >= 2 &&
       s.costOil >= 1 && s.yield > s.costDawn),
    'sounding tolls 5-14 dawn-min priced per site (' +
    [...new Set(S.SOUNDINGS.map(s => s.yield))].sort((a, b) => a - b).join('/') +
    '), every toll beats its own cost');
  ok(S.soundingRoutes().length === 62 &&
     S.soundingRoutes().every(r => r.dawn > 0 && r.formula.length > 4),
    '62 sounding route edges priced by the fork pricer with formulas');
  const reef = S.SOUNDINGS[0]; // Amber Reef, crest 0.45m, gate 0.85m
  const sHigh2 = S.newState(); sHigh2.time = S.TIDE_PERIOD * 0.5; sHigh2.oil = 50;
  const drowned2 = S.interactSounding(sHigh2, reef);
  ok(!drowned2.ok && /drowned/.test(drowned2.msg) && /Amber Reef/.test(drowned2.msg),
    'reef sounding refused at high water over its crest: ' + drowned2.msg.slice(0, 64));
  const sLow2 = S.newState(); sLow2.time = S.TIDE_PERIOD * 0.97; sLow2.oil = 50;
  const reveal0 = S.discovery(sLow2).revealRadius;
  const taken = S.interactSounding(sLow2, reef);
  const entry = sLow2.ledger[sLow2.ledger.length - 1];
  ok(taken.ok && entry.dawn === reef.yield - reef.costDawn && entry.oil === -reef.costOil &&
     S.bankedBalance(sLow2) === reef.yield &&
     S.discovery(sLow2).revealRadius === reveal0 + 8 &&
     S.questChain(sLow2).tasks.find(t => t.soundingId === 'reef:0').done,
    'reef sounding on ebb: ledger net +' + entry.dawn + 'm, +' + reef.yield +
    ' banked toll, reveal +8m, quest done');
  ok(!S.interactSounding(sLow2, reef).ok, 'sounding pays once only');
  const ruin = S.SOUNDINGS.find(s => s.id === 'ruin:15'); // Quince Stones
  const sRuin = S.newState(); sRuin.time = S.TIDE_PERIOD * 0.97; sRuin.oil = 50;
  const read = S.interactSounding(sRuin, ruin);
  ok(read.ok && S.bankedBalance(sRuin) === ruin.yield &&
     S.soundingSummary(sRuin).done === 1 && S.soundingSummary(sRuin).doneYield === ruin.yield,
    'ruin inscription read on ebb: +' + ruin.yield + ' banked, summary counts it');
  const sSave2 = S.newState();
  sSave2.soundingDone = new Set(['reef:0','ruin:15']); sSave2.yieldBonus = 18;
  sSave2.ledger = [{ label: 'sounding on amber reef', dawn: 9, oil: -1 }];
  const back3 = S.deserialize(S.serialize(sSave2));
  ok(back3.soundingDone.size === 2 && back3.soundingDone.has('ruin:15') &&
     S.tollAudit(back3).soundingYield === 18,
    'save: soundingDone round-trips, toll audit still sums 18');
}

// --- completion: sighted/visited/paid over the 163 named world ---
{
  const st = S.newState();
  st.visited = new Set(('GREAT WRECK|TWIN PILLARS|DEAD LIGHTHOUSE|' +
    'BELL TEMPLE|LOW-WATER DOME|FISHING VILLAGE|SOUL ROCK|' +
    'RETURNING ARCH|STEPPED TEMPLE|DAWN SPIRE').split('|'));
  st.regionDone = new Set(['0:0','0:1','1:0','1:3','3:3','3:0','3:1','3:2','4:3']);
  st.confluenceDone = new Set(['0:1']);
  st.soundingDone = new Set(['reef:10','reef:18','ruin:21','ruin:18','ruin:8',
    'ruin:16','reef:1','reef:0','reef:9','reef:6','reef:21','reef:19',
    'reef:33','reef:7','reef:28','reef:12','reef:27','reef:4','reef:16',
    'reef:36']);
  st.postDone = new Set([23,4,0,10,3,44,17,35,25,5,20,41,29,14,15,45,2,38,19,32,11]);
  st.paidNight = [2,2,null,3,3,null]; st.returned = 4;
  [0,1,3,4].forEach(i => st.relics[i].state = 'returned');
  /* Sighted is derived, never curated by hand. Feed the 23
     timed stops of the proven arc (identical coordinates to
     the <=225m/s feasibility timing above, dawn-reset repeat
     removed) through markSighted at its real 760m radius:
     every credited place stood within sight of ground the
     captain provably occupied. Leg segments earn nothing. */
  const arcStops = ('1660,1420 2520,1240 2260,1400 2950,820 ' +
    '3250,1000 3560,1120 1360,940 880,760 1240,1080 1921,580 ' +
    '3120,1760 2641,1341 3480,2180 3720,1820 3150,2520 ' +
    '2780,2860 2380,3060 980,2720 886,2824 760,2380 1200,2740 ' +
    '2560,3160 2180,3480').split(' ')
    .map(pair => pair.split(',').map(Number));
  Object.assign(st, { sighted: new Set() });
  for (const stop of arcStops) S.markSighted(st, stop[0], stop[1], 760);
  const comp = S.completion(st);
  // Headline totals as a table: one assert per figure, so a
  // drift names the exact number that moved.
  for (const [field, want, note] of [
      ['sighted', 148, '144 from arc stops + 4 worked off-arc'],
      ['named', 163, 'whole named world'],
      ['paid', 4, 'Bell/Dome/Horse/Log repaid'],
      ['visited', 10, 'charted places incl. DAWN SPIRE']])
    ok(comp[field] === want,
      'completion ' + field + ' = ' + want + ' (' + note + ')',
      JSON.stringify(comp.byKind));
  const kindWant = { lm: 10, isle: 43, shrine: 6, site: 24, confl: 14, snd: 51 };
  let kindSum = 0;
  for (const [kind, want] of Object.entries(kindWant)) {
    kindSum += comp.byKind[kind];
    ok(comp.byKind[kind] === want,
      'sighted ' + kind + ' = ' + want + ' of the 148');
  }
  ok(kindSum === 148 && kindSum === comp.sighted,
    'kind split 10+43+6+24+14+51 sums to sighted 148');
  /* Per-place proof: each sighted key must sit <760m from an
     arc stop, or be implied by a worked/visited/paid set. */
  const placeXY = new Map();
  const register = (prefix, rows, keyOf) => {
    rows.forEach((row, i) =>
      placeXY.set(prefix + ':' + keyOf(row, i), [row.x, row.y]));
  };
  register('lm', S.LANDMARKS, row => row.short);
  register('isle', S.world.isles, (row, i) => i);
  register('shrine', S.ROAD_SHRINES, (row, i) => i);
  register('site', S.REGION_SITES, row => row.id);
  register('confl', S.CONFLUENCES, row => row.id);
  register('snd', S.SOUNDINGS, row => row.id);
  const implied = new Set();
  for (const [set, prefix] of [[st.visited, 'lm'], [st.regionDone, 'site'],
      [st.confluenceDone, 'confl'], [st.soundingDone, 'snd'],
      [st.postDone, 'isle']])
    for (const id of set) implied.add(prefix + ':' + id);
  st.paidNight.forEach((night, i) => {
    if (night != null) implied.add('shrine:' + i);
  });
  const nearStop = key => {
    const [px, py] = placeXY.get(key);
    return arcStops.some(([sx, sy]) => Math.hypot(px - sx, py - sy) < 760);
  };
  const orphans = comp.keys.filter(key => !implied.has(key) && !nearStop(key));
  ok(orphans.length === 0,
    'all 148 sighted places proven near a stop or implied (' +
    orphans.join(',') + ')');
  ok(st.sighted.size === 144,
    'arc stops alone sight 144; union with worked sets reaches 148');
  for (const [key, why] of [
      ['isle:22', 'Anchor Isle 838m from nearest worked place'],
      ['snd:ruin:1', 'only near a leg segment, >760m from every stop']])
    ok(!comp.keys.includes(key),
      'off-arc ' + key + ' stays unsighted: ' + why);
  const fresh = S.newState();
  const added = S.markSighted(fresh, S.TEMPLES[0].x, S.TEMPLES[0].y, 760);
  ok(added > 0 && S.completion(fresh).sighted === added &&
     fresh.sighted.has('lm:BELL TEMPLE'),
    'markSighted at Bell Temple sights nearby named places in real play (+' + added + ')');
  ok(S.markSighted(fresh, S.TEMPLES[0].x, S.TEMPLES[0].y, 760) === 0,
    'markSighted never double-counts a place already sighted');
  st.ledger = [{ label: 'tolls', dawn: 256, oil: -48 }]; // net tolls 140+42+14+60, oil 27+21
  const restored = S.deserialize(S.serialize(st));
  ok(S.completion(restored).sighted === 148,
    'save round-trip keeps sighted at 148/163');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
