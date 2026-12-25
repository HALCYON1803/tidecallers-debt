// Headless keyboard playtest for TIDECALLER'S DEBT.
// Loads the exact game/index.html script into a stub DOM/canvas, then
// plays it with real keydown/keyup events and stepped animation frames:
// WASD/arrows, Shift, E board/ashore, Space full sail, L lantern,
// F take/return all six relics to the win ending, M chart, Esc pause,
// Warden drain/steal + douse counterplay, seventh-dawn lose ending,
// and a localStorage save/reload round-trip. Run: node playtest.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import vm from 'node:vm';

const here = fileURLToPath(new URL('.', import.meta.url));
const html = readFileSync(join(here, 'game/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

let pass = 0, fail = 0;
function ok(cond, name, extra) {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}

function makeWorld(storage) {
  const handlers = { keydown: [], keyup: [], pointerdown: [] };
  let rafCb = null;
  const gradient = { addColorStop() {} };
  const ctxStub = new Proxy({}, {
    get(t, prop) {
      if (prop === 'measureText') return s => ({ width: String(s).length * 8 });
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => gradient;
      if (prop === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h });
      if (prop in t) return t[prop];
      return () => {};
    },
    set(t, prop, v) { t[prop] = v; return true; },
  });
  const canvas = {
    width: 1280, height: 800, style: {},
    getContext: () => ctxStub,
    addEventListener: (ev, fn) => { (handlers[ev] = handlers[ev] || []).push(fn); },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 800 }),
  };
  const status = { textContent: '' };
  const sandbox = {
    console, Math, JSON, Set, Map, URLSearchParams, Uint8ClampedArray, Float32Array,
    document: {
      getElementById: id => (id === 'game' ? canvas : status),
      createElement: () => ({ width: 0, height: 0, getContext: () => ctxStub }),
    },
    location: { search: '' },
    localStorage: {
      getItem: k => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: k => storage.delete(k),
    },
    requestAnimationFrame: cb => { rafCb = cb; },
    setTimeout: () => 0,
    devicePixelRatio: 1,
    innerWidth: 1280, innerHeight: 800,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.addEventListener = (ev, fn) => { (handlers[ev] = handlers[ev] || []).push(fn); };
  vm.createContext(sandbox);
  // test-only probe appended in the harness; the shipped file is untouched.
  // Per-frame render is stubbed out (terrain prerender is the browser's
  // job, verified by the screenshot gate); __renderOnce runs the real
  // render once per screen so chart/end screens still prove they draw.
  vm.runInContext(script + '\n;globalThis.__st=()=>st;globalThis.__S=S;' +
    'const __realRender=render;render=()=>{};globalThis.__renderOnce=()=>__realRender();', sandbox);
  let ts = 0;
  // dt caps at 0.05s in frame(): one stepped frame = 0.05s of game time
  const step = (frames = 1, ms = 50) => {
    for (let i = 0; i < frames; i++) { ts += ms; const cb = rafCb; rafCb = null; if (cb) cb(ts); }
  };
  const key = (k, type = 'keydown') => {
    for (const fn of handlers[type] || []) fn({ key: k, preventDefault() {} });
  };
  const tap = k => { key(k); key(k, 'keyup'); };
  const hold = (k, frames) => { key(k); step(frames); key(k, 'keyup'); };
  return { sandbox, step, key, tap, hold, st: () => sandbox.__st(), S: sandbox.__S,
    renderOnce: () => sandbox.__renderOnce(), status };
}

const storage = new Map();
const w = makeWorld(storage);
const S = w.S;
ok(w.st().mode === 'title', 'boots to title screen');
w.tap('Enter'); w.step(2);
ok(w.st().mode === 'play' && w.st().night === 1, 'Enter starts night 1: ' + w.st().toast.slice(0, 44));

