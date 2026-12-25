// 島の地形・建物・当たり判定・空と海
import * as T from 'three';
import { B, MAT, GLOW, LEAF, rnd, clamp, lerp, smooth } from './build.js';
import { whale } from './chars.js';
export const ISL = [
  { id: 'A', x: 0, z: 62, r: 37, h: 2.2, s: 1 }, { id: 'B', x: -68, z: 0, r: 37, h: 2.4, s: 2.3 },
  { id: 'C', x: 0, z: -66, r: 37, h: 1.7, s: 4.1 }, { id: 'D', x: 66, z: 0, r: 37, h: 2, s: 5.5 }];
const CELL = 2, N = 116, HALF = CELL * N / 2;
function raw(x, z) {
  let best = -6;
  for (const i of ISL) {
    const dx = x - i.x, dz = z - i.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
    const t = d / (i.r * (1 + .05 * Math.sin(a * 3 + i.s) + .03 * Math.sin(a * 7 + i.s * 2)));
    if (t > 1.6) continue;
    const e = 1 - smooth(i.id === 'C' ? .55 : .74, i.id === 'C' ? 1.2 : 1.1, t);
    let h = lerp(-6, i.h, e) + .16 * Math.sin(x * .33 + i.s) * Math.cos(z * .29) * e;
    if (i.id === 'D') h += 9.5 * (1 - smooth(8, 29, d));
    best = Math.max(best, h);
  }
  return best;
}
const H = new Float32Array((N + 1) * (N + 1));
for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) H[j * (N + 1) + i] = raw(i * CELL - HALF, j * CELL - HALF);
export function land(x, z) { // 見た目の三角形とぴったり同じ高さ
  const fx = (x + HALF) / CELL, fz = (z + HALF) / CELL, i = Math.floor(fx), j = Math.floor(fz);
  if (i < 0 || j < 0 || i >= N || j >= N) return -6;
  const u = fx - i, v = fz - j, a = H[j * (N + 1) + i], b = H[j * (N + 1) + i + 1], c = H[(j + 1) * (N + 1) + i], d = H[(j + 1) * (N + 1) + i + 1];
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
export const islandAt = (x, z) => { let k = 0, m = 1e9; ISL.forEach((i, n) => { const d = Math.hypot(x - i.x, z - i.z); if (d < m) { m = d; k = n; } }); return m < 34 ? k : -1; };

export const scene = new T.Scene(); scene.fog = new T.Fog('#cfeaf2', 60, 260);
export const col = []; // 円柱の当たり判定 {x,z,r,top,stand,on,cam}
export const decks = [];
export const spin = []; // 毎フレーム動くもの
const at = (m, x, z, dy = 0, ry = 0) => { m.position.set(x, land(x, z) + dy, z); m.rotation.y = ry; scene.add(m); return m; };
export function solid(x, z, r, h, o = {}) { const c = { x, z, r, top: land(x, z) + h, bot: land(x, z) - 1, on: true, stand: false, cam: h > 2.2 && r > .9, ...o }; col.push(c); return c; }

export const W = { // 物語に出てくる場所
  spawn: [1, 74], grandma: [4, 69], rooster: [-15, 66], fans: [[-12, 43], [3, 43], [3, 53]], mill: [17, 53], sheep: [12.4, 56.5],
  squirrel: [-53, 13], drum: [-68, -3], bear: null, logs: [[-88, 9], [-77, -21], [-49, -11]],
  crab: [-13, -54], light: [2, -86], shells: [[21, -72], [-21, -72], [-5, -45], [17, -53]], whaleDock: null,
  stones: [[59, -21], [85, -9], [66, 22]], top: [66, 0], sundial: [-7, 72]
};
export const bridges = {};
function edge(i, dx, dz) { let d = 12; while (land(i.x + dx * d, i.z + dz * d) > 1.05 && d < 40) d += .25; d -= 2; return [i.x + dx * d, i.z + dz * d]; }
function mkBridge(name, a, b, kind) {
  const A = ISL[a], C = ISL[b], L = Math.hypot(C.x - A.x, C.z - A.z), dx = (C.x - A.x) / L, dz = (C.z - A.z) / L, p = edge(A, dx, dz), q = edge(C, -dx, -dz);
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]), y0 = land(...p) + .1, y1 = land(...q) + .1, br = { name, a, b, p, q, dx, dz, len, on: false, prog: 0, kind }; bridges[name] = br;
  const arch = kind === 'star' ? 3 : 1.1, hw = kind === 'whale' ? 2 : 1.75;
  if (kind === 'whale') {
    const sa = len / 2 * 1.3, H_ = 4.8, yc = Math.min(y0, y1) - H_ * .64 + .1, sb = 5; br.whale = whale(sa, H_, sb); br.dock = [(p[0] + q[0]) / 2, yc, (p[1] + q[1]) / 2]; br.sa = sa; scene.add(br.whale);
    br.top = (u, v) => yc + H_ * Math.sqrt(Math.max(0, 1 - (u / sa) ** 2 - (v / sb) ** 2));
  } else {
    br.top = u => { const t = clamp(u / len + .5, 0, 1); return lerp(y0, y1, t) + arch * Math.sin(t * Math.PI); };
    const n = Math.round(len / .8), g = new B();
    if (kind === 'star') g.box(3.4, .16, .66, '#fff3b0', [0, -.08, 0]).star(.3, .1, '#ffd84f', [0, .02, 0], { r: [Math.PI / 2, 0, 0] });
    else g.box(3.6, .16, .7, '#c98f5a', [0, -.08, 0]).box(.14, .8, .14, '#8a5a3c', [-1.75, .35, 0]).box(.14, .8, .14, '#8a5a3c', [1.75, .35, 0]).box(.12, .1, .85, '#e6b67c', [-1.75, .75, 0]).box(.12, .1, .85, '#e6b67c', [1.75, .75, 0]);
    const im = new T.InstancedMesh(g.geo(), kind === 'star' ? GLOW : MAT, n), o = new T.Object3D(); br.n = n; br.mesh = im; im.castShadow = im.receiveShadow = kind !== 'star'; im.frustumCulled = false;
    for (let i = 0; i < n; i++) { const t = (i + .5) / n; o.position.set(lerp(p[0], q[0], t), br.top((t - .5) * len), lerp(p[1], q[1], t)); o.rotation.set(0, Math.atan2(dx, dz), 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.count = 0; scene.add(im);
  }
  br.hw = hw; decks.push(br); return br;
}
mkBridge('AB', 0, 1); mkBridge('BC', 1, 2); mkBridge('CD', 2, 3, 'whale'); mkBridge('DA', 3, 0, 'star');
export function setBridge(n, p) { const b = bridges[n]; b.prog = p; b.on = p >= 1; if (b.mesh) { b.mesh.count = Math.floor(b.n * p); b.mesh.visible = p > 0; } }
{ const b = bridges.BC; W.bear = [b.p[0] - b.dx * 2.2, b.p[1] - b.dz * 2.2]; const c = bridges.CD; W.whaleDock = [c.p[0] - c.dx * 3, c.p[1] - c.dz * 3]; }
// 体が乗れる高さ
export function ground(x, z, feet) {
  let g = land(x, z);
  for (const b of decks) if (b.on) {
    const rx = x - (b.p[0] + b.q[0]) / 2, rz = z - (b.p[1] + b.q[1]) / 2, u = rx * b.dx + rz * b.dz, v = rx * -b.dz + rz * b.dx;
    if (Math.abs(u) <= b.len / 2 + .6 && Math.abs(v) <= b.hw) { const t = b.top(u, v); if (t > g && t <= feet + .75) g = t; }
  }
  for (const c of col) if (c.on && c.stand && c.top > g && c.top <= feet + .35) { const d = Math.hypot(x - c.x, z - c.z); if (d < c.r + .15) g = c.top; }
  return g;
}
// ---- 地面の色 ----
const paths = [[[1, 76], [2, 66], [1, 57], [-12, 47], bridges.AB.p], [[1, 57], [13, 56]], [[1, 66], [-14, 67]], [bridges.AB.q, [-53, 12], [-68, 1], W.bear], [bridges.BC.q, [-13, -52], [0, -60], [2, -80]], [[0, -60], bridges.CD.p],
  [bridges.CD.q, [59, -22], [80, -14], [84, -2], [80, 14], [66, 21], [54, 12], [57, 2], [66, 0]], [[66, 21], bridges.DA.p], [bridges.DA.q, [16, 60], [3, 58]]];
export function pathD(x, z) { let m = 99; for (const p of paths) for (let i = 0; i + 1 < p.length; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; }
{
  const P = [], C = [], c = new T.Color(), pal = { A: ['#9bdc6b', '#8bd160'], B: ['#7cc264', '#6db45b'], C: ['#ffe6ae', '#fbdc9c'], D: ['#8fd3a4', '#80c79a'] };
  const tri = (a, b, d) => {
    const y = (a[1] + b[1] + d[1]) / 3; if (Math.max(a[1], b[1], d[1]) < -3.2) return; const x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3;
    let k = 0, m = 1e9; for (const i of ISL) { const q = Math.hypot(x - i.x, z - i.z); if (q < m) { m = q; k = i.id; } }
    c.set(pal[k][rnd() > .5 ? 1 : 0]); if (y < 1.05) c.set(rnd() > .5 ? '#ffe9b8' : '#fbe0a6'); if (y < 0) c.lerp(new T.Color('#7fd3d6'), .4);
    c.offsetHSL(0, 0, rnd(-.012, .012));
    P.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) C.push(c.r, c.g, c.b);
  };
  const p = (i, j) => [i * CELL - HALF, H[j * (N + 1) + i], j * CELL - HALF];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = p(i, j), b = p(i + 1, j), d = p(i, j + 1), e = p(i + 1, j + 1); tri(a, d, b); tri(b, d, e); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  // 道は1まいの絵にかいて、なめらかに重ねる
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const q = cv.getContext('2d'), k = 1024 / (HALF * 2); q.fillStyle = '#000'; q.fillRect(0, 0, 1024, 1024); q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#fff'; q.lineWidth = 3 * k; q.filter = 'none';
  for (const l of paths) { const u = l.map(a => [(a[0] + HALF) * k, (a[1] + HALF) * k]); q.beginPath(); q.moveTo(...u[0]); for (let i = 1; i < u.length - 1; i++) q.quadraticCurveTo(...u[i], (u[i][0] + u[i + 1][0]) / 2, (u[i][1] + u[i + 1][1]) / 2); q.lineTo(...u.at(-1)); q.stroke(); }
  const tx = new T.CanvasTexture(cv); tx.flipY = false; const gm = new T.MeshLambertMaterial({ vertexColors: true });
  gm.onBeforeCompile = s => { s.uniforms.pm = { value: tx }; s.vertexShader = 'varying vec3 gp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ngp=position;'); s.fragmentShader = 'uniform sampler2D pm;varying vec3 gp;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
   {vec2 q=gp.xz+vec2(sin(gp.z*1.7),sin(gp.x*1.9))*.16;float a=texture2D(pm,(q+${HALF.toFixed(1)})/${(HALF * 2).toFixed(1)}).r;float e=smoothstep(.45,.55,a);vec3 pc=gp.x>30.?vec3(.66,.6,.85):vec3(.9,.72,.42);diffuseColor.rgb=mix(diffuseColor.rgb,pc,e*smoothstep(.6,1.,gp.y));}`); };
  const m = new T.Mesh(g, gm); m.receiveShadow = true; scene.add(m);
}
// ---- 建物 ----
const st = new B(), glow = new B(); // 動かないものは1つにまとめる
const P3 = (x, z, y = 0) => [x, land(x, z) + y, z];
function house(x, z, r, wall, roof, kind, face) {
  const y = land(x, z); const w = (g, dx, dy, dz) => { const c = Math.cos(face), s = Math.sin(face); return [x + dx * c + dz * s, y + dy, z - dx * s + dz * c]; };
  st.cyl(r, r * 1.04, 3, wall, [x, y + 1.3, z], { n: 18 }).cyl(r * 1.1, r * 1.12, .35, '#e9d3b2', [x, y + .1, z], { n: 18 });
  if (kind === 'drum') { st.cyl(r * 1.12, r * 1.12, .35, roof, [x, y + 2.9, z], { n: 18 }).cyl(r * 1.02, r * 1.05, .2, '#fff8e8', [x, y + 3.12, z], { n: 18 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; st.cyl(.05, .05, 2.6, '#ffffff', [x + Math.cos(a) * r * 1.03, y + 1.5, z + Math.sin(a) * r * 1.03], { r: [.0, 0, i % 2 ? .28 : -.28], n: 5 }); } }
  else if (kind === 'bell') st.lathe([[r * 1.35, 0], [r * 1.2, .5], [r * .8, 1.2], [r * .62, 2.4], [r * .3, 3], [0, 3.1]], roof, [x, y + 2.6, z], { n: 20, to: '#fff1b8' }).sph(.35, '#ffd166', [x, y + 5.9, z]);
  else { st.cone(r * 1.35, 2.6, roof, [x, y + 4.05, z], { n: 18 }); st.lathe([[.12, 0], [.14, 1], [.25, 1.6], [.7, 2.1], [.74, 2.1]], '#ffc94d', w(0, r * .55, 4, 0), { r: [0, 0, -.35], n: 12 }); }
  st.box(1.15, 1.9, .3, '#8d5a44', w(0, 0, .95, r), { r: [0, face, 0] }).cyl(.58, .58, .3, '#8d5a44', w(0, 0, 1.9, r), { r: [Math.PI / 2, face, 0], n: 16 }).sph(.08, '#ffd166', w(0, .35, 1, r + .2));
  for (const s of [-1, 1]) { const a = face + s * .95, p = [x + Math.sin(a) * r * 1.0, y + 1.8, z + Math.cos(a) * r * 1.0]; st.cyl(.52, .52, .16, '#fff8e8', p, { r: [Math.PI / 2, 0, -a].map((v, i) => i === 1 ? 0 : v) && [Math.PI / 2, a, 0], n: 14 }); glow.cyl(.38, .38, .2, '#fff0a8', p, { r: [Math.PI / 2, a, 0], n: 14 }); }
  solid(x, z, r * 1.1, 6);
}
T.Euler.DEFAULT_ORDER; // 回転は XYZ
house(11, 76, 3.1, '#fff1d8', '#f2836b', 'bell', -2.4); house(-11, 79, 2.6, '#ffe3d6', '#5fa8d3', 'horn', 2.6); house(-22, 57, 2.5, '#fff6dc', '#e86f8d', 'drum', 1.7); house(23, 66, 2.6, '#e4f3ff', '#7c6bc4', 'horn', -1.8); house(-24, 74, 2.3, '#fdebc8', '#f7b538', 'drum', 2.2);
// ふんすい
{ const [x, z] = [-3, 60]; const y = land(x, z); st.cyl(2.2, 2.3, .8, '#d8dced', [x, y + .3, z], { n: 20 }).cyl(.35, .5, 2, '#eef0fa', [x, y + 1.2, z]).lathe([[0, 0], [.9, .35], [1, .5]], '#d8dced', [x, y + 1.9, z]); glow.cyl(1.9, 1.9, .1, '#8fe3f0', [x, y + .7, z], { n: 20 }); solid(x, z, 2.3, .85, { cam: false }); }
// 日時計(クリア後に時間をかえられる)
{ const [x, z] = W.sundial, y = land(x, z); st.cyl(.9, 1, .9, '#e6e2f2', [x, y + .4, z], { n: 16 }).cone(.12, .8, '#ffc94d', [x, y + 1.2, z], { r: [.5, 0, 0] }); solid(x, z, 1, .95, { cam: false }); }
// 風車
{ const [x, z] = W.mill, y = land(x, z); st.lathe([[2.7, 0], [2.5, 1], [1.9, 5.5], [1.8, 6.2]], '#fff6e6', [x, y - .2, z], { n: 18 }).cone(2.3, 2, '#e8604c', [x, y + 7, z], { n: 18 }).box(1.2, 2, .3, '#8d5a44', [x - 2.4, y + 1, z + .6], { r: [0, -1.4, 0] }); glow.cyl(.45, .45, .2, '#fff0a8', [x - 2.13, y + 3.4, z], { r: [0, 0, Math.PI / 2 + .1], n: 14 }); solid(x, z, 2.7, 8); }
export const mill = (() => { const g = new B().sph(.4, '#ffd166', [0, 0, 0]); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.box(.16, 4.6, .16, '#8d5a44', [Math.sin(a) * 2.3, Math.cos(a) * 2.3, 0], { r: [0, 0, -a] }).box(1.15, 3.2, .06, i % 2 ? '#fff' : '#ffd9c7', [Math.sin(a) * 2.9 + Math.cos(a) * .6, Math.cos(a) * 2.9 - Math.sin(a) * .6, 0], { r: [0, 0, -a] }); } const m = g.mesh(); const [x, z] = W.mill; m.position.set(x - 2.6, land(x, z) + 5.6, z); m.rotation.order = 'YXZ'; m.rotation.y = -Math.PI / 2; scene.add(m); return m; })();
export const S = { mill: 0 }; spin.push(dt => { mill.rotation.z += dt * S.mill * 1.4; });
// 風のリレーのかざぐるま
export const fans = W.fans.map(([x, z], i) => {
  const g = new T.Group(), c = ['#ff7b54', '#4fb8c4', '#f5b82e'][i]; at(g, x, z);
  g.add(new B().cyl(.7, .9, .5, '#d8dced', [0, .2, 0]).cyl(.12, .15, 2, '#8a5a3c', [0, 1.3, 0]).mesh());
  const top = new B().cap(.32, .7, c, [0, 0, 0], { r: [Math.PI / 2, 0, 0] }).box(.08, .7, .6, c, [0, .1, -.95]).cone(.28, .55, '#fff', [0, .62, .35], { r: [Math.PI / 2, 0, 0] }).cyl(.09, .09, .7, '#fff', [0, .62, -.2], { r: [Math.PI / 2, 0, 0] }).mesh(); top.position.y = 2.4; g.add(top);
  const bl = new B(); for (let k = 0; k < 5; k++) { const a = k * 1.2566; bl.sph(.42, k % 2 ? '#fff' : c, [Math.sin(a) * .55, Math.cos(a) * .55, 0], { s: [.55, 1.2, .14], r: [0, 0, -a] }); } const blade = bl.sph(.14, '#ffd166', [0, 0, .06]).mesh(); blade.position.z = .85; top.add(blade);
  const f = { g, top, blade, dir: 0, blow: 0 }; solid(x, z, .95, 3, { cam: false }); spin.push(dt => { blade.rotation.z += dt * (f.blow ? 9 : .4); let d = (f.dir * Math.PI / 2 - top.rotation.y) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; top.rotation.y += d * Math.min(1, dt * 9); }); return f;
});
// わら山
{ const [x, z] = W.rooster, y = land(x, z); st.cyl(1.5, 1.7, 1.1, '#ffd77a', [x, y + .5, z], { n: 14 }).tor(1.6, .07, '#c98f5a', [x, y + .6, z], { r: [Math.PI / 2, 0, 0], n: 20 }); solid(x, z, 1.6, 1.05, { stand: true, cam: false }); }
// 木箱(ジャンプのれんしゅう)
for (const [x, z, h, s] of [[14, 81, .9, 1.7], [15.6, 82.5, 1.7, 1.6], [-27, 66, .9, 1.7], [-88, -8, .9, 1.7]]) { const y = land(x, z); st.box(s, h, s, '#d89f63', [x, y + h / 2, z]).box(s + .08, .14, s + .08, '#a4704a', [x, y + h - .1, z]).box(s + .08, .14, s + .08, '#a4704a', [x, y + .12, z]); solid(x, z, s * .56, h, { stand: true, cam: false }); }
// ---- 森 ----
export const bigDrums = [[-3.6, -1.6, 1.5, '#ef5d5d'], [0, -3.4, 1.8, '#f7b538'], [3.6, -1.6, 1.3, '#4f8fe0']].map(([dx, dz, r, c]) => {
  const x = W.drum[0] + dx, z = W.drum[1] + dz, m = new B().cyl(r * .45, r * .62, 1, '#fff1dc', [0, .4, 0]).lathe([[0, 1.05], [r * .8, 1.05], [r, .9], [r * 1.02, .7], [r * .5, .55]], c, [0, .2, 0], { n: 22 }).cyl(r * .72, r * .72, .06, '#fff8ea', [0, 1.27, 0], { n: 22 }).tor(r * .74, .06, '#ffd166', [0, 1.27, 0], { r: [Math.PI / 2, 0, 0], n: 24 }).mesh(); at(m, x, z); solid(x, z, r, 1.28, { stand: true, cam: false }); m.userData.k = 0; spin.push(dt => { m.userData.k *= Math.exp(-dt * 7); m.scale.set(1 + m.userData.k * .15, 1 - m.userData.k * .3, 1 + m.userData.k * .15); }); return m;
});
{ const [x, z] = W.logs[0], y = land(x, z); st.cyl(1, 1, 3.4, '#a4704a', [x, y + .8, z - 1.6], { r: [0, 0, Math.PI / 2], n: 12 }).cyl(.8, .8, 3.45, '#f0cf9e', [x, y + .8, z - 1.6], { r: [0, 0, Math.PI / 2], n: 12 }); for (const d of [-1.1, 0, 1.1]) solid(x + d, z - 1.6, .9, 1.8, { cam: false }); }
{ const [x, z] = W.logs[1], y = land(x, z); st.ico(1.7, '#a9afc4', [x, y + .6, z - 1.8], { d: 1, s: [1.2, .9, .9] }); solid(x, z - 1.8, 1.7, 2, { cam: false }); }
{ const [x, z] = W.logs[2], y = land(x, z); for (const [a, b, r] of [[1.6, 0, 1], [1.2, 1.1, .8], [1.3, -1.1, .85]]) st.ico(r, '#58ab5c', [x + a, y + .5, z + b], { d: 1, to: '#8fd66f' }); solid(x + 1.6, z, 1.2, 1.6, { cam: false }); }
// ---- はまべ ----
export const beam = new T.Mesh(new T.ConeGeometry(3.4, 60, 20, 1, true), new T.MeshBasicMaterial({ color: '#fff3b8', transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false, fog: false }));
{ const [x, z] = W.light, y = land(x, z); st.cyl(3, 3.5, 1, '#c9c4d4', [x, y + .2, z], { n: 16 }); for (let i = 0; i < 5; i++) st.cyl(2.05 - i * .17, 2.2 - i * .17, 1.7, i % 2 ? '#fffaf0' : '#ef6f61', [x, y + 1.5 + i * 1.7, z], { n: 18 }); st.cyl(1.9, 1.5, .4, '#fffaf0', [x, y + 9.4, z], { n: 18 }).cone(1.6, 1.4, '#ef6f61', [x, y + 12, z], { n: 18 }).box(1.1, 1.9, .3, '#8d5a44', [x, y + 1.6, z + 2.15]); for (let i = 0; i < 6; i++) st.cyl(.06, .06, 1.8, '#fffaf0', [x + Math.cos(i * 1.047) * 1.2, y + 10.4, z + Math.sin(i * 1.047) * 1.2], { n: 5 }); solid(x, z, 3.2, 12); beam.geometry.translate(0, -30, 0); beam.geometry.rotateX(-Math.PI / 2); beam.position.set(x, y + 10.4, z); beam.visible = false; scene.add(beam); }
export const lamp = new B().sph(.65, '#fff6c4', [0, 0, 0]).mesh(GLOW, false); lamp.position.set(W.light[0], land(...W.light) + 10.4, W.light[1]); lamp.visible = false; scene.add(lamp);
for (const [x, z, h, r] of [[17.2, -69.5, .9, 1.3], [19, -70.6, 1.7, 1.2], [21, -72, 2.6, 1.5]]) { st.cyl(r * .92, r * 1.12, h + 1, '#b9a9b8', [x, land(x, z) + h / 2 - .5, z], { n: 9, flat: true, to: '#dccbd2' }); solid(x, z, r, h, { stand: true, cam: false }); }
function palm(x, z, s = 1) { const y = land(x, z); for (let i = 0; i < 5; i++) st.cyl(.2 - i * .015, .25 - i * .015, 1, i % 2 ? '#c0895a' : '#a9744a', [x + i * i * .05, y + .5 + i * .92, z], { r: [0, 0, -i * .07], n: 8 }); const L = []; for (let i = 0; i < 7; i++) { const a = i * .9; st.cone(.42, 2.6, '#4fae5e', [x + .9 + Math.cos(a) * 1.05, y + 4.85, z + Math.sin(a) * 1.05], { r: [0, -a, -Math.PI / 2 - .35], s: [1, 1, 1], n: 4, to: '#86d46f' }); } st.sph(.22, '#8a5a3c', [x + .7, y + 4.4, z + .25]).sph(.22, '#8a5a3c', [x + 1, y + 4.4, z - .2]); solid(x, z, .4, 5, { cam: false }); }
palm(...W.shells[1]); palm(-24, -62); palm(12, -47); palm(-10, -88); palm(24, -60); palm(-19, -84);
{ const [x, z] = W.shells[3], y = land(x, z); st.cyl(.16, .2, 1.5, '#a4704a', [x, y + .7, z]).cyl(.4, .4, .12, '#c98f5a', [x, y + 1.45, z]); solid(x, z, .4, 1.5, { cam: false }); }
for (const [x, z, a, c] of [[6, -52, .3, '#ff8a7a'], [-3, -72, -.4, '#6fb7e8']]) { const y = land(x, z); st.cyl(.05, .05, 2.8, '#fff', [x, y + 1.4, z], { n: 6 }).cone(1.7, .7, c, [x, y + 2.7, z], { n: 8, flat: true }).box(.9, .16, 2, '#fff8ea', [x + 1.1, y + .3, z], { r: [0, a, 0] }); solid(x, z, .25, 2.5, { cam: false }); }
// ---- 星のおか ----
export const stones = W.stones.map(([x, z], i) => { const c = ['#8be8c8', '#ff9d7a', '#7ec8ff'][i]; const y = land(x, z); st.cyl(1.1, 1.3, .4, '#b9b3da', [x, y + .1, z], { n: 9, flat: true }).cyl(.5, .75, 1.9, '#cfc9ea', [x, y + 1.2, z], { n: 7, flat: true }); solid(x, z, 1.15, 2.4, { cam: false }); const g = new B().star(.55, .22, c, [0, 0, 0]).mesh(GLOW, false); g.position.set(x, y + 2.8, z); const off = new B().star(.5, .2, '#7d78a0', [0, 0, 0]).mesh(); off.position.copy(g.position); scene.add(g, off); spin.push(dt => { g.rotation.y += dt; off.rotation.y += dt * .2; }); return { set on(v) { g.visible = v; off.visible = !v; } }; });
export const mist = new T.Mesh(new T.SphereGeometry(9.4, 28, 16), new T.MeshBasicMaterial({ color: '#d9d4ff', transparent: true, opacity: .5, depthWrite: false })); mist.position.set(66, land(66, 0) - .5, 0); scene.add(mist); export const mistCol = solid(66, 0, 9.4, 12, { cam: false });
{ const [x, z] = W.top, y = land(x, z); st.cyl(5.6, 5.9, .5, '#e9e4fa', [x, y - .1, z], { n: 26 }).tor(5.5, .12, '#ffd166', [x, y + .16, z], { r: [Math.PI / 2, 0, 0], n: 40 }); solid(x, z, 5.7, .17, { stand: true, cam: false }); for (const s of [-1, 1]) st.cyl(.25, .35, 6, '#fffaf0', [x + s * 3, y + 3, z - 5], { n: 10 }).sph(.4, '#ffd166', [x + s * 3, y + 6.2, z - 5]); st.tor(3, .22, '#fffaf0', [x, y + 6, z - 5], { arc: Math.PI, n: 24 }); for (const s of [-1, 1]) solid(x + s * 3, z - 5, .5, 6, { cam: false }); const bc = ['#ff9db0', '#ffe27a', '#8be8c8', '#8ecbff', '#d9b0ff']; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; glow.sph(.17, bc[i % 5], [x + Math.cos(a) * 3.3, y + 6 + Math.sin(a) * 3.3, z - 4.8], { n: 8, m: 6 }); } for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; glow.sph(.13, bc[i % 5], [x + Math.cos(a) * 5.75, y + .2, z + Math.sin(a) * 5.75], { n: 8, m: 6 }); } }
export const bell = new B().lathe([[1.25, 0], [1.1, .3], [.75, 1], [.62, 1.7], [.3, 2.1], [0, 2.15]], '#ffd166', [0, -2.1, 0], { n: 22, to: '#fff0b0' }).sph(.25, '#c98b2b', [0, -2.1, 0]).star(.3, .1, '#ff7b54', [0, -1.1, .85]).mesh(); bell.position.set(66, land(66, 0) + 8.6, -5); scene.add(bell);
// 街灯とランタン
export const lampPts = []; for (const [x, z] of [[5, 63], [-9, 63], [-6, 50], [9, 50], [-3, 76], [18, 60], [-57, 11], [-70, 9], [-75, 3], [-9, -58], [5, -62], [8, -78], [13, -50], [55, -18], [70, -21], [88, -4], [82, 12], [70, 25], [58, 18], [50, 8]]) { const y = land(x, z); st.cyl(.07, .1, 2.4, '#5d5478', [x, y + 1.2, z], { n: 7 }).tor(.3, .05, '#5d5478', [x + .3, y + 2.4, z], { arc: Math.PI, n: 10 }).cone(.26, .2, '#5d5478', [x + .6, y + 2.35, z], { n: 8 }); glow.sph(.2, '#fff0a8', [x + .6, y + 2.15, z], { n: 8, m: 6 }); solid(x, z, .2, 2.5, { cam: false }); lampPts.push([x + .6, y + 2.15, z]); }
// ---- 植物 ----
const keep = [[1, 74, 5], [4, 69, 3], [-15, 66, 4], ...W.fans.map(f => [...f, 3]), [17, 53, 6], [12.4, 56.5, 3], [-53, 13, 3], [-68, -3, 8], [...W.bear, 5], ...W.logs.map(l => [...l, 4]), [14, 81, 4], [-88, -8, 4], [66, 0, 13], ...W.stones.map(f => [...f, 3.5]), [-7, 72, 3], [-3, 60, 4], [-27, 66, 3]];
const free = (x, z, pd) => pathD(x, z) > pd && !keep.some(k => Math.hypot(x - k[0], z - k[1]) < k[2]) && !col.some(c => Math.hypot(x - c.x, z - c.z) < c.r + 1.5);
const tree = (c, c2, k) => { const b = new B(); if (k === 0) b.ico(1.5, c, [0, 3.1, 0], { d: 1, to: c2 }).ico(1.05, c, [.9, 2.5, .3], { d: 1, to: c2 }).ico(1, c, [-.8, 2.6, -.4], { d: 1, to: c2 }); else if (k === 1) for (let i = 0; i < 3; i++) b.cone(1.6 - i * .38, 1.7, c, [0, 2 + i * 1.05, 0], { n: 8, flat: true, to: c2 }); else b.lathe([[0, 0], [1, .3], [1.25, 1.2], [.8, 2.3], [0, 2.9]], c, [0, 1.5, 0], { n: 9, flat: true, to: c2 }); return b; };
const trunk = () => new B().cyl(.2, .32, 2.2, '#9a6a4b', [0, 1, 0], { n: 7 }).geo();
const spots = [];
function scatter(i, n, r0, r1, pd, gap) { let k = 0, t = 0; while (k < n && t++ < n * 30) { const a = rnd(0, 6.283), d = rnd(r0, r1), x = ISL[i].x + Math.cos(a) * d, z = ISL[i].z + Math.sin(a) * d; if (land(x, z) < 1.2 || !free(x, z, pd) || spots.some(s => Math.hypot(s[0] - x, s[1] - z) < gap)) continue; spots.push([x, z, i, rnd(.8, 1.35), rnd(0, 6)]); k++; } }
scatter(0, 16, 20, 33, 3, 4); scatter(1, 62, 9, 34, 2.8, 3.6); scatter(3, 16, 19, 33, 3, 4);
const D = new T.Object3D();
function inst(geo, mat, list, sh = true) { const m = new T.InstancedMesh(geo, mat, list.length); list.forEach(([x, z, , s, r], i) => { D.position.set(x, land(x, z) - .05, z); D.rotation.set(0, r, 0); D.scale.setScalar(s); D.updateMatrix(); m.setMatrixAt(i, D.matrix); }); m.castShadow = sh; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; }
inst(trunk(), MAT, spots); spots.forEach(s => solid(s[0], s[1], .5 * s[3], 3, { cam: false }));
const kinds = [['#5fbf5f', '#a5e07a', 0], ['#3f9a63', '#7fce78', 1], ['#e98a4c', '#ffd070', 0], ['#4fb39a', '#9fe6c0', 2], ['#b98be0', '#efc7ff', 2], ['#f08fb4', '#ffd0e0', 0]];
kinds.forEach((k, n) => { const l = spots.filter((s, i) => { const o = { 0: [0, 5, 0, 3], 1: [0, 1, 2, 3, 1], 3: [3, 4, 4] }[s[2]]; return o[i % o.length] === n; }); if (l.length) inst(tree(...k).geo(), LEAF, l); });
{ // 草と花
  const g = [], f = [[], [], []]; for (let i = 0; i < 1900; i++) { const s = ISL[Math.floor(rnd(0, 4)) % 4], a = rnd(0, 6.283), d = Math.sqrt(rnd()) * 35, x = s.x + Math.cos(a) * d, z = s.z + Math.sin(a) * d; if (land(x, z) < 1.1 || pathD(x, z) < 1.7 || col.some(c => c.r > 1 && Math.hypot(x - c.x, z - c.z) < c.r + .2) || (s.id === 'C' && rnd() > .1)) continue; (rnd() > .3 ? g : f[Math.floor(rnd(0, 3)) % 3]).push([x, z, 0, rnd(.7, 1.3), rnd(0, 6)]); }
  const gb = new B(); for (let i = 0; i < 4; i++) gb.cone(.07, .5, '#58b04f', [Math.cos(i * 1.6) * .12, .2, Math.sin(i * 1.6) * .12], { n: 3, r: [Math.sin(i * 1.6) * .35, 0, -Math.cos(i * 1.6) * .35], to: '#b8ec7c' }); inst(gb.geo(), MAT, g, false);
  ['#ff8fa8', '#fff6e0', '#ffcf4a'].forEach((c, i) => { const b = new B().cyl(.02, .02, .4, '#5cab52', [0, .2, 0], { n: 4 }).sph(.07, i === 2 ? '#ff9d3b' : '#ffd54f', [0, .44, 0], { n: 6, m: 5 }); for (let k = 0; k < 5; k++) b.sph(.09, c, [Math.cos(k * 1.257) * .12, .42, Math.sin(k * 1.257) * .12], { s: [1, .4, 1], n: 6, m: 4 }); inst(b.geo(), MAT, f[i], false); });
  const rk = []; for (let i = 0; i < 90; i++) { const s = ISL[i % 4], a = rnd(0, 6.283), d = rnd(31, 39), x = s.x + Math.cos(a) * d, z = s.z + Math.sin(a) * d; if (land(x, z) > -2 && land(x, z) < .6 && pathD(x, z) > 3.5) rk.push([x, z, 0, rnd(.5, 1.4), rnd(0, 6)]); } inst(new B().ico(.8, '#b7b3c8', [0, .1, 0], { s: [1.2, .8, 1], to: '#dddbe8' }).geo(), MAT, rk); rk.forEach(r => solid(r[0], r[1], .75 * r[3], 1, { cam: false }));
}
scene.add(st.mesh()); export const windows = glow.mesh(GLOW, false); scene.add(windows);
// ---- 空・海・光 ----
export const sun = new T.DirectionalLight('#fff', 2); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 130 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; scene.add(sun, sun.target);
export const hemi = new T.HemisphereLight('#fff', '#8a8', 1); scene.add(hemi);
const skyU = { top: { value: new T.Color() }, bot: { value: new T.Color() }, sd: { value: new T.Vector3() }, sc: { value: new T.Color() } };
export const sky = new T.Mesh(new T.SphereGeometry(400, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 top,bot,sd,sc;varying vec3 p;void main(){vec3 n=normalize(p);float d=max(dot(n,sd),0.);vec3 c=mix(bot,top,smoothstep(-.02,.6,n.y));c+=sc*(pow(d,8.)*.22+pow(d,60.)*.3)+vec3(1.)*smoothstep(.9975,.9985,d)*.9;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' })); sky.renderOrder = -1; scene.add(sky);
const sp = [], sN = 700; for (let i = 0; i < sN; i++) { const a = rnd(0, 6.283), y = rnd(.05, 1), k = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * k * 380, y * 380, Math.sin(a) * k * 380); }
export const starPts = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(sp, 3)), new T.PointsMaterial({ color: '#fff', size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); scene.add(starPts);
const cloudM = new T.MeshLambertMaterial({ color: '#fff', emissive: '#99a', emissiveIntensity: .4, fog: false }); const cg = new B(); for (const [x, y, r] of [[0, 0, 6], [6, -1, 4.5], [-6, -1, 4.6], [2.5, 2.6, 4.4], [-10, -2, 3], [10.5, -2, 3]]) cg.sph(r, '#fff', [x, y, 0], { s: [1, .75, .8], n: 12, m: 8 });
const clouds = new T.InstancedMesh(cg.geo(), cloudM, 14); clouds.frustumCulled = false; const cd = [...Array(14)].map(() => [rnd(0, 6.283), rnd(130, 240), rnd(42, 80), rnd(.7, 1.6)]); scene.add(clouds);
const wU = { t: { value: 0 }, deep: { value: new T.Color() }, sh: { value: new T.Color() }, fogC: { value: new T.Color() }, sd: skyU.sd, sc: skyU.sc };
{ const g = new T.PlaneGeometry(620, 620, 200, 200).rotateX(-Math.PI / 2), p = g.attributes.position, d = new Float32Array(p.count); for (let i = 0; i < p.count; i++) d[i] = land(p.getX(i), p.getZ(i)); g.setAttribute('d', new T.BufferAttribute(d, 1));
  const w = new T.Mesh(g, new T.ShaderMaterial({ uniforms: wU, transparent: true, vertexShader: 'attribute float d;uniform float t;varying float vd;varying vec3 w;void main(){vd=d;vec3 p=position;p.y+=sin(p.x*.25+t)*.09+sin(p.z*.31+t*1.3)*.09-.08;w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: `uniform vec3 deep,sh,fogC,sd,sc;uniform float t;varying float vd;varying vec3 w;
   void main(){float k=smoothstep(-5.6,-.2,vd);vec3 c=mix(deep,sh,k);float wob=sin(w.x*.7+t)*.25+sin(w.z*.8-t*.8)*.25;float f=smoothstep(.82,.95,sin((vd+wob*.35)*3.2+t*1.1))*smoothstep(-2.6,-.4,vd);c=mix(c,vec3(1.),f*.55+smoothstep(-.35,.0,vd+wob*.1)*.5);
   vec2 q=w.xz*.55;float g=sin(q.x*1.7+t*.9+sin(q.y*1.3))*sin(q.y*1.9-t*.7+sin(q.x*.9));c+=smoothstep(.86,.95,g)*mix(.05,.2,sc.r);
   vec3 v=normalize(cameraPosition-w);vec3 r=reflect(-v,normalize(vec3(sin(w.x*.8+t)*.07,1.,sin(w.z*.9+t)*.07)));c+=sc*pow(max(dot(r,sd),0.),40.)*.7;
   float dist=length(cameraPosition-w);c=mix(c,fogC,smoothstep(70.,280.,dist));gl_FragColor=vec4(c,mix(.93,.72,k));\n#include <colorspace_fragment>\n}` })); scene.add(w); }
const PAL = { // 時間帯ごとの色
  morning: ['#6fbfe8', '#ffeccf', '#fff0d0', 2.3, [.55, .6, .55], '#dff1ff', '#b9c99a', 1.5, '#2f9fc4', '#8fe8dc', 0], noon: ['#4aa8ec', '#d9f3ff', '#fffaf0', 2.7, [.3, .9, .35], '#e4f4ff', '#a9c98a', 1.55, '#2290cc', '#86ecdc', 0],
  gold: ['#7fb8dc', '#ffe3a6', '#ffe0a0', 2.7, [-.6, .55, .4], '#fff0d0', '#b5b07a', 1.45, '#3a9dba', '#a0e6cb', 0], sunset: ['#7a74c9', '#ffae7d', '#ffb27a', 2.5, [-.75, .32, -.5], '#ffd3c4', '#a88a9a', 1.45, '#5a6fc0', '#ffc2a8', .12],
  dusk: ['#33407f', '#d98fa8', '#d9b4e8', 1.5, [-.6, .5, -.3], '#b9b4ee', '#6d6a94', 1.6, '#35508f', '#8fa6d8', .6], night: ['#141b4d', '#4a5aa8', '#b9c8ff', 1.4, [.35, .75, .4], '#98a4ee', '#525a8e', 1.7, '#1c2f72', '#5b82cc', 1],
  dawn: ['#6aa0e0', '#ffd0c0', '#ffe2c4', 2.4, [.7, .45, .3], '#ffe9ea', '#b7bfa0', 1.5, '#3f97c8', '#a5e8e0', .1]
}; const C = a => new T.Color(a);
const cook = p => ({ c: [C(p[0]), C(p[1]), C(p[2]), C(p[5]), C(p[6]), C(p[8]), C(p[9])], n: [p[3], p[7], p[10]], d: new T.Vector3(...p[4]).normalize() });
const now = cook(PAL.morning); let goal = cook(PAL.morning); export let timeName = 'morning';
export function setTime(n, instant) { timeName = n; goal = cook(PAL[n]); if (instant) { goal.c.forEach((c, i) => now.c[i].copy(c)); now.n = [...goal.n]; now.d.copy(goal.d); } }
let t = 0;
export function updateWorld(dt, px, pz, cam) {
  t += dt; const k = 1 - Math.exp(-dt * .8); now.c.forEach((c, i) => c.lerp(goal.c[i], k)); now.n = now.n.map((v, i) => lerp(v, goal.n[i], k)); now.d.lerp(goal.d, k).normalize();
  skyU.top.value.copy(now.c[0]); skyU.bot.value.copy(now.c[1]); skyU.sc.value.copy(now.c[2]).multiplyScalar(now.n[2] > .5 ? .5 : 1); skyU.sd.value.copy(now.d); scene.fog.color.copy(now.c[1]); wU.fogC.value.copy(now.c[1]);
  sun.color.copy(now.c[2]); sun.intensity = now.n[0]; hemi.color.copy(now.c[3]); hemi.groundColor.copy(now.c[4]); hemi.intensity = now.n[1] * 1.35; wU.deep.value.copy(now.c[5]); wU.sh.value.copy(now.c[6]); wU.t.value = t; starPts.material.opacity = now.n[2] * (.85 + Math.sin(t * 2) * .1); starPts.rotation.y = t * .004;
  cloudM.color.copy(now.c[1]).lerp(new T.Color('#fff'), .5 * (1 - now.n[2])); cloudM.emissive.copy(now.c[0]).lerp(now.c[1], .7);
  const s = 52 / 1536, y = land(px, pz); sun.target.position.set(Math.round(px / s) * s, Math.max(0, y), Math.round(pz / s) * s); sun.position.copy(sun.target.position).addScaledVector(now.d, 65);
  sky.position.copy(cam.position); starPts.position.copy(cam.position);
  cd.forEach(([a, r, h, z], i) => { const b = a + t * .004; D.position.set(Math.cos(b) * r, h, Math.sin(b) * r); D.rotation.set(0, -b + Math.PI / 2, 0); D.scale.setScalar(z); D.updateMatrix(); clouds.setMatrixAt(i, D.matrix); }); clouds.instanceMatrix.needsUpdate = true;
  for (const f of spin) f(dt); beam.rotation.set(-.09, beam.visible ? beam.rotation.y + dt * .22 : 0, 0, 'YXZ'); mist.scale.setScalar(1 + Math.sin(t * .9) * .012);
}
export const night = () => now.n[2];
