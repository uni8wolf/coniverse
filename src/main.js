// Coniverse: a seamless journey from Earth to the edge of the observable universe.
import * as THREE from '../vendor/three.module.js';
import { AU, LY, PC, MPC, FOV, DEG, LMIN, LMAX, J2000, l10, pow10, clamp, smooth, ease, fmtDist, nice, GAL_CENTER } from './units.js';
import { World, byId } from './bodies.js';
import { FarLayer } from './far.js';
import { SolarLayer } from './solar.js';
import { T, textFor, LANGS, LANG_LABEL, LANG_NAME } from './text.js';
import { parseParams, fmtDate, MAX_DAYS, findTarget } from './params.js';
import { nameOf as cardName, cardFacts, detailFor, readParts } from './cards.js';
import { audioPath, STAR_KEY, GAL_KEY } from './audio.js';
import { chunks, pickVoice } from './speech.js';
import { BALL_VIEW, BALL_CLOSEST } from './stars.js';
import { keepOnScreen, keepOnScreenY, placeNames, namePriority } from './labels.js';

const $ = (id) => document.getElementById(id);
const params = parseParams(location.search); // checked: a damaged address cannot break the page
const TAN = Math.tan(FOV / 2 * DEG);
const SPEEDS = [0, 1 / 86400, 3600 / 86400, 6 * 3600 / 86400, 1, 30, 365.25]; // simulated days per real second

const S = {
  lang: params.lang || LANGS.find((l) => (navigator.language || '').toLowerCase().startsWith(l)) || 'en',
  L: 4.95, Lt: 4.95, az: 0, el: 0.28, focus: null, floor: LMIN, retarget: null, fly: null,
  T: [0, 0, 0], sel: null, t: (Date.now() - J2000) / 86400000, speed: 3,
};
const world = new World(), far = new FarLayer(), solar = new SolarLayer();
const errors = []; // shader errors, so the test helpers can report them instead of a silent black picture
const objects = Object.assign({}, byId); // everything that can be selected, named or flown to
const tr = () => textFor(S.lang);

// --- Objects beyond the Solar System ----------------------------------------------------
const galAxis = (i) => far.galaxies.geometry.attributes.aAx.getX(i); // a galaxy's major axis in radians; the galaxies are loaded by the time this is used
function registerFarObjects() {
  // The Sun has its own object in the Solar System (and its own label), so leave out the catalogue's
  // "Sol": it is the same star and would put a second Sun label beside the first from about 2 ly wide.
  const named = far.starNames.filter((s) => s.en !== 'Sol' && (s.d <= 12 || STAR_KEY[s.en])).sort((a, b) => a.d - b.d);
  for (const s of named) {
    const key = STAR_KEY[s.en], near = s.d <= 12;
    const dKm = s.d * PC;
    const b = { id: 's' + s.i, type: 'star', parent: 'milkyway', en: s.en, zh: s.zh, text: key, distLy: s.d / 3.2616, fixed: far.starPos(s.i),
      // "Take me there" shows the star as a ball (see src/stars.js), for every named star however far away.
      // The name stays as long as the star is on the screen, so its story can always be opened.
      viewL: BALL_VIEW, minL: BALL_CLOSEST, handL: 19.4, label: [near ? 14.3 : 15.4, 18.6], prio: 4 + (near ? s.d / 12 : 2 + s.mag / 6) };
    objects[b.id] = b;
  }
    for (const g of far.galaxyNames) {
    const dKm = g.d * MPC, key = GAL_KEY[g.ngc];
    // "Take me there" shows the galaxy about a fifth of the view height, from closer than its real
    // distance when it is too small to see from there. Closer than that it would only blur.
    const viewL = clamp(l10(galAxis(g.i) * g.d / 0.17 * 2 * TAN * MPC), 17.3, l10(dKm * 0.6));
    const b = { id: 'g' + g.ngc, type: 'galaxy', parent: 'universe', en: g.en, zh: g.zh, text: key, gi: g.i, fixed: far.galaxyPos(g.i),
      // Named galaxies keep their name at every zoom where they can be seen, so a child can
      // always tap one for its story, even at the widest views.
      viewL, minL: viewL - 0.45, handL: l10(dKm * 14), label: [Math.min(l10(dKm * 2.5), viewL - 0.5), 23.9], prio: 3 };
    objects[b.id] = b;
  }
}
const pos = (b) => (b.fixed ? b.fixed : world.pos[b.id]);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const nameOf = (b) => cardName(b, S.lang);

