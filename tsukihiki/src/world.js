// 地形・海面・「海の記憶」マップ
import * as THREE from 'three';
import { clamp, lerp, ss, noise2, fbm2, rng, hash2 } from './util.js';

export const SIZE = 1600, HALF = 800, EDGE = 752;
export const N = 513, CELL = SIZE / (N - 1);
export const BASE_SEA = -6;

// ------- 地名と位置 -------
export const REG = {
  home:  { x: 0,    z: 560,  r: 120, name: '灯台の丘',     sub: 'さいごの灯がのこる場所' },
  coral: { x: -285, z: 330,  r: 135, name: '珊瑚の森',     sub: '枯れた枝が 空をさがす' },
  ship:  { x: 330,  z: 335,  r: 140, name: '船の墓場',     sub: '帆は 風をおぼえている' },
  city:  { x: -490, z: -90,  r: 150, name: '沈んだ都',     sub: '鐘は 水の中で鳴る' },
  pearl: { x: 490,  z: -70,  r: 150, name: '真珠の谷',     sub: '貝はずっと 口をあけて待つ' },
  salt:  { x: -340, z: -510, r: 130, name: '塩の柱',       sub: 'カワキたちのすみか' },
  atoll: { x: 390,  z: -500, r: 150, name: '風の環礁',     sub: '波のりたちの夢のあと' },
  abyss: { x: 0,    z: -510, r: 125, name: '底なしの淵',   sub: '月をどければ 底が見える' },
  whale: { x: 0,    z: 0,    r: 170, name: 'くじらの寝床', sub: '骨は 海の夢をみている' },
};
export const PEDESTAL = { x: 196, z: -330, h: 23 };
export const ALTAR = { x: 560, z: -175, h: 11 };

// 散らばる台地
export const MESAS = [];
{
  const R = rng(4242); let guard = 0;
  while (MESAS.length < 30 && guard++ < 4000) {
    const a = R() * 6.283, d = 130 + R() * 570, x = Math.cos(a) * d, z = Math.sin(a) * d, r = R.r(12, 34);
    let ok = Math.hypot(x - PEDESTAL.x, z - PEDESTAL.z) > 90;
    for (const k in REG) { const g = REG[k]; if (Math.hypot(x - g.x, z - g.z) < g.r * .95 + r) ok = false; }
    for (const m of MESAS) if (Math.hypot(x - m.x, z - m.z) < r + m.r + 34) ok = false;
    // 灯台からくじらへの見晴らしは空けておく
    if (Math.abs(x) < 70 && z > 100) ok = false;
    for (const [px, pz] of [[60, 150], [0, 138], [-60, 128], [-115, 123], [-170, 118], [-216, 79], [-262, 40], [-307, 13], [-352, -14]]) if (Math.hypot(x - px, z - pz) < r * 1.4 + 26) ok = false;
    if (ok) MESAS.push({ x, z, r, h: [7, 11, 15, 20, 26, 33][MESAS.length % 6] + R.r(-1, 1) });
  }
}