// --- WASD / arrows / Shift on foot (place on dry high ground, low tide) ---
{
  const st = w.st(); st.time = S.TIDE_PERIOD * 0.97; st.x = 1180; st.y = 3180; st.mounted = false;
  const x0 = st.x; w.hold('d', 10);
  ok(st.x > x0 + 20, 'D walks east (' + Math.round(x0) + ' -> ' + Math.round(st.x) + ')');
  const y0 = st.y; w.hold('w', 10);
  ok(st.y < y0 - 10, 'W walks north');
  const x1 = st.x; w.hold('ArrowLeft', 10);
  ok(st.x < x1 - 10, 'ArrowLeft walks west');
  const y1 = st.y; w.hold('ArrowDown', 10);
  ok(st.y > y1 + 10, 'ArrowDown walks south');
  st.x = 1180; st.y = 3180;
  const xs = st.x; w.key('Shift'); w.hold('d', 10); w.key('Shift', 'keyup');
  const sprintDist = st.x - xs;
  st.x = 1180; const xw = st.x; w.hold('d', 10);
  ok(sprintDist > (st.x - xw) * 1.25,
    'Shift runs faster than walk (' + Math.round(sprintDist) + 'm vs ' + Math.round(st.x - xw) + 'm in 0.5s)');
}

// --- fork keys price into the ledger ---
{
  const st = w.st(); const before = st.ledger.length;
  w.tap('1'); w.tap('2'); w.tap('3'); w.step(2);
  ok(st.ledger.length === before + 3, 'keys 1/2/3 each enter a priced fork in the ledger');
  const audit = S.auditLedger(st.ledger);
  ok(audit.ok && audit.forks >= 3, 'ledger audit passes after fork keys (' + audit.entries + ' entries)');
}

// --- E board / Space full sail / E ashore, tide-gated ---
{
  const st = w.st();
  // find deep water for the hull, put ghost + boat there at high tide
  let deep = null;
  for (let x = 400; x < 3800 && !deep; x += 40) for (let y = 400; y < 3800; y += 40)
    if (S.world.elevation(x, y) < -2.3) { deep = { x, y }; break; }
  st.time = S.TIDE_PERIOD * 0.5; st.boatX = deep.x; st.boatY = deep.y;
  st.x = deep.x + 40; st.y = deep.y; st.mounted = false;
  w.tap('e'); w.step(2);
  ok(st.mounted === true, 'E boards the boat at draft depth (high tide)');
  w.tap(' '); w.step(2);
  ok(st.fullSail === true, 'Space raises full sail');
  const bx = st.x; w.hold('d', 20);
  ok(st.x > bx + 60, 'full sail drives the boat east (' + Math.round(st.x - bx) + 'm in 1s)');
  w.tap(' '); w.step(1);
  ok(st.fullSail === false, 'Space lowers sail again');
  // step ashore beside the village shore at low tide
  st.time = S.TIDE_PERIOD * 0.97; st.x = 1180; st.y = 3180; st.boatX = st.x; st.boatY = st.y;
  w.tap('e'); w.step(2);
  ok(st.mounted === false, 'E steps ashore where feet can stand');
  // aground refusal: boat on bared reef at low tide will not board
  let reef = null;
  for (let x = 300; x < 3900 && !reef; x += 40) for (let y = 300; y < 3900; y += 40) {
    const e = S.world.elevation(x, y); if (e > -0.9 && e < 0.1) { reef = { x, y }; break; }
  }
  st.boatX = reef.x; st.boatY = reef.y; st.x = reef.x; st.y = reef.y; st.time = S.TIDE_PERIOD * 0.97;
  w.tap('e'); w.step(2);
  ok(st.mounted === false && /aground/.test(st.toast), 'E refuses an aground hull at low tide: ' + st.toast.slice(0, 52));
}