// --- Camera and motion -----------------------------------------------------------------
// Each world has its own closest view. The floor is kept after the view lets go of a world, so
// cancelling a flight part-way does not make the view jump back out.
function minL() { return S.floor; }
function focusOn(b) { S.focus = b; S.floor = b.minL ?? LMIN; }
function flyTo(b, L) {
  if (!b) return;
  const T0 = S.T.slice(), L0 = S.L, L1 = clamp(L ?? b.viewL, b.minL ?? LMIN, LMAX);
  const d = dist(T0, pos(b));
  const bump = Math.max(0, l10(d * 2.8 + pow10(Math.max(L0, L1)) * 0.4) - Math.max(L0, L1));
  S.fly = { b, L0, L1, T0, bump, t0: performance.now(), dur: 1100 + 1500 * clamp(bump / 12 + Math.abs(L1 - L0) / 12, 0, 1) };
  S.retarget = null; hideHint();
}
function cancelFly() {
  if (!S.fly) return;
  S.focus = null; S.fly = null; // let go: the view now floats where it is until a new target is chosen
}
function stepMotion(now, dt) {
  if (S.fly) {
    const f = S.fly, u = clamp((now - f.t0) / f.dur, 0, 1);
    const L = f.L0 + (f.L1 - f.L0) * ease(u) + f.bump * Math.pow(Math.sin(Math.PI * u), 1.1);
    S.L = S.Lt = L;
    const p = pos(f.b), k = smooth(0.1, 0.85, u);
    for (let i = 0; i < 3; i++) S.T[i] = f.T0[i] + (p[i] - f.T0[i]) * k;
    if (u >= 1) { focusOn(f.b); S.fly = null; S.T = p.slice(); S.L = S.Lt = f.L1; }
  } else if (S.retarget) {
    const r = S.retarget, u = clamp((now - r.t0) / r.dur, 0, 1), p = pos(r.b), k = smooth(0, 1, u);
    for (let i = 0; i < 3; i++) S.T[i] = r.from[i] + (p[i] - r.from[i]) * k;
    if (u >= 1) { focusOn(r.b); S.retarget = null; S.T = p.slice(); }
  } else if (S.focus) {
    S.T = pos(S.focus).slice();
  }
  // Zooming out far enough hands the view over to the parent: Earth -> Sun -> Milky Way -> Universe.
  if (S.focus && S.focus.parent && S.focus.handL && S.L > S.focus.handL && !S.fly && !S.retarget) {
    const parent = objects[S.focus.parent];
    if (parent) S.retarget = { b: parent, from: S.T.slice(), t0: now, dur: 1100 };
  }
  S.L += (S.Lt - S.L) * (1 - Math.exp(-dt * 11));
}

// --- Renderer ----------------------------------------------------------------------------
const canvas = $('gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance' });
} catch (e) {
  $('loader-err').textContent = 'This browser could not start 3D graphics (WebGL). Please try Chrome, Edge, Safari or Firefox with hardware acceleration turned on.';
  throw e;
}
renderer.autoClear = false;
renderer.debug.onShaderError = (gl, program, vs, fs) => {
  const log = (sh) => { const l = gl.getShaderInfoLog(sh); return l ? l.split('\n')[0] : ''; };
  errors.push('Shader error: ' + (log(vs) || log(fs) || 'program did not build'));
  $('loader-err').textContent = 'A drawing program failed to build: ' + errors[errors.length - 1];
};
// Phones sometimes take the graphics card away to save memory. Keep the page alive and carry on when it comes back.
$('gl').addEventListener('webglcontextlost', (e) => { e.preventDefault(); $('graphics-lost').hidden = false; });
$('gl').addEventListener('webglcontextrestored', () => { $('graphics-lost').hidden = true; });
const camSys = new THREE.PerspectiveCamera(FOV, 1, 0.5, 1e30);
const camFar = camSys.clone(), camSky = camSys.clone();
camSky.position.set(0, 0, 0);
const rotOnly = new THREE.Matrix4(), _v = new THREE.Vector3();
let W = 1, H = 1, DPR = 1;
function resize() {
  W = Math.max(1, window.innerWidth); H = Math.max(1, window.innerHeight); DPR = Math.min(window.devicePixelRatio || 1, 2); // never zero: a hidden or minimised window
  renderer.setPixelRatio(DPR); renderer.setSize(W, H);
  for (const c of [camSys, camFar, camSky]) { c.aspect = W / H; c.updateProjectionMatrix(); }
}
window.addEventListener('resize', resize); resize();

