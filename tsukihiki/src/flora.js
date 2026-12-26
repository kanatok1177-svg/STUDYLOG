// 珊瑚・海藻・岩・木:種ごとに1回で描く動的インスタンス
import * as THREE from 'three';
import { G, curve } from './geo.js';
import { mat } from './gfx.js';
import { rng, ss, noise2, TAU, clamp, lerp } from './util.js';
import { hAt, nAt, REG, EDGE, PEARL_PATH, ALTAR, PEDESTAL } from './world.js';

const R = rng(99);
function branch(g, p, d, len, rad, depth, o) {
  const pts = [p.clone()]; const q = p.clone(), dir = d.clone(); const n = o.lo ? 1 : depth === 0 ? 2 : 3;
  for (let i = 0; i < n; i++) { dir.x += R.s() * .22; dir.z += R.s() * .22 * (o.flat ? .1 : 1); dir.y += o.up; dir.normalize(); q.addScaledVector(dir, len / n); pts.push(q.clone()); }
  g.tube(pts, (t) => rad * (1 - t * .35) * (depth === 0 && t > .99 ? .8 : 1), o.s, { c: o.c[Math.min(o.c.length - 1, o.max - depth)], c2: o.c[Math.min(o.c.length - 1, o.max - depth + 1)], glow: depth === 0 ? (v, t) => 0 : 0 });
  if (depth === 0) { g.sph(rad * 1.1, { p: q.toArray(), ws: o.lo ? 4 : 5, hs: o.lo ? 2 : 3, c: o.tip, glow: .5 }); return; }
  const k = o.k + (R() < .35 ? 1 : 0); const a0 = R() * TAU;
  for (let i = 0; i < k; i++) { const a = a0 + i / k * TAU + R.s() * .4, sp = o.sp * (.7 + R() * .6); const nd = dir.clone(); if (o.flat) { nd.x += (i / (k - 1 || 1) * 2 - 1) * sp * 1.3; nd.z += R.s() * .06; } else { nd.x += Math.cos(a) * sp; nd.z += Math.sin(a) * sp; } nd.normalize(); branch(g, q, nd, len * o.lf, rad * .68, depth - 1, o); }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function geos() {
  const o = {};
  { const g = new G(); for (let i = 0; i < 3; i++) branch(g, V(R.s() * .15, -.2, R.s() * .15), V(Math.cos(i * 2.1) * .5, 1, Math.sin(i * 2.1) * .5).normalize(), .75, .12, 2, { up: .1, s: 5, c: ['#c2405e', '#e8637a', '#ff9aa0', '#ffc9b8'], tip: '#fff0dc', k: 2, sp: .75, lf: .75, max: 2 }); o.branch = g.geo(); }
  { const g = new G(); for (let i = 0; i < 3; i++) branch(g, V(0, -.2, 0), V(Math.cos(i * 2.1) * .5, 1, Math.sin(i * 2.1) * .5).normalize(), .75, .13, 2, { up: .1, s: 3, lo: 1, c: ['#c2405e', '#e8637a', '#ff9aa0', '#ffc9b8'], tip: '#fff0dc', k: 2, sp: .75, lf: .75, max: 2 }); o.branchL = g.geo(); }
  { const g = new G(); branch(g, V(0, -.2, 0), V(0, 1, 0), .8, .1, 4, { flat: true, up: .04, s: 4, c: ['#5b2f8f', '#7a45b8', '#a06ade', '#c79cf5'], tip: '#f1d9ff', k: 2, sp: .62, lf: .78, max: 4 }); o.fan = g.geo(); }
  { const g = new G(); branch(g, V(0, -.2, 0), V(0, 1, 0), .8, .12, 4, { flat: true, up: .04, s: 3, lo: 1, c: ['#5b2f8f', '#7a45b8', '#a06ade', '#c79cf5'], tip: '#f1d9ff', k: 2, sp: .62, lf: .78, max: 4 }); o.fanL = g.geo(); }
  { const g = new G(); g.cyl(.16, .3, 1, 7, { p: [0, .4, 0], c: '#2d8f86', jit: .06, jf: 3 }); for (let i = 0; i < 3; i++) { const r = 1.25 - i * .28; g.lathe([[.1, -.18], [r * .7, -.02], [r, .08], [r * .96, .14], [r * .5, .08], [0, .04]], 14, { p: [R.s() * .4, .75 + i * .34, R.s() * .4], r: [R.s() * .12, i, R.s() * .12], c: '#2fae9d', c2: '#b8f2cf', jit: .1, jf: 1.6 }); } o.table = g.geo(); }
  { const g = new G(); g.ico(1, 3, { s: [1, .72, 1], p: [0, .25, 0], c: '#e59a3a', jit: .16, jf: 1.3, cf: (v) => { const w = Math.sin(v.x * 11 + Math.sin(v.y * 7 + v.z * 5) * 2.4) * .5 + .5; return .62 + w * .5; } }); o.brain = g.geo(); }
  { const g = new G(); for (let i = 0; i < 6; i++) { const a = i * 1.05, h = R.r(.8, 2), r = R.r(.16, .27); g.lathe([[r * .75, -.2], [r * .85, h * .5], [r, h], [r * .78, h], [r * .5, h * .55]], 8, { p: [Math.cos(a) * .42, 0, Math.sin(a) * .42], r: [Math.sin(a) * .22, 0, -Math.cos(a) * .22], c: '#c98a1f', c2: '#ffe07a', glow: (v, t) => t > .95 ? .4 : 0 }); } o.tube = g.geo(); }
  { const g = new G(); g.sph(.42, { s: [1, .6, 1], p: [0, .1, 0], c: '#8a3b8e', ws: 9, hs: 6 }); for (let i = 0; i < 20; i++) { const a = i * 2.4, q = Math.sqrt(i / 20) * .36, l = 1.05 - q * .8; const dx = Math.cos(a), dz = Math.sin(a); g.tube([[dx * q, .25, dz * q], [dx * (q + .12), .25 + l * .5, dz * (q + .12)], [dx * (q + .34), .25 + l, dz * (q + .34)]], (t) => .055 * (1 - t * .3), 4, { c: '#d64f9a', c2: '#8ef7e4', glow: (v, t) => t > .7 ? 1.1 : 0 }); } o.anem = g.geo(); }
  { const g = new G(); for (let k = 0; k < 4; k++) { const a = k * 1.6, h = R.r(5, 8.5), bx = Math.cos(a) * .35, bz = Math.sin(a) * .35; g.tube(curve([[bx, -.2, bz], [bx * 1.4 + .15, h * .35, bz * 1.3], [bx * 1.2 - .15, h * .7, bz * 1.5], [bx * 1.6, h, bz * 1.7]], 7), .045, 4, { c: '#2a6b3c', c2: '#7fc95a' }); for (let i = 1; i < 17; i++) { const y = h * i / 17, s = (i % 2 ? 1 : -1), l = R.r(.55, .85); const an = a + i * .5; g.add(leaf(l, .11), { p: [bx * 1.25, y, bz * 1.3], r: [0, an + (s > 0 ? 0 : Math.PI), .55], c: '#2f8a4c', c2: '#b9e86a' }); } } o.kelp = g.geo(); }
  { const g = new G(); g.ico(1, 2, { jit: .75, jf: .9, s: [1, .8, 1], c: '#4d4666', c2: '#a493ab' }); o.rock = g.geo(); }
  { const g = new G(); g.ico(1, 2, { jit: .5, jf: 1.3, s: [.7, 1.9, .7], p: [0, 1.1, 0], c: '#544b70', c2: '#b3a0b4' }); g.ico(.6, 1, { jit: .4, jf: 1.4, s: [.8, 1.3, .8], p: [.8, .3, .3], c: '#544b70', c2: '#a493ab' }); o.spire = g.geo(); }
  { const g = new G(); for (let i = 0; i < 11; i++) { const a = i * 2.4, h = R.r(.32, .72), q = .06 + i * .03; g.add(blade(h, .036), { p: [Math.cos(a) * q, -.04, Math.sin(a) * q], r: [Math.sin(a) * .38, a, -Math.cos(a) * .38], c: '#2f8066', c2: '#a8ec92' }); } o.grass = g.geo(); }
  { const g = new G(); g.tube(curve([[0, -.6, 0], [.25, 1.2, .05], [.05, 2.6, .2], [.6, 4, 0]], 8), (t) => .3 - t * .17, 6, { c: '#5a3d4e', c2: '#8f6a62' }); g.tube(curve([[.05, 2.4, .2], [-.6, 3, .5], [-1.3, 3.4, .5]], 4), (t) => .13 - t * .05, 5, { c: '#6f5057' }); for (const q of [[.7, 4.3, 0, 1.55], [-1.4, 3.7, .5, 1.05], [1.7, 3.7, .5, .9], [.1, 4.9, -.5, 1.05], [.3, 3.9, .95, .85]]) g.ico(q[3], 2, { p: q.slice(0, 3), s: [1.15, .55, 1.15], jit: .28, jf: 1.5, c: '#1f6b5e', c2: '#9fe07c' }); o.tree = g.geo(); }
  { const g = new G(); for (let i = 0; i < 5; i++) { const a = i * 1.7, h = R.r(.4, .8); const x = Math.cos(a) * .25, z = Math.sin(a) * .25; g.tube([[x * .4, 0, z * .4], [x, h, z]], .022, 3, { c: '#3f8f5a' }); g.lathe([[0, 0], [.09, .05], [.15, .16], [.11, .15], [0, .06]], 6, { p: [x, h - .03, z], c: '#ff8fb0', c2: '#fff0c8', glow: .7 }); } o.flower = g.geo(); }
  { const g = new G(); for (let i = 0; i < 7; i++) { const a = i * 2.4, q = Math.sqrt(i) * .33, h = 3.4 - i * .38 + R() * .8, r = .42 - i * .035; g.cyl(r * .78, r, h, 6, { p: [Math.cos(a) * q, h * .42, Math.sin(a) * q], r: [Math.sin(a) * q * .28, R() * 2, -Math.cos(a) * q * .28], c: '#d9b9e8', c2: '#ffffff', glow: (v, t) => t * .22 }); g.cone(r * .78, r * 1.1, 6, { p: [Math.cos(a) * q + Math.cos(a) * q * .28 * h * .46, h * .92 + r * .45, Math.sin(a) * q + Math.sin(a) * q * .28 * h * .46], c: '#ffffff', glow: .25 }); } const gg = g.geo(); o.salt = gg; }
  { const g = new G(); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; g.tube([[0, .06, 0], [Math.cos(a) * .22, .07, Math.sin(a) * .22], [Math.cos(a) * .44, .02, Math.sin(a) * .44]], (t) => .13 - t * .1, 6, { c: '#ff7a4d', c2: '#ffc27a' }); } o.star = g.geo(); }
  { const g = new G(); for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.5, l = .92 - Math.abs(i / 8 - .5) * .34, sx = Math.sin(a), cy = Math.cos(a); g.tube([[0, .04, .02], [sx * l * .5, .05 + cy * l * .5, .17], [sx * l, .05 + cy * l, .06]], (t) => .035 + t * .115, 6, { c: '#ffb7a0', c2: i % 2 ? '#fff0dc' : '#ff8fa6' }); } g.rbox(.42, .13, .12, .04, { p: [0, .05, .03], c: '#ffd9c0' }); o.shell = g.geo(); }
  { const g = new G(); for (let i = 0; i < 6; i++) { const a = i * 1.05, h = R.r(.35, 1), x = Math.cos(a) * .3, z = Math.sin(a) * .3; g.tube([[x * .5, 0, z * .5], [x, h, z]], .035, 4, { c: '#28577f' }); g.sph(.1 + R() * .06, { p: [x, h + .05, z], ws: 7, hs: 5, c: '#58f0ff', glow: 2.2 }); } o.polyp = g.geo(); }
  return o;
}
function leaf(l, w) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, l * .4, .06, w, l * .4, .06, -w, l, 0, 0, l * .4, .04, w, l * .4, .04, -w, 0, 0, 0, l, 0, 0], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 6, 5, 4, 4, 5, 7]); g.computeVertexNormals(); return g; }
function blade(h, w) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, 0, w, 0, 0, -w * .7, h * .55, .05, w * .7, h * .55, .05, 0, h, .16], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, .8, .6, 0, .8, .6, 0, .9, .4, 0, .9, .4, 0, 1, .2], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]); return g; }

