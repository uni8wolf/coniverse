// Reading the address parameters, and other input that comes from outside. Everything here is
// checked: a wrong or damaged address must give the normal page, never a broken one.
import { LMIN, LMAX } from './units.js';

export const SPEED_COUNT = 7;                 // time speeds, see the speeds list in text.js
export const MAX_DAYS = 365.25 * 100000;      // the simulated clock stops at 100,000 years either way

const num = (s) => { if (s === null || s.trim() === '') return null; const v = Number(s); return Number.isFinite(v) ? v : null; };
const name = (s) => (s && /^[a-z0-9_-]{1,24}$/i.test(s) ? s : null);

// search: the part of the address after "?", with or without the "?".
// Returns null for anything that is missing or not usable.
export function parseParams(search) {
  const q = new URLSearchParams(String(search || '').replace(/^\?/, ''));
  const speed = num(q.get('speed'));
  return {
    lang: /^(zh|en|ja|de|es|fr|ar)$/i.test(q.get('lang') || '') ? q.get('lang').toLowerCase() : null,
    L: clampOrNull(num(q.get('L')), LMIN, LMAX),
    speed: speed === null ? null : Math.floor(Math.min(SPEED_COUNT - 1, Math.max(0, speed))),
    t: clampOrNull(num(q.get('t')), -MAX_DAYS, MAX_DAYS),
    az: clampOrNull(num(q.get('az')), -1e6, 1e6),
    el: clampOrNull(num(q.get('el')), -1.55, 1.55),
    at: name(q.get('at')),
    sel: name(q.get('sel')),
    nohud: q.has('nohud'),
  };
}
function clampOrNull(v, a, b) { return v === null ? null : Math.min(b, Math.max(a, v)); }

// The object an address asks for: a Solar System body by id ("saturn"), or, since Solar System
// ids cannot reach the far layer, a star or galaxy by its text key ("proxima", "andromeda").
// Anything unknown or damaged gives null, and the page simply stays where it was.
export function findTarget(objects, key) {
  if (!key || !objects) return null;
  if (objects[key]) return objects[key];
  for (const b of Object.values(objects)) if (b && b.text === key) return b;
  return null;
}

// The simulated date as year-month-day. Written out by hand because the built-in calendar stops
// at the year 275,760 and would otherwise print "NaN-NaN-NaN".
export function fmtDate(tDays) {
  if (!Number.isFinite(tDays)) return '';
  // Days since 1970-01-01, counted from 1 March in the style of Hinnant's calendar, which has no leap-day exception.
  const z = Math.floor((Date.UTC(2000, 0, 1, 12) + tDays * 86400000) / 86400000) + 719468;
  const era = Math.floor(z / 146097), doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153), day = doy - Math.floor((153 * mp + 2) / 5) + 1, month = mp + (mp < 10 ? 3 : -9);
  const y = yoe + era * 400 + (month <= 2 ? 1 : 0);
  return `${y < 0 ? '-' + String(-y).padStart(6, '0') : String(y).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