function rawH(x, z) {
  const r = Math.hypot(x, z);
  let h = fbm2(x * .0042 + 3, z * .0042 - 5, 4) * 17 - .5;
  h += noise2(x * .02, z * .02) * 1.6;
  // 砂紋の大うねり
  const du = Math.sin(x * .045 + z * .02 + noise2(x * .01, z * .01) * 5);
  h += du * .9;
  const m = (g, a, b) => 1 - ss(a, b, Math.hypot(x - g.x, z - g.z) + noise2(x * .03, z * .03) * 9);

  // くじらの寝床:広い砂の円盤
  h = lerp(h, .6 + noise2(x * .03, z * .03) * .6, m(REG.whale, 130, 215));
  // 珊瑚の森
  h = lerp(h, -1.6 + noise2(x * .025, z * .025) * 2.2, m(REG.coral, 80, 165));
  // 船の墓場:砂丘
  h = lerp(h, 1 + Math.abs(noise2(x * .014 + 9, z * .02)) * 9 - 2, m(REG.ship, 90, 170));
  // 沈んだ都:段々の台地
  {
    const g = REG.city, d = Math.hypot(x - g.x, z - g.z), k = m(g, 120, 185);
    let t = clamp((125 - d) / 95); const st = 3, f = t * st, fl = Math.floor(f);
    t = (fl + ss(.62, 1, f - fl)) / st;
    h = lerp(h, 1 + t * 11 + noise2(x * .05, z * .05) * .3, k);
  }
  // 塩の原
  h = lerp(h, 3 + noise2(x * .02, z * .02) * .5, m(REG.salt, 100, 165));
  // 風の環礁
  {
    const g = REG.atoll, dx = x - g.x, dz = z - g.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
    h = lerp(h, -1, m(g, 130, 200));
    let gap = 0; for (const ga of [.6, 2.4, 3.9, 5.5]) { let q = Math.abs(((a - ga + 9.4248) % 6.2832) - 3.1416); gap = Math.max(gap, 1 - ss(.16, .3, q)); }
    const ring = Math.exp(-Math.pow((d - 92) / 15, 4));
    h += ring * (21 + noise2(x * .05, z * .05) * 7) * (1 - gap);
    h -= 13 * (1 - ss(40, 78, d));
    h += 17 * (1 - ss(8, 20, d));
  }
  // 真珠の谷:くぼんだ道と岩壁
  {
    const g = REG.pearl, k = m(g, 125, 190);
    if (k > 0) {
      // 折れ線の水路
      const pts = PEARL_PATH; let best = 1e9, bt = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], vx = b[0] - a[0], vz = b[1] - a[1];
        const t = clamp(((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz));
        const d = Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t);
        if (d < best) { best = d; bt = (i + t) / (pts.length - 1); }
      }
      const floor = -2 + bt * 12.5;
      const wall = floor + 24 * ss(15, 31, best + noise2(x * .06, z * .06) * 5) + noise2(x * .04, z * .04) * 3 * ss(18, 40, best);
      h = lerp(h, wall, k);
    }
  }
  // 底なしの淵
  {
    const g = REG.abyss, d = Math.hypot(x - g.x, z - g.z) + noise2(x * .04, z * .04) * 5;
    h = lerp(h, 2, 1 - ss(110, 175, d));
    if (d < 108) { let t = clamp((108 - d) / 90); const st = 5, f = t * st, fl = Math.floor(f); const t2 = (fl + ss(.45, 1, f - fl)) / st; h = 2 - lerp(t, t2, .7) * 48; }
  }
  // 月置きの台
  { const d = Math.hypot(x - PEDESTAL.x, z - PEDESTAL.z) + noise2(x * .07, z * .07) * 4; h = lerp(h, PEDESTAL.h, 1 - ss(17, 38, d)); }
  // 台地
  for (const q of MESAS) {
    const dx = x - q.x, dz = z - q.z; if (Math.abs(dx) > q.r * 2 + 12 || Math.abs(dz) > q.r * 2 + 12) continue;
    const d = Math.hypot(dx, dz) + noise2(x * .06 + q.r, z * .06) * q.r * .45;
    const k = 1 - ss(q.r * .72, q.r * 1.18 + 3, d);
    h = lerp(h, q.h + noise2(x * .09, z * .09) * 1.2, k);
  }
  // 灯台の丘
  {
    const g = REG.home, dx = x - g.x, dz = z - g.z, d = Math.hypot(dx, dz * (dz < 0 ? .78 : 1.15)) + noise2(x * .025, z * .025) * 12;
    const k = 1 - ss(20, 128, d);
    h = lerp(h, 31, k * k * (3 - 2 * k) * .35 + k * .65);
  }
  // 世界のふち
  h = lerp(h, -46, ss(EDGE - 22, HALF - 4, r + noise2(x * .012, z * .012) * 22));
  return h;
}
export const PEARL_PATH = [[395, 40], [440, 10], [500, 22], [545, -20], [525, -75], [560, -120], [560, -175]];

