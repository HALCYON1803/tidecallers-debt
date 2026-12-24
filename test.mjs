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
ok(c.named === 56 && S.world.isles.length === 46, '56 named places = 10 landmarks + 46 generated isles');
ok(new Set(S.world.isles.map(i => i.name)).size === 46, 'all 46 isle names unique');
ok(c.routes === 1080 && c.pairs === 45, '1080 priced routes = 45 pairs x 4 phases x 2 modes x 3 forks');
ok(c.tasks === 83, '83 tasks = 6+6+54+10+7');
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

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
