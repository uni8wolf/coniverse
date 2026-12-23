// Failure-mode test: opens the site with addresses that are broken on purpose, and with the usual
// views, and checks that every time the site loads, draws something and prints no error.
// It also takes the graphics context away and gives it back, which happens on real phones.
// Usage: node tools/smoke.mjs            (the site server must be running: node serve.mjs)
// Exit status is 1 when anything is broken.
import { openBrowser, inspect } from './browser.mjs';

let b = await openBrowser();
let failed = 0;
const say = (ok, name, detail) => { console.log(`${ok ? 'ok   ' : 'FAIL '} ${name}${detail ? '  (' + detail + ')' : ''}`); if (!ok) failed++; };
const dateOk = 'document.getElementById("date-label").textContent';
const near = (a, b) => !!a && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.01); // Sirius and Proxima Centauri as drawn: brightness, colour, faint-or-not
const centre = 'coniverse.probe([[innerWidth / 2, innerHeight / 2], [innerWidth / 2 - 30, innerHeight / 2], [innerWidth / 2 + 30, innerHeight / 2], [innerWidth / 2, innerHeight / 2 - 30], [innerWidth / 2, innerHeight / 2 + 30]])';
// True when at least want pixels of the picture are as bright as min (0 to 255), else a sentence saying how few there are.
const brightPixels = async (b, min, want) => { const n = (await b.eval(`coniverse.probe({ count: ${min} })`)).count; return n >= want || `only ${n} bright pixels, expected ${want}`; };
// The names on the screen, as boxes in page pixels: left, right, top, bottom. Each also carries the
// size of the screen, so the same code serves a computer and a phone.
const labelBoxes = `return [...document.querySelectorAll('#labels .lab')].filter((el) => el.style.display !== 'none').map((el) => { const r = el.getBoundingClientRect(); return { name: el.textContent, w: innerWidth, h: innerHeight, l: r.left, r: r.right, t: r.top, b: r.bottom }; })`;
// The parts of the interface that a name may not cover, as boxes in page pixels, left out when hidden.
const panelBoxes = `return ['.brand', '.tools', '.timebar', '.journey', '#card', '.bottom', '#hint'].flatMap((s) => { const el = document.querySelector(s), r = el.getBoundingClientRect(); return el.hidden || (s === '#hint' && !el.classList.contains('show')) || !r.width || !r.height ? [] : [{ s, l: r.left, r: r.right, t: r.top, b: r.bottom }]; })`;
// True when no two names cover each other or come within a hair of touching, no name covers a button
// or panel, and every name lies whole on the screen. Else a sentence naming the names at fault.
const labelsApart = (rs, ps) => {
  const bad = [];
  for (const p of ps || []) {
    for (const n of rs) if (n.l < p.r && p.l < n.r && n.t < p.b && p.t < n.b) bad.push(`"${n.name}" is printed over the interface (${p.s})`);
  }
  for (let i = 0; i < rs.length; i++) {
    if (rs[i].l < -0.5 || rs[i].r > rs[i].w + 0.5 || rs[i].t < -0.5 || rs[i].b > rs[i].h + 0.5) bad.push(`"${rs[i].name}" is cut off at the edge of the screen`);
    for (let j = i + 1; j < rs.length; j++) {
      const a = rs[i], c = rs[j];
      if (a.l < c.r + 6 && c.l < a.r + 6 && a.t < c.b && c.t < a.b) bad.push(`"${a.name}" and "${c.name}" cover each other`);
    }
  }
  return bad.length === 0 || bad.slice(0, 3).join('; ');
};
// Chrome's GPU process can die part-way through a long run (it did on the Linux/4090D machine),
// and every check after that fails with "Could not create a WebGL context". A fresh browser brings
// a fresh GPU process, so a check that failed this way is retried once in a new session.
const gpuDied = (r) => !r.ready || r.lit <= 0 || /WebGL|graphics context/i.test(r.problems.join(' '));
const reopen = async () => { try { await b.close(); } catch (_) {} b = await openBrowser(); };
const robust = async (query, opts) => {
  let r = await inspect(b, query, opts);
  if (gpuDied(r)) { await reopen(); r = await inspect(b, query, opts); }
  return r;
};
try {
  const cases = [
    ['plain page', '', (r, v) => v.date.match(/^\d{4}-\d{2}-\d{2}$/)],
    ['unknown language falls back', 'lang=fr&at=earth', (r, v) => v.date.match(/^\d{4}-\d{2}-\d{2}$/)],
    ['broken numbers are ignored', 'L=abc&t=NaN&speed=99&az=Infinity&el=5&at=nope&sel=nothing', (r, v) => Number.isFinite(v.S.L) && v.S.speed <= 6 && Number.isFinite(v.S.t) && v.date.match(/^\d{4}-\d{2}-\d{2}$/)],
    ['a date far beyond the calendar', 't=1e12&at=earth', (r, v) => /^-?\d{6}-\d{2}-\d{2}$/.test(v.date)],
    ['the Earth', 'at=earth&L=4.45', (r, v) => v.centre > 90],
    ['a bad address still shows Earth', 'L=abc&t=NaN&at=earth&lang=fr', (r, v) => v.centre > 90],
    ['the Moon close up', 'at=moon&L=3&speed=1'],
    ['Jupiter and its moons', 'at=jupiter&L=6.4&speed=5', (r, v) => v.centre > 60],
    ['Uranus and its moons', 'at=uranus&L=7.4&speed=5'],
    ['Saturn', 'at=saturn&L=5.75', (r, v) => v.centre > 90],
    ['the Solar System', 'at=sun&L=10.3'],
    ['every major planet has a name in the Solar System view', 'at=sun&L=10.3&lang=zh', async () => {
      const names = await b.eval(`return [...document.querySelectorAll('#labels .lab')].filter((e) => e.style.display !== 'none').map((e) => e.textContent)`);
      const want = ['太阳', '水星', '金星', '地球', '火星', '木星', '土星', '天王星', '海王星', '冥王星'];
      const missing = want.filter((n) => !names.includes(n));
      return missing.length === 0 || 'missing names: ' + missing.join(', ');
    }],
    ['choosing Proxima Centauri on the Journey flies there', 'at=earth&lang=zh', async () => {
      const res = await b.eval(`
        document.getElementById('btn-journey').click();
        const item = [...document.querySelectorAll('#journey-list li')].find((li) => li.textContent.includes('比邻星'));
        if (!item) return 'no Proxima Centauri stop in the list';
        item.click();
        for (let i = 0; i < 30 && !(coniverse.S.focus && coniverse.S.focus.text === 'proxima' && !coniverse.S.fly); i++) await new Promise((r) => setTimeout(r, 250));
        const s = coniverse.S;
        return s.focus && s.focus.text === 'proxima' && Math.abs(s.L - 13.85) < 0.02 && coniverse.far.ballIndex === 5386 && document.getElementById('card-name').textContent === '比邻星'
          ? true : 'focus=' + (s.focus && s.focus.id) + ' L=' + s.L + ' ball=' + coniverse.far.ballIndex + ' card=' + document.getElementById('card-name').textContent;
      `);
      return res === true || res;
    }],
    // A trackpad pinch sends Ctrl + wheel (and, in Safari, gesture events). The browser would zoom
    // the whole page, buttons and card included, if the page did not stop it wherever the pointer is.
    ['pinching over the open card does not zoom the page', 'at=mars&sel=phobos&lang=zh', async () => {
      const res = await b.eval(`
        const card = document.getElementById('card');
        const r = card.getBoundingClientRect();
        const pinch = new WheelEvent('wheel', { deltaY: -12, ctrlKey: true, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
        card.dispatchEvent(pinch);
        const scroll = new WheelEvent('wheel', { deltaY: 12, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
        card.dispatchEvent(scroll);
        const g = new Event('gesturestart', { bubbles: true, cancelable: true });
        document.dispatchEvent(g);
        return { pinch: pinch.defaultPrevented, scroll: scroll.defaultPrevented, gesture: g.defaultPrevented };
      `);
      if (!res.pinch) return 'a pinch over the card still zooms the whole page';
      if (!res.gesture) return 'a gesture over the card still zooms the whole page';
      if (res.scroll) return 'an ordinary wheel gesture over the card was blocked';
      return true;
    }],
    ['choosing a Journey stop opens its story', 'at=earth&lang=zh', async () => {
      const res = await b.eval(`
        document.getElementById('btn-journey').click();
        const items = [...document.querySelectorAll('#journey-list li')];
        const mars = items.find((li) => li.textContent.includes('火星'));
        if (!mars) return 'no Mars stop in the list';
        mars.click();
        await new Promise((res) => setTimeout(res, 120));
        const card = document.getElementById('card');
        const name = document.getElementById('card-name').textContent;
        return (!card.hidden && name === '火星') ? true : 'card hidden=' + card.hidden + ' name=' + name;
      `);
      return res === true || res;
    }],
    ['all eight planets are stops on the Journey', 'at=earth&lang=en', async () => {
      const names = await b.eval(`document.getElementById('btn-journey').click(); return [...document.querySelectorAll('#journey-list li')].map((li) => li.textContent)`);
      const want = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
      const missing = want.filter((n) => !names.some((t) => t.includes(n)));
      return missing.length === 0 || 'missing stops: ' + missing.join(', ');
    }],
    ['the Kuiper Belt', 'at=sun&L=11.4'],
    ['nearby stars', 'at=sun&L=14.6'],
    // The catalogue also lists the Sun as a star ("Sol"). It is the same Sun the Solar System already
    // names, so it must not get a second label beside it when nearby stars come into view.
    ['the Sun has only one name among the nearby stars', 'at=sun&L=14.3&lang=zh', async () => {
      const names = await b.eval(`return [...document.querySelectorAll('#labels .lab')].filter((e) => e.style.display !== 'none').map((e) => e.textContent)`);
      const suns = names.filter((n) => n === '太阳');
      return suns.length === 1 || `showed ${suns.length} Sun labels: ${names.filter((n) => n === '太阳').join(', ')}`;
    }],
    ['stars keep their real brightness and colour', 'at=sun&L=14.6', (r, v) => near(v.star[0], [-1.44, 0.009, 0]) && near(v.star[1], [11.01, 1.807, 1])],
    // With the painted panorama hidden, only the real catalogue stars are left. If the star
    // shader stops drawing them (a missing gl_Position once did exactly that), this fails.
    ['the catalogue stars really draw', 'at=sun&L=14.6', async () => {
      const n = await b.eval('coniverse.far.sky.visible = false; return (await coniverse.probe({ count: 64 })).count');
      await b.goto('at=sun&L=14.6'); // put the panorama back for the checks that follow
      return n >= 500 || `only ${n} bright pixels from the catalogue stars, expected 500 or more`;
    }],
    ['Proxima Centauri', 'at=s5386', (r, v) => v.place === 'Proxima Centauri'],
    ['a star may be named by its text key', 'at=proxima&L=13.4', (r, v) => v.place === 'Proxima Centauri' && v.ball === 5386],
    ['the story of a star opens from the address', 'at=proxima&sel=proxima', (r, v) => v.card === 'Proxima Centauri'],
    ['reading aloud plays the recorded voice and stops', 'at=proxima&sel=proxima', async () => {
      const start = await b.eval('document.getElementById("card-read").click(); document.getElementById("card-read").textContent');
      if (start !== 'Stop reading') return `the read button did not switch to Stop (shows ${JSON.stringify(start)})`;
      await new Promise((res) => setTimeout(res, 500));
      const played = await b.eval(`const r = document.getElementById('reader'); return { src: r.getAttribute('src'), paused: r.paused, error: r.error ? r.error.code : 0 }`);
      if (!String(played.src || '').endsWith('assets/audio/en/s5386.mp3')) return `wrong recording: ${JSON.stringify(played)}`;
      if (played.error) return `the recording failed to load (code ${played.error})`;
      if (played.paused) return 'the recording did not start playing';
      const stop = await b.eval('document.getElementById("card-read").click(); const r = document.getElementById("reader"); return [document.getElementById("card-read").textContent, r.paused]');
      if (stop[0] !== 'Read to me') return `the read button did not go back (shows ${JSON.stringify(stop[0])})`;
      if (!stop[1]) return 'the recording kept playing after Stop';
      return true;
    }],
    ['choosing another world or language stops the recording', 'at=mars&sel=mars&lang=zh', async () => {
      const res = await b.eval(`
        document.getElementById('card-read').click();
        await new Promise((res) => setTimeout(res, 250));
        if (document.getElementById('reader').paused) return 'recording did not start';
        coniverse.select(coniverse.objects.venus);
        if (!document.getElementById('reader').paused) return 'choosing another world did not stop the recording';
        document.getElementById('card-read').click();
        await new Promise((res) => setTimeout(res, 200));
        document.getElementById('btn-lang').click();
        [...document.querySelectorAll('#lang-list li')].find((li) => li.textContent.includes('EN')).click();
        await new Promise((res) => setTimeout(res, 100));
        const r = document.getElementById('reader');
        return (r.paused && document.getElementById('card-read').textContent === 'Read to me') ? true : 'switching language did not stop the recording';
      `);
      return res === true || res;
    }],
    ['a recording that will not play falls back to the browser voice', 'at=proxima&sel=proxima&lang=zh', async () => {
      const res = await b.eval(`
        const spoken = [];
        const oldSpeak = speechSynthesis.speak.bind(speechSynthesis);
        speechSynthesis.speak = (u) => { spoken.push(u.text); setTimeout(() => { if (u.onend) u.onend(); }, 5); };
        const r = document.getElementById('reader');
        r.play = () => Promise.reject(new Error('simulated missing recording'));
        document.getElementById('card-read').click();
        await new Promise((res) => setTimeout(res, 800));
        speechSynthesis.speak = oldSpeak;
        const label = document.getElementById('card-read').textContent;
        return spoken.length > 0 && spoken.join('').includes('比邻星') && label === '读给我听' ? true
          : 'spoken=' + JSON.stringify(spoken).slice(0, 80) + ' label=' + label;
      `);
      return res === true || res;
    }],
    ['Proxima Centauri close up', 'at=s5386&L=13.4', (r, v) => v.centre > 60 && v.ball === 5386],
    ['Proxima Centauri as "Take me there" shows it', 'at=s5386', (r, v) => v.centre > 200 && v.ball === 5386],
    ['Proxima Centauri is red', 'at=s5386', (r, v) => v.rgb[0] > v.rgb[1] + 40 && v.rgb[1] > v.rgb[2] + 20],
    ['Alpha Centauri close up', 'at=s5436&L=13.4', (r, v) => v.centre > 60 && v.ball === 5436],
    ['Betelgeuse, a far star, close up', 'at=s2089', (r, v) => v.centre > 200 && v.ball === 2089],
    ['Sirius, a hot star, is blue-white', 'at=s2476', (r, v) => v.centre > 200 && v.rgb[2] >= v.rgb[0] - 2],
    ['the Sun is not drawn as a ball', 'at=sun&L=13.4', (r, v) => v.ball === -1],
    ['a star number that does not exist', 'at=s99999&sel=s99999', (r, v) => Number.isFinite(v.S.L) && v.ball === -1],
    ['the Milky Way', 'at=milkyway&L=18.1'],
    ['Andromeda', 'at=g0224'],
    // A field of small dots can be missed by the grid of single points, so these views are judged by
    // the number of pixels that are clearly bright (a quarter of white or more).
    ['the galaxies', 'at=universe&L=21.3', async (r, v) => brightPixels(b, 64, 6000)],
    ['between the Milky Way and the galaxies', 'at=milkyway&L=20.3', async (r, v) => brightPixels(b, 64, 500)], // honestly sparse: few galaxies lie within 10 million light-years
    ['the whole universe', 'at=universe&L=23.9'],
    // The music button: one tap plays a gentle loop, another pauses it. A missing file must
    // quietly hide the button instead of throwing errors every frame.
    // The card shows the short story first and a detailed part behind "More", which is not read.
    ['a planet card has a short story and a detailed layer', 'at=mars&sel=mars&lang=zh', async () => {
      return await b.eval(`
        const more = document.getElementById('card-more');
        const short = [...document.querySelectorAll('#card-facts li')].map((li) => li.textContent).join('');
        const detail = document.getElementById('card-detail').textContent;
        if (more.hidden) return 'the detailed part is hidden for Mars';
        if (!short || !detail || detail.length < 20) return 'missing text: short=' + short.length + ' detail=' + detail.length;
        if (short.includes(detail)) return 'the detail repeats the short story';
        if (!document.getElementById('card-more-title').textContent) return 'no title on the detailed part';
        coniverse.select(coniverse.objects.phobos);
        if (!document.getElementById('card-more').hidden) return 'a generic moon should not show a detailed part';
        return true;
      `);
    }],
    ['the music button plays and pauses', 'at=earth', async () => {
      const shown = await b.eval('!document.getElementById("btn-music").hidden');
      if (!shown) return 'the music button is hidden';
      const play = await b.eval('document.getElementById("btn-music").click(); document.getElementById("music").paused');
      if (play !== false) return 'the music did not start';
      const stop = await b.eval('document.getElementById("btn-music").click(); document.getElementById("music").paused');
      if (stop !== true) return 'the music did not pause';
      return true;
    }],
    // The language menu sits under the top-right buttons, the same place as the time bar: every
    // row must be on top and clickable, Chinese first.
    ['the language menu shows every row and Chinese can be chosen', 'at=earth&lang=en', async () => {
      return await b.eval(`
        document.getElementById('btn-lang').click();
        const rows = [...document.querySelectorAll('#lang-list li')];
        if (rows.length !== 7) return 'only ' + rows.length + ' language rows';
        for (const li of rows) {
          const r = li.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (!li.contains(hit)) return JSON.stringify(li.textContent) + ' is covered by ' + (hit ? hit.tagName + (hit.id ? '#' + hit.id : '') : 'nothing');
        }
        const zh = rows.find((li) => li.textContent.includes('中文'));
        if (!zh) return 'no Chinese row';
        zh.click();
        await new Promise((res) => setTimeout(res, 100));
        const brand = document.querySelector('.brand-name').textContent;
        const hidden = document.getElementById('lang-list').hidden;
        return brand === '宇宙之旅' && hidden ? true : 'Chinese was not chosen (brand ' + brand + ')';
      `);
    }],
    ['Arabic keeps the language button in place and can switch back', 'at=earth&lang=ar', async () => {
      const info = await b.eval(`
        const lang = document.getElementById('btn-lang').getBoundingClientRect();
        const home = document.getElementById('btn-home').getBoundingClientRect();
        const hit = document.elementFromPoint(lang.left + lang.width / 2, lang.top + lang.height / 2);
        return { x: lang.left + lang.width / 2, y: lang.top + lang.height / 2, r: lang.right, hr: home.right,
          hit: hit && hit.closest('#btn-lang') ? 'lang' : (hit ? hit.tagName : 'none') };
      `);
      if (info.hit !== 'lang') return 'the language button is covered by ' + info.hit;
      if (!(info.r > info.hr + 10)) return 'in Arabic the language button moved away from the right edge of the toolbar';
      await b.tap(info.x, info.y);
      const row = await b.eval(`
        const list = document.getElementById('lang-list');
        if (list.hidden) return null;
        const li = [...list.querySelectorAll('li')].find((li) => { const c = li.querySelector('.code'); return c && c.textContent === 'EN'; });
        if (!li) return null;
        const q = li.getBoundingClientRect();
        return { x: q.left + q.width / 2, y: q.top + q.height / 2 };
      `);
      if (!row) return 'the language menu did not open in Arabic';
      await b.tap(row.x, row.y);
      const after = await b.eval(`return { lang: coniverse.S.lang, dir: document.documentElement.dir, label: document.getElementById('lang-label').textContent }`);
      return after.lang === 'en' && after.dir === 'ltr' && after.label === 'EN' ? true : 'could not switch away from Arabic: ' + JSON.stringify(after);
    }],
    ['a missing music file hides the button quietly', 'at=earth', async () => {
      const hidden = await b.eval(`document.getElementById("music").src = "assets/music/nope.mp3"; document.getElementById("btn-music").click();
        await new Promise((r) => setTimeout(r, 500)); return document.getElementById("btn-music").hidden`);
      return hidden === true || 'the button stayed visible over a missing file';
    }],
  ];
  for (const [name, query, extra] of cases) {
    const r = await robust(query);
    // The middle of the view, read at five points: one pixel can be a dark ocean on the Earth.
    const mid = r.ready ? await b.eval(centre) : [];
    const v = r.ready ? { S: await b.eval('({ L: coniverse.S.L, speed: coniverse.S.speed, t: coniverse.S.t })'), date: await b.eval(dateOk), place: await b.eval('document.getElementById("place-name").textContent'), centre: Math.max(...mid.flat()), rgb: mid.reduce((a, p) => (p[0] + p[1] + p[2] > a[0] + a[1] + a[2] ? p : a), [0, 0, 0]), ball: await b.eval('coniverse.far.ballIndex'), star: await b.eval('return [2476, 5386].map((i) => { const a = coniverse.far.stars.geometry.attributes; return [a.aMag.getX(i), a.aCi.getX(i), a.aKind.getX(i)]; })'),
      card: await b.eval('document.getElementById("card").hidden ? null : document.getElementById("card-name").textContent') } : {};
    const errs = r.problems.join(' | ');
    // A check may return false, a string that says what was wrong, or anything else that counts as true.
    const more = extra ? await extra(r, v) : true, good = more === true || (!!more && typeof more !== 'string');
    const apart = r.ready && good ? labelsApart(await b.eval(labelBoxes), await b.eval(panelBoxes)) : true;
    say(r.ready && r.lit > 0 && !errs && good && apart === true, name, [!r.ready && 'did not load', r.lit <= 0 && 'blank picture', errs, !good && (typeof more === 'string' ? more : 'unexpected value'), apart !== true && apart].filter(Boolean).join('; '));
  }

  // --- a drawing error must be reported at once: a helper that waits for a picture that never comes
  // would hang instead of failing
  if (gpuDied(await inspect(b, 'at=earth&L=4.45', { settle: 300 }))) await reopen(); // the next parts drive the browser directly
  await b.goto('at=earth&L=4.45');
  await b.eval('coniverse.__update = coniverse.world.update; coniverse.world.update = () => { throw new Error("test drawing error"); }; 1');
  const answered = await Promise.race([b.eval('coniverse.probe()'), new Promise((res) => setTimeout(() => res({ error: 'no answer from the page' }), 5000))]);
  say(answered.error === 'Drawing failed: test drawing error', 'a drawing error is reported', answered.error);
  await b.eval('coniverse.world.update = coniverse.__update; 1'); // a fault that comes and goes
  const again = await b.eval('coniverse.probe()');
  say(!again.error && again.lit > 0, 'drawing carries on when the fault stops', again.error || (again.lit <= 0 && 'blank picture'));

  // --- graphics context lost and restored, as happens when a phone runs short of memory. It is
  // tried on a textured planet and on a star drawn as a ball, which are drawn by different code.
  for (const [name, query, check] of [['on Earth', 'at=earth&L=4.45', (p) => p.lit > 0], ['on a star', 'at=s5386', (p) => p.lit > 0 && b.eval('coniverse.far.ballIndex === 5386')]]) {
  const r = await b.goto(query);
  const lost = await b.eval(`
    const gl = coniverse.renderer().getContext();
    window.__lose = gl.getExtension('WEBGL_lose_context');
    if (!__lose) return 'no extension';
    __lose.loseContext();
    await new Promise((r) => setTimeout(r, 400));
    return document.getElementById('graphics-lost').hidden === false ? 'message shown' : 'no message';`);
  const frames1 = await b.eval('coniverse.frames');
  await new Promise((res) => setTimeout(res, 600));
  const framesLost = (await b.eval('coniverse.frames')) - frames1;
  await b.eval('__lose.restoreContext(); 1');
  let back = null;
  for (let i = 0; i < 40; i++) { await new Promise((res) => setTimeout(res, 250)); back = await b.eval('coniverse.frames > 0 && document.getElementById("graphics-lost").hidden ? coniverse.probe() : null'); if (back) break; }
  const errs = r.problems.join(' | ');
  say(lost === 'message shown' && !!back && (await check(back)), 'graphics lost and restored ' + name, [lost !== 'message shown' && lost, !back && 'did not start drawing again', back && !(await check(back)) && 'blank after restore'].filter(Boolean).join('; '));
  say(!errs, 'no error after restoring graphics ' + name, errs);
  }

  // --- the names on a phone screen, which is narrow: names must not cover each other or the edges
  const p = await openBrowser({ width: 390, height: 844 });
  // The counts are floors, not targets: on a phone the interface covers the top and bottom of the
  // screen, so a view with few names keeps only two or three of them.
  try {
    for (const [name, query, least] of [['nearby stars in Chinese', 'at=sun&L=14.6&lang=zh', 5], ['between the Milky Way and the galaxies in Chinese', 'at=milkyway&L=20.3&lang=zh', 1], ['the Solar System', 'at=sun&L=10.3', 2]]) {
      const r = await inspect(p, query);
      const rs = r.ready ? await p.eval(labelBoxes) : [], apart = labelsApart(rs, r.ready ? await p.eval(panelBoxes) : []);
      say(r.ready && r.lit > 0 && !r.problems.length && rs.length >= least && apart === true, 'names on a phone: ' + name, [!r.ready && 'did not load', r.lit <= 0 && 'blank picture', r.problems.join(' | '), rs.length < least && `only ${rs.length} names shown, expected at least ${least}`, apart !== true && apart].filter(Boolean).join('; '));
    }
  } finally { await p.close(); }
} catch (e) {
  failed++; console.log('FAIL  the test itself could not finish: ' + e.message);
}
await b.close();
console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.');
process.exit(failed ? 1 : 0);
