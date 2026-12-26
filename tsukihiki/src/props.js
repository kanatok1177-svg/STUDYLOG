// 名所と建造物
import * as THREE from 'three';
import { G, curve } from './geo.js';
import { mat, shader } from './gfx.js';
import { rng, ss, clamp, lerp, damp, noise2, TAU } from './util.js';
import { hAt, nAt, REG, PEDESTAL, ALTAR, addSolid, dynSolids, waterFlat, waves, tide, PEARL_PATH, MESAS } from './world.js';

const R = rng(2024);
const col = (s) => new THREE.Color(s);
export const M = {};
export function initMats() {
  M.solid = mat({ glowAttr: true, glow: 1, tex: .7 }); M.life = mat({ glowAttr: true, glow: 1, life: true, tex: .5 }); M.two = mat({ glowAttr: true, glow: 1, tex: .5, side: THREE.DoubleSide }); M.twoSway = mat({ glowAttr: true, glow: 1, side: THREE.DoubleSide, sway: .004 });
  M.add = (c, k = 1) => new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
}
const cyl = (x, z, r, y0, y1, e) => addSolid({ t: 'c', x, z, r, y0, y1, ...e });
const box = (x, z, hx, hz, rot, y0, y1, e) => addSolid({ t: 'b', x, z, hx, hz, rot, y0, y1, ...e });

// ---- 船体 ----
export function hull(g, L, W, H, o = {}) {
  const NS = 18, NC = 9, pos = [], idx = []; const wAt = (t) => W * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), t > 0 ? 2.1 : 3.4)), .62); const sheer = (t) => H * (.16 * t * t + (t > 0 ? .28 * t * t * t : .1 * t * t));
  for (let i = 0; i <= NS; i++) { const t = i / NS * 2 - 1, w = Math.max(wAt(t), .04), up = sheer(t), kd = H * (.75 - .5 * Math.pow(Math.abs(t), 3)); for (let j = 0; j <= NC; j++) { const a = (j / NC * 2 - 1), s = Math.sign(a) * Math.pow(Math.abs(a), .62), y = -kd + (kd + H * .32 + up) * Math.pow(Math.abs(a), 2.1); pos.push(s * w * (1 + .06 * Math.abs(a)), y, t * L / 2); } }
  for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) { const a = i * (NC + 1) + j, b = a + 1, c = a + NC + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals();
  g.add(q, { c: o.c || '#5d4038', c2: o.c2 || '#a5745a', cf: (v) => .78 + .3 * (Math.sin(v.y * 9) * .5 + .5) });
  // 甲板
  const dp = [], di = []; for (let i = 0; i <= NS; i++) { const t = i / NS * 2 - 1, w = Math.max(wAt(t), .04) * .98; dp.push(-w, 0, t * L / 2, w, 0, t * L / 2); } for (let i = 0; i < NS; i++) { const a = i * 2; di.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const d = new THREE.BufferGeometry(); d.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); d.setIndex(di); d.computeVertexNormals(); g.add(d, { c: o.deck || '#b98c66', cf: (v) => .82 + .2 * (Math.sin(v.x * 7) > .2 ? 1 : .4) });
  // 手すり
  for (const s of [-1, 1]) { const pts = []; for (let i = 1; i < NS; i++) { const t = i / NS * 2 - 1; pts.push([s * wAt(t) * 1.04, H * .34 + sheer(t), t * L / 2]); } g.tube(pts, H * .045, 5, { c: '#e2c9a0' }); }
}
function sailGeo(w, h, belly, tear) {
  const g = new THREE.PlaneGeometry(w, h, 10, 10), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k) / w, y = a.getY(k) / h; let yy = a.getY(k); if (y < -.4) yy += noise2(x * 9 + tear, tear) * h * .28 + h * .05; a.setXYZ(k, a.getX(k) * (1 - .12 * (y + .5)), yy, (1 - 4 * x * x) * (1 - 3 * (y - .05) * (y - .05)) * belly); } g.computeVertexNormals(); return g;
}
export const ships = [];
function ship(scene, x, z, rot, k, o = {}) {
  const g = new G(); const L = 30 * k, W = 5 * k, H = 5.2 * k; hull(g, L, W, H, o);
  g.rbox(W * 1.5, 2.6 * k, L * .2, .25 * k, { p: [0, 1.3 * k, -L * .34], c: '#8d5b4a', c2: '#c98f6a' }); g.rbox(W * 1.6, .3 * k, L * .23, .1, { p: [0, 2.7 * k, -L * .34], c: '#e2c9a0' });
  for (const s of [-1, 0, 1]) g.rbox(.9 * k, .9 * k, .12, .05, { p: [s * 1.9 * k, 1.5 * k, -L * .34 + L * .1 + .04], c: '#ffd98a', glow: 1.3 });
  const masts = o.masts || [[.02, 17], [.55, 13]];
  for (const [t, h] of masts) { const mz = t * L / 2; g.cyl(.16 * k, .32 * k, h * k, 8, { p: [0, h * k / 2, mz], c: '#6f4c40', c2: '#c39a74' }); if (!o.wreck) { for (const [f, ww] of [[.86, 3.6], [.5, 5]]) { g.cyl(.1 * k, .1 * k, ww * 2 * k, 6, { p: [0, h * k * f, mz + .2 * k], r: [0, 0, Math.PI / 2], c: '#7d5a48' }); g.add(sailGeo(ww * 1.85 * k, h * k * .34, 1.5 * k, x + f), { p: [0, h * k * (f - .18), mz + .35 * k], c: o.sail || '#e86a5a', c2: '#ffe2b8', vary: .2 }); } }
    g.sph(.42 * k, { p: [0, h * k + .3 * k, mz], c: '#ffe9a8', glow: 1.6, ws: 8, hs: 6 }); }
  g.tube([[0, .8 * H, L / 2 - .6 * k], [0, 1.4 * H, L / 2 + 5 * k]], .18 * k, 6, { c: '#7d5a48' });
  if (masts[0]) for (const s of [-1, 1]) for (const q of [-.12, .1, .2]) g.tube([[s * W * .92, H * .3, q * L], [0, masts[0][1] * k * .85, masts[0][0] * L / 2]], .035 * k, 3, { c: '#d9c7a2' });
  const m = g.mesh(M.two); m.rotation.order = 'YXZ'; m.position.set(x, 0, z); m.rotation.y = rot; scene.add(m);
  const rest = hAt(x, z) + H * .42; const s = { m, x, z, rot, k, L, W, H, rest, y: rest, vy: 0, tilt: o.tilt ?? .22, pitch: o.pitch ?? -.08, f: 0, draft: -H * .36 };
  // 甲板と船室
  s.deck = addSolid({ t: 'b', dyn: 1, x, z, hx: W * .82, hz: L * .42, rot, y0: rest - H * .7, y1: rest, ship: s }); s.cab = addSolid({ t: 'b', dyn: 1, x: x + Math.sin(rot) * -L * .34, z: z + Math.cos(rot) * -L * .34, hx: W * .75, hz: L * .1, rot, y0: rest, y1: rest + 2.85 * k, ship: s }); dynSolids.push(s.deck, s.cab); ships.push(s); return s;
}
export function updateShips(dt, t) {
  for (const s of ships) {
    const W = waterFlat(s.x, s.z) + waves(s.x, s.z, tide.t) * .8; const fl = W - s.draft; const target = Math.max(s.rest, fl), on = ss(-.3, 1.2, fl - s.rest); s.f = damp(s.f, on, 1.6, dt); const py = s.y; s.y = damp(s.y, target, 3.2, dt); s.vy = (s.y - py) / Math.max(dt, .001);
    s.m.position.y = s.y; s.m.rotation.z = lerp(s.tilt, Math.sin(t * .8 + s.x) * .035, s.f); s.m.rotation.x = lerp(s.pitch, Math.sin(t * .6 + s.z) * .03, s.f);
    s.deck.y1 = s.y; s.deck.y0 = s.y - s.H * .7; s.cab.y0 = s.y; s.cab.y1 = s.y + 2.85 * s.k; s.deck.vy = s.cab.vy = s.vy;
  }
}

