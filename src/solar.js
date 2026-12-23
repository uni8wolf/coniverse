// The Solar System layer: textured planets, rings, orbit paths, the asteroid and Kuiper
// belts, and small round markers so tiny worlds can still be seen and tapped.
import * as THREE from '../vendor/three.module.js';
import { AU, FOV, DEG, l10, smooth, clamp, rng } from './units.js';
import { BODIES, moonPath, moonOrbitPts } from './bodies.js';

const TAN = Math.tan(FOV / 2 * DEG);
const EPS = 23.4392911 * DEG;

const EARTH_VERT = `#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const EARTH_FRAG = `#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uDay; uniform sampler2D uNight; uniform vec3 uLight;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  #include <logdepthbuf_fragment>
  vec3 n = normalize(vN), v = normalize(vV), l = normalize(uLight);
  float ndl = dot(n, l);
  vec3 day = texture2D(uDay, vUv).rgb, night = texture2D(uNight, vUv).rgb;
  float lit = clamp(ndl, 0.0, 1.0);
  vec3 col = day * (lit * 1.25 + 0.012);
  col += night * vec3(1.0, 0.85, 0.6) * (1.0 - smoothstep(-0.05, 0.22, ndl)) * 1.5;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  col += vec3(0.35, 0.55, 1.0) * rim * (0.06 + 0.75 * lit);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;
const ATMO_VERT = `#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vN; varying vec3 vV;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const ATMO_FRAG = `#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uLight; uniform vec3 uColor; uniform float uStrength; uniform float uLimb;
varying vec3 vN; varying vec3 vV;
void main() {
  #include <logdepthbuf_fragment>
  vec3 n = normalize(vN), v = normalize(vV), l = normalize(uLight);
  float edge = clamp(dot(n, v) / uLimb, 0.0, 1.0);
  float lit = 0.2 + 0.8 * clamp(dot(n, l) * 1.6 + 0.35, 0.0, 1.0);
  gl_FragColor = vec4(uColor * pow(edge, 1.5) * lit * uStrength, 1.0);
}`;

const MARK_VERT = `#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
uniform float uDpr;
varying vec3 vColor; varying float vAlpha;
void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor; vAlpha = aAlpha;
  gl_PointSize = aSize * uDpr;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const MARK_FRAG = `#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vColor; varying float vAlpha;
void main() {
  #include <logdepthbuf_fragment>
  float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
  vec3 c; float a;
  if (r < 0.48) { c = vColor; a = 1.0; }
  else if (r < 0.68) { c = vColor * 0.12; a = 0.6; }
  else { c = vColor; a = 0.32 * (1.0 - smoothstep(0.68, 1.0, r)); }
  gl_FragColor = vec4(c, a * vAlpha);
  #include <colorspace_fragment>
}`;

const BELT_VERT = `#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aA; attribute float aPhase; attribute float aZ; attribute float aSize;
uniform float uT; uniform float uDpr; uniform float uRef;
varying float vShade;
void main() {
  float ang = aPhase + 6.2831853 * uT / (365.25 * pow(aA, 1.5));
  vec3 e = vec3(cos(ang) * aA, sin(ang) * aA, aZ);
  vec3 p = vec3(e.x, e.y * COS_EPS - e.z * SIN_EPS, e.y * SIN_EPS + e.z * COS_EPS);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(uRef / max(-mvPosition.z, 1.0), 1.0, 2.8) * uDpr * aSize;
  vShade = 0.6 + 0.4 * aSize;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}`;
const BELT_FRAG = `#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uColor; uniform float uAlpha;
varying float vShade;
void main() {
  #include <logdepthbuf_fragment>
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d) * 2.0;
  float a = (1.0 - smoothstep(0.3, 1.0, r)) * uAlpha * vShade;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}`;

function belt(count, rIn, rOut, thickness, seed) {
  const rand = rng(seed), a = new Float32Array(count), ph = new Float32Array(count), z = new Float32Array(count), sz = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = rIn + (rOut - rIn) * (rand() * 0.7 + rand() * 0.3); // denser towards the middle
    a[i] = r; ph[i] = rand() * 6.2831853; z[i] = (rand() + rand() - 1) * thickness * r; sz[i] = 0.5 + rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  g.setAttribute('aA', new THREE.BufferAttribute(a, 1)); g.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
  g.setAttribute('aZ', new THREE.BufferAttribute(z, 1)); g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
  return g;
}