export const heights = new Float32Array(N * N);
export const terrain = { minMax: [] };
export function buildHeights() {
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) heights[j * N + i] = rawH(i * CELL - HALF, j * CELL - HALF);
}
export function hAt(x, z) {
  let fx = (x + HALF) / CELL, fz = (z + HALF) / CELL;
  if (fx < 0 || fz < 0 || fx >= N - 1 || fz >= N - 1) return -46;
  const i = fx | 0, j = fz | 0; fx -= i; fz -= j; const k = j * N + i;
  const a = heights[k], b = heights[k + 1], c = heights[k + N], d = heights[k + N + 1];
  // メッシュと同じ対角線で補間
  return fx + fz <= 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
}
export function nAt(x, z, out, e = 1.6) {
  const a = hAt(x - e, z) - hAt(x + e, z), b = hAt(x, z - e) - hAt(x, z + e);
  return out.set(a, 2 * e, b).normalize();
}

// ------- 潮 -------
export const tide = { x: 0, z: 0, amp: 15, rad: 62, base: BASE_SEA, t: 0 };
export const prof = (d) => { d *= d; return 1 / (1 + d * d); };
export function bulge(x, z) { const dx = x - tide.x, dz = z - tide.z; return tide.amp * prof(Math.sqrt(dx * dx + dz * dz) / tide.rad); }
export function waves(x, z, t) {
  return .34 * Math.sin(.09 * x + .04 * z + 1.1 * t) + .22 * Math.sin(-.05 * x + .13 * z + 1.5 * t) + .13 * Math.sin(.21 * x - .17 * z + 2.1 * t);
}
export function waterAt(x, z) { return tide.base + bulge(x, z) + waves(x, z, tide.t); }
export function waterFlat(x, z) { return tide.base + bulge(x, z); }
export function waterGrad(x, z, out) {
  const e = 1.2; out.x = (waterAt(x + e, z) - waterAt(x - e, z)) / (2 * e); out.y = (waterAt(x, z + e) - waterAt(x, z - e)) / (2 * e); return out;
}

// ------- 海の記憶(どこに水が触れたか) -------
export const LN = 256, LC = SIZE / LN;
export const lifeData = new Uint8Array(LN * LN * 4); // R=記憶 G=ぬれ
export const life = { pct: 0, count: 0, total: 1, tex: null, acc: 0, row: 0, lh: null, all: 0 };
export function initLife() {
  life.lh = new Float32Array(LN * LN); let tot = 0;
  for (let j = 0; j < LN; j++) for (let i = 0; i < LN; i++) {
    const x = (i + .5) * LC - HALF, z = (j + .5) * LC - HALF, h = hAt(x, z); life.lh[j * LN + i] = h;
    if (Math.hypot(x, z) < EDGE - 20 && h < 34) { tot++; lifeData[(j * LN + i) * 4 + 2] = 1; }
  }
  life.total = tot;
  life.tex = new THREE.DataTexture(lifeData, LN, LN, THREE.RGBAFormat, THREE.UnsignedByteType);
  life.tex.magFilter = life.tex.minFilter = THREE.LinearFilter; life.tex.needsUpdate = true;
}
export function lifeAt(x, z) { const i = clamp(((x + HALF) / LC) | 0, 0, LN - 1), j = clamp(((z + HALF) / LC) | 0, 0, LN - 1); return lifeData[(j * LN + i) * 4] / 255; }
export function paint(dt) {
  life.acc += dt; if (life.acc < .1) return 0; const D = life.acc; life.acc = 0; let gained = 0;
  // 乾き(少しずつ)
  const rows = 32; for (let q = 0; q < rows; q++) { const j = (life.row + q) % LN; for (let i = 0; i < LN; i++) { const k = (j * LN + i) * 4 + 1; if (lifeData[k]) lifeData[k] = Math.max(0, lifeData[k] - 9); } } life.row = (life.row + rows) % LN;
  const R = tide.rad * 1.9, i0 = clamp(((tide.x - R + HALF) / LC) | 0, 0, LN - 1), i1 = clamp(((tide.x + R + HALF) / LC) | 0, 0, LN - 1), j0 = clamp(((tide.z - R + HALF) / LC) | 0, 0, LN - 1), j1 = clamp(((tide.z + R + HALF) / LC) | 0, 0, LN - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const x = (i + .5) * LC - HALF, z = (j + .5) * LC - HALF, k = j * LN + i;
    if (waterFlat(x, z) > life.lh[k] + .15) {
      const o = k * 4; lifeData[o + 1] = 255;
      const v = lifeData[o]; if (v < 255) { const nv = Math.min(255, v + 330 * D); if (v < 128 && nv >= 128 && lifeData[o + 2]) { life.count++; gained++; } lifeData[o] = nv; }
    }
  }
  life.pct = life.count / life.total; life.tex.needsUpdate = true; return gained;
}
export function recountLife() { let c = 0; for (let k = 0; k < LN * LN; k++) if (lifeData[k * 4 + 2] && lifeData[k * 4] >= 128) c++; life.count = c; life.pct = c / life.total; life.tex.needsUpdate = true; }