// --- Labels and picking ------------------------------------------------------------------
const labels = $('labels'), pool = [], leaderSvg = $('leaders'), leaderPool = [];
// How wide a name is on the screen. Each name in each style is measured once on a hidden name of the
// same kind, because asking the browser is slow and there are dozens of names every frame. The
// widths are forgotten when the window changes width or a font finishes loading, since both change it.
const widths = new Map(), measurer = document.createElement('div');
measurer.style.cssText = 'display:none;visibility:hidden;pointer-events:none';
labels.appendChild(measurer);
const forgetWidths = () => widths.clear();
window.addEventListener('resize', forgetWidths);
if (document.fonts) document.fonts.ready.then(forgetWidths, () => {});
function nameWidth(name, dim) {
  const key = dim + '|' + name;
  let w = widths.get(key);
  if (w !== undefined) return w;
  measurer.className = 'lab ' + dim; measurer.textContent = name; measurer.style.display = '';
  w = measurer.offsetWidth;
  measurer.style.display = 'none';
  if (!(w > 0)) return name.length * 13; // could not be measured (for example in a hidden window): a rough guess, not remembered
  widths.set(key, w);
  return w;
}
const CONST_R = 2.5e-4 * MPC;
// The parts of the interface that a name may not be printed over. Their places are read once a
// frame, before any name is written, because the browser works out their sizes only when asked.
const PANELS = ['.brand', '.tools', '.timebar', '.journey', '#card', '.bottom', '#hint'];
function panelBoxes() {
  const out = [];
  for (const s of PANELS) {
    const el = document.querySelector(s);
    if (!el || el.hidden || (s === '#hint' && !el.classList.contains('show'))) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) out.push({ x: r.left + r.width / 2, y: r.bottom, w: r.width, h: r.height });
  }
  return out;
}
let hits = []; // things under the pointer: { x, y, b }
function updateLabels() {
  const L = S.L, cand = [], panels = panelBoxes();
  // The star drawn as a ball keeps its name, above the ball, even when the view is closer than the
  // range in which its name is usually shown.
  const ballId = far.ballIndex >= 0 ? 's' + far.ballIndex : null;
  for (const id in objects) {
    const b = objects[id];
    if (!b.label || L > b.label[1] || (L < b.label[0] && b.id !== ballId)) continue;
    cand.push({ b, pos: pos(b), prio: namePriority(b), cls: b.type });
  }
  if (L > 9.0 && L < 13.8 && S.lang && far.lineFade > 0.5) for (const c of far.constellations) cand.push({ con: c, pos: null, dir: c.dir, prio: 6 + (+c.rank || 3) * 0.1, cls: 'con' });
  const pxPerRad = H / 2 / TAN;
  for (let i = cand.length - 1; i >= 0; i--) {
    const b = cand[i].b;
    if (b && b.type === 'moon') { // a moon is worth naming only once its planet is more than a point
      const q = world.pos[b.parent], r = objects[b.parent].r;
      if (r / (dist(q, S.E) || 1) * pxPerRad < 0.8) cand.splice(i, 1);
    }
  }
  const h = TAN, p00 = h * (W / H); // tangent of the half view angle, vertical and horizontal
  hits = [];
  for (const c of cand) {
    let p = c.pos;
    if (!p) p = [c.dir[0] * CONST_R, c.dir[1] * CONST_R, c.dir[2] * CONST_R];
    const u = pow10(L) / 1000;
    _v.set((p[0] - S.E[0]) / u, (p[1] - S.E[1]) / u, (p[2] - S.E[2]) / u).applyMatrix4(rotOnly);
    if (_v.z > -0.01) continue;
    const z = -_v.z, x = (_v.x / p00 / z + 1) / 2 * W; let y = (1 - _v.y / h / z) / 2 * H;
    if (c.b && c.b.gi !== undefined) { // a galaxy's name goes above its glow instead of on top of it
      const half = galAxis(c.b.gi) * (Math.hypot(p[0], p[1], p[2]) / (dist(p, S.E) || 1)) / (2 * TAN) * H / 2;
      y -= Math.min(half, H * 0.42) + 6;
    }
    if (c.b && c.b.id === ballId) y -= far.ballR * H + 8;
    if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
    if (c.b) hits.push({ x, y, b: c.b });
    c.x = x; c.y = y;
  }
  cand.sort((a, b) => a.prio - b.prio);
  // The most important names come first. Each keeps its place only if it would cover neither a name
  // kept before it nor a button or panel, and each is moved in from the edges of the screen so that
  // it is read whole.
  const boxes = [];
  for (const c of cand) {
    if (c.x === undefined) continue; // behind the camera or off the screen
    const name = c.con ? (S.lang === 'zh' ? (c.con.zh || c.con.en) : c.con.en) : nameOf(c.b);
    const dim = c.con ? 'con' : c.cls === 'star' ? 'star' : c.cls === 'galaxy' ? 'gal' : c.prio >= 2.4 ? 'dim' : '';
    const w = nameWidth(name, dim);
    const ax = Math.round(c.x), ay = Math.round(c.y), stepX = Math.max(52, w + 14), stepY = 28;
    // When names crowd one another (the inner planets around the Sun, for example), a name may
    // step aside around its world instead of being left out. A thin line then joins the two.
    const alts = [[0, -stepY], [-stepX, 0], [stepX, 0], [0, stepY], [-stepX, -stepY], [stepX, -stepY], [-stepX, stepY], [stepX, stepY],
      [0, -2 * stepY], [0, 2 * stepY], [-2 * stepX, 0], [2 * stepX, 0], [-2 * stepX, -stepY], [2 * stepX, -stepY],
      [-2 * stepX, stepY], [2 * stepX, stepY], [0, -3 * stepY], [0, 3 * stepY]]
      .map(([dx, dy]) => ({ x: keepOnScreen(ax + dx, w, W), y: keepOnScreenY(ay + dy, H) }));
    boxes.push({ x: keepOnScreen(ax, w, W), y: keepOnScreenY(ay, H), w, ax, ay, alts, c: { ...c, name, dim } });
  }
  const placed = placeNames(boxes, 26, panels).map((q) => ({ ...q.c, x: q.x, y: q.y, ax: q.ax, ay: q.ay }));
  const n = placed.length;
  while (pool.length < n) {
    const el = document.createElement('div'); el.className = 'lab'; el.addEventListener('click', (e) => { e.stopPropagation(); select(pool.indexOf(el) >= 0 ? el._b : null); });
    el.addEventListener('dblclick', (e) => { e.stopPropagation(); if (el._b) flyTo(el._b); });
    labels.appendChild(el); pool.push(el);
  }
  let lines = 0;
  pool.forEach((el, i) => {
    const c = placed[i];
    if (!c) { el.style.display = 'none'; el._b = null; return; }
    const shifted = Number.isFinite(c.ax) && (Math.abs(c.x - c.ax) > 0.5 || Math.abs(c.y - c.ay) > 0.5);
    el.style.display = ''; el.style.transform = `translate(${c.x}px, ${c.y}px) translate(-50%, -100%)`;
    el._b = c.b || null;
    el.className = 'lab ' + c.dim + (c.b && S.sel === c.b ? ' sel' : '') + (shifted ? ' shifted' : '');
    if (el.textContent !== c.name) el.textContent = c.name;
    if (shifted) {
      while (leaderPool.length <= lines) {
        const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        leaderSvg.appendChild(ln); leaderPool.push(ln);
      }
      const ln = leaderPool[lines++];
      ln.setAttribute('x1', c.ax); ln.setAttribute('y1', c.ay); ln.setAttribute('x2', c.x); ln.setAttribute('y2', c.y); ln.style.display = '';
    }
  });
  for (let i = lines; i < leaderPool.length; i++) leaderPool[i].style.display = 'none';
}
function pick(x, y) {
  let best = null, bd = 30;
  for (const h of hits) { const d = Math.hypot(h.x - x, h.y - 12); if (d < bd) { bd = d; best = h.b; } }
  return best;
}