// --- L lantern + Warden drain/steal + douse counterplay ---
{
  const st = w.st();
  st.time = S.TIDE_PERIOD * 0.5; st.x = 2050; st.y = 1650; st.mounted = false;
  st.lantern = true; st.oil = 90;
  st.warden.x = 2280; st.warden.y = 1650; st.warden.stealCd = 0;
  const oil0 = st.oil;
  w.step(60); // 3s alongside a lit lantern
  ok(st.oil < oil0 - 2, 'Warden drains oil alongside in live play (' + oil0 + ' -> ' + st.oil.toFixed(1) + ')');
  ok(['chase', 'drain', 'steal'].includes(st.warden.state),
    'Warden state machine is hunting: ' + st.warden.state);
  ok(st.steals >= 1 && st.ledger.some(e => /Warden stole/.test(e.label)),
    'Warden steals an unreturned relic in live play, entered in the ledger (-45 dawn-min)');
  w.tap('l'); w.step(2);
  ok(st.lantern === false, 'L douses the lantern');
  st.x = 1400; st.y = 1200; // douse AND move away
  w.step(80);
  ok(!st.warden.chasing && !st.warden.draining,
    'doused + moved: Warden loses the scent (state ' + st.warden.state + ')');
  w.tap('l'); w.step(2);
  ok(st.lantern === true, 'L relights the lantern');
}

// --- M chart / Esc pause ---
{
  const st = w.st();
  w.tap('m'); w.step(2); w.renderOnce();
  ok(st.mode === 'map', 'M opens the full tide chart + codex (real render, no crash)');
  w.tap('m'); w.step(2);
  ok(st.mode === 'play', 'M returns to play');
  w.tap('Escape'); w.step(2);
  ok(st.mode === 'pause', 'Esc pauses');
  w.tap('Escape'); w.step(2);
  ok(st.mode === 'play', 'Esc resumes');
}

// --- F: take + return all six relics in their temple windows -> win ---
{
  const st = w.st();
  st.warden.x = 300; st.warden.y = 3900; st.warden.stealCd = 9999; st.oil = 95; st.lantern = true;
  for (let id = 0; id < 6; id++) {
    const r = st.relics[id], T = S.TEMPLES[id];
    st.time = S.TIDE_PERIOD * 0.97;                 // low water exposes the relic
    st.x = r.x; st.y = r.y; st.mounted = false; st.nightT = 10;
    w.tap('f'); w.step(2);
    if (st.carrying !== id) { ok(false, 'F takes relic ' + id + ' (' + T.relic + ')', st.toast); break; }
    st.time = S.TIDE_PERIOD * ((T.win[0] + T.win[1]) / 2); // inside its gate window
    st.x = T.x; st.y = T.y;
    w.tap('f'); w.step(2); // first F: step through the gate into the hall
    if (id === 0) {
      ok(st.interior === 0, 'F at an open gate enters the temple interior (sanctuary state)');
      w.renderOnce(); // real interior render through the stub canvas
      ok(true, 'temple interior renders (altar, epitaph wall, braziers)');
      w.tap('e'); w.step(2);
      ok(st.interior === -1, 'E steps back out to the temple steps');
      w.tap('f'); w.step(2);
      ok(st.interior === 0, 'F re-enters the hall with the relic still in arms');
    }
    w.tap('f'); w.step(2); // second F: lay the relic on the altar
    ok(st.relics[id].state === 'returned' && st.interior === -1,
      'F lays ' + T.relic + ' on the altar at ' + T.short + ' in its window (' + st.returned + '/6)');
  }
  ok(st.returned === 6 && st.mode === 'win', 'all six repaid -> win ending mode');
  const ending = S.endingFor(st);
  ok(ending.win && ending.grade.score > 0, 'win ending grades ' + ending.grade.letter +
    ' ' + ending.grade.score + '/100 — ' + ending.epitaph.slice(0, 40) + '…');
  w.renderOnce(); // real end-screen render through the stub canvas
  ok(true, 'win end screen renders');
}

// --- save / reload keeps state ---
{
  ok(storage.size >= 1, 'localStorage save written during play');
  const w2 = makeWorld(storage);
  ok(w2.st().returned === 6, 'reload restores 6/6 repaid from localStorage save');
  ok(w2.st().ledger.length >= 6, 'reload restores the debt ledger (' + w2.st().ledger.length + ' entries)');
}