// ---- 塔 ----
function roof(g, r, h, y, o) { g.lathe([[r * 1.32, 0], [r * 1.2, .06 * h], [r * .82, .32 * h], [r * .42, .7 * h], [r * .1, h], [0, h * 1.12]], 4, { p: [0, y, 0], r: [0, Math.PI / 4, 0], c: '#2f6f86', c2: '#7fd0c4', ...o }); g.lathe([[0, -.02 * h], [r * 1.32, 0]], 4, { p: [0, y, 0], r: [0, Math.PI / 4, 0], c: '#3a3557' }); }
function tower(g, w, floors, o = {}) {
  let y = 0, ww = w; const rc = o.roof || ['#2f6f86', '#7fd0c4'];
  for (let f = 0; f < floors; f++) { const h = 3.4 * (1 - f * .06); g.rbox(ww, h, ww, .25, { p: [0, y + h / 2, 0], c: '#a99db8', c2: '#efe2d6' }); for (const a of [0, 1, 2, 3]) { const c = Math.cos(a * Math.PI / 2), s = Math.sin(a * Math.PI / 2); for (const k of ww > 4 ? [-1, 1] : [0]) { const u = k * ww * .22; g.rbox(a % 2 ? .12 : .9, 1.5, a % 2 ? .9 : .12, .05, { p: [s * (ww / 2 + .01) + (a % 2 ? 0 : u), y + h * .52, c * (ww / 2 + .01) + (a % 2 ? u : 0)], c: R() < .5 ? '#6ff0e0' : '#ffd58a', glow: R() < .65 ? 1.1 : .1 }); } } y += h; roof(g, ww * .72, 1.7, y - .1, { c: rc[0], c2: rc[1] }); y += .75; ww *= .78; }
  g.cyl(.05, .1, 1.8, 5, { p: [0, y + 1.6, 0], c: '#e6c46a' }); g.sph(.28, { p: [0, y + 2.5, 0], c: '#ffe39a', glow: 1, ws: 8, hs: 6 }); return y;
}
function torii(g, s, c = '#d8503f') { for (const k of [-1, 1]) { g.cyl(.32 * s, .42 * s, 6.4 * s, 10, { p: [k * 2.7 * s, 3.2 * s, 0], r: [0, 0, k * .045], c: '#8f2f34', c2: c }); g.cyl(.55 * s, .62 * s, .6 * s, 10, { p: [k * 2.84 * s, .2 * s, 0], c: '#3b344f' }); } g.tube(curve([[-4.4 * s, 6.95 * s, 0], [0, 6.45 * s, 0], [4.4 * s, 6.95 * s, 0]], 10), .36 * s, 4, { c: c }); g.tube(curve([[-4.5 * s, 7.3 * s, 0], [0, 6.8 * s, 0], [4.5 * s, 7.3 * s, 0]], 10), .26 * s, 4, { c: '#38304a' }); g.rbox(6.4 * s, .4 * s, .4 * s, .06, { p: [0, 5.2 * s, 0], c }); g.rbox(.8 * s, .95 * s, .25 * s, .05, { p: [0, 5.85 * s, 0], c: '#e6c46a' }); }
function anchor(g, s) { g.cyl(.35, .42, 9, 8, { p: [0, 4.5 * 1, 0], c: '#4b5a72', c2: '#8f9ab0', s }); g.tor(1, .26, { p: [0, 9.9 * s, 0], s, c: '#8f9ab0' }); g.rbox(4.4 * s, .5 * s, .5 * s, .1, { p: [0, 7.8 * s, 0], c: '#6d7a92' }); g.tube(curve([[-3.6 * s, 2.7 * s, 0], [-2.2 * s, .6 * s, 0], [0, 0, 0], [2.2 * s, .6 * s, 0], [3.6 * s, 2.7 * s, 0]], 14), .45 * s, 8, { c: '#4b5a72' }); for (const k of [-1, 1]) g.cone(.9 * s, 1.8 * s, 4, { p: [k * 3.6 * s, 3.1 * s, 0], r: [0, 0, k * -.4], c: '#6d7a92' }); }
function bigShell(g, s) { const pts = []; for (let i = 0; i <= 46; i++) { const t = i / 46, a = t * TAU * 3.2, q = (1 - t) * 3; pts.push([Math.cos(a) * q * s, (.5 + t * 7) * s, Math.sin(a) * q * s]); } g.tube(pts, (t) => (2.4 * (1 - t) + .1) * s, 10, { c: '#c76f86', c2: '#fff0d6', cf: (v) => .85 + .2 * Math.sin(v.y * 5) }); }

