// Everything beyond the Solar System: the sky panorama, stars, constellations, galaxies,
// a particle model of the Milky Way and the large-scale cosmic web.
// Geometry in this layer is stored in megaparsecs with the Sun at the origin.
import * as THREE from '../vendor/three.module.js';
import { DEG, FOV, MPC, PC, pow10, smooth, clamp, rng, galToEq, R_SUN_KPC } from './units.js';
import { unpackStars, BALL_FROM, starBall, nearestStar, starColour, lineFade } from './stars.js';

const TAN = Math.tan(FOV / 2 * DEG);
const BALL_R = 0.66; // radius of the star's disc inside its square, as a fraction of the square's half-width
const VERT_HEAD = `#include <common>
#include <logdepthbuf_pars_vertex>
`;
const FRAG_HEAD = `#include <common>
#include <logdepthbuf_pars_fragment>
`;
const VERT_TAIL = `  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}
`;
const NOISE_GLSL = `
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
`;

// A star seen close up: one square turned to face the camera, in which the fragment shader draws
// a limb-darkened disc with a soft glow around it. A square is used, not a GL point, because many
// phones refuse to draw points larger than a few dozen pixels. The disc is a solid surface drawn
// after the sky and the star dots, so nothing shows through the star itself.
const BALL_VERT = `#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const BALL_FRAG = FRAG_HEAD + NOISE_GLSL + `
uniform vec3 uColor; uniform float uAlpha;
varying vec2 vUv;
void main() {
  #include <logdepthbuf_fragment>
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;
  float R = BALL_R;                             // radius of the star's surface inside the square
  float q = min(r / R, 1.0);
  float mu = sqrt(1.0 - q * q);                  // 1 in the middle of the disc, 0 at its edge
  float disc = 1.0 - smoothstep(R - 0.006, R + 0.006, r);
  float n = noise(vec3(p * 9.0, 2.0)) * 0.5 + noise(vec3(p * 23.0, 5.0)) * 0.3 + noise(vec3(p * 61.0, 9.0)) * 0.2;
  float surface = (0.60 + 0.40 * mu) * (0.96 + 0.08 * n);   // darker towards the edge, with a very faint grain
  float glow = (exp(-r * r * 4.0) * 0.8 + exp(-r * 12.0) * 0.9) * (1.0 - smoothstep(0.75, 1.0, r)); // fades out before the edge of the square
  vec3 c = uColor * disc * surface + mix(uColor, vec3(1.0), 0.45) * glow * (1.0 - disc);
  float a = min(max(disc, glow * 0.9), 1.0);      // solid on the star itself, faint in the glow around it, never more than solid
  gl_FragColor = vec4(c / max(a, 1e-4), a * uAlpha);
  #include <colorspace_fragment>
}`;

const STAR_VERT = VERT_HEAD + `
attribute float aMag; attribute float aCi; attribute float aKind;
uniform float uH; uniform float uDpr; uniform float uL;
varying vec3 vColor; varying float vAlpha;
vec3 bv2rgb(float bv) {
  float t = clamp((bv + 0.4) / 2.4, 0.0, 1.0);
  // The same palette as src/stars.js, so a star keeps its colour from a dot in the sky
  // to the ball drawn close up: blue for hot stars, white like the Sun, deep orange-red
  // for the coolest ones, which the sky really does show (Betelgeuse, Antares).
  vec3 blue = vec3(0.62, 0.74, 1.0), white = vec3(1.0, 0.97, 0.9), red = vec3(1.0, 0.33, 0.1);
  return t < 0.5 ? mix(blue, white, t * 2.0) : mix(white, red, (t - 0.5) * 2.0);
}
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  // Stars are visible from the close-up of a visited star out to the far galaxies, so the
  // neighbours of a star stay round it: from Proxima Centauri you can see Alpha Centauri.
  // Below 13.05 the view belongs to the Solar System's widest step and the sky stays clear.
  float vis = smoothstep(13.02, 13.3, uL) * (1.0 - smoothstep(16.6, 17.8, uL));
  float shrink = clamp(pow(10.0, 15.4 - uL), 0.35, 1.0);
  float s = 3.6 * uDpr * pow(10.0, -0.2 * aMag) * shrink;
  if (aKind > 0.5) s = max(s, 2.0 * uDpr) * vis;
  gl_PointSize = clamp(s, 1.3 * uDpr, 22.0 * uDpr);
  gl_Position = projectionMatrix * mvPosition;
  vColor = bv2rgb(aCi);
  vAlpha = mix(1.0, 0.8 * vis, aKind);
}`;
const STAR_FRAG = FRAG_HEAD + `
varying vec3 vColor; varying float vAlpha;
void main() {
  #include <logdepthbuf_fragment>
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d) * 2.0;
  float core = smoothstep(1.0, 0.0, r); core *= core;
  float a = (core * 0.95 + exp(-r * r * 12.0) * 0.22) * vAlpha;
  gl_FragColor = vec4(mix(vColor, vec3(1.0), core * 0.6) * a, 1.0);
  #include <colorspace_fragment>
}`;

// Each galaxy is one small square (a "sprite") turned to its position angle and squashed to its
// axis ratio in the fragment shader. Squares are used instead of GL points because many phones
// refuse to draw points larger than a few dozen pixels.
const GAL_VERT = VERT_HEAD + `
attribute vec3 iPos; attribute float aMag; attribute float aAx; attribute float aRatio; attribute float aPa;
attribute vec3 aColor;
uniform float uH; uniform float uDpr; uniform float uL; uniform vec3 uCam; uniform float uTan;
varying vec3 vColor; varying float vAlpha; varying vec2 vShape; varying float vBig; varying vec2 vKind; varying vec2 vUv; varying float vFlat;
void main() {
  vec4 centre = modelViewMatrix * vec4(iPos, 1.0);
  float d0 = max(length(iPos), 1e-5);
  float d = max(length(iPos - uCam), 1e-6);
  float ang = aAx * d0 / d;                       // major axis in radians from the camera
  float px = ang / (2.0 * uTan) * uH;
  float floorPx = mix(2.0, 3.4, clamp(0.2 * (10.0 - aMag), 0.0, 1.0)) * uDpr;
  px = clamp(max(px, floorPx), 1.0 * uDpr, 1.6 * uH);
  if (centre.z > -0.001) px = 0.0;                // behind the camera
  float b = pow(10.0, -0.2 * (aMag - 3.0));
  float bright = pow(10.0, -0.2 * (aMag - 9.0));  // for a galaxy that is no more than a dot
  // Galaxies beyond our own group stay hidden until the view is wide enough to hold them, so the
  // sky does not look star-studded from outside the Milky Way. At the scale of the whole universe
  // they give way to the web of large-scale structure.
  float real = ang / (2.0 * uTan) * uH;          // size before the minimum for dots is applied
  float shown = max(max(1.0 - smoothstep(1.0, 3.0, d0), smoothstep(18.8, 19.8, uL)), smoothstep(3.0 * uDpr, 8.0 * uDpr, real));
  // A galaxy only a few pixels wide is drawn as a round dot, as clear as a star of the same
  // brightness. A larger one keeps its shape and is dimmed in proportion to its area, so that it
  // does not turn into a white patch.
  vFlat = 1.0 - smoothstep(3.0 * uDpr, 10.0 * uDpr, px);
  vAlpha = mix(clamp(0.30 + 0.6 * b, 0.30, 1.0) * clamp(110.0 * uDpr / px, 0.45, 1.0), clamp(0.45 + 0.75 * bright, 0.45, 1.0), vFlat)
         * shown * (1.0 - smoothstep(23.2, 23.8, uL));
  vShape = vec2(1.0 / max(aRatio, 0.25), aPa);
  vColor = aColor;
  // The catalogue's colour says the kind: warm cream is an elliptical, plain blue-white a spiral,
  // bluish an irregular. A seed from its position varies each spiral's arms and each irregular's
  // blotches, so no two look alike.
  float kind = aColor.r > 0.95 ? 0.0 : (aColor.r < 0.85 ? 2.0 : 1.0);
  vKind = vec2(kind, fract(sin(dot(floor(iPos.xy * 1000.0), vec2(12.9898, 78.233))) * 43758.5453));
  vBig = smoothstep(16.0 * uDpr, 56.0 * uDpr, px);
  float side = px * (2.0 * uTan / uH) * max(-centre.z, 0.0); // view-space width of px pixels at the galaxy's depth
  vec4 mvPosition = vec4(centre.xy + position.xy * side, centre.z, 1.0);
  vUv = uv;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const GAL_FRAG = FRAG_HEAD + `
varying vec3 vColor; varying float vAlpha; varying vec2 vShape; varying float vBig; varying vec2 vKind; varying vec2 vUv; varying float vFlat;
void main() {
  #include <logdepthbuf_fragment>
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * 2.0;
  float s = sin(vShape.y), c = cos(vShape.y);
  vec2 q = vec2(-s * p.x - c * p.y, c * p.x - s * p.y);
  q.y *= vShape.x;
  float r2 = dot(q, q);
  if (r2 > 1.3) discard;
  float r = length(q), th = atan(q.y, q.x);
  float bulge = exp(-r2 * 16.0), disk = exp(-3.2 * r) * (1.0 - smoothstep(0.85, 1.12, r));
  float i; vec3 tint = vColor;
  if (vKind.x < 0.5) {
    // Elliptical: one smooth, concentrated glow, creamier in the middle, wrapped in a faint
    // envelope of old stars, with no disc and no arms.
    i = 1.25 * exp(-r2 * 11.0) + 0.18 * exp(-r * 2.6) * (1.0 - smoothstep(0.9, 1.15, r));
    i += 0.06 * exp(-r * 1.4) * (1.0 - smoothstep(0.8, 1.2, r));
    tint = mix(vColor, vec3(1.0, 0.93, 0.82), exp(-r2 * 8.0) * 0.5);
  } else if (vKind.x < 1.5) {
    // Spiral: bulge and disc, two winding arms whose tightness and start vary from galaxy to
    // galaxy. Dark dust lies on the inside edge of each arm, groups of young stars sit on the
    // arms as bright pinkish knots, and the bulge is older and warmer than the disc. Seen
    // nearly edge-on, all of it flattens and one dust lane lies along the middle.
    float arm = 0.5 + 0.5 * cos(2.0 * th - (10.0 + 6.0 * vKind.y) * r + vKind.y * 6.2832);
    float wind = vBig * smoothstep(0.08, 0.3, r);
    i = 1.1 * bulge + disk * mix(1.0, 0.25 + 0.95 * arm * arm, wind);
    float disc = smoothstep(0.15, 0.5, r) * (1.0 - smoothstep(0.85, 1.1, r));
    i *= 1.0 - 0.35 * wind * smoothstep(0.3, 0.8, arm) * disc;
    float knots = smoothstep(0.88, 0.995, sin(5.0 * th + vKind.y * 40.0) * sin(3.0 * r * 6.2832 + vKind.y * 20.0));
    i += 0.30 * wind * knots * disc;
    tint = mix(vColor, vec3(0.80, 0.88, 1.0), wind * arm * arm * 0.7);
    tint = mix(tint, vec3(1.0, 0.86, 0.78), knots * wind * 0.25);
    tint = mix(tint, vec3(1.0, 0.90, 0.76), exp(-r2 * 24.0) * 0.55);
    i += 0.06 * exp(-r * 1.4) * (1.0 - smoothstep(0.8, 1.2, r));
    if (vShape.x > 1.8) i *= 1.0 - 0.5 * exp(-q.y * q.y * 26.0) * smoothstep(0.12, 0.45, r) * wind;
  } else {
    // Irregular: an uneven patch of blotches with bright knots of young stars, some pink.
    float n = sin(7.0 * q.x + vKind.y * 6.0) * sin(7.0 * q.y + vKind.y * 12.0);
    i = 0.7 * bulge + disk * (0.55 + 0.75 * (0.5 + 0.5 * n)) + 0.6 * smoothstep(0.55, 0.95, n) * disk;
    tint = mix(vColor, vec3(0.75, 0.86, 1.0), smoothstep(0.4, 0.9, n) * 0.4);
    tint = mix(tint, vec3(1.0, 0.82, 0.75), smoothstep(0.8, 0.98, n) * 0.3);
  }
  i = mix(i, 1.1 * exp(-r2 * 2.0), vFlat);         // a small galaxy: one round dot
  gl_FragColor = vec4(tint * i * vAlpha, 1.0);
  #include <colorspace_fragment>
}`;

const DOT_VERT = VERT_HEAD + `
attribute vec3 aColor; attribute float aSize;
uniform float uDpr; uniform float uPx; uniform float uL;
varying vec3 vColor; varying float vAlpha;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPx * uDpr;
  vColor = aColor;
` + VERT_TAIL;
const DOT_FRAG = FRAG_HEAD + `
uniform float uAlpha; uniform float uGlow;
varying vec3 vColor;
void main() {
  #include <logdepthbuf_fragment>
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d) * 2.0;
  float i = exp(-r * r * 4.5) * (1.0 - smoothstep(0.85, 1.0, r));
  gl_FragColor = vec4(vColor * i * uAlpha * uGlow, 1.0);
  #include <colorspace_fragment>
}`;

const SHELL_VERT = `#include <common>
varying vec3 vDir; varying float vRim;
#include <logdepthbuf_pars_vertex>
void main() {
  vDir = normalize(position);
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  // 0 where the surface faces the camera, 1 where it is seen edge-on
  vRim = 1.0 - abs(dot(normalize(normalMatrix * normal), normalize(-mvPosition.xyz)));
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const SHELL_FRAG = `varying vec3 vDir; varying float vRim;
#include <logdepthbuf_pars_fragment>
uniform float uAlpha;
` + NOISE_GLSL + `void main() {
  #include <logdepthbuf_fragment>
  // Seen from inside (where we are) the edge is a tint over the whole sky, so only its rim glows:
  // the surface is lit where it is seen sideways, which from outside is the outline of the sphere.
  float n = noise(vDir * 9.0) * 0.6 + noise(vDir * 23.0) * 0.4;
  vec3 c = mix(vec3(0.45, 0.14, 0.34), vec3(1.0, 0.46, 0.40), n);
  gl_FragColor = vec4(c * uAlpha * pow(vRim, 2.6), 1.0);
  #include <colorspace_fragment>
}`;

async function bin(url) { return (await get(url)).arrayBuffer().then((b) => new Float32Array(b)); }
// Every data file is checked: a missing one is reported by name instead of failing later in a strange way.
async function get(url) { let r; try { r = await fetch(url); } catch (e) { throw new Error('Could not load ' + url.replace(/^.*\//, '') + ' (' + e.message + ')'); } if (!r.ok) throw new Error('Could not load ' + url.replace(/^.*\//, '') + ' (HTTP ' + r.status + ')'); return r; }

function milkyWayParticles(rand) {
  const pos = [], col = [], sz = [];
  const gauss = () => { let u = 0, v = 0; while (!u) u = rand(); while (!v) v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v); };
  // x, y, z are kiloparsecs from the galactic centre; the layer's origin is the Sun, 8.2 kpc out.
  const push = (x, y, z, c, s) => { const e = galToEq((x + R_SUN_KPC) * 1e-3, y * 1e-3, z * 1e-3); pos.push(e[0], e[1], e[2]); col.push(c[0], c[1], c[2]); sz.push(s); };
  const pitch = 1 / Math.tan(12.5 * DEG), bar = 27 * DEG, cb = Math.cos(bar), sb = Math.sin(bar);
  for (let i = 0; i < 44000; i++) {
    let x, y, z, c;
    if (i < 5200) { // central bulge and bar
      x = gauss() * 1.5; y = gauss() * 0.55; z = gauss() * 0.42;
      const bx = x * cb - y * sb, by = x * sb + y * cb; x = bx; y = by;
      c = [1, 0.80 + rand() * 0.12, 0.52 + rand() * 0.12];
    } else {
      const r = Math.min(15.5, -3.0 * Math.log(1 - rand() * 0.993)) + 0.2;
      const arm = i % 4, minor = arm >= 2;
      let th = arm * Math.PI / 2 + pitch * Math.log(r / 3.0) + gauss() * (minor ? 0.16 : 0.07) * (1 + 0.04 * r);
      if (r < 3.2) th = rand() * 6.2831853;
      z = gauss() * (0.07 + 0.012 * r);
      x = r * Math.cos(th); y = r * Math.sin(th);
      const young = !minor && rand() < 0.6;
      c = young ? [0.70 + rand() * 0.2, 0.78 + rand() * 0.15, 1.0] : [1, 0.90, 0.74];
      if (young && rand() < 0.03) c = [1, 0.62, 0.64];
    }
    push(x, y, z, c, 0.75 + rand() * 0.9);
  }
  for (let i = 0; i < 1800; i++) { // sparse halo
    const d = 14 * Math.cbrt(rand()), u = rand() * 2 - 1, a = rand() * 6.2831853, q = Math.sqrt(1 - u * u);
    push(d * q * Math.cos(a), d * q * Math.sin(a) * 0.85, d * u * 0.7, [0.85, 0.85, 0.95], 0.6);
  }
  return { pos: new Float32Array(pos), col: new Float32Array(col), sz: new Float32Array(sz) };
}

// An illustrative cosmic web: bright round knots joined by thin filaments, filling a sphere as wide
// as the observable universe (megaparsecs from the Sun). One knot sits near the Sun, so we live on
// the outskirts of a busy region, as we do in reality.
function cosmicWeb(rand) {
  const pos = [], col = [], sz = [];
  const gauss = () => { let u = 0, v = 0; while (!u) u = rand(); while (!v) v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v); };
  const put = (x, y, z, c, s) => { pos.push(x, y, z); col.push(c[0], c[1], c[2]); sz.push(s); };
  const knots = [[150, -80, 60]];
  for (let i = 1; i < 48; i++) {
    const d = 11000 * Math.cbrt(rand()), u = rand() * 2 - 1, a = rand() * 6.2831853, q = Math.sqrt(1 - u * u);
    knots.push([d * q * Math.cos(a), d * q * Math.sin(a), d * u]);
  }
  const warm = [1, 0.86, 0.66], cool = [0.72, 0.80, 1.0];
  for (const [x, y, z] of knots) for (let n = 0; n < 320; n++) put(x + gauss() * 350, y + gauss() * 350, z + gauss() * 350, warm, 2.4);
  const seen = new Set();
  knots.forEach((a, i) => {
    const near = knots.map((b, j) => [j === i ? 1e9 : Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((p, q) => p[0] - q[0]).slice(0, 2);
    for (const [, j] of near) {
      const key = Math.min(i, j) + ':' + Math.max(i, j);
      if (seen.has(key)) continue; seen.add(key);
      const b = knots[j], len = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), n = Math.round(len / 35);
      for (let k = 0; k < n; k++) {
        const t = (k + rand()) / n;
        put(a[0] + (b[0] - a[0]) * t + gauss() * 120, a[1] + (b[1] - a[1]) * t + gauss() * 120, a[2] + (b[2] - a[2]) * t + gauss() * 120, cool, 1);
      }
    }
  });
  return { pos: new Float32Array(pos), col: new Float32Array(col), sz: new Float32Array(sz) };
}

// Galactic axes expressed in the shared equatorial frame.
const GX = galToEq(1, 0, 0), GY = galToEq(0, 1, 0), GZ = galToEq(0, 0, 1);

export class FarLayer {
  constructor() {
    this.scene = new THREE.Scene();
    this.group = new THREE.Group(); this.scene.add(this.group);
    this.constellations = []; this.starNames = []; this.galaxyNames = []; this.stars = null; this.galaxies = null;
  }
  async load(base, onProgress) {
    let done = 0; const step = async (p, f) => { const v = await f(); done++; onProgress && onProgress(done / 6); return v; };
    const sbuf = await step('stars', () => bin(base + 'stars.bin'));
    const gbuf = await step('galaxies', () => bin(base + 'galaxies.bin'));
    const cons = await step('constellations', () => get(base + 'constellations.json').then((r) => r.json()));
    const sname = await step('star-names', () => get(base + 'star-names.json').then((r) => r.json()));
    const gname = await step('galaxy-names', () => get(base + 'galaxy-names.json').then((r) => r.json()));
    const tex = await step('sky', () => new Promise((res, rej) => new THREE.TextureLoader().load(base + '../assets/textures/2k_stars_milky_way.jpg', res, undefined, () => rej(new Error('Could not load assets/textures/2k_stars_milky_way.jpg')))));
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;

    // --- stars (plus the Sun itself, so it keeps shining once the planet layer is gone)
    const st = unpackStars(sbuf), ns = st.mag.length + 1; // the last star is the Sun itself
    const sp = new Float32Array(ns * 3), sm = new Float32Array(ns), sc = new Float32Array(ns), sk = new Float32Array(ns);
    sp.set(st.pos); sm.set(st.mag); sc.set(st.ci); sk.set(st.kind);
    sm[ns - 1] = -1.6; sc[ns - 1] = 0.65;
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('aMag', new THREE.BufferAttribute(sm, 1));
    sg.setAttribute('aCi', new THREE.BufferAttribute(sc, 1));
    sg.setAttribute('aKind', new THREE.BufferAttribute(sk, 1));
    this.starMat = new THREE.ShaderMaterial({ vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, uniforms: { uH: { value: 1 }, uDpr: { value: 1 }, uL: { value: 5 } } });
    this.stars = new THREE.Points(sg, this.starMat); this.stars.frustumCulled = false; this.group.add(this.stars);
    this.starNames = sname;
    this.starPos = (i) => [sbuf[i * 7] * PC, sbuf[i * 7 + 1] * PC, sbuf[i * 7 + 2] * PC];
    this.starXYZ = sbuf; this.starCi = sc;

    // --- one star seen close up: the star the view target is closest to (see update)
    this.ballMat = new THREE.ShaderMaterial({ vertexShader: BALL_VERT, fragmentShader: BALL_FRAG.replace('BALL_R', BALL_R.toFixed(4)), transparent: true, depthWrite: false,
      uniforms: { uColor: { value: new THREE.Color(1, 1, 1) }, uAlpha: { value: 0 } } });
    this.ball = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.ballMat);
    this.ball.frustumCulled = false; this.ball.visible = false; this.ball.renderOrder = 1; // after the sky and the star dots
    this.group.add(this.ball);
    this.ballIndex = -1; this.ballR = 0; // the star shown as a ball (row of the catalogue, -1 for none) and its radius

    // --- constellations
    const lp = [];
    for (const c of cons) for (const seg of c.lines) for (let k = 0; k < 3; k++) lp.push(seg[k], seg[k + 3]);
    const R = 2.5e-4; // drawn on a far shell, 800 light-years out
    for (let i = 0; i < lp.length; i++) lp[i] *= R;
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lp), 3));
    this.constMat = new THREE.LineBasicMaterial({ color: 0x6fa6ff, transparent: true, opacity: 0.5, depthWrite: false });
    this.constLines = new THREE.LineSegments(cg, this.constMat); this.constLines.frustumCulled = false; this.group.add(this.constLines);
    for (const c of cons) {
      let x = 0, y = 0, z = 0, n = 0; const seen = new Set();
      for (const seg of c.lines) for (let k = 0; k < 6; k += 3) { const key = seg.slice(k, k + 3).map((v) => v.toFixed(4)).join(','); if (seen.has(key)) continue; seen.add(key); x += seg[k]; y += seg[k + 1]; z += seg[k + 2]; n++; }
      const l = Math.hypot(x, y, z) || 1;
      this.constellations.push({ id: c.id, en: c.en, zh: c.zh, rank: +c.rank || 3, dir: [x / l, y / l, z / l] });
    }

    // --- galaxies
    const ng = gbuf.length / 10;
    const gp = new Float32Array(ng * 3), gm = new Float32Array(ng), gx = new Float32Array(ng), gr = new Float32Array(ng), gpa = new Float32Array(ng), gc = new Float32Array(ng * 3);
    for (let i = 0; i < ng; i++) {
      const o = i * 10;
      gp[i * 3] = gbuf[o]; gp[i * 3 + 1] = gbuf[o + 1]; gp[i * 3 + 2] = gbuf[o + 2];
      gm[i] = gbuf[o + 3]; gx[i] = gbuf[o + 4] * DEG; gr[i] = gbuf[o + 5]; gpa[i] = gbuf[o + 6];
      gc[i * 3] = gbuf[o + 7]; gc[i * 3 + 1] = gbuf[o + 8]; gc[i * 3 + 2] = gbuf[o + 9];
    }
    const quad = new THREE.PlaneGeometry(1, 1), gg = new THREE.InstancedBufferGeometry();
    gg.index = quad.index; gg.setAttribute('position', quad.attributes.position); gg.setAttribute('uv', quad.attributes.uv);
    gg.setAttribute('iPos', new THREE.InstancedBufferAttribute(gp, 3));
    gg.setAttribute('aMag', new THREE.InstancedBufferAttribute(gm, 1)); gg.setAttribute('aAx', new THREE.InstancedBufferAttribute(gx, 1));
    gg.setAttribute('aRatio', new THREE.InstancedBufferAttribute(gr, 1)); gg.setAttribute('aPa', new THREE.InstancedBufferAttribute(gpa, 1));
    gg.setAttribute('aColor', new THREE.InstancedBufferAttribute(gc, 3));
    this.galMat = new THREE.ShaderMaterial({ vertexShader: GAL_VERT, fragmentShader: GAL_FRAG, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, uniforms: { uH: { value: 1 }, uDpr: { value: 1 }, uL: { value: 5 }, uCam: { value: new THREE.Vector3() }, uTan: { value: TAN } } });
    this.galaxies = new THREE.Mesh(gg, this.galMat); this.galaxies.frustumCulled = false; this.group.add(this.galaxies);
    this.galaxyNames = gname; this.galaxyPos = (i) => [gbuf[i * 10] * MPC, gbuf[i * 10 + 1] * MPC, gbuf[i * 10 + 2] * MPC];

    // --- the Milky Way as a cloud of stars
    const mw = milkyWayParticles(rng(11));
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(mw.pos, 3));
    mg.setAttribute('aColor', new THREE.BufferAttribute(mw.col, 3));
    mg.setAttribute('aSize', new THREE.BufferAttribute(mw.sz, 1));
    this.mwMat = this.dotMaterial(0.9);
    this.milky = new THREE.Points(mg, this.mwMat); this.milky.frustumCulled = false; this.group.add(this.milky);

    // --- large-scale structure (illustrative)
    const web0 = cosmicWeb(rng(23));
    const wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.BufferAttribute(web0.pos, 3));
    wg.setAttribute('aColor', new THREE.BufferAttribute(web0.col, 3));
    wg.setAttribute('aSize', new THREE.BufferAttribute(web0.sz, 1));
    this.webMat = this.dotMaterial(0.5);
    const web = new THREE.Points(wg, this.webMat); web.frustumCulled = false; this.group.add(web);

    // --- the edge of the observable universe
    const shell = new THREE.Mesh(new THREE.SphereGeometry(14200, 64, 40), new THREE.ShaderMaterial({ vertexShader: SHELL_VERT, fragmentShader: SHELL_FRAG,
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uAlpha: { value: 0 } } }));
    shell.frustumCulled = false; this.group.add(shell); this.shellMat = shell.material;

    // --- sky panorama, drawn around the camera. Image: galactic coordinates, centre of the galaxy in the middle.
    this.skyMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, color: new THREE.Color(0.55, 0.55, 0.6), depthWrite: false, transparent: true });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 64, 40), this.skyMat);
    sky.frustumCulled = false;
    // Unflipped sphere seen from inside puts increasing image longitude to the left, which is "east" on the sky.
    sky.matrixAutoUpdate = false;
    sky.matrix.makeBasis(new THREE.Vector3(...GX), new THREE.Vector3(...GZ), new THREE.Vector3(-GY[0], -GY[1], -GY[2]));
    this.sky = sky; this.skyScene = new THREE.Scene(); this.skyScene.add(sky);
    onProgress && onProgress(1);
  }
  dotMaterial(glow) {
    return new THREE.ShaderMaterial({ vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uDpr: { value: 1 }, uPx: { value: 2.2 }, uL: { value: 5 }, uAlpha: { value: 0 }, uGlow: { value: glow } } });
  }
  // view: { T (view target, km), E (camera, km), q (camera turn), L, unit (km per layer unit), dpr, height (pixels) }
  update(view) {
    const { T, E, L, unit, dpr, height } = view;
    const s = MPC / unit;
    this.group.scale.setScalar(s);
    const st = this.starMat.uniforms; st.uH.value = height; st.uDpr.value = dpr; st.uL.value = L;
    const ga = this.galMat.uniforms; ga.uDpr.value = dpr; ga.uH.value = height; ga.uL.value = L;
    ga.uCam.value.set(E[0] / MPC, E[1] / MPC, E[2] / MPC);
    // The constellation lines belong to the sky as seen from the Sun; away from the Sun they fade.
    this.lineFade = lineFade(Math.hypot(T[0], T[1], T[2])); // the Sun is the origin of this layer
    this.constMat.opacity = 0.5 * smooth(8.6, 9.6, L) * (1 - smooth(13.5, 14.4, L)) * this.lineFade;

    // --- the star nearest to the view target, drawn as a ball once the view is close to it
    this.ballIndex = -1; this.ballR = 0;
    if (L < BALL_FROM) {
      const i = nearestStar(this.starXYZ, 7, T), p = i >= 0 ? this.starPos(i) : null;
      const how = p ? starBall(L, Math.hypot(p[0] - T[0], p[1] - T[1], p[2] - T[2]), pow10(L)) : null;
      if (how) {
        const d = Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) / MPC;
        this.ball.position.set(p[0] / MPC, p[1] / MPC, p[2] / MPC);
        this.ball.scale.setScalar(Math.max(4 * how.r * TAN * d / BALL_R, 1e-15)); // so the disc is r of the view height
        this.ball.quaternion.copy(view.q);
        const c = starColour(this.starCi[i]);
        this.ballMat.uniforms.uColor.value.setRGB(c[0], c[1], c[2]);
        this.ballMat.uniforms.uAlpha.value = how.alpha;
        this.ballIndex = i; this.ballR = how.r;
      }
    }
    this.ball.visible = this.ballIndex >= 0;
    this.constLines.visible = this.constMat.opacity > 0.01;
    const mwa = smooth(16.9, 17.9, L) * (1 - smooth(20.8, 21.3, L));
    // Closer than the usual Milky Way view the particles crowd together, so each one is dimmed to keep
    // the galaxy from turning into a white blob.
    const crowd = clamp(pow10(2 * (L - 18.1)), 0.05, 1);
    this.mwMat.uniforms.uAlpha.value = 0.55 * mwa * crowd; this.milky.visible = mwa > 0.01;
    this.mwMat.uniforms.uDpr.value = dpr; this.webMat.uniforms.uDpr.value = dpr;
    this.mwMat.uniforms.uPx.value = 2.0 * clamp(pow10(19.6 - L) * 1.3, 0.3, 1.5);
    const wa = smooth(21.6, 23.0, L); this.webMat.uniforms.uAlpha.value = 0.55 * wa; this.webMat.uniforms.uPx.value = 1.5;
    // A glowing rim around the observable universe, seen only once the view is wider than it is.
    this.shellMat.uniforms.uAlpha.value = 0.6 * smooth(22.4, 23.6, L);
    this.skyMat.opacity = 1 - smooth(17.0, 17.8, L); this.sky.visible = this.skyMat.opacity > 0.01;
  }
}
