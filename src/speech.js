// Reading text aloud: cutting it into pieces the speech engine does not stumble over, and
// picking the best voice the browser offers. Nothing here needs a browser, so it is tested.
// The engine itself is the browser's own speech synthesis: it works offline, needs no install,
// and its voices already speak Chinese and English. Long Chinese text makes it stutter, which
// is why stories are read sentence by sentence.

const SENTENCE = /[^。！？!?\.]*[。！？!?\.]+|[^。！？!?\.]+$/g;
const SOFT = /[^，、,;；：:]*[，、,;；：:]+|[^，、,;；：:]+$/g;

// The text, cut at sentence ends (marks kept), in pieces of at most limit characters.
// A piece that is still too long is split at commas, then anywhere it must be.
export function chunks(text, limit = 180) {
  if (!text) return [];
  const out = [];
  for (const m of String(text).match(SENTENCE) || []) {
    const s = m.trim();
    if (!s) continue;
    if (s.length <= limit) { out.push(s); continue; }
    let pack = '';
    for (const seg of s.match(SOFT) || []) {
      if ((pack + seg).length > limit && pack) { out.push(pack); pack = ''; }
      if (seg.length > limit) { // a run with no comma: cut it anywhere
        for (let i = 0; i < seg.length; i += limit) out.push(seg.slice(i, i + limit));
        pack = '';
      } else pack += seg;
    }
    if (pack) out.push(pack);
  }
  return out;
}

// Voices that read their language well, by the names browsers actually use. A local voice
// beats a network one: in places where the network voices cannot load (they fail silently),
// the browser's own voice is the only one that will ever make a sound. Among the locals, the
// neural and enhanced ones and the familiar named voices of each system read best.
const VOICE_TIERS = [
  ['neural', 4], ['premium', 4], ['enhanced', 4], ['siri', 4],
  ['xiaoxiao', 3], ['yunxi', 3], ['xiaoyi', 3], ['yunyang', 3], ['tingting', 3], ['ting-ting', 3],
  ['meijia', 3], ['sinji', 3], ['huihui', 3], ['yu-shu', 3], ['kyoko', 3], ['o-ren', 3], ['anna', 3],
];

// The best voice for a language ("zh", "en", ...), or null when the browser offers none.
export function pickVoice(voices, lang) {
  if (!Array.isArray(voices) || !lang) return null;
  const base = String(lang).toLowerCase().slice(0, 2);
  let best = null, bestScore = -1;
  for (const v of voices) {
    if (!v || typeof v.lang !== 'string') continue;
    const vl = v.lang.toLowerCase().replace('_', '-');
    if (!vl.startsWith(base)) continue;
    const n = String(v.name || '').toLowerCase();
    let score = 0;
    for (const [k, pts] of VOICE_TIERS) if (n.includes(k)) score = Math.max(score, pts);
    if (v.localService === true) score += 2;
    if (score > bestScore) { bestScore = score; best = v; }
  }
  return best;
}