function loadTex(loader, base, name, srgb = true) {
  return new Promise((res, rej) => loader.load(base + '../assets/textures/' + name, (t) => { if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => rej(new Error('Could not load assets/textures/' + name))));
}

export class SolarLayer {
  constructor() {
    this.scene = new THREE.Scene();
    this.parts = []; this.moonOrbits = [];
    this.ready = false;
  }
  async load(base, onProgress) {
    const loader = new THREE.TextureLoader();
    const names = { sun: '2k_sun.jpg', mercury: '2k_mercury.jpg', venus: '2k_venus_atmosphere.jpg', earth: '2k_earth_daymap.jpg', night: '2k_earth_nightmap.jpg',
      clouds: '2k_earth_clouds.jpg', mars: '2k_mars.jpg', jupiter: '2k_jupiter.jpg', saturn: '2k_saturn.jpg', uranus: '2k_uranus.jpg', neptune: '2k_neptune.jpg', moon: '2k_moon.jpg', ring: '2k_saturn_ring_alpha.png' };
    const keys = Object.keys(names); const tex = {}; let n = 0;
    await Promise.all(keys.map(async (k) => { tex[k] = await loadTex(loader, base, names[k]); n++; onProgress && onProgress(n / keys.length); }));

    // Enough segments for the closest view, where a world fills the screen.
    const sphere = new THREE.SphereGeometry(1, 128, 96);
    for (const b of BODIES) {
      if (!b.tex) continue;
      const g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt);
      let mat, extra = [];
      if (b.id === 'sun') mat = new THREE.MeshBasicMaterial({ map: tex.sun });
      else if (b.id === 'earth') {
        mat = new THREE.ShaderMaterial({ vertexShader: EARTH_VERT, fragmentShader: EARTH_FRAG, uniforms: { uDay: { value: tex.earth }, uNight: { value: tex.night }, uLight: { value: new THREE.Vector3(1, 0, 0) } } });
        const clouds = new THREE.Mesh(sphere, new THREE.MeshLambertMaterial({ color: 0xffffff, alphaMap: tex.clouds, transparent: true, depthWrite: false, opacity: 0.95, emissive: 0x222222 }));
        clouds.scale.setScalar(1.008); extra.push({ mesh: clouds, k: 1.008 });
        extra.push({ mesh: this.atmosphere(sphere, tex, [0.35, 0.58, 1.0], 1.0, 0.30), k: 1.05 });
      } else {
        mat = new THREE.MeshPhongMaterial({ map: tex[b.tex], color: b.tint || 0xffffff, shininess: 4, specular: new THREE.Color(0x202020) });
        if (b.id === 'venus') extra.push({ mesh: this.atmosphere(sphere, tex, [0.95, 0.86, 0.62], 0.45, 0.16), k: 1.035 });
      }
      const mesh = new THREE.Mesh(sphere, mat); tilt.add(mesh);
      if (b.ring) {
        const inner = b.ring[0] / b.r, outer = b.ring[1] / b.r;
        const rg = new THREE.RingGeometry(inner, outer, 160, 1);
        const uv = rg.attributes.uv, p = rg.attributes.position;
        for (let i = 0; i < uv.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (r - inner) / (outer - inner), 0.9); }
        const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: tex.ring, transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: 0.96 }));
        ring.rotation.x = -Math.PI / 2; tilt.add(ring);
      }
      this.scene.add(g);
      this.parts.push({ b, g, tilt, mesh, mat, extra, clouds: extra[0] && extra[0].k < 1.02 ? extra[0].mesh : null });
    }
    this.earthMat = this.parts.find((p) => p.b.id === 'earth').mat;
    this.atmoMats = [];
    this.scene.traverse((o) => { if (o.material && o.material.uniforms && o.material.uniforms.uLimb) this.atmoMats.push(o.material); });

    // Light: the Sun's direction is set every frame because the frame's origin moves.
    this.light = new THREE.DirectionalLight(0xffffff, 2.6); this.scene.add(this.light); this.scene.add(this.light.target);
    this.scene.add(new THREE.AmbientLight(0x3a4058, 1.4));

    // Orbits and belts live in a group centred on the Sun, measured in astronomical units.
    this.sunGroup = new THREE.Group(); this.scene.add(this.sunGroup);
    this.orbits = {};
    for (const id of ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'ceres', 'halley']) {
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(360 * 3), 3));
      const line = new THREE.LineLoop(geo, new THREE.LineBasicMaterial({ color: BODIES.find((b) => b.id === id).color, transparent: true, opacity: id === 'halley' ? 0.5 : 0.38, depthWrite: false }));
      line.frustumCulled = false; this.sunGroup.add(line); this.orbits[id] = line;
    }
    this.beltMats = [];
    for (const [id, count, rIn, rOut, thick, color, seed] of [['asteroids', 9000, 2.1, 3.35, 0.045, 0xd8ccb8, 5], ['kuiper', 7000, 30, 50, 0.06, 0xbcd0e8, 9]]) {
      const mat = new THREE.ShaderMaterial({ vertexShader: BELT_VERT, fragmentShader: BELT_FRAG, transparent: true, depthWrite: false,
        uniforms: { uT: { value: 0 }, uDpr: { value: 1 }, uRef: { value: 1 }, uColor: { value: new THREE.Color(color) }, uAlpha: { value: 1 } } });
      mat.vertexShader = mat.vertexShader.replace('#include <common>', '#include <common>\n#define COS_EPS ' + Math.cos(EPS).toFixed(9) + '\n#define SIN_EPS ' + Math.sin(EPS).toFixed(9));
      const pts = new THREE.Points(belt(count, rIn, rOut, thick, seed), mat); pts.frustumCulled = false;
      this.sunGroup.add(pts); this.beltMats.push({ id, mat });
    }
    // Round markers for every body that has a surface.
    const list = BODIES.filter((b) => b.r > 0);
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(list.length * 3), 3));
    mg.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(list.length), 1));
    mg.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(list.length * 3), 3));
    mg.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(list.length), 1));
    this.markerMat = new THREE.ShaderMaterial({ vertexShader: MARK_VERT, fragmentShader: MARK_FRAG, transparent: true, depthWrite: false, uniforms: { uDpr: { value: 1 } } });
    this.markers = new THREE.Points(mg, this.markerMat); this.markers.frustumCulled = false; this.scene.add(this.markers);
    this.markerList = list;
    // Circles for moon orbits, positioned at their planet every frame.
    for (const b of BODIES) {
      if (b.type !== 'moon') continue;
      // The circle lies in the planet's equator, tilted like the moon's real orbit.
      const pts = []; for (const p of moonOrbitPts(b)) pts.push(p[0], p[1], p[2]);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
      const line = new THREE.LineLoop(geo, new THREE.LineBasicMaterial({ color: 0x8fa8d8, transparent: true, opacity: 0.35, depthWrite: false }));
      line.frustumCulled = false; this.scene.add(line); this.moonOrbits.push({ b, line });
    }
    this.ready = true;
  }
  atmosphere(sphere, tex, color, strength, limb) {
    return new THREE.Mesh(sphere, new THREE.ShaderMaterial({ vertexShader: ATMO_VERT, fragmentShader: ATMO_FRAG, side: THREE.BackSide, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, uniforms: { uLight: { value: new THREE.Vector3(1, 0, 0) }, uColor: { value: new THREE.Color(...color) }, uStrength: { value: strength }, uLimb: { value: limb } } }));
  }
  // view: { T (origin, km), unit (km per layer unit), E (camera, km), L, dpr, height (pixels) }
  update(world, view, camera) {
    if (!this.ready) return;
    const { T, unit, E, L, dpr, height } = view, pxPerRad = height / 2 / TAN;
    this.scene.visible = L < 12.3;
    if (!this.scene.visible) return;
    const sun = world.pos.sun;
    this.sunGroup.position.set((sun[0] - T[0]) / unit, (sun[1] - T[1]) / unit, (sun[2] - T[2]) / unit);
    this.sunGroup.scale.setScalar(AU / unit);
    this.light.position.set((sun[0] - T[0]) / unit, (sun[1] - T[1]) / unit, (sun[2] - T[2]) / unit).normalize();
    const lv = this.light.position.clone().transformDirection(camera.matrixWorldInverse);
    this.earthMat.uniforms.uLight.value.copy(lv);
    for (const m of this.atmoMats) m.uniforms.uLight.value.copy(lv);

    const mp = this.markers.geometry.attributes, color = new THREE.Color();
    this.markerList.forEach((b, i) => {
      const o = this.parts.find((p) => p.b === b), p = world.pos[b.id];
      const x = (p[0] - T[0]) / unit, y = (p[1] - T[1]) / unit, z = (p[2] - T[2]) / unit;
      const dist = Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) || 1;
      const angR = b.r / dist * pxPerRad;
      let size = 0, alpha = 0;
      if (b.id === 'sun') { size = Math.max(angR * 5.5, 11); alpha = 0.55 * (1 - smooth(30, 140, angR)); }
      else if (b.type === 'moon') {
        const on = smooth(L - 0.15, L + 0.15, b.label[0]) * (1 - smooth(b.handL + 0.2, b.handL + 0.8, L));
        size = clamp(angR * 1.3, 3.2, 400); alpha = (1 - smooth(1.6, 4.5, angR)) * on;
      } else if (b.type === 'comet') {
        const on = smooth(b.label[0] - 0.3, b.label[0] + 0.3, L) * (1 - smooth(b.label[1], b.label[1] + 0.5, L));
        size = 7; alpha = on;
      } else {
        size = clamp(angR * 1.3, 3.6, 400); alpha = 1 - smooth(1.6, 4.5, angR);
      }
      mp.position.setXYZ(i, x, y, z); mp.aSize.setX(i, size); mp.aAlpha.setX(i, alpha);
      color.setHex(b.id === 'sun' ? 0xffe2a0 : b.color); mp.aColor.setXYZ(i, color.r, color.g, color.b);
      if (o) {
        const show = angR > 1.1 && alpha < 0.9;
        o.g.visible = show;
        if (show) {
          o.g.position.set(x, y, z); o.g.scale.setScalar(b.r / unit);
          const q = b.basis;
          o.tilt.matrix.makeBasis(new THREE.Vector3(...q.x), new THREE.Vector3(...q.y), new THREE.Vector3(...q.z)); o.tilt.matrixAutoUpdate = false; o.tilt.matrixWorldNeedsUpdate = true;
          o.mesh.rotation.y = b.rot ? world.spinAngle(b) : this.lunaAngle(world, b);
        }
      }
    });
    for (const k of ['position', 'aSize', 'aColor', 'aAlpha']) mp[k].needsUpdate = true;
    this.markerMat.uniforms.uDpr.value = dpr;

    const span = Math.pow(10, L);
    const year = Math.round(world.t / 365);
    for (const id in this.orbits) {
      const b = BODIES.find((x) => x.id === id), a = Math.hypot(...world.pos[id]) || AU, line = this.orbits[id];
      line.visible = b.id === 'halley' ? L > 8.0 && L < 11.6 : span > a * 0.03 && span < a * 400;
      if (line.visible && line.userData.year !== year) { // refresh the path once a (simulated) year
        const pts = world.orbit(id), arr = line.geometry.attributes.position;
        for (let i = 0; i < 360; i++) arr.setXYZ(i, pts[i][0] / AU, pts[i][1] / AU, pts[i][2] / AU);
        arr.needsUpdate = true; line.userData.year = year;
      }
    }
    for (const { b, line } of this.moonOrbits) {
      const pp = world.pos[b.parent];
      line.visible = 2 * b.a / span > 0.04 && L < b.handL + 0.6;
      if (line.visible) {
        const month = Math.floor(world.t / 27.3);
        if (b.special === 'luna' && line.userData.month !== month) { // the Moon's real path, not a flat circle
          const pts = moonPath(world.t), arr = line.geometry.attributes.position;
          pts.forEach((q, k) => arr.setXYZ(k, q[0], q[1], q[2])); arr.needsUpdate = true; line.userData.month = month;
        }
        line.position.set((pp[0] - T[0]) / unit, (pp[1] - T[1]) / unit, (pp[2] - T[2]) / unit); line.scale.setScalar(1 / unit); }
    }
    for (const { id, mat } of this.beltMats) {
      const u = mat.uniforms; u.uT.value = world.t; u.uDpr.value = dpr; u.uRef.value = (id === 'asteroids' ? 5 : 30) * AU / unit;
      u.uAlpha.value = 0.75 * (id === 'asteroids' ? 1 : 0.8);
    }
  }
  // A moon with no spin period of its own keeps one face towards its planet; turn its texture centre that way.
  lunaAngle(world, b) {
    const m = world.pos[b.id], e = world.pos[b.parent], q = b.basis;
    const d = [e[0] - m[0], e[1] - m[1], e[2] - m[2]], l = Math.hypot(...d);
    const dx = (d[0] * q.x[0] + d[1] * q.x[1] + d[2] * q.x[2]) / l, dz = -(d[0] * q.z[0] + d[1] * q.z[1] + d[2] * q.z[2]) / l;
    return Math.atan2(dz, dx);
  }
}