// --- seventh dawn lose ending ---
{
  const w3 = makeWorld(new Map());
  w3.tap('Enter'); w3.step(2);
  const st = w3.st();
  st.night = 7; st.nightT = S.NIGHT_SEC - 0.05; st.returned = 2;
  w3.step(10);
  ok(st.mode === 'lose', 'dawn of night 7 with 2/6 repaid -> lose ending');
  const ending = S.endingFor(st);
  ok(!ending.win && ending.headline === 'THE SEVENTH DAWN',
    'lose ending: grade ' + ending.grade.letter + ' ' + ending.grade.score + '/100');
  w3.renderOnce();
  ok(true, 'lose end screen renders');
  w3.tap('Enter'); w3.step(2);
  ok(w3.st().mode === 'play' && w3.st().night === 1, 'Enter after an ending starts a fresh voyage');
}

// --- B banked road yield pays a fork leg + F road work at a lit shrine ---
{
  const wB = makeWorld(new Map());
  wB.tap('Enter'); wB.step(2);
  const st = wB.st();
  // Bell repaid night 2, Dome night 3, Stepped night 4; tonight night 5
  st.night = 5; st.nightT = 20; st.returned = 3;
  [0, 1, 4].forEach(id => st.relics[id].state = 'returned');
  st.paidNight = [2, 3, null, null, 4, null];
  st.carrying = 3; st.relics[3].state = 'carried'; // fork prices the leg to Returning Arch
  st.x = 1940; st.y = 3470; st.time = S.TIDE_PERIOD * 0.9; st.oil = 63;
  st.visited = new Set(S.LANDMARKS.map(l => l.name)); // no charted-toast overwrites B
  st.warden.x = 300; st.warden.y = 300;
  ok(S.bankedBalance(st) === 180, 'B setup: 3 roads x 6 road-nights x30 = +180 banked');
  wB.tap('b'); wB.step(1);
  ok(st.bankedArmed === true && /BANKED ARMED/.test(st.toast),
    'B arms banked road yield: ' + st.toast.slice(0, 52));
  const ledgerBefore = st.ledger.length;
  wB.tap('1'); wB.step(1); // cheapest fork leg to Dawn Spire, paid from banked
  const spentEntry = st.ledger.find(e => /BANKED SPENT/.test(e.label));
  ok(st.ledger.length === ledgerBefore + 2 && !!spentEntry && spentEntry.dawn > 0 &&
     S.bankedBalance(st) === 180 - spentEntry.dawn,
    'B + fork key: BANKED SPENT -' + (spentEntry && spentEntry.dawn) +
    'm entered, balance drops to ' + S.bankedBalance(st));
  wB.tap('b'); wB.step(1);
  ok(st.bankedArmed === false, 'B disarms banked yield');
  const balAfter = S.bankedBalance(st), spentCount =
    st.ledger.filter(e => /BANKED SPENT/.test(e.label)).length;
  wB.tap('2'); wB.step(1);
  ok(S.bankedBalance(st) === balAfter &&
     st.ledger.filter(e => /BANKED SPENT/.test(e.label)).length === spentCount,
    'disarmed fork charges gross, banked balance untouched');
  // F at the lit Bell shrine completes its lamp road task
  const sh = S.ROAD_SHRINES[0];
  st.carrying = -1; st.relics[3].state = 'lost';
  st.x = sh.x; st.y = sh.y; st.oil = 50; st.lantern = false; // no burn during the step
  const questsBefore = S.questChain(st).done;
  wB.tap('f'); wB.step(1);
  ok(st.roadDone.has('0:lamp') && st.oil > 53.9 && st.oil <= 54 &&
     S.questChain(st).done === questsBefore + 1,
    'F at lit shrine: lamp road task done (+4 oil, quests ' +
    questsBefore + '->' + S.questChain(st).done + '/248)');
  // F at Tollmarket Quay: Bell is PAID, so its region verb trades oil
  const quay = S.REGION_SITES[0];
  S.world.isles.forEach(i => st.visited.add(i.name)); // no charted-toast overwrite
  st.x = quay.x; st.y = quay.y; st.oil = 40; st.lantern = false;
  const qBefore2 = S.questChain(st).done;
  wB.tap('f'); wB.step(1);
  const trade = st.ledger.find(e => /Tollmarket Quay oil \(market 6m\)/.test(e.label));
  ok(st.regionDone.has('0:0') && st.oil > 53.9 && st.oil <= 54 && !!trade &&
     trade.dawn === -6 && trade.oil === 14 &&
     S.questChain(st).done === qBefore2 + 1 && /TOLLMARKET/.test(st.toast),
    'F at Tollmarket Quay: market verb +14 oil for 6m at paid3, region task done (quests ' +
    qBefore2 + '->' + S.questChain(st).done + '/248)',
    'regionDone=' + [...st.regionDone].join(',') + ' oil=' + st.oil +
    ' toast=' + st.toast + ' ledgerTail=' +
    JSON.stringify(st.ledger[st.ledger.length - 1]));
  // F at a dark region site refuses: Cable Pylon, Pillars unpaid
  const pylon = S.REGION_SITES.find(s => s.name === 'Cable Pylon');
  st.x = pylon.x; st.y = pylon.y; st.ferryPasses = 0;
  wB.tap('f'); wB.step(1);
  ok(!st.regionDone.has(pylon.id) && st.ferryPasses === 0 && /dark/.test(st.toast),
    'F at Cable Pylon: dark until Pillars is paid, no free ferry pass');
  // F at Horseford Confluence: Bell + Stepped repaid, toll pays banked
  const cf = S.CONFLUENCES.find(x => x.id === '0:4');
  st.x = cf.x; st.y = cf.y; st.lantern = false;
  const balCf = S.bankedBalance(st), qCf = S.questChain(st).done;
  wB.tap('f'); wB.step(1);
  ok(st.confluenceDone.has('0:4') && S.bankedBalance(st) === balCf + cf.yield &&
     S.questChain(st).done === qCf + 1 && /HORSEFORD/.test(st.toast),
    'F at Horseford Confluence: +' + cf.yield + 'm toll into banked (' + balCf +
    '->' + S.bankedBalance(st) + '), quest done');
  // F at a tide-post on the ebb: raise it, net +2m/-1 oil in the ledger
  const post = S.TIDE_POSTS[5];
  st.x = post.x; st.y = post.y; st.oil = 50; st.lantern = false;
  st.time = S.TIDE_PERIOD * 0.97; // ebb: landing stone clear of the water
  const qPost = S.questChain(st).done;
  wB.tap('f'); wB.step(1);
  const postEntry = st.ledger[st.ledger.length - 1];
  ok(st.postDone.has(post.id) && postEntry.dawn === 2 && postEntry.oil === -1 &&
     S.questChain(st).done === qPost + 1,
    'F at ' + post.name + ' tide-post on ebb: raised, ledger net +2m/-1 oil, quest done',
    'toast=' + st.toast + ' entry=' + JSON.stringify(postEntry));
  // F at Amber Reef on the ebb: take the sounding, toll into banked
  const reef = S.SOUNDINGS[0];
  st.x = reef.x; st.y = reef.y; st.oil = 50; st.lantern = false;
  st.time = S.TIDE_PERIOD * 0.97; // ebb: crest clear of the gate
  const balSd = S.bankedBalance(st), qSd = S.questChain(st).done;
  wB.tap('f'); wB.step(1);
  const sdEntry = st.ledger[st.ledger.length - 1];
  ok(st.soundingDone.has('reef:0') && S.bankedBalance(st) === balSd + reef.yield &&
     sdEntry.dawn === reef.yield - reef.costDawn && sdEntry.oil === -reef.costOil &&
     S.questChain(st).done === qSd + 1 && /SOUNDING TAKEN/.test(st.toast),
    'F at Amber Reef on ebb: sounding taken, +' + reef.yield + 'm toll into banked (' +
    balSd + '->' + S.bankedBalance(st) + '), quest done',
    'toast=' + st.toast + ' entry=' + JSON.stringify(sdEntry));
  wB.renderOnce();
  ok(true, 'banked/road-work/region/confluence/post/sounding state renders (HUD, fork strip, sign path)');
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
