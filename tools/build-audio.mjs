// Record the narration for every card with NVIDIA Magpie TTS Multilingual (v2607) on the
// machine's GPU, and write it to assets/audio/<language>/<object id>.mp3 with a manifest of the
// words used. The site itself never runs a TTS model: it only plays the files made here, offline.
//
// Usage (one-time setup: the Magpie venv and model weights in ~/models):
//   node tools/build-audio.mjs             # record what is new or changed
//   node tools/build-audio.mjs --force     # record everything again
//   node tools/build-audio.mjs --lang zh   # record one language only
//   node tools/build-audio.mjs --check     # only check that the files match the text
//
// Env overrides: MAGPIE_PY (venv python), MAGPIE_NEMO (model .nemo), MAGPIE_SPEAKER_ENCODER,
// FFMPEG (ffmpeg binary, needed to convert the model's WAV output to MP3).
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync, renameSync, mkdtempSync, rmSync, createWriteStream } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VOICES, RATE } from '../src/audio.js';
import { buildTasks, planTodo, pruneManifest, stalePaths, MAGPIE_LANG } from './magpie-common.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const force = args.includes('--force'), checkOnly = args.includes('--check');
const langArg = args.find((a) => a.startsWith('--lang'));
const onlyLang = langArg && (langArg.includes('=') ? langArg.split('=')[1] : args[args.indexOf(langArg) + 1]);

const magpiePy = process.env.MAGPIE_PY || join(homedir(), 'models/tts-venv/bin/python');
const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const worker = join(root, 'tools/magpie_worker.py');

const tasks = buildTasks(root);
const filtered = onlyLang ? new Map([...tasks].filter(([, t]) => t.lang === onlyLang)) : tasks;
console.log(`${filtered.size} recordings across ${new Set([...filtered.values()].map((t) => t.lang)).size} languages.` +
  (onlyLang ? ` (language: ${onlyLang})` : ''));

let manifest = { voices: VOICES, rate: RATE, files: {} };
if (existsSync(join(root, 'assets/audio/manifest.json'))) {
  try { manifest = JSON.parse(readFileSync(join(root, 'assets/audio/manifest.json'), 'utf8')); } catch (_) { manifest = { voices: VOICES, rate: RATE, files: {} }; }
}
if (!manifest.files) manifest.files = {};

const todo = planTodo(filtered, manifest, root, force);

if (checkOnly) {
  const stale = stalePaths(filtered, manifest);
  const missing = todo.map((t) => t.path);
  if (missing.length || stale.length) {
    console.error(`Out of date: ${missing.length} recordings missing or changed, ${stale.length} no longer used.`);
    for (const p of missing.slice(0, 5)) console.error('  missing: ' + p);
    for (const p of stale.slice(0, 5)) console.error('  unused:  ' + p);
    process.exit(1);
  }
  console.log('All recordings are up to date.');
  process.exit(0);
}

function fail(msg) { console.error(msg); process.exit(1); }
if (!existsSync(magpiePy)) fail(`The Magpie venv python was not found (${magpiePy}). Set MAGPIE_PY to the Magpie venv python.`);
if (!existsSync(worker)) fail(`The worker script is missing (${worker}).`);
if (spawnSync(ffmpeg, ['-version'], { stdio: 'ignore' }).error) fail(`ffmpeg was not found (${ffmpeg}). Install it with your package manager.`);

async function synthesize(batch, logFile) {
  // One worker run per batch: the model loads once, then speaks every sentence in order.
  // Worker progress goes to a log file so parallel groups can be watched with tail -f.
  const dir = mkdtempSync(join(tmpdir(), 'magpie-'));
  const jobsFile = join(dir, 'jobs.json');
  const jobs = batch.map((t, i) => ({ id: `${i}`, wav: join(dir, `${i}.wav`), lang: MAGPIE_LANG[t.lang], text: t.text, speakerIdx: t.speakerIdx }));
  writeFileSync(jobsFile, JSON.stringify(jobs));
  const out = await new Promise((resolve) => {
    const child = spawn(magpiePy, [worker, jobsFile], { stdio: ['ignore', 'pipe', 'pipe'] });
    const log = createWriteStream(logFile);
    let stdout = '', stderr = '';
    child.stdout.on('data', (d) => { stdout += d.toString(); log.write(d); });
    child.stderr.on('data', (d) => { stderr += d.toString(); log.write(d); });
    child.on('error', (e) => { log.end(); resolve({ stdout: '', stderr: String(e) }); });
    child.on('exit', () => { log.end(); resolve({ stdout, stderr }); });
  });
  let results = {};
  try {
    const last = out.stdout.trim().split('\n').pop();
    results = JSON.parse(last).results;
  } catch (_) { /* reported below */ }
  const done = new Map();
  for (const [i, job] of jobs.entries()) {
    const r = results[job.id];
    if (r && r.ok && existsSync(job.wav) && statSync(job.wav).size > 1000) done.set(batch[i], job.wav);
    else console.error(`  synth failed for ${batch[i].path}: ${(r && r.error) || out.stderr.trim().split('\n').pop() || 'no result'}`);
  }
  return { dir, done };
}