const SP = {
  //        見える距離 上限  揺れ  影
  branch: { d: 250, max: 520, sway: .008, cast: 1 }, fan: { d: 240, max: 260, sway: .015, cast: 1 }, table: { d: 260, max: 300, cast: 1 }, brain: { d: 220, max: 260, cast: 1 }, tube: { d: 200, max: 240, cast: 1 },
  anem: { d: 130, max: 220, sway: .1 }, kelp: { d: 300, max: 300, sway: .014, cast: 1, ds: 1 }, rock: { d: 420, max: 500, cast: 1, nolife: 1 }, spire: { d: 480, max: 260, cast: 1, nolife: 1 }, tree: { d: 420, max: 260, sway: .003, cast: 1, nolife: 1 },
  flower: { d: 100, max: 420, sway: .06, nolife: 1 }, salt: { d: 420, max: 260, cast: 1, nolife: 1 }, star: { d: 80, max: 120 }, shell: { d: 90, max: 120 }, polyp: { d: 170, max: 300, sway: .05 }, grass: { d: 66, max: 2900, sway: .12, ds: 1 },
};
export class Flora {
  constructor(scene) {
    const g = geos(); this.sp = {}; this.scene = scene; this.last = new THREE.Vector3(1e9, 0, 0); this.density = 1;
    for (const k in SP) {
      const s = SP[k]; const m = mat({ near: k === 'kelp' || k === 'tree', life: !s.nolife, sway: s.sway, fadeAt: s.d, glowAttr: true, glow: 1, tex: k === 'rock' || k === 'spire' ? 1.1 : k === 'brain' ? .5 : 0, side: s.ds ? THREE.DoubleSide : THREE.FrontSide });
      const im = new THREE.InstancedMesh(g[k], m, s.max); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(s.max * 3), 3); im.frustumCulled = false; im.castShadow = !!s.cast; im.receiveShadow = true; im.count = 0; scene.add(im); im.onBeforeShadow = () => { im.cn = im.count; im.count = Math.min(im.count, im.near || 0); }; im.onAfterShadow = () => { im.count = im.cn; };
      if (g[k + 'L']) { const l = new THREE.InstancedMesh(g[k + 'L'], m, s.max); l.instanceMatrix.setUsage(THREE.DynamicDrawUsage); l.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(s.max * 3), 3); l.frustumCulled = false; l.receiveShadow = true; l.count = 0; scene.add(l); im.lo = l; }
      this.sp[k] = { ...s, im, list: [] };
    }
    this.place();
  }
  put(k, x, z, s, o = {}) {
    const y = o.y ?? hAt(x, z), n = nAt(x, z, new THREE.Vector3()); const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), n.lerp(V(0, 1, 0), o.up ?? .5).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), R() * TAU));
    const m = new THREE.Matrix4().compose(V(x, y - .05, z), q, V(s * R.r(.88, 1.12), s * R.r(.85, 1.2), s * R.r(.88, 1.12)));
    const c = new THREE.Color().setHSL(0, 0, 1); if (o.hue) c.setHSL((o.hue + 1) % 1, .75, .72); this.sp[k].list.push({ x, z, m: m.elements.slice(), c: [c.r, c.g, c.b] });
  }
  place() {
    const nr = V(0, 0, 0); const inR = (g, x, z, k = 1) => Math.hypot(x - g.x, z - g.z) < g.r * k;
    const blocked = (x, z) => Math.hypot(x - REG.home.x, z - REG.home.z) < 24 || Math.hypot(x, z) < 88 || Math.hypot(x - ALTAR.x, z - ALTAR.z) < 16 || Math.hypot(x - PEDESTAL.x, z - PEDESTAL.z) < 14 || PEARL_PATH.some((p) => Math.hypot(x - p[0], z - p[1]) < 15);
    // 群落:中心のまわりにまとめて置く
    let tries = 0; const kinds = ['branch', 'fan', 'table', 'brain', 'tube', 'anem', 'polyp', 'kelp'];
    for (let c = 0; c < 560; c++) {
      let x, z; const inC = c < 120; if (inC) { const a = R() * TAU, d = Math.sqrt(R()) * 150; x = REG.coral.x + Math.cos(a) * d; z = REG.coral.z + Math.sin(a) * d; } else { const a = R() * TAU, d = Math.sqrt(R()) * (EDGE - 30); x = Math.cos(a) * d; z = Math.sin(a) * d; }
      const h = hAt(x, z); if (h > 9 || inR(REG.salt, x, z, 1.05) || inR(REG.whale, x, z, .8)) continue; const main = R.pick(kinds), sub = R.pick(kinds), n = R.i(6, 15), spread = R.r(5, 14), hue = R();
      for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * spread, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (blocked(px, pz)) continue; nAt(px, pz, nr); if (nr.y < .7 || hAt(px, pz) > 10) continue; const k = R() < .62 ? main : sub; const big = k === 'kelp' ? R.r(.7, 1.25) : R.r(.7, 1.9) * (R() < .1 ? 1.8 : 1); this.put(k, px, pz, big, { hue: k === 'branch' || k === 'fan' || k === 'table' ? (R() < .55 ? hue : 0) : 0 }); }
    }
    for (let i = 0; i < 1500; i++) { const a = R() * TAU, d = Math.sqrt(R()) * (EDGE + 20), x = Math.cos(a) * d, z = Math.sin(a) * d; if (blocked(x, z) || inR(REG.whale, x, z, .85)) continue; const s = R() < .08 ? R.r(3, 6) : R.r(.4, 1.9); this.put(R() < .2 && s < 4 ? 'spire' : 'rock', x, z, s, { up: .2 }); }
    // 台地と丘の緑
    for (let i = 0; i < 5200; i++) { const a = R() * TAU, d = Math.sqrt(R()) * EDGE, x = Math.cos(a) * d, z = Math.sin(a) * d, h = hAt(x, z); if (h < 6.5) continue; nAt(x, z, nr); if (nr.y < .8 || blocked(x, z) || inR(REG.city, x, z)) continue; const q = R(); if (q < .32) this.put('tree', x, z, R.r(.7, 1.5), { up: .9 }); else this.put('flower', x, z, R.r(.9, 1.7)); }
    for (let i = 0; i < 520; i++) { const a = R() * TAU, d = 20 + Math.sqrt(R()) * 100, x = REG.home.x + Math.cos(a) * d, z = REG.home.z + Math.sin(a) * d, h = hAt(x, z); if (h < 5) continue; nAt(x, z, nr); if (nr.y < .78 || blocked(x, z)) continue; this.put(R() < .16 && Math.abs(x) > 22 ? 'tree' : 'flower', x, z, R.r(.9, 1.6), { up: .9 }); }
    for (let i = 0; i < 230; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 140, x = REG.salt.x + Math.cos(a) * d, z = REG.salt.z + Math.sin(a) * d; if (d < 26) continue; this.put('salt', x, z, R() < .14 ? R.r(2.6, 4.6) : R.r(.5, 1.7), { up: .7 }); }
    for (let i = 0; i < 900; i++) { const a = R() * TAU, d = Math.sqrt(R()) * EDGE, x = Math.cos(a) * d, z = Math.sin(a) * d; if (hAt(x, z) > 7) continue; this.put(R() < .5 ? 'star' : 'shell', x, z, R.r(.5, 1.3), { up: 0, hue: R() < .6 ? R() : 0 }); }
  }
  // 草は足もとにだけ生やす
  grass(px, pz) {
    const s = this.sp.grass, im = s.im; const step = 2.3 / Math.sqrt(this.density), r = Math.ceil(s.d / step); let n = 0; const ci = Math.round(px / step), cj = Math.round(pz / step); const M = im.instanceMatrix.array, C = im.instanceColor.array;
    for (let j = -r; j <= r && n < s.max; j++) for (let i = -r; i <= r && n < s.max; i++) {
      const gi = ci + i, gj = cj + j; const a = Math.sin(gi * 127.1 + gj * 311.7) * 43758.5453, f = a - Math.floor(a), b = Math.sin(gi * 269.5 + gj * 183.3) * 43758.5453, f2 = b - Math.floor(b);
      const x = (gi + f - .5) * step, z = (gj + f2 - .5) * step; const dx = x - px, dz = z - pz; if (dx * dx + dz * dz > s.d * s.d) continue; if (noise2(x * .035, z * .035) + f * .25 < -.02) continue;
      const h = hAt(x, z); if (h < -30) continue; const sx = hAt(x + 1.2, z) - h, sz = hAt(x, z + 1.2) - h; if (Math.abs(sx) + Math.abs(sz) > 1.1) continue; if (Math.hypot(x, z) < 90 || Math.hypot(x - REG.salt.x, z - REG.salt.z) < 128) continue;
      const k = (h > 7 ? .8 : .7) + f2 * .5, ry = f * 6.28, c = Math.cos(ry) * k, q = Math.sin(ry) * k, o = n * 16; M[o] = c; M[o + 1] = 0; M[o + 2] = -q; M[o + 3] = 0; M[o + 4] = 0; M[o + 5] = k * (.75 + f * .7); M[o + 6] = 0; M[o + 7] = 0; M[o + 8] = q; M[o + 9] = 0; M[o + 10] = c; M[o + 11] = 0; M[o + 12] = x; M[o + 13] = h - .03; M[o + 14] = z; M[o + 15] = 1;
      C[n * 3] = .75 + f * .5; C[n * 3 + 1] = .85 + f2 * .3; C[n * 3 + 2] = .8 + f * .3; n++;
    }
    im.count = n; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
  }
  update(cam, force) {
    if (!force && this.last.distanceTo(cam) < 7) return; this.last.copy(cam);
    // 近いものから並べ、遠いものは簡単な形で描く。影は近くだけ
    for (const k in this.sp) { const s = this.sp[k]; if (k === 'grass') continue; const im = s.im, d2 = s.d * s.d, lim = Math.round(s.max * (this.density < 1 ? .6 : 1)); const A = [], B = [];
      for (const e of s.list) { const dx = e.x - cam.x, dz = e.z - cam.z, q = dx * dx + dz * dz; if (q > d2) continue; (q < 4900 ? A : B).push(e); }
      let n = 0; const put = (t, L, max) => { const M = t.instanceMatrix.array, C = t.instanceColor.array; for (const e of L) { if (n >= max) break; M.set(e.m, n * 16); C.set(e.c, n * 3); n++; } }; const done = (t) => { t.count = n; t.instanceMatrix.needsUpdate = true; t.instanceColor.needsUpdate = true; };
      put(im, A, lim); im.near = n; if (im.lo) { done(im); n = 0; put(im.lo, B, lim); done(im.lo); } else { put(im, B, lim); done(im); } }
    this.grass(cam.x, cam.z);
  }
}