// ------- 当たり判定 -------
export const solids = []; const grid = new Map(); const GC = 24;
const gkey = (i, j) => i * 4096 + j;
export function addSolid(s) {
  // {t:'c',x,z,r,y0,y1} か {t:'b',x,z,hx,hz,rot,y0,y1}
  const R = s.t === 'c' ? s.r : Math.hypot(s.hx, s.hz); s.R = R; if (s.t === 'b') { s.c = Math.cos(s.rot || 0); s.s = Math.sin(s.rot || 0); }
  solids.push(s); if (s.dyn) return s;
  for (let i = Math.floor((s.x - R) / GC); i <= Math.floor((s.x + R) / GC); i++) for (let j = Math.floor((s.z - R) / GC); j <= Math.floor((s.z + R) / GC); j++) { const k = gkey(i + 2048, j + 2048); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(s); }
  return s;
}
export const dynSolids = [];
const empty = [];
export function near(x, z) { return grid.get(gkey(Math.floor(x / GC) + 2048, Math.floor(z / GC) + 2048)) || empty; }

export function terrainColorAlive(x, z, h, ny, c) {
  // 生きている海底の色
  const n = noise2(x * .013, z * .013), n2 = noise2(x * .05 + 9, z * .05);
  c.set('#8ad0a0'); const t = terrainColorAlive.t || (terrainColorAlive.t = new THREE.Color());
  c.lerp(t.set('#27a596'), ss(-.15, .3, n + n2 * .35) * .9); c.lerp(t.set('#e39ac0'), ss(.12, .34, noise2(x * .021 - 40, z * .021 + 13)) * .8); c.lerp(t.set('#f2dc9a'), ss(.16, .36, noise2(x * .017 + 80, z * .017 - 33)) * .75);
  c.lerp(t.set('#2a6f8f'), ss(-1, -10, h) * .7);
  const inb = (g, a, b) => 1 - ss(a, b, Math.hypot(x - g.x, z - g.z) + n2 * 22);
  c.lerp(t.set('#e58a98'), inb(REG.coral, 60, 175) * (.55 + n2 * .5));
  c.lerp(t.set('#c9a36a'), inb(REG.ship, 80, 170) * .65);
  c.lerp(t.set('#7fb7ad'), inb(REG.city, 110, 175) * .7);
  c.lerp(t.set('#8f8fd8'), inb(REG.pearl, 120, 180) * .6);
  c.lerp(t.set('#f4eefa'), inb(REG.salt, 105, 165) * .92);
  c.lerp(t.set('#54c7a4'), inb(REG.atoll, 120, 185) * .7);
  c.lerp(t.set('#27507f'), inb(REG.abyss, 80, 125) * .85);
  c.lerp(t.set('#7fd6c4'), inb(REG.whale, 110, 190) * .75);
  // 高いところは草
  const gr = ss(6, 15, h) * ss(.72, .9, ny); c.lerp(t.set(n2 > 0 ? '#86b85a' : '#6aa85f'), gr * .85 * (1 - inb(REG.salt, 105, 165)));
  // 岩肌
  const rk = 1 - ss(.62, .84, ny); c.lerp(t.set(n2 > 0 ? '#7a6488' : '#66587e'), rk * .92);
  c.multiplyScalar(.92 + hash2(x, z) * .1);
  return c;
}
