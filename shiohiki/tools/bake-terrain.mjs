import fs from 'fs'; import zlib from 'zlib';
import { WORLD, HALF, SEA, SITES, CITY, POOLS, PEAKS, ROADS } from '../src/layout.js';
import { rng, perlin2, fbm2, ridge2, clamp, lerp, sstep } from '../src/noise.js';
import { writePNG } from './png.mjs';
const N = 2048, C = WORLD / N, H = new Float32Array(N * N);
fs.mkdirSync('baked/preview', { recursive: true });
const log = (() => { const t = Date.now(); return m => console.log(((Date.now() - t) / 1000).toFixed(1) + 's', m); })();
const prof = [[0, 24], [250, 30], [480, 58], [720, 92], [930, 146], [1130, 206], [1330, 228], [1540, 172], [1740, 40], [1930, -70], [2200, -120], [3200, -160]];
const ring = r => { let i = 0; while (r > prof[i + 1][0]) i++; const [a, b] = [prof[i], prof[i + 1]], t = (r - a[0]) / (b[0] - a[0]); const p = prof[Math.max(0, i - 1)][1], n = prof[Math.min(prof.length - 1, i + 2)][1]; return a[1] + .5 * t * (b[1] - p + t * (2 * p - 5 * a[1] + 4 * b[1] - n + t * (3 * (a[1] - b[1]) + n - p))); };
const smax = (a, b, k) => { const h = clamp(.5 + .5 * (a - b) / k); return b + (a - b) * h + k * h * (1 - h); };
const shelf = [-160, -60, 18, 76, 139, 199, 259, 314, 372, 440, 520, 640];
function terrace(h, amt) { let i = 0; while (i < shelf.length - 2 && h > shelf[i + 1]) i++; const a = shelf[i], b = shelf[i + 1], f = clamp((h - a) / (b - a)); const s = f * f * f * (f * (f * 6 - 15) + 10); return lerp(h, a + (b - a) * s, amt); }
const CK = 'baked/preview/eroded.f32'; const cached = !process.env.FRESH && fs.existsSync(CK);
if (cached) H.set(new Float32Array(fs.readFileSync(CK).buffer.slice(0)).subarray(0, N * N));
if (!cached) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
  const x = -HALF + i * C, z = -HALF + j * C;
  const wx = x + 130 * fbm2(x / 620, z / 620, 4, 11), wz = z + 130 * fbm2(x / 620, z / 620, 4, 31);
  const r = Math.hypot(wx, wz); let h = ring(r);
  const inland = sstep(1950, 1500, r);
  h += (ridge2(wx / 520, wz / 520, 6, 5) - .5) * 105 * inland * sstep(120, 520, r);
  h += fbm2(wx / 260, wz / 260, 5, 77) * 34 * (0.4 + .6 * inland);
  for (const [px, pz, ph, sl] of PEAKS) { const d = Math.hypot(wx * .55 + x * .45 - px, wz * .55 + z * .45 - pz); if (d > 1000) continue; const rg = ridge2(x / 170 + px, z / 170, 5, 9); const c = ph - d * sl * (1.25 - .6 * rg) - 18 * (1 - rg) * sstep(20, 200, d) - d * d * .00035; h = smax(h, c, 34); }
  h = terrace(h, .62 + .3 * perlin2(x / 400, z / 400, 3));
  H[j * N + i] = h;
}
log('base');
// --- 水滴侵食 ---
if (!cached) {
  const S = 1 / 600; for (let k = 0; k < H.length; k++) H[k] *= S;
  const R = rng(20261227), rad = 3, bo = [], bw = []; let sw = 0;
  for (let y = -rad; y <= rad; y++) for (let x = -rad; x <= rad; x++) { const d = Math.hypot(x, y); if (d < rad) { bo.push(y * N + x); bw.push(1 - d / rad); sw += 1 - d / rad; } } for (let k = 0; k < bw.length; k++) bw[k] /= sw;
  const DROPS = +(process.env.DROPS || 1500000);
  for (let n = 0; n < DROPS; n++) {
    let px = 5 + R() * (N - 11), py = 5 + R() * (N - 11), dx = 0, dy = 0, sp = 1, wa = 1, se = 0;
    for (let l = 0; l < 70; l++) {
      const nx = px | 0, ny = py | 0, u = px - nx, v = py - ny, k = ny * N + nx, a = H[k], b = H[k + 1], c = H[k + N], d = H[k + N + 1];
      const gx = (b - a) * (1 - v) + (d - c) * v, gy = (c - a) * (1 - u) + (d - b) * u, h0 = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
      dx = dx * .05 - gx * .95; dy = dy * .05 - gy * .95; const L = Math.hypot(dx, dy); if (L < 1e-9) break; dx /= L; dy /= L; px += dx; py += dy;
      if (px < 5 || py < 5 || px > N - 6 || py > N - 6) break;
      const mx = px | 0, my = py | 0, U = px - mx, V = py - my, m = my * N + mx, h1 = H[m] * (1 - U) * (1 - V) + H[m + 1] * U * (1 - V) + H[m + N] * (1 - U) * V + H[m + N + 1] * U * V, dh = h1 - h0;
      const cap = Math.max(-dh * sp * wa * 4, .00006);
      if (se > cap || dh > 0) { const dep = dh > 0 ? Math.min(dh, se) : (se - cap) * .3; se -= dep; H[k] += dep * (1 - u) * (1 - v); H[k + 1] += dep * u * (1 - v); H[k + N] += dep * (1 - u) * v; H[k + N + 1] += dep * u * v; }
      else { const er = Math.min((cap - se) * .3, -dh); for (let q = 0; q < bo.length; q++) H[k + bo[q]] -= er * bw[q]; se += er; }
      sp = Math.sqrt(Math.max(0, sp * sp - dh * 4)); wa *= .985;
    }
  }
  for (let k = 0; k < H.length; k++) H[k] /= S;
}
log('hydraulic');
if (!cached) for (let it = 0; it < 14; it++) for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const k = j * N + i; for (const o of [1, N, -1, -N]) { const d = H[k] - H[k + o], T = C * 1.25; if (d > T) { const m = (d - T) * .22; H[k] -= m; H[k + o] += m; } } }
log('thermal'); if (!cached) fs.writeFileSync(CK, Buffer.from(H.buffer));
const at = (x, z) => { const u = clamp((x + HALF) / C, 0, N - 1.001), v = clamp((z + HALF) / C, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + N] * (1 - a) + H[k + N + 1] * a) * b; };
const area = (x, z, R, f) => { for (let j = Math.max(0, (z - R + HALF) / C | 0); j <= Math.min(N - 1, (z + R + HALF) / C + 1); j++) for (let i = Math.max(0, (x - R + HALF) / C | 0); i <= Math.min(N - 1, (x + R + HALF) / C + 1); i++) { const X = -HALF + i * C, Z = -HALF + j * C, d = Math.hypot(X - x, Z - z); if (d < R) f(j * N + i, d, X, Z); } };
// 急斜面に岩棚と割れ目を刻む
{ const src = H.slice(), at2 = k => src[k]; for (let j = 2; j < N - 2; j++) for (let i = 2; i < N - 2; i++) { const k = j * N + i, x = -HALF + i * C, z = -HALF + j * C; const gx = (at2(k + 2) - at2(k - 2)) / (4 * C), gz = (at2(k + 2 * N) - at2(k - 2 * N)) / (4 * C), s = Math.hypot(gx, gz), m = sstep(.38, .95, s); const h = src[k]; if (h < -90) continue; let d = 0; if (m > 0) { const w = 5.5 * fbm2(x / 70, z / 70, 3, 91), st = 9.5 + 4 * perlin2(x / 210, z / 210, 92), t = (h + w) / st, f = t - Math.floor(t), led = (Math.floor(t) + sstep(.30, .72, f)) * st - w; d += (led - h) * .62 * m; d += (ridge2(x / 46, z / 46, 4, 93) - .52) * 13 * m; d += (ridge2(x / 15, z / 15, 3, 94) - .52) * 3.4 * m; } d += fbm2(x / 24, z / 24, 4, 95) * 1.5 * (.35 + s); H[k] = h + d; } }
log('ledges');
// 街の台地
area(CITY.x, CITY.z, CITY.R, (k, d, X, Z) => { const s = (X - CITY.x) * CITY.ax + (Z - CITY.z) * CITY.az; let t = CITY.h0 + 7 + s * CITY.slope; const st = 4; const f = t / st - Math.floor(t / st); t = (Math.floor(t / st) + sstep(.35, .65, f)) * st; t = Math.max(t, 189 + (H[k] - 189) * .08); H[k] = lerp(t, H[k], sstep(CITY.r, CITY.R, d + 40 * perlin2(X / 60, Z / 60, 8))); });
const flat = () => { for (const s of Object.values(SITES)) area(s.x, s.z, s.R, (k, d, X, Z) => { const w = sstep(s.r, s.R, d + (d > s.r ? 10 * perlin2(X / 22, Z / 22, 4) : 0)); H[k] = lerp(s.h + (d > s.r ? .4 * perlin2(X / 9, Z / 9, 2) : 0), H[k], w); }); };
flat();
// 道 (A*)
const M = 512, MC = WORLD / M, road = new Float32Array(N * N), hm = new Float32Array(M * M); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) hm[j * M + i] = at(-HALF + (i + .5) * MC, -HALF + (j + .5) * MC);
const routes = [];
for (const rd of ROADS) {
  const A = SITES[rd.pts[0]], B = SITES[rd.pts[1]], id = p => ((p.z + HALF) / MC | 0) * M + ((p.x + HALF) / MC | 0), s = id(A), e = id(B), lim = SEA[rd.lv] + 3;
  const g = new Float64Array(M * M).fill(1e9), from = new Int32Array(M * M).fill(-1); g[s] = 0; const heap = [[0, s]];
  const push = x => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break;[heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break;[heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  const ex = e % M, ey = e / M | 0;
  while (heap.length) { const [, k] = pop(); if (k === e) break; const x = k % M, y = k / M | 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { if (!dx && !dy) continue; if (Math.abs(dx) + Math.abs(dy) === 4 || (Math.abs(dx) + Math.abs(dy) === 2 && (dx === 0 || dy === 0))) continue; const X = x + dx, Y = y + dy; if (X < 2 || Y < 2 || X > M - 3 || Y > M - 3) continue; const n = Y * M + X, L = Math.hypot(dx, dy) * MC, sl = Math.abs(hm[n] - hm[k]) / L, c = g[k] + L * (1 + sl * sl * 60) * (hm[n] < lim ? 8 : 1); if (c < g[n]) { g[n] = c; from[n] = k; push([c + Math.hypot(X - ex, Y - ey) * MC, n]); } } }
  let p = []; for (let k = e; k !== -1; k = from[k]) p.push([-HALF + (k % M + .5) * MC, -HALF + ((k / M | 0) + .5) * MC]); p.reverse(); p[0] = [A.x, A.z]; p[p.length - 1] = [B.x, B.z];
  for (let it = 0; it < 6; it++) p = p.map((q, i) => i && i < p.length - 1 ? [(p[i - 1][0] + q[0] * 2 + p[i + 1][0]) / 4, (p[i - 1][1] + q[1] * 2 + p[i + 1][1]) / 4] : q);
  const d = []; for (let i = 0; i < p.length - 1; i++) { const L = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), n = Math.max(1, L / 2 | 0); for (let t = 0; t < n; t++) d.push([lerp(p[i][0], p[i + 1][0], t / n), lerp(p[i][1], p[i + 1][1], t / n)]); } d.push(p[p.length - 1]);
  let hh = d.map(q => at(q[0], q[1])); for (let it = 0; it < 60; it++) hh = hh.map((v, i) => i && i < hh.length - 1 ? (hh[i - 1] + v + hh[i + 1]) / 3 : v); for (let i = 1; i < hh.length; i++) hh[i] = Math.min(hh[i], hh[i - 1] + 1.0); for (let i = hh.length - 2; i >= 0; i--) hh[i] = Math.min(hh[i], hh[i + 1] + 1.0);
  const wsum = new Map(); d.forEach((q, i) => area(q[0], q[1], 9, (k, dd) => { const w = sstep(9, 2.5, dd); if (w <= 0) return; const o = wsum.get(k) || [0, 0, 0]; o[0] += w * hh[i]; o[1] += w; o[2] = Math.max(o[2], w); wsum.set(k, o); }));
  for (const [k, [a, b, m]] of wsum) { H[k] = lerp(H[k], a / b, m); road[k] = Math.max(road[k], m); }
  routes.push({ lv: rd.lv, a: rd.pts[0], b: rd.pts[1], p: p.filter((_, i) => i % 2 === 0 || i === p.length - 1).map(q => [Math.round(q[0]), Math.round(q[1])]) });
  const mx = Math.max(...hh.map((v, i) => i ? Math.abs(v - hh[i - 1]) / 2 : 0)); console.log(rd.pts.join('->'), p.length, 'minH', Math.min(...hh).toFixed(0), 'maxSlope', mx.toFixed(2));
}
flat(); log('roads');
// 潮だまり
const pools = []; for (const [x, z, r, dp] of POOLS) { let mn = 1e9, ring = []; for (let a = 0; a < 32; a++) { const v = at(x + Math.cos(a / 16 * Math.PI) * r * 1.5, z + Math.sin(a / 16 * Math.PI) * r * 1.5); ring.push(v); } ring.sort((a, b) => a - b); const lip = ring[10]; const lv = lip - .5; area(x, z, r * 3, (k, d, X, Z) => { const dd = d + r * .3 * perlin2(X / r * 1.4, Z / r * 1.4, 21); const bowl = lv + (dd < r ? -dp * (1 - (dd / r) ** 2) - .02 : .9 * sstep(r, r * 1.35, dd)); const w = sstep(r * 1.35, r * 2.9, dd); H[k] = dd < r * 1.35 ? bowl : Math.max(lerp(bowl, H[k], w), Math.min(lv + .6, H[k] + 9)); }); pools.push([x, z, r, +lv.toFixed(2)]); }
log('pools');
// --- 出力 ---
const Q = .06, OFF = -260; let q = new Int32Array(N * N); let mn = 1e9, mx = -1e9; for (let k = 0; k < H.length; k++) { q[k] = Math.round((H[k] - OFF) / Q); mn = Math.min(mn, H[k]); mx = Math.max(mx, H[k]); }
const lo = Buffer.alloc(N * N), hi = Buffer.alloc(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, a = i ? q[k - 1] : 0, b = j ? q[k - N] : 0, c = i && j ? q[k - N - 1] : 0; const p = !j ? a : !i ? b : a + b - c; let d = q[k] - p; d = d >= 0 ? d * 2 : -d * 2 - 1; lo[k] = d & 255; hi[k] = d >> 8; }
// AO(512) + 流路/道/街マスク(512)
const A = 512, AC = WORLD / A, ao = Buffer.alloc(A * A), mk = Buffer.alloc(A * A * 2);
for (let j = 0; j < A; j++) for (let i = 0; i < A; i++) { const x = -HALF + (i + .5) * AC, z = -HALF + (j + .5) * AC, h = at(x, z); let s = 0; for (let a = 0; a < 12; a++) { const c = Math.cos(a / 6 * Math.PI), sn = Math.sin(a / 6 * Math.PI); let m = 0; for (let t = 5; t < 330; t *= 1.5) m = Math.max(m, (at(x + c * t, z + sn * t) - h) / t); s += 1 - m / Math.sqrt(1 + m * m); } ao[j * A + i] = clamp(s / 12) * 255;
  let r = 0; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) r += road[(j * 4 + b) * N + i * 4 + a]; const cv = (at(x + 14, z) + at(x - 14, z) + at(x, z + 14) + at(x, z - 14) - 4 * h) / 14; mk[j * A + i] = clamp(r / 11) * 255; mk[A * A + j * A + i] = clamp(.5 + cv * .35) * 255; }