// --- Info card ----------------------------------------------------------------------------
function fmtStat(v, u) {
  const t = tr();
  if (u === 'h') return `${v} ${S.lang === 'zh' ? '小时' : 'hours'}`;
  if (u === 'd') return `${v} ${S.lang === 'zh' ? '天' : 'days'}`;
  if (u === 'y') return `${v} ${S.lang === 'zh' ? '年' : 'years'}`;
  return String(v);
}
function renderCard() {
  const b = S.sel, card = $('card'), t = tr();
  if (!b) { card.hidden = true; return; }
  const ct = cardFacts(b, S.lang);
  $('card-type').textContent = t.types[b.type] || '';
  $('card-name').textContent = nameOf(b);
  $('card-tag').textContent = ct.tag || '';
  $('card-tag').style.display = ct.tag ? '' : 'none';
  $('card-facts').replaceChildren(...ct.f.map((f) => { const li = document.createElement('li'); li.textContent = f; return li; }));
  const detail = detailFor(b, S.lang), more = $('card-more');
  $('card-more-title').textContent = t.more;
  $('card-detail').replaceChildren(...detail.map((p) => Object.assign(document.createElement('p'), { textContent: p })));
  more.hidden = detail.length === 0;
  more.open = false;
  const stats = [], seen = new Set(), p = pos(b), e = world.pos.earth;
  const add = (k, v) => { if (!seen.has(k)) { seen.add(k); stats.push([k, v]); } };
  if (b.r) add(t.kDia, fmtDist(b.r * 2));
  if (p && b.id !== 'sun' && b.type !== 'galaxy' && b.type !== 'universe') add(t.kSun, fmtDist(dist(p, world.pos.sun), S.lang));
  if (p && b.id !== 'earth' && b.type !== 'universe') add(t.kEarth, fmtDist(dist(p, e), S.lang));
  for (const [v, u] of b.st || []) add(u === 'h' || u === 'd' ? t.kDay : u === 'y' ? t.kYear : t.kMoons, fmtStat(v, u));
  for (const [k, v] of ct.s || []) add(t[k] || k, v);
  $('card-stats').replaceChildren(...stats.flatMap(([k, v]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; return [dt, dd]; }));
  $('card-go').textContent = S.focus === b ? tr().home2 : tr().go;
  $('card-read').textContent = tr().read;
  card.hidden = false;
}
function select(b) {
  if (reading || (window.speechSynthesis && speechSynthesis.speaking)) stopReading(); // stop the story of the world just left
  S.sel = b || null;
  if (S.sel) renderCard(); else $('card').hidden = true;
}
// --- Reading aloud ------------------------------------------------------------------------
// The story is played from a recording made with Edge's neural voices (assets/audio, built by
// tools/build-audio.mjs), so it sounds the same everywhere and needs no network. If a recording
// is missing or will not play, the browser's own speech engine reads the same short story one
// sentence at a time; the best voice the browser offers is chosen by src/speech.js, and the list
// of voices can arrive late, so it is re-read. Only the short story is ever read — never the
// detailed part behind "More".
const reader = $('reader');
let reading = null, voiceCache = null;
function speechVoice() {
  if (!voiceCache) voiceCache = pickVoice(speechSynthesis.getVoices(), S.lang);
  return voiceCache;
}
function stopReading() {
  reading = null;
  reader.onended = reader.onerror = null;
  try { reader.pause(); } catch (_) {}
  if (window.speechSynthesis) speechSynthesis.cancel();
  $('card-read').textContent = tr().read;
}
function startBrowserSpeech(b, mark) {
  const list = chunks(readParts(b, S.lang).join(' '));
  if (!window.speechSynthesis || !list.length) { stopReading(); return; }
  mark.on = true; mark.i = 0; mark.retried = false;
  const next = () => {
    if (!mark.on || reading !== mark) return; // the story was stopped or replaced mid-way
    if (mark.i >= list.length) { stopReading(); return; }
    const u = new SpeechSynthesisUtterance(list[mark.i]);
    const v = mark.retried ? null : speechVoice(); // after a voice fails, let the engine pick its own
    u.lang = v ? v.lang : (S.lang === 'zh' ? 'zh-CN' : 'en-US');
    if (v) u.voice = v;
    u.rate = 0.92;
    mark.i++;
    u.onend = next;
    u.onerror = () => {
      if (!mark.on || reading !== mark) return;
      if (!mark.retried) { // a voice that cannot load (a network voice behind a firewall, for
        // example) fails silently: try the same sentence once more with the engine's own voice
        mark.retried = true; mark.i--; voiceCache = null; next();
      } else stopReading();
    };
    speechSynthesis.speak(u);
  };
  next();
}
function readAloud() {
  const b = S.sel;
  if (!b) return;
  if (reading) { stopReading(); return; }
  const mark = reading = { on: true };
  $('card-read').textContent = tr().stop;
  const fallback = () => {
    if (reading !== mark || mark.fallback) return;
    mark.fallback = true;
    reader.onerror = reader.onended = null;
    try { reader.pause(); } catch (_) {}
    startBrowserSpeech(b, mark);
  };
  reader.onended = () => { if (reading === mark) stopReading(); };
  reader.onerror = fallback;
  reader.src = audioPath(b, S.lang);
  if (typeof reader.play !== 'function') { fallback(); return; } // no audio playback in this browser
  const p = reader.play();
  if (p && typeof p.catch === 'function') p.catch(fallback);
}
if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => { voiceCache = null; });