export const spots = { lamps: [], bells: [], crabs: {} };
export function buildProps(scene) {
  const area = (n, m = M.solid) => { const g = new G(); g.done = () => { const o = g.mesh(m); o.name = n; scene.add(o); return o; }; return g; };
  // ============ 灯台の丘 ============
  {
    const { x, z } = REG.home, y = hAt(x, z) - .4, g = area('home'); const bx = x + 9, bz = z + 6, by = hAt(bx, bz) - .3; spots.light = { x: bx, y: by + 23.6, z: bz };
    g.push([bx, by, bz]); g.cyl(4.6, 5.2, 1.6, 20, { p: [0, .5, 0], c: '#6f6488', c2: '#b8a7bd', jit: .15 });
    const w1 = col('#fff3e2'), w2 = col('#ef6f5c'); g.lathe([[4, 1], [3.6, 4], [3.1, 9], [2.7, 14], [2.45, 19], [2.6, 19.4]], 24, { cf: (v) => { const a = Math.atan2(v.z, v.x) / TAU; return ((v.y * .13 + a + 9) % 1) < .42 ? w2 : w1; }, vary: .1 });
    g.cyl(3.7, 3.2, .5, 20, { p: [0, 19.6, 0], c: '#38445f' }); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; g.cyl(.05, .05, 1.1, 4, { p: [Math.cos(a) * 3.5, 20.3, Math.sin(a) * 3.5], c: '#e8dcc6' }); } g.tor(3.5, .07, { p: [0, 20.85, 0], r: [Math.PI / 2, 0, 0], ts: 24, rs: 5, c: '#e8dcc6' });
    g.cyl(1.75, 1.75, 3, 12, { p: [0, 21.3, 0], c: '#ffe9a6', glow: 1.1 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.cyl(.09, .09, 3.1, 4, { p: [Math.cos(a) * 1.82, 21.4, Math.sin(a) * 1.82], c: '#38445f' }); }
    g.lathe([[2.7, 0], [2.5, .5], [1.9, 1.3], [.9, 1.9], [0, 2.1]], 16, { p: [0, 22.8, 0], c: '#2f7f92', c2: '#8fe0d2' }); g.sph(.35, { p: [0, 25.2, 0], c: '#ffe39a', glow: .8 }); g.cyl(.04, .04, 1.5, 4, { p: [0, 26, 0], c: '#e8dcc6' });
    g.rbox(1.5, 2.5, .3, .12, { p: [-1.2, 2.1, -3.75], r: [0, .3, 0], c: '#5b7f8f' }); for (const [yy, a] of [[7, 2.2], [11, 3.6], [15, 5]]) g.rbox(.8, 1.2, .3, .1, { p: [Math.sin(a) * (3.55 - yy * .06), yy, Math.cos(a) * (3.55 - yy * .06)], r: [0, a, 0], c: '#ffd98a', glow: 1.1 }); g.pop();
    cyl(bx, bz, 4.4, by - 2, by + 1.3); cyl(bx, bz, 3.4, by, by + 19.8); 
    // 家
    const hx = x - 13, hz = z + 9, hy = hAt(hx, hz) - .2; g.push([hx, hy, hz], [0, .5, 0]); g.rbox(8, 4.2, 6, .8, { p: [0, 2, 0], c: '#d9b8a0', c2: '#fff1de' }); g.lathe([[5.9, 0], [5.6, .5], [4, 1.9], [1.8, 2.9], [0, 3.2]], 20, { p: [0, 3.7, 0], s: [1, 1, .8], c: '#275f73', c2: '#69c4bb', cf: (v) => .85 + .2 * Math.sin(Math.atan2(v.z, v.x) * 18) }); g.cyl(.45, .5, 2, 8, { p: [2.4, 6, 1], c: '#b0705c' });
    g.rbox(1.5, 2.6, .25, .12, { p: [.4, 1.4, -3], c: '#c4604f' }); g.sph(.09, { p: [.95, 1.4, -3.2], c: '#ffe39a' }); for (const q of [-2.4, 2.7]) { g.tor(.62, .13, { p: [q, 2.4, -3.02], c: '#8c5a4a' }); g.cyl(.6, .6, .1, 14, { p: [q, 2.4, -3], r: [Math.PI / 2, 0, 0], c: '#ffd98a', glow: 1.4 }); } g.pop(); cyl(hx, hz, 4.4, hy - 1, hy + 6.4);
    // 物干しと旗
    { const ax = x - 5, az = z - 9; const p0 = [ax, hAt(ax, az), az], p1 = [ax - 11, hAt(ax - 11, az + 3), az + 3]; for (const p of [p0, p1]) g.cyl(.08, .12, 4, 6, { p: [p[0], p[1] + 2, p[2]], c: '#7d5a48' }); g.tube(curve([[p0[0], p0[1] + 3.8, p0[2]], [ax - 5.5, (p0[1] + p1[1]) / 2 + 3.1, az + 1.5], [p1[0], p1[1] + 3.8, p1[2]]], 8), .03, 3, { c: '#e8dcc6' }); }
    // 飛び石
    for (let i = 0; i < 16; i++) { const pz = z - 6 - i * 3, px = x + Math.sin(i * .6) * 1.7; g.cyl(R.r(.7, 1.1), 1.1, .3, 8, { p: [px, hAt(px, pz) + .02, pz], c: '#8f84a3', c2: '#cfc0cc', jit: .08 }); }
    g.done();
    const s = area('laundry', M.twoSway); const cs = ['#ff8f70', '#fff0d0', '#6fd0c8', '#ffd36a']; for (let i = 0; i < 4; i++) { const t = .18 + i * .2, ax = x - 5 - 11 * t, az = z - 9 + 3 * t; s.add(sailGeo(1.5, 1.7, .25, i), { p: [ax, hAt(x - 5, z - 9) + 2.6 - Math.sin(t * Math.PI) * .6, az], r: [0, -.27, 0], c: cs[i] }); } s.done();
    // 灯台の光
    const bm = shader({ uniforms: { uK: { value: 1 } }, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: 'varying float vT; varying vec3 vN2; void main(){ vT=uv.y; vec4 w=modelMatrix*vec4(position,1.); vWP=w.xyz; vN2=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'varying float vT; varying vec3 vN2; uniform float uK; void main(){ vec3 V=normalize(uCam-vWP); float f=pow(abs(dot(V,normalize(vN2))),1.6); float a=f*pow(vT,1.7)*.34*uK*(1.-uDay*.7); gl_FragColor=vec4(vec3(1.,.86,.55)*a,1.); }' });
    const cone = new THREE.CylinderGeometry(1, 13, 130, 24, 1, true); cone.translate(0, -65, 0); cone.rotateX(-Math.PI / 2 + .05); const beam = new THREE.Group(); const b1 = new THREE.Mesh(cone, bm), b2 = new THREE.Mesh(cone, bm); b2.rotation.y = Math.PI; beam.add(b1, b2); beam.position.set(bx, by + 21.4, bz); b1.renderOrder = b2.renderOrder = 6; scene.add(beam); spots.beam = beam;
  }
  // ============ 珊瑚の森 ============
  {
    const { x, z } = REG.coral, g = area('coral', M.life); const grow = (px, pz, h, cs, tip) => { const y = hAt(px, pz) - .6; const rec = (p, d, len, rad, dep) => { const pts = [p.clone()], q = p.clone(), dd = d.clone(); for (let i = 0; i < 4; i++) { dd.x += R.s() * .2; dd.z += R.s() * .2; dd.y += .09; dd.normalize(); q.addScaledVector(dd, len / 4); pts.push(q.clone()); } g.tube(pts, (t) => rad * (1 - t * .32), dep > 1 ? 10 : 6, { c: cs[0], c2: cs[1], jit: rad * .12, jf: 1 / rad }); if (!dep) { g.sph(rad * 1.3, { p: q.toArray(), ws: 7, hs: 5, c: tip, glow: .55 }); return; } const n = dep > 2 ? 3 : 2 + (R() < .4 ? 1 : 0), a0 = R() * TAU; for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU + R.s() * .35, sp = R.r(.55, .95); rec(q, new THREE.Vector3(dd.x + Math.cos(a) * sp, dd.y * .85, dd.z + Math.sin(a) * sp).normalize(), len * .72, rad * .66, dep - 1); } }; rec(new THREE.Vector3(px, y, pz), new THREE.Vector3(R.s() * .15, 1, R.s() * .15).normalize(), h * .36, h * .062, 4); cyl(px, pz, h * .062, y, y + h * .34); };
    grow(x - 52, z - 18, 30, ['#a83a5c', '#ff8f94'], '#fff0dc'); grow(x + 44, z + 38, 26, ['#c4693a', '#ffc07a'], '#fff6c8'); grow(x + 38, z - 48, 34, ['#5d3a9c', '#b98af0'], '#d8fff8'); grow(x - 28, z + 56, 24, ['#2a7f8f', '#7fe8d0'], '#fff6c8'); grow(x - 72, z + 40, 20, ['#a83a5c', '#ffa08a'], '#fff0dc'); grow(x + 80, z - 6, 24, ['#a8437a', '#ff9fc8'], '#d8fff8'); grow(x + 4, z - 86, 28, ['#c4693a', '#ffb45f'], '#fff6c8');
    // まんなかの大きなテーブル珊瑚(月のかけらの台)
    const cy = hAt(x, z); const table = (tx, tz, ty, r) => { const b = hAt(tx, tz) - .5; g.lathe([[r * .34, b], [r * .2, lerp(b, ty, .3)], [r * .22, lerp(b, ty, .65)], [r * .55, ty - .9], [r * .98, ty - .25], [r, ty + .02], [r * .9, ty + .1], [0, ty - .05]], 22, { p: [tx, 0, tz], c: '#2a8f88', c2: '#bff7d2', jit: .35, jf: .45, cf: (v) => .86 + .22 * Math.sin(Math.hypot(v.x, v.z) * 5) }); cyl(tx, tz, r * .24, b, ty - .8); cyl(tx, tz, r * .95, ty - .7, ty); };
    table(x, z, 7.6, 9); table(x - 15, z + 9, 4.2, 5.5); table(x + 14, z + 12, 3, 4.6); table(x + 3, z - 17, 5.6, 5); spots.coral = { x, y: 7.6, z }; g.done();
  }
  // ============ 船の墓場 ============
  {
    const { x, z } = REG.ship; spots.big = ship(scene, x, z, .5, 1.15, {}); ship(scene, x - 62, z + 34, 2.2, .75, { tilt: -.4, c: '#3f4d5e', c2: '#7f95a5', sail: '#f3d08a' }); ship(scene, x + 58, z + 42, -1.2, .85, { tilt: .35, wreck: 1, masts: [[.1, 11]], c: '#4b3a4e', c2: '#8d7390' }); ship(scene, x - 30, z - 62, 1.3, .62, { tilt: .3, c: '#5f3040', c2: '#b56a6a', sail: '#7fd8cf' }); ship(scene, x + 66, z - 44, .2, .7, { tilt: -.28, wreck: 1, masts: [[-.05, 8], [.5, 12]] }); ship(scene, x - 88, z - 26, 3.4, .5, { tilt: .5, sail: '#ffb0a0' });
    const g = area('ship'); const px = x + 14, pz = z + 17, py = hAt(px, pz); g.cyl(3, 5.4, 17.4 - py, 9, { p: [px, (17.4 + py) / 2, pz], c: '#584b72', c2: '#c0a8b4', jit: .7, jf: .35, hs: 6 }); g.cyl(3.3, 3.1, .5, 12, { p: [px, 17.4, pz], c: '#d8c4b8' }); cyl(px, pz, 3.6, py - 2, 17.6); spots.ship = { x: px, y: 17.6, z: pz };
    for (const [ax, az, s, r] of [[-20, 52, 1, .5], [40, -8, .8, 2], [-54, -20, .7, 1]]) { const qx = x + ax, qz = z + az; g.push([qx, hAt(qx, qz) - .8, qz], [.25, r, .3]); anchor(g, s); g.pop(); cyl(qx, qz, .8 * s, hAt(qx, qz) - 1, hAt(qx, qz) + 7 * s); }
    g.done();
  }
  // ============ 沈んだ都 ============
  {
    const { x, z } = REG.city, g = area('city', M.solid); let k = 0; const taken = [];
    const bells = [[-62, 34], [58, 52], [30, -72]]; for (const b of bells) taken.push([x + b[0], z + b[1], 9]); taken.push([x, z, 20], [x + 10, z + 100, 12]);
    for (let i = 0; i < 400 && k < 30; i++) { const a = R() * TAU, d = R.r(26, 118), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; const w = R.r(3.6, 7), fl = d < 60 ? R.i(2, 4) : R.i(1, 3); if (taken.some((t) => Math.hypot(px - t[0], pz - t[1]) < t[2] + w)) continue; const n = nAt(px, pz, new THREE.Vector3(), 3); if (n.y < .93) continue; taken.push([px, pz, w * .75 + 1]); const y = Math.min(hAt(px - w / 2, pz), hAt(px + w / 2, pz), hAt(px, pz - w / 2), hAt(px, pz + w / 2)) - .4; const rot = Math.round(a / TAU * 8) * TAU / 8 + .1; g.push([px, y, pz], [R.s() * .035, rot, R.s() * .035]); const H = tower(g, w, fl, { roof: R.pick([['#2f6f86', '#7fd0c4'], ['#8a3f5c', '#f09a94'], ['#4a4a92', '#a5a8f0']]) }); g.pop(); box(px, pz, w / 2, w / 2, rot, y - 1, y + 3.4); if (fl > 1) box(px, pz, w * .39, w * .39, rot, y + 3.4, y + H - .5); k++; }
    // 中央の社
    const cy = hAt(x, z) - .3; g.push([x, cy, z]); g.cyl(13, 14, 1, 8, { p: [0, .5, 0], c: '#8f84a3', c2: '#d8cad2' }); g.cyl(10.5, 11.5, .9, 8, { p: [0, 1.4, 0], c: '#a598b2', c2: '#e6d9dc' }); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU; g.cyl(.5, .62, 7, 10, { p: [Math.cos(a) * 8.6, 5.3, Math.sin(a) * 8.6], c: '#b9493f', c2: '#f0826a' }); } g.lathe([[13, 0], [11.4, .6], [7.4, 2.5], [3.4, 5], [.9, 7.6], [0, 8]], 8, { p: [0, 8.7, 0], r: [0, Math.PI / 8, 0], c: '#285f7a', c2: '#8fe6d6' }); g.lathe([[0, -.1], [13, 0]], 8, { p: [0, 8.7, 0], r: [0, Math.PI / 8, 0], c: '#3a3557' }); g.cyl(.1, .16, 3, 6, { p: [0, 17.6, 0], c: '#e6c46a' }); g.sph(.6, { p: [0, 19.2, 0], c: '#ffe39a', glow: 1 }); g.pop(); cyl(x, z, 12.6, cy - 2, cy + 1); cyl(x, z, 10.6, cy, cy + 1.85); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU; cyl(x + Math.cos(a) * 8.6, z + Math.sin(a) * 8.6, .62, cy, cy + 8.7); } cyl(x, z, 11.4, cy + 8.7, cy + 9.3); cyl(x, z, 6, cy + 9.3, cy + 12.4); spots.city = { x, y: cy + 1.85, z };
    // 参道の鳥居
    for (let i = 0; i < 6; i++) { const pz = z + 34 + i * 17, px = x + Math.sin(i * .5) * 5; g.push([px, hAt(px, pz) - .2, pz], [0, Math.sin(i * .5) * .2, 0]); torii(g, 1.05); g.pop(); for (const s of [-1, 1]) cyl(px + s * 2.95, pz, .5, hAt(px, pz) - 1, hAt(px, pz) + 6.5); }
    // 鐘楼
    for (const b of bells) { const px = x + b[0], pz = z + b[1], y = hAt(px, pz) - .3, top = 15.5; g.push([px, y, pz]); g.rbox(7, 1.2, 7, .2, { p: [0, .5, 0], c: '#8f84a3', c2: '#d8cad2' }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.cyl(.3, .42, top - y, 8, { p: [sx * 2.4, (top - y) / 2, sz * 2.4], r: [sz * .03, 0, -sx * .03], c: '#8f2f34', c2: '#e8705c' }); cyl(px + sx * 2.5, pz + sz * 2.5, .45, y, top); } for (const yy of [.4, .72]) for (const q of [0, 1]) for (const s of [-1, 1]) g.rbox(q ? .25 : 5, .25, q ? 5 : .25, .05, { p: [q ? s * 2.4 : 0, (top - y) * yy, q ? 0 : s * 2.4], c: '#b9493f' }); roof(g, 3.2, 3.4, top - y, {}); g.pop(); box(px, pz, 3.5, 3.5, 0, y - 1, y + 1.1); box(px, pz, 3.6, 3.6, 0, top, top + 1.2);
      const bg = new G(); bg.lathe([[1.45, 0], [1.5, .15], [1.2, .5], [1.05, 1.5], [.95, 2.1], [.55, 2.6], [0, 2.7]], 16, { c: '#7a5a2a', c2: '#e6b85a' }); bg.lathe([[0, .3], [1.4, .02]], 16, { c: '#30281f' }); bg.tor(.3, .09, { p: [0, 2.85, 0], c: '#e6b85a' }); bg.sph(.3, { p: [0, 0, 0], c: '#c99a45' }); const m = bg.mesh(mat({ glowAttr: true, glow: 1, rim: .5 })); m.position.set(px, 12, pz); scene.add(m); spots.bells.push({ m, x: px, y: 12.6, z: pz, lit: 0, sw: 0 }); }
    g.done();
  }
  // ============ 真珠の谷 ============
  {
    const { x: ax, z: az } = ALTAR, y = hAt(ax, az); const g = area('pearl', M.solid); g.push([ax, y - .3, az], [0, -Math.PI * .5 + 1.57, 0]); g.cyl(9, 10, .8, 14, { p: [0, .2, 0], c: '#7d74a8', c2: '#d9cfe8' }); 
    const shell = (flip) => { const q = new THREE.SphereGeometry(6.2, 40, 10, 0, TAU, 0, Math.PI / 2), a = q.attributes.position; for (let k = 0; k < a.count; k++) { const X = a.getX(k), Y = a.getY(k), Z = a.getZ(k), an = Math.atan2(X, Z), r = Math.hypot(X, Z); const rib = 1 + .09 * Math.sin(an * 11) * (r / 6.2); a.setXYZ(k, X * rib * 1.15, Y * .42 + Math.sin(an * 11) * .22 * (r / 6.2), Z * rib * .92 + .2); } q.computeVertexNormals(); return q; };
    const g2 = new G(); g2.push([ax, y + .5, az]); g2.add(shell(), { r: [Math.PI, 0, 0], p: [0, 2.6, 0], c: '#ffe0d0', c2: '#8a5fb0' }); g2.add(shell(), { p: [0, 5.2, 4.2], r: [.95, 0, 0], c: '#ffe0d0', c2: '#8a5fb0' }); g2.sph(4.3, { p: [0, 1.7, 0], s: [1.1, .28, .9], c: '#e86a9a', c2: '#ffc6d8', glow: .12, jit: .3 }); g2.pop(); const m = g2.mesh(M.two); scene.add(m); g.pop(); cyl(ax, az + 6.5, 2.4, y, y + 7); spots.pearl = { x: ax, y: y + 2.6, z: az };
    for (let i = 0; i < PEARL_PATH.length - 1; i++) { const p = PEARL_PATH[i], q = PEARL_PATH[i + 1]; for (const f of [.25, .75]) for (const s of [-1, 1]) { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), px = lerp(p[0], q[0], f) - dz / l * 13.5 * s, pz = lerp(p[1], q[1], f) + dx / l * 13.5 * s, yy = hAt(px, pz); g.cyl(.12, .16, 2.4, 6, { p: [px, yy + 1.1, pz], c: '#6d5f86' }); g.sph(.38, { p: [px, yy + 2.5, pz], c: '#e8d8ff', glow: 1.4, ws: 8, hs: 6 }); } }
    g.done();
  }
  // ============ 塩の柱 ============
  {
    const { x, z } = REG.salt, g = area('salt'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, px = x + Math.cos(a) * 46, pz = z + Math.sin(a) * 46, y = hAt(px, pz) - .5, h = 12 + (i * 7 % 5) * 2.6; for (let j = 0; j < 5; j++) { const b = j * 1.3, q = j ? 2.3 : 0, hh = h * (1 - j * .16); g.cyl(1.5 - j * .1, 1.8 - j * .1, hh, 6, { p: [px + Math.cos(b) * q, y + hh / 2, pz + Math.sin(b) * q], r: [0, j, 0], c: '#cda8dc', c2: '#ffffff', glow: (v, t) => t * .16 }); g.cone(1.5 - j * .1, 1.6, 6, { p: [px + Math.cos(b) * q, y + hh + .8, pz + Math.sin(b) * q], r: [0, j, 0], c: '#ffffff', glow: .25 }); } cyl(px, pz, 3.4, y, y + h * .7); }
    g.cyl(8, 9.5, .9, 6, { p: [x, hAt(x, z) + .2, z], c: '#d9c0ea', c2: '#ffffff' }); cyl(x, z, 8.4, hAt(x, z) - 1, hAt(x, z) + .65); spots.salt = { x, y: hAt(x, z) + .65, z }; g.done();
  }
  // ============ 風の環礁 ============
  {
    const { x, z } = REG.atoll, g = area('atoll'); for (const a of [.6, 2.4, 3.9, 5.5]) { const px = x + Math.cos(a) * 92, pz = z + Math.sin(a) * 92, y = hAt(px, pz); const w = 17, nx = -Math.sin(a), nz = Math.cos(a); g.tube(curve([[px + nx * w, y - 4, pz + nz * w], [px + nx * w * .9, y + 15, pz + nz * w * .9], [px, y + 25, pz], [px - nx * w * .9, y + 15, pz - nz * w * .9], [px - nx * w, y - 4, pz - nz * w]], 18), (t) => 3.6 - Math.sin(t * Math.PI) * 1.4, 9, { c: '#5a4d78', c2: '#bda6bc', jit: 1.1, jf: .22 }); }
    const iy = hAt(x, z); g.push([x, iy - .3, z]); g.cyl(.2, .3, 9, 8, { p: [0, 4.5, 0], c: '#7d5a48', c2: '#c39a74' }); g.pop(); g.done(); spots.atoll = { x, y: iy, z }; cyl(x, z, .4, iy, iy + 9);
    const f = area('flag', M.twoSway); f.add(sailGeo(5, 2.8, .5, 3), { p: [x + 2.6, iy + 7.4, z], c: '#ff7f63', c2: '#ffe0a0' }); f.done();
  }
  // ============ 底なしの淵と月置きの台 ============
  {
    const { x, z } = REG.abyss, y = hAt(x, z), g = area('abyss'); g.push([x, y - .3, z]); g.cyl(9, 10, 1.4, 12, { p: [0, .5, 0], c: '#2d3a6e', c2: '#6f86c0' }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.cyl(.45, .6, 8, 8, { p: [Math.cos(a) * 6.8, 5, Math.sin(a) * 6.8], c: '#35437c', c2: '#8fa8e0' }); g.sph(.5, { p: [Math.cos(a) * 6.8, 9.4, Math.sin(a) * 6.8], c: '#7ff0ff', glow: 1.8, ws: 10, hs: 8 }); } g.tor(6.8, .4, { p: [0, 9, 0], r: [Math.PI / 2, 0, 0], ts: 30, c: '#5f74b8' }); g.pop(); cyl(x, z, 9.2, y - 2, y + .9); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; cyl(x + Math.cos(a) * 6.8, z + Math.sin(a) * 6.8, .6, y, y + 9); } spots.abyss = { x, y: y + .9, z };
    for (let i = 0; i < 40; i++) { const t = i / 40, a = t * TAU * 1.9 + .8, d = 100 - t * 82, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, yy = hAt(px, pz); g.cyl(.2, .3, 2.6, 6, { p: [px, yy + 1, pz], c: '#35437c' }); g.sph(.36, { p: [px, yy + 2.5, pz], c: '#6fe8ff', glow: 1.6, ws: 8, hs: 6 }); } g.done();
    const p = PEDESTAL, py = hAt(p.x, p.z), q = area('pedestal'); q.push([p.x, py - .2, p.z]); q.cyl(7, 7.6, .8, 28, { p: [0, .2, 0], c: '#6f6590', c2: '#cbbccc' }); q.tor(5.4, .22, { p: [0, .62, 0], r: [Math.PI / 2, 0, 0], ts: 40, rs: 5, c: '#ffe6a0', glow: 1.4 }); q.tor(2.6, .2, { p: [.4, .62, 0], r: [Math.PI / 2, 0, .8], ts: 26, rs: 5, arc: 4.6, c: '#ffe6a0', glow: 1.6 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; q.rbox(1.5, 4.5 + (i % 3), 1, .25, { p: [Math.cos(a) * 9.6, 2, Math.sin(a) * 9.6], r: [R.s() * .07, -a + Math.PI / 2, R.s() * .09], c: '#594f7c', c2: '#b7a6bf' }); cyl(p.x + Math.cos(a) * 9.6, p.z + Math.sin(a) * 9.6, .8, py, py + 5); } q.pop(); q.done(); cyl(p.x, p.z, 7.2, py - 1, py + .4);
  }
  // ============ 海底電車 ============
  {
    const g = area('train'); const path = curve([[60, 0, 150], [-60, 0, 128], [-170, 0, 118], [-262, 0, 40], [-352, 0, -14]], 90); 
    for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], rot = Math.atan2(b.x - a.x, b.z - a.z), l = a.distanceTo(b); if ((i > 32 && i < 37) || (i > 66 && i < 70)) continue; const y = hAt(a.x, a.z), y2 = hAt(b.x, b.z); for (let k = 0; k < 3; k++) { const f = k / 3, px = lerp(a.x, b.x, f), pz = lerp(a.z, b.z, f); g.rbox(3.2, .22, .5, .06, { p: [px, hAt(px, pz) + .08, pz], r: [0, rot, 0], c: '#6d5048' }); } const nx = Math.cos(rot), nz = -Math.sin(rot); for (const s of [-1, 1]) g.tube([[a.x + nx * s, y + .3, a.z + nz * s], [b.x + nx * s, y2 + .3, b.z + nz * s]], .1, 4, { c: '#a8856f', c2: '#d8b8a0' }); }
    [[24, 0], [28.4, .02], [33, .16]].forEach(([i, tl], n) => { const a = path[Math.floor(i)], b = path[Math.floor(i) + 1], rot = Math.atan2(b.x - a.x, b.z - a.z), y = hAt(a.x, a.z) + .35; g.push([a.x, y, a.z], [0, rot, tl]); g.rbox(3.3, 3.3, 14.5, .5, { p: [0, 2.3, 0], c: '#d9604f', c2: '#fff0d8', cf: (v) => v.y > .15 ? col('#fdf0dc') : col('#e06a58') }); g.rbox(2.9, .5, 13.6, .2, { p: [0, 4.05, 0], c: '#5b7f8f' }); for (let k = -3; k <= 3; k++) for (const s of [-1, 1]) g.rbox(.12, 1.2, 1.45, .05, { p: [s * 1.64, 2.85, k * 1.9], c: '#ffe2a0', glow: k % 2 ? .9 : .5 }); for (const s of [-1, 1]) { g.rbox(2.3, 1.2, .12, .05, { p: [0, 2.9, s * 7.22], c: '#ffe2a0', glow: .5 }); g.sph(.25, { p: [0, 1.4, s * 7.3], c: '#fff6d0', glow: 1.6, ws: 8, hs: 6 }); for (const q of [-1, 1]) g.cyl(.5, .5, .3, 12, { p: [q * 1.1, .35, s * 4.6], r: [0, 0, Math.PI / 2], c: '#38344a' }); } g.pop(); box(a.x, a.z, 1.7, 7.3, rot, y - 1, y + 4.3); });
    // 海の駅
    { const a = path[20], b = path[21], rot = Math.atan2(b.x - a.x, b.z - a.z), nx = Math.cos(rot), nz = -Math.sin(rot), px = a.x + nx * 6, pz = a.z + nz * 6, y = hAt(px, pz); g.push([px, y - .2, pz], [0, rot, 0]); g.rbox(5, 1.4, 20, .15, { p: [0, .5, 0], c: '#8f84a3', c2: '#d8cad2' }); for (const q of [-6, 6]) g.cyl(.12, .16, 4, 6, { p: [.8, 3, q], c: '#5b7f8f' }); g.rbox(4.4, .3, 15, .12, { p: [.6, 5, 0], r: [0, 0, .1], c: '#2f7f92', c2: '#8fe0d2' }); g.rbox(.8, .5, 3.4, .1, { p: [1.2, 1.55, 0], c: '#c98f6a' }); g.rbox(.15, 1.1, 2.6, .05, { p: [2.2, 2.7, 0], c: '#fff6e6', glow: .3 }); g.pop(); box(px, pz, 2.5, 10, rot, y - 1, y + 1); spots.station = { x: px, y: y + 1, z: pz }; }
    g.done();
  }
  // ============ 点在するもの ============
  {
    const spotsA = [[180, 190, 'arch'], [-130, 460, 'arch'], [210, -130, 'arch'], [-190, -330, 'arch'], [-600, 210, 'arch'], [590, 230, 'arch'], [150, 610, 'arch'], [-560, -400, 'arch'], [130, 90, 'shell'], [-420, 160, 'shell'], [250, 520, 'shell'], [600, -330, 'shell'], [-150, -200, 'shell'], [-90, 240, 'anchor'], [330, 120, 'anchor'], [-250, -120, 'anchor'], [120, -640, 'anchor'], [-640, 60, 'torii'], [-560, 420, 'torii'], [640, 60, 'torii'], [40, 330, 'torii'], [-180, -640, 'torii'], [400, 590, 'pots'], [-330, 560, 'pots'], [100, -210, 'pots'], [650, -120, 'pots'], [-90, -330, 'pillars'], [430, 190, 'pillars'], [-400, 440, 'pillars'], [230, -640, 'pillars']];
    const by = {}; for (const [x, z, k] of spotsA) { const key = (x > 0 ? 'e' : 'w') + (z > 0 ? 's' : 'n'); const g = by[key] || (by[key] = area('misc' + key)); const y = hAt(x, z);
      if (k === 'arch') { const a = R() * TAU, w = R.r(10, 16), h = R.r(11, 19), c = Math.cos(a), s = Math.sin(a); const e0 = hAt(x + c * w, z + s * w), e1 = hAt(x - c * w, z - s * w); g.tube(curve([[x + c * w, e0 - 4, z + s * w], [x + c * w * .85, y + h * .6, z + s * w * .85], [x, y + h, z], [x - c * w * .8, y + h * .65, z - s * w * .8], [x - c * w, e1 - 4, z - s * w]], 18), (t) => 3.4 - Math.sin(t * Math.PI) * 1.3, 9, { c: '#54486f', c2: '#b7a0b4', jit: 1, jf: .25 }); cyl(x + c * w * .95, z + s * w * .95, 3, e0 - 3, y + h * .55); cyl(x - c * w * .95, z - s * w * .95, 3, e1 - 3, y + h * .55); cyl(x, z, 2.6, y + h - 2, y + h + 1.9); (spots.arch ||= []).push([x, y + h + 1.9, z]); }
      if (k === 'shell') { g.push([x, y - 1, z], [.5, R() * 6, .5]); bigShell(g, R.r(1, 1.7)); g.pop(); cyl(x, z, 4, y - 1, y + 5); }
      if (k === 'anchor') { g.push([x, y - 1, z], [.3, R() * 6, .25]); anchor(g, 1.5); g.pop(); cyl(x, z, 1.2, y - 1, y + 9); }
      if (k === 'torii') { const rot = R() * 6; g.push([x, y - .6, z], [0, rot, R.s() * .08]); torii(g, 1.9); g.pop(); for (const s of [-1, 1]) cyl(x + Math.cos(rot) * 5.3 * s, z - Math.sin(rot) * 5.3 * s, .8, y - 1, y + 12); }
      if (k === 'pots') for (let i = 0; i < 6; i++) { const px = x + R.s() * 13, pz = z + R.s() * 13, s = R.r(1.2, 2.8), yy = hAt(px, pz); g.lathe([[.3, 0], [.85, .3], [1.05, 1], [.85, 1.7], [.5, 1.95], [.55, 2.2], [.45, 2.2], [.4, 1.8]], 14, { p: [px, yy - .3, pz], s, r: [R.s() * .7, 0, R.s() * .7], c: '#8f4a3c', c2: '#dc9468' }); cyl(px, pz, s * .9, yy - 1, yy + s * 1.7); }
      if (k === 'pillars') for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, px = x + Math.cos(a) * 15, pz = z + Math.sin(a) * 15, h = R.r(2, 11), yy = hAt(px, pz); g.cyl(1, 1.15, h, 12, { p: [px, yy + h / 2 - .4, pz], c: '#8f84a3', c2: '#e4d6d8', cf: (v) => .88 + .16 * Math.sin(Math.atan2(v.z, v.x) * 12) }); g.rbox(2.8, .6, 2.8, .1, { p: [px, yy + .1, pz], c: '#a99db8' }); if (h > 7) g.rbox(2.7, .7, 2.7, .1, { p: [px, yy + h - .2, pz], c: '#e4d6d8' }); cyl(px, pz, 1.2, yy - 1, yy + h - .1); }
    }
    for (const k in by) by[k].done();
  }
}