function toMp3(wav, t) {
  const out = join(root, t.path);
  mkdirSync(dirname(out), { recursive: true });
  const tmp = out + '.part';
  const res = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', wav, '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '48k', '-f', 'mp3', tmp], { encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe'] });
  if (res.status !== 0 || !existsSync(tmp) || statSync(tmp).size <= 500) {
    try { rmSync(tmp); } catch (_) {}
    throw new Error(`ffmpeg failed for ${t.path}: ${(res.stderr || '').trim().split('\n').pop() || res.status}`);
  }
  renameSync(tmp, out);
}

// Autoregressive TTS is Python-loop-bound, so parallel worker processes scale on one GPU.
// Each group gets a round-robin mix of languages, so no worker is stuck with the longest one.
const parallel = Math.max(1, Math.min(Number.parseInt(process.env.MAGPIE_PARALLEL || '3', 10) || 3, 7));
const logDir = mkdtempSync(join(tmpdir(), 'magpie-logs-'));

async function recordGroup(group, index) {
  const logFile = join(logDir, `worker-${index}.log`);
  console.log(`  worker ${index}: ${group.length} recordings, log: ${logFile}`);
  const failed = [];
  let queue = group.slice(), n = 0;
  for (let attempt = 1; attempt <= 4 && queue.length; attempt++) {
    if (attempt > 1) console.log(`  worker ${index}: retrying ${queue.length} (attempt ${attempt})`);
    const { dir, done } = await synthesize(queue, logFile);
    for (const t of queue) {
      const wav = done.get(t);
      if (!wav) continue;
      try {
        toMp3(wav, t);
        manifest.files[t.path] = { text: t.hash, bytes: statSync(join(root, t.path)).size, voice: t.voice };
      } catch (e) { failed.push({ t, error: e.message }); continue; }
      n++;
      if (n % 20 === 0) console.log(`  worker ${index}: ${n}/${group.length}`);
    }
    rmSync(dir, { recursive: true, force: true });
    const doneSet = new Set(done.keys());
    queue = queue.filter((t) => !doneSet.has(t));
  }
  for (const { t, error } of queue) failed.push({ t, error: error || 'synthesis failed after retries' });
  for (const { t, error } of failed) console.error(`  worker ${index} FAILED ${t.path}: ${error}`);
  return { recorded: n, failed };
}

if (!todo.length) {
  console.log('Nothing new to record.');
} else {
  console.log(`Recording ${todo.length} files with Magpie (${parallel} parallel workers)…`);
  const byLang = new Map();
  for (const t of todo) { if (!byLang.has(t.lang)) byLang.set(t.lang, []); byLang.get(t.lang).push(t); }
  const groups = Array.from({ length: parallel }, () => []);
  let gi = 0;
  for (const list of byLang.values()) for (const t of list) { groups[gi % parallel].push(t); gi++; }
  const results = await Promise.all(groups.filter((g) => g.length).map((g, i) => recordGroup(g, i)));
  const recorded = results.reduce((s, r) => s + r.recorded, 0);
  const failed = results.flatMap((r) => r.failed);
  console.log(`Recorded ${recorded}/${todo.length}.`);
  if (failed.length) {
    console.error(`${failed.length} recordings failed (nothing was written to the manifest):\n` + failed.slice(0, 10).map((f) => f.t.path + ': ' + f.error).join('\n'));
    process.exit(1);
  }
}

// Keep only recordings that are still used, so the manifest never lists a vanished world.
manifest = pruneManifest(tasks, manifest);
manifest.voices = VOICES; manifest.rate = RATE;
mkdirSync(join(root, 'assets/audio'), { recursive: true });
writeFileSync(join(root, 'assets/audio/manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
console.log(`Wrote assets/audio/manifest.json (${Object.keys(manifest.files).length} recordings).`);