// --- Interface ----------------------------------------------------------------------------
// The steps, each with the widest view (log10 km) that still counts as part of it. A star seen
// close up is narrower than the Solar System's last views, so that step ends at 13.0.
const LADDER = [['earth', null, 9.5], ['sun', 10.3, 13.0], ['sun', 14.6, 17.6], ['milkyway', null, 20.7], ['universe', 21.2, 22.6], ['universe', null, 99]];
const JOURNEY = [['earth'], ['moon'], ['mercury'], ['venus'], ['mars'], ['jupiter'], ['saturn'], ['uranus'], ['neptune'], ['pluto'], ['sun'], ['sun', 10.3, 'solarSystem'], ['kuiper'],
  ['sun', 14.6, 'nearby'], ['proxima'], ['milkyway'], ['andromeda'], ['universe', 21.2, 'galaxies'], ['universe']];
const ladderBtns = [], journeyItems = [];
function buildLists() {
  $('ladder').replaceChildren();
  ladderBtns.length = 0;
  for (let i = 0; i < LADDER.length; i++) { const b = document.createElement('button'); b.addEventListener('click', () => stepLadder(i)); $('ladder').appendChild(b); ladderBtns.push(b); }
  $('journey-list').replaceChildren();
  journeyItems.length = 0;
  JOURNEY.forEach(([id, L, key], i) => {
    const li = document.createElement('li');
    li.appendChild(Object.assign(document.createElement('span'), { className: 'step', textContent: String(i + 1) }));
    const textId = id === 'sun' ? (L > 12 ? 'sol' : id) : id;
    const names = [T.zh, T.en].map((t) => (key && t[key]) || t.bodies[textId]?.n || id);
    li.appendChild(Object.assign(document.createElement('span'), { textContent: names[0] }));
    li.appendChild(Object.assign(document.createElement('span'), { className: 'en', textContent: names[1] }));
    // Named stars have catalogue ids ("s5386"), so Proxima is found by its story key instead.
    const target = id === 'proxima' ? Object.values(objects).find((o) => o.text === 'proxima') : objects[id];
    li._target = target;
    li.addEventListener('click', () => { flyTo(target, L ?? undefined); if (target) select(target); });
    $('journey-list').appendChild(li); journeyItems.push(li);
  });
  $('speed').replaceChildren(...tr().speeds.map((s, i) => Object.assign(document.createElement('option'), { value: i, textContent: s })));
  $('speed').value = String(S.speed);
}
function stepLadder(i) { const [id, L] = LADDER[i]; flyTo(objects[id], L ?? undefined); }
function applyLang() {
  if (reading) stopReading(); // a story recorded in the old language must not carry on after a switch
  document.documentElement.lang = S.lang;
  // Arabic reads right to left; the text direction follows the language.
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = tr()[el.dataset.i18n];
  $('btn-lang').title = LANGS.map((l) => LANG_NAME[l]).join(' / ');
  if (!musicBtn.hidden) showMusic(true);
  $('lang-label').textContent = LANG_LABEL[S.lang] || S.lang;
  // The language menu: one row per language, in its own writing, current one marked.
  $('lang-list').replaceChildren(...LANGS.map((l) => {
    const li = document.createElement('li');
    if (l === S.lang) li.className = 'cur';
    li.appendChild(Object.assign(document.createElement('span'), { textContent: LANG_NAME[l] }));
    li.appendChild(Object.assign(document.createElement('span'), { className: 'code', textContent: l.toUpperCase() }));
    li.addEventListener('click', () => { S.lang = l; $('lang-list').hidden = true; applyLang(); });
    return li;
  }));
  $('credit-text').textContent = tr().creditBody;
  $('help-list').replaceChildren(...tr().help.map((h) => Object.assign(document.createElement('li'), { textContent: h })));
  $('speed').replaceChildren(...tr().speeds.map((s, i) => Object.assign(document.createElement('option'), { value: i, textContent: s })));
  $('speed').value = String(S.speed);
  buildLists(); renderCard();
}
function updateHud() {
  const t = tr(), L = S.L;
  const place = S.fly ? S.fly.b : S.retarget ? S.retarget.b : S.focus;
  $('place-name').textContent = place ? nameOf(place) : (S.lang === 'zh' ? '自由飞行' : 'Free flight');
  const span = pow10(L), barMax = W < 700 ? 120 : 170;
  const n = nice(span * barMax / W), bar = clamp(barMax * n / (span * barMax / W), barMax * 0.36, barMax);
  $('ruler-bar').style.width = bar.toFixed(0) + 'px';
  $('ruler-val').textContent = fmtDist(n, S.lang) + tr().viewSuffix;
  let cur = 0; for (let i = 0; i < LADDER.length; i++) if (L < LADDER[i][2]) { cur = i; break; } else cur = i;
  ladderBtns.forEach((b, i) => { b.textContent = t.ladder[i]; b.classList.toggle('cur', i === cur); });
  $('date-label').textContent = fmtDate(S.t);
  // A note wherever something is drawn other than it really looks: the cosmic web, a star seen close up.
  const big = L >= 22.3, ball = far.ballIndex >= 0 && far.ballMat.uniforms.uAlpha.value > 0.5;
  $('note').hidden = !(big || ball);
  $('note').textContent = big ? t.noteLarge : ball ? t.noteStar : '';
  journeyItems.forEach((li) => li.classList.toggle('cur', !!place && li._target === place));
}
let hintTimer;
function showHint() { $('hint').textContent = tr().startHint; $('hint').classList.add('show'); clearTimeout(hintTimer); hintTimer = setTimeout(hideHint, 14000); }
function hideHint() { $('hint').classList.remove('show'); clearTimeout(hintTimer); }
function setView(b, L, az, el) {
  if (!b || !objects[b.id]) return;
  S.fly = null; S.retarget = null; focusOn(b); S.T = pos(b).slice();
  S.L = S.Lt = clamp(L ?? b.viewL, b.minL ?? LMIN, LMAX);
  if (az !== undefined) S.az = az; if (el !== undefined) S.el = el;
}

