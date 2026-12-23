// Names on the screen: where two of them may go, how a name stays whole on the screen, and how it
// keeps clear of the buttons and panels.
// Nothing here needs a browser or three.js, so it is tested in tests/labels.test.mjs.

const ROW = 24; // height taken by a name (a line of text and its padding), as drawn by style.css
const GAP = 8;  // space left between two names

// A name is a box w pixels wide centred on x, with its lower edge at y and one row high. A button or
// panel is the same kind of box with its own height h. Two boxes overlap, and may not both be shown,
// when they come within the gap of each other from side to side and their heights share a line.
export function namesOverlap(a, b) {
  if (![a.x, a.y, a.w, b.x, b.y, b.w].every(Number.isFinite)) return false;
  const ha = Number.isFinite(a.h) ? a.h : ROW, hb = Number.isFinite(b.h) ? b.h : ROW;
  return Math.abs(a.x - b.x) < (a.w + b.w) / 2 + GAP && a.y - ha < b.y && b.y - hb < a.y;
}

// Where a name w pixels wide must be centred so that it lies whole on a screen W pixels wide.
// A name wider than the screen is centred. Anything that is not a usable number leaves x as it is.
export function keepOnScreen(x, w, W) {
  if (!Number.isFinite(w) || w < 0 || !(W > 0) || !Number.isFinite(x)) return x;
  const half = w / 2 + 6;
  return half * 2 > W ? W / 2 : Math.min(Math.max(x, half), W - half);
}

// Where a name with its lower edge at y must be moved so that it lies whole on a screen H pixels
// high: never nearer the top than one row, never past the bottom. Anything that is not a usable
// number leaves y as it is.
export function keepOnScreenY(y, H) {
  if (!(H > 0) || !Number.isFinite(y)) return y;
  return Math.min(Math.max(y, ROW), H);
}

// Which names a child should see first when names would cover one another. The Sun and Earth
// always come first (looked up by id, because the Sun's type is "star" and Earth's is "planet"),
// then the other planets, moons, dwarf planets, belts and comets, galaxies and the universe, and
// the many stars last. A body may bring its own priority.
export function namePriority(b) {
  if (!b) return 99;
  if (Number.isFinite(b.prio)) return b.prio;
  if (b.id === 'sun' || b.id === 'earth') return 0;
  return ({ planet: 1, moon: 1.5, dwarf: 2, belt: 2.5, comet: 2.5, galaxy: 1, universe: 1, star: 4 }[b.type] ?? 3);
}

// Goes through names in the order of preference and keeps each one that does not cover a name
// already kept or anything in taken (the buttons and panels already on the screen), up to limit
// names. A name may carry alts (other places to try, as { x, y }) when its first place is taken;
// the first free place is used. A name without a usable position or width is skipped. The placed
// boxes (with the place chosen) are returned; the taken boxes are not.
export function placeNames(cand, limit = 26, taken = []) {
  const placed = [], busy = [];
  if (taken) for (const t of taken) if (t && [t.x, t.y, t.w].every(Number.isFinite)) busy.push(t);
  if (!cand) return placed;
  for (const c of cand) {
    if (placed.length >= limit) break;
    if (!c || ![c.x, c.y, c.w].every(Number.isFinite)) continue;
    const spots = [c, ...(Array.isArray(c.alts) ? c.alts : [])];
    let pick = null;
    for (const s of spots) {
      if (!s || !Number.isFinite(s.x) || !Number.isFinite(s.y)) continue;
      const box = s === c ? c : { ...c, x: s.x, y: s.y };
      if (!busy.some((q) => namesOverlap(q, box))) { pick = box; break; }
    }
    if (!pick) continue;
    placed.push(pick); busy.push(pick);
  }
  return placed;
}