const bin = zlib.deflateSync(Buffer.concat([lo, hi, ao, mk]), { level: 9 }); fs.writeFileSync('baked/terrain.bin', bin);
fs.writeFileSync('baked/terrain.json', JSON.stringify({ N, Q, OFF, A, pools, routes })); log(`out ${(bin.length / 1e6).toFixed(2)}MB range ${mn.toFixed(0)}..${mx.toFixed(0)}`);
// プレビュー: 各海面での島の形
const P = 512, img = new Uint8Array(P * 3 * P * 2 * 3); SEA.forEach((sea, n) => { for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) { const k = j * 4 * N + i * 4, h = H[k], sh = clamp(.55 + (H[k] - H[Math.max(0, k - 4 * N - 4)]) * .06, .15, 1.2); const o = (((n / 3 | 0) * P + j) * P * 3 + (n % 3) * P + i) * 3; let c = h < sea ? [20, 60 + clamp(1 - (sea - h) / 60) * 70, 90 + clamp(1 - (sea - h) / 60) * 80] : h > 300 ? [110, 140, 80] : h > 185 ? [170, 160, 130] : h > 60 ? [140, 130, 120] : [100, 90, 90]; if (h > sea) c = c.map(v => v * sh); if (road[k] > .3) c = [255, 220, 80]; img.set(c.map(v => clamp(v, 0, 255)), o); } for (const s of Object.values(SITES)) { const a = (s.x + HALF) / 8 | 0, b = (s.z + HALF) / 8 | 0; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) img.set([255, 40, 40], (((n / 3 | 0) * P + b + y) * P * 3 + (n % 3) * P + a + x) * 3); } }); writePNG('baked/preview/levels.png', P * 3, P * 2, img); log('done');