// --- Input --------------------------------------------------------------------------------
// A pinch on a trackpad or touch screen zooms the view, never the page around it. Left alone, the
// browser zooms the whole page — buttons, card and navigation included — whenever the fingers are
// over the card or a panel rather than the picture, and the magnified panels leave the screen.
// Ctrl + wheel is how Chrome and Edge report a trackpad pinch; an ordinary wheel is left alone so
// the card can still scroll.
window.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
// Safari (macOS and iOS) reports a pinch as gesture events instead.
for (const type of ['gesturestart', 'gesturechange', 'gestureend'])
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
// A pinch with the fingers over a panel is still a pinch; one finger still scrolls the card and lists.
document.addEventListener('touchmove', (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
const ptrs = new Map(); let pinch = 0, down = null, moved = false, lastTap = null;
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  moved = false; canvas.classList.add('dragging');
  if (ptrs.size === 1) down = { x: e.clientX, y: e.clientY, t: performance.now() };
  else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); }
});
canvas.addEventListener('pointermove', (e) => {
  const prev = ptrs.get(e.pointerId); if (!prev) return;
  if (ptrs.size === 1) {
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1];
    S.az -= dx * 0.005; S.el = clamp(S.el + dy * 0.005, -1.55, 1.55);
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { moved = true; cancelFly(); hideHint(); }
  }
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (pinch) S.Lt = clamp(S.Lt - Math.log10(d / pinch), minL(), LMAX);
    pinch = d; moved = true; cancelFly(); hideHint();
  }
});
const release = (e) => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId); if (ptrs.size === 0) canvas.classList.remove('dragging');
  if (ptrs.size === 1) { const p = [...ptrs.values()][0]; down = { x: p[0], y: p[1], t: performance.now() }; moved = true; }
  if (moved || !down || performance.now() - down.t > 600 || ptrs.size > 0) return;
  const now = performance.now(), b = pick(e.clientX, e.clientY);
  if (lastTap && now - lastTap.t < 320 && Math.hypot(lastTap.x - e.clientX, lastTap.y - e.clientY) < 40) { lastTap = null; if (b) flyTo(b); return; }
  lastTap = { x: e.clientX, y: e.clientY, t: now }; select(b);
};
canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', (e) => { ptrs.delete(e.pointerId); });
canvas.addEventListener('wheel', (e) => {
  e.preventDefault(); cancelFly(); hideHint();
  const d = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaMode === 2 ? e.deltaY * 300 : e.deltaY;
  S.Lt = clamp(S.Lt + d * 0.0034, minL(), LMAX);
}, { passive: false });
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { select(null); $('help').hidden = true; }
  if (e.key === '+' || e.key === '=') { S.Lt = clamp(S.Lt - 0.25, minL(), LMAX); }
  if (e.key === '-' || e.key === '_') { S.Lt = clamp(S.Lt + 0.25, minL(), LMAX); }
  if (e.key === 'ArrowLeft') S.az += 0.08; if (e.key === 'ArrowRight') S.az -= 0.08;
  if (e.key === 'ArrowUp') S.el = clamp(S.el + 0.06, -1.55, 1.55); if (e.key === 'ArrowDown') S.el = clamp(S.el - 0.06, -1.55, 1.55);
});
$('card-close').addEventListener('click', () => select(null));
$('card-go').addEventListener('click', () => {
  if (!S.sel) return;
  // The button says "Fly home" when the view is already at the chosen world, so it goes home.
  flyTo(S.focus === S.sel ? objects.earth : S.sel);
});
$('card-read').addEventListener('click', readAloud);
$('btn-home').addEventListener('click', () => flyTo(objects.earth));
$('btn-help').addEventListener('click', () => { $('help').hidden = false; });

