// Recorded narration: which MP3 belongs to a card in a given language, the voices used to make
// the recordings, and the list of every world that has a card. Nothing here needs a browser or
// the network, so the paths and the list are tested by tests/audio.test.mjs.
import { T } from './text.js';

// The five baked speakers of Magpie TTS Multilingual (nvidia/magpie_tts_multilingual_357m, v2607).
export const SPEAKERS = { Aria: 0, Jason: 1, John: 2, Leo: 3, Sofia: 4 };

// Which speaker narrates each language the site speaks. English: Aria; the other six: Sofia.
// Chosen by listening to samples on 2026-12-23. Change a voice here and run
// `node tools/build-audio.mjs` to record the narration again.
export const VOICES = {
  zh: 'Sofia',
  en: 'Aria',
  ja: 'Sofia',
  de: 'Sofia',
  es: 'Sofia',
  fr: 'Sofia',
  ar: 'Sofia',
};
export const RATE = null; // Magpie has no rate control; null means the model's default speed

// Named stars and galaxies that have a story of their own in src/text.js, keyed by catalogue name.
export const STAR_KEY = { 'Proxima Centauri': 'proxima', 'Rigil Kentaurus': 'alphacen', 'Sirius': 'sirius', 'Betelgeuse': 'betelgeuse',
  'Polaris': 'polaris', 'Vega': 'vega', 'Altair': 'altair', 'Arcturus': 'arcturus', 'Rigel': 'rigel', 'Aldebaran': 'aldebaran',
  'Antares': 'antares', 'Canopus': 'canopus', 'Sol': 'sol', 'Capella': 'capella', 'Spica': 'spica', 'Pollux': 'pollux',
  'Regulus': 'regulus', 'Fomalhaut': 'fomalhaut', 'Deneb': 'deneb', "Barnard's Star": 'barnard' };
export const GAL_KEY = { '0224': 'andromeda', '0598': 'triangulum', '0209': 'lmc', '0292': 'smc', '5194': 'm51', '3031': 'm81', '4486': 'm87', '4594': 'm104' };

// Every selectable world that has a card, in the same order and with the same fields the page
// gives them: the Solar System bodies, named stars within 12 light-years (or with a story), and
// named galaxies. starNames and galaxyNames are the arrays from data/*.json.
export function storyObjects(bodies, starNames, galaxyNames) {
  const out = [];
  for (const b of bodies || []) if (b && b.id) out.push({ id: b.id, type: b.type });
  for (const s of starNames || []) {
    if (!s || !(s.d <= 12 || STAR_KEY[s.en])) continue;
    out.push({ id: 's' + s.i, type: 'star', en: s.en, zh: s.zh, text: STAR_KEY[s.en], distLy: s.d / 3.2616 });
  }
  for (const g of galaxyNames || []) {
    if (!g || !g.ngc) continue;
    out.push({ id: 'g' + g.ngc, type: 'galaxy', en: g.en, zh: g.zh, text: GAL_KEY[g.ngc] });
  }
  return out;
}

function hasStory(key, lang) {
  const b = T[lang] && T[lang].bodies && T[lang].bodies[key];
  return !!(b && Array.isArray(b.f) && b.f.length);
}

// Which language the recording speaks. A body with its own story in the page language uses it;
// a body that is still shown in English (the growing languages cover only part of the stories)
// reuses the English recording, because that is the text on the card; a generic introduction is
// translated in every language, so it uses the page language.
export function audioLang(obj, lang) {
  const safe = T[lang] ? lang : 'en';
  const key = obj && (obj.text || obj.id);
  if (!key) return 'en';
  if (hasStory(key, safe)) return safe;
  if (hasStory(key, 'en')) return 'en';
  return safe;
}

// The file the page plays for this world in this language, or '' when there is nothing to name.
export function audioPath(obj, lang) {
  if (!obj || !obj.id) return '';
  return `assets/audio/${audioLang(obj, lang)}/${obj.id}.mp3`;
}