// --- Music ---------------------------------------------------------------------------------
// A gentle loop, silent until a tap starts it: browsers refuse to start sound on their own.
// The button's tip and mark follow the music; a missing or damaged file hides the button
// quietly instead of throwing an error every frame.
const music = $('music'), musicBtn = $('btn-music'), musicIcon = $('music-icon');
music.volume = 0.4;
let musicBroken = false; // a missing or damaged file stays broken: hide the button for the whole visit
const musicTip = () => (music.paused ? tr().musicPlay : tr().musicPause);
function showMusic(ok) {
  if (musicBroken) ok = false;
  musicBtn.hidden = !ok;
  musicBtn.title = musicTip(); musicBtn.setAttribute('aria-label', musicTip());
}
function musicMark() { musicIcon.textContent = music.paused ? '♪' : '‖'; showMusic(true); }
musicBtn.addEventListener('click', () => {
  if (musicBroken) return;
  if (music.paused) music.play().catch(() => showMusic(false)); else music.pause();
});
music.addEventListener('play', musicMark);
music.addEventListener('pause', musicMark);
music.addEventListener('error', () => { musicBroken = true; showMusic(false); });
$('help-ok').addEventListener('click', () => { $('help').hidden = true; try { localStorage.setItem('coniverse.help', '1'); } catch (_) {} });
$('btn-lang').addEventListener('click', () => { $('lang-list').hidden = !$('lang-list').hidden; });
document.addEventListener('pointerdown', (e) => {
  if (!$('lang-list').hidden && !$('lang-list').contains(e.target) && !$('btn-lang').contains(e.target)) $('lang-list').hidden = true;
});
$('btn-journey').addEventListener('click', () => { $('journey-list').hidden = !$('journey-list').hidden; });
$('speed').addEventListener('change', (e) => { S.speed = +e.target.value; });

// --- Frame loop ----------------------------------------------------------------------------
let last = performance.now(), drawError = '';
// One frame. A fault while drawing is caught: the page keeps running (a fault in one frame, or one
// that comes and goes, must not stop it), and each different fault is recorded once so the test
// helpers report it instead of waiting for a picture that never comes.
function frame(now) {
  requestAnimationFrame(frame);
  try { draw(now); drawError = ''; }
  catch (e) { const m = String(e && e.message !== undefined ? e.message : e); if (m !== drawError) { drawError = m; errors.push('Drawing failed: ' + m); } }
  frames++;
  const q = probeWaiting; probeWaiting = null;
  if (!q) return;
  const safe = (f) => { try { return f(); } catch (e) { return { lit: 0, max: 0, samples: 0, error: 'Could not read the picture: ' + e.message }; } };
  const fault = { lit: 0, max: 0, samples: 0, count: 0, error: 'Drawing failed: ' + drawError };
  // probe(points): their colours. probe({ count: min }): how many pixels are that bright. probe(): a grid.
  q.res(q.pts ? (q.pts.count !== undefined ? (drawError ? { count: 0, error: fault.error } : safe(() => ({ count: probeCount(q.pts.count) }))) : safe(() => q.pts.map(probePoint)))
          : drawError ? { lit: 0, max: 0, samples: 144, error: fault.error } : safe(probePicture)); // must read in the same moment as drawing
}
function draw(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  S.t = clamp(S.t + SPEEDS[S.speed] * dt, -MAX_DAYS, MAX_DAYS);
  world.update(S.t);
  stepMotion(now, dt);
  S.Lt = clamp(S.Lt, minL(), LMAX);
  const span = pow10(S.L), unit = span / 1000, D = span / 2 / TAN;
  const ce = Math.cos(S.el);
  const dir = [ce * Math.cos(S.az), ce * Math.sin(S.az), Math.sin(S.el)];
  const E = [S.T[0] + dir[0] * D, S.T[1] + dir[1] * D, S.T[2] + dir[2] * D]; S.E = E;
  const k = 500 / TAN;
  camSys.position.set(dir[0] * k, dir[1] * k, dir[2] * k); camSys.up.set(0, 0, 1); camSys.lookAt(0, 0, 0);
  camSys.updateMatrixWorld(); camSys.matrixWorldInverse.copy(camSys.matrixWorld).invert();
  camFar.quaternion.copy(camSys.quaternion); camFar.position.set(E[0] / unit, E[1] / unit, E[2] / unit); camFar.updateMatrixWorld();
  camSky.quaternion.copy(camSys.quaternion); camSky.updateMatrixWorld();
  const view = { T: S.T, unit, E, q: camFar.quaternion, L: S.L, dpr: DPR, height: H * DPR };
  far.update(view);
  solar.update(world, view, camSys);
  renderer.clear();
  if (far.sky.visible) { renderer.render(far.skyScene, camSky); renderer.clearDepth(); }
  renderer.render(far.scene, camFar); renderer.clearDepth();
  if (solar.scene.visible) renderer.render(solar.scene, camSys);
  rotOnly.copy(camSys.matrixWorldInverse); rotOnly.setPosition(0, 0, 0);
  if (!params.nohud) { updateLabels(); updateHud(); }
}
let frames = 0, probeWaiting = null;
// Counts how many of a grid of screen points show something, so a test can tell a working view from a blank one.
const probePx = new Uint8Array(4);
// The colour at one point of the picture, given in page pixels from the top-left corner. Transparent black counts as black.
function probePoint([x, y]) {
  const gl = renderer.getContext(), cv = renderer.domElement;
  gl.readPixels(Math.round(x * cv.width / W), Math.round(cv.height - y * cv.height / H), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, probePx);
  const a = probePx[3] / 255; return [probePx[0] * a, probePx[1] * a, probePx[2] * a];
}
// How many pixels of the whole picture have a colour channel at least min bright (0 to 255). A grid
// of single points can miss a field of small dots by luck; this cannot.
let probeBuf = null;
function probeCount(min) {
  const gl = renderer.getContext(), cv = renderer.domElement, n = cv.width * cv.height;
  if (!probeBuf || probeBuf.length !== n * 4) probeBuf = new Uint8Array(n * 4);
  gl.readPixels(0, 0, cv.width, cv.height, gl.RGBA, gl.UNSIGNED_BYTE, probeBuf);
  let count = 0;
  for (let i = 0; i < n * 4; i += 4) if (probeBuf[i] >= min || probeBuf[i + 1] >= min || probeBuf[i + 2] >= min) count++;
  return count;
}
function probePicture() {
  let lit = 0, max = 0;
  for (let j = 1; j < 10; j++) for (let i = 1; i < 16; i++) {
    const m = Math.max(...probePoint([i * W / 16, j * H / 10])); if (m > 12) lit++; if (m > max) max = m;
  }
  return { lit, max, samples: 144 };
}
window.coniverse = { S, world, far, objects, flyTo, setView, select, errors, get frames() { return frames; },
  probe: (pts) => new Promise((res) => { probeWaiting = { res, pts }; }), renderer: () => renderer, get ready() { return ready; } };
let ready = false;

// --- Start ---------------------------------------------------------------------------------
(async () => {
  const prog = (a, b) => { $('loader-fill').style.width = Math.round((a + b) * 100) + '%'; };
  try {
    await Promise.all([far.load('data/', (p) => prog(p * 0.5, 0)), solar.load('data/', (p) => prog(p * 0.5, 0.5))]);
  } catch (e) {
    $('loader-err').textContent = (S.lang === 'zh' ? '加载失败。请用 "node serve.mjs" 启动本站，再用浏览器打开终端里显示的网址。\n' : 'Could not load the data. Start the site with "node serve.mjs" and open the address it prints.\n') + e;
    return;
  }
  registerFarObjects(); applyLang();
  if (params.speed !== null) S.speed = params.speed;
  if (params.t !== null) S.t = params.t;
  world.update(S.t);
  // Start looking at Earth's day side.
  const s = world.pos.earth, sl = Math.hypot(...s);
  const az0 = Math.atan2(-s[1] / sl, -s[0] / sl) + 0.6;
  setView(objects.earth, 4.95, az0, 0.28);
  if (params.at) {
    const b = findTarget(objects, params.at);
    const toSun = b && world.pos[b.id] ? world.pos[b.id] : null;
    const az = toSun && Math.hypot(...toSun) > 1 ? Math.atan2(-toSun[1], -toSun[0]) + 0.6 : S.az;
    setView(b, params.L ?? undefined, params.az ?? az, params.el ?? S.el);
  }
  if (params.sel) select(findTarget(objects, params.sel));
  $('loader').hidden = true; ready = true;
  requestAnimationFrame(frame);
  let seenHelp = false; try { seenHelp = !!localStorage.getItem('coniverse.help'); } catch (_) {}
  if (!seenHelp && !params.at) $('help').hidden = false;
  if (!params.at) showHint();
})();
