// SDF彫刻 → メッシュ化 → 簡略化 → 量子化
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import { fbm3, noise3, clamp, lerp, sstep } from '../src/noise.js';
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
export { fbm3, noise3, clamp, lerp, sstep };
const { hypot, max, min, abs, sin, cos, PI, sqrt } = Math;
export const S = {
  sphere: (cx, cy, cz, r) => (x, y, z) => hypot(x - cx, y - cy, z - cz) - r,
  ell: (cx, cy, cz, a, b, c) => (x, y, z) => { x = (x - cx); y = (y - cy); z = (z - cz); const k = hypot(x / a, y / b, z / c), g = hypot(x / a / a, y / b / b, z / c / c); return g < 1e-9 ? -min(a, b, c) : k * (k - 1) / g; },
  cap: (a, b, ra, rb = ra) => { const [ax, ay, az] = a, bx = b[0] - ax, by = b[1] - ay, bz = b[2] - az, l = bx * bx + by * by + bz * bz || 1e-9; return (x, y, z) => { x -= ax; y -= ay; z -= az; const h = clamp((x * bx + y * by + z * bz) / l); return hypot(x - bx * h, y - by * h, z - bz * h) - (ra + (rb - ra) * h); }; },
  box: (cx, cy, cz, a, b, c, r = 0) => (x, y, z) => { const X = abs(x - cx) - a + r, Y = abs(y - cy) - b + r, Z = abs(z - cz) - c + r; return hypot(max(X, 0), max(Y, 0), max(Z, 0)) + min(max(X, Y, Z), 0) - r; },
  cyl: (cx, cy, cz, r, h, e = 0) => (x, y, z) => { const X = hypot(x - cx, z - cz) - r + e, Y = abs(y - cy) - h + e; return hypot(max(X, 0), max(Y, 0)) + min(max(X, Y), 0) - e; },
  tor: (cx, cy, cz, R, r) => (x, y, z) => { const q = hypot(x - cx, z - cz) - R; return hypot(q, y - cy) - r; },
  torz: (cx, cy, cz, R, r, w = r) => (x, y, z) => { const q = abs(hypot(x - cx, y - cy) - R) - r, Z = abs(z - cz) - w; return hypot(max(q, 0), max(Z, 0)) + min(max(q, Z), 0); },
  // 回転体: [半径,高さ] の折れ線
  rev: (pts, th = 0) => (x, y, z) => { const r = hypot(x, z); let d = 1e9, s = 1; const n = pts.length; for (let i = 0, j = n - 1; i < n; j = i++) { const ex = pts[j][0] - pts[i][0], ey = pts[j][1] - pts[i][1], wx = r - pts[i][0], wy = y - pts[i][1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9)), bx = wx - ex * t, by = wy - ey * t; d = min(d, bx * bx + by * by); const c1 = y >= pts[i][1], c2 = y < pts[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * sqrt(d) - th; },
  // 切妻屋根など: xy断面の凸多角形をzに押し出し
  prism: (pts, z0, z1, r = 0) => (x, y, z) => { let d = 1e9, s = 1; const n = pts.length; for (let i = 0, j = n - 1; i < n; j = i++) { const ex = pts[j][0] - pts[i][0], ey = pts[j][1] - pts[i][1], wx = x - pts[i][0], wy = y - pts[i][1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9)), bx = wx - ex * t, by = wy - ey * t; d = min(d, bx * bx + by * by); const c1 = y >= pts[i][1], c2 = y < pts[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } const X = s * sqrt(d), Z = max(z0 - z, z - z1); return hypot(max(X, 0), max(Z, 0)) + min(max(X, Z), 0) - r; },
};
export const T = {
  mv: (f, a, b, c) => (x, y, z) => f(x - a, y - b, z - c),
  rx: (f, a) => { const c = cos(a), s = sin(a); return (x, y, z) => f(x, c * y + s * z, -s * y + c * z); },
  ry: (f, a) => { const c = cos(a), s = sin(a); return (x, y, z) => f(c * x - s * z, y, s * x + c * z); },
  rz: (f, a) => { const c = cos(a), s = sin(a); return (x, y, z) => f(c * x + s * y, -s * x + c * y, z); },
  mx: f => (x, y, z) => f(abs(x), y, z), mz: f => (x, y, z) => f(x, y, abs(z)),
  sc: (f, k) => (x, y, z) => f(x / k, y / k, z / k) * k,
  polar: (f, n) => (x, y, z) => { const w = 2 * PI / n; let a = Math.atan2(z, x); a = a - w * Math.round(a / w); const r = hypot(x, z); return f(r * cos(a), y, r * sin(a)); },
  repx: (f, p, a, b) => (x, y, z) => f(x - p * clamp(Math.round(x / p), a, b), y, z),
  repz: (f, p, a, b) => (x, y, z) => f(x, y, z - p * clamp(Math.round(z / p), a, b)),
  repy: (f, p, a, b) => (x, y, z) => f(x, y - p * clamp(Math.round(y / p), a, b), z),
  shell: (f, t) => (x, y, z) => abs(f(x, y, z)) - t,
  cut: (f, g) => (x, y, z) => max(f(x, y, z), -g(x, y, z)), and: (f, g) => (x, y, z) => max(f(x, y, z), g(x, y, z)),
  or: (...f) => (x, y, z) => { let d = 1e9; for (const g of f) d = min(d, g(x, y, z)); return d; },
  disp: (f, a, s, o = 3) => (x, y, z) => { const d = f(x, y, z); return abs(d) > a * 4 ? d : d - a * fbm3(x * s, y * s, z * s, o); },
};
export const smin = (a, b, k) => { if (k <= 0) return min(a, b); const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
// parts: {f, k:ブレンド, m:材質名, b:骨, op:'sub'}
export class Model {
  constructor(name, o) { Object.assign(this, { name, parts: [], disp: null, res: .1, tris: 4000, bounds: null, bones: null, lod: [1, .3, .08], ao: 1 }, o); }
  add(f, m, o = {}) { this.parts.push({ f, m, k: 0, b: 0, ...o }); return this; }
  sub(f, o = {}) { this.parts.push({ f, op: 1, k: 0, ...o }); return this; }
  d(x, y, z) { let d = 1e9; const P = this.parts; for (let i = 0; i < P.length; i++) { const p = P[i], v = p.f(x, y, z); d = p.op ? (p.k ? -smin(-d, v, p.k) : max(d, -v)) : p.k ? smin(d, v, p.k) : min(d, v); } return this.disp ? d + this.disp(x, y, z, d) : d; }
  mat(x, y, z) { let best = 1e9, m = null; for (const p of this.parts) { if (p.op) continue; const v = p.f(x, y, z) - (p.pr || 0); if (v < best) { best = v; m = p; } } return m; }
  weights(x, y, z, soft) { const w = new Map(); let mn = 1e9; const L = []; for (const p of this.parts) { if (p.op) continue; const v = p.f(x, y, z); mn = min(mn, v); L.push([v, p.b]); } for (const [v, b] of L) { const q = Math.exp(-(v - mn) / soft); w.set(b, max(w.get(b) || 0, q)); } let A = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), s = A.reduce((t, a) => t + a[1], 0); return A.map(a => [a[0], a[1] / s]).filter(a => a[1] > .02); }
}
export function mesh(M, MATS) {
  const [bx0, by0, bz0, bx1, by1, bz1] = M.bounds, h = M.res, B = 8, nx = Math.ceil((bx1 - bx0) / h / B) * B + 1, ny = Math.ceil((by1 - by0) / h / B) * B + 1, nz = Math.ceil((bz1 - bz0) / h / B) * B + 1;
  const V = new Float32Array(nx * ny * nz).fill(1e3), ix = (i, j, k) => (k * ny + j) * nx + i, lim = B * h * .9 + (M.slack ?? .3);
  for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) { const c = M.d(bx0 + (i + B / 2) * h, by0 + (j + B / 2) * h, bz0 + (k + B / 2) * h); if (abs(c) > lim) { if (c < 0) for (let c2 = 0; c2 <= B; c2++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = ix(i + a, j + b, k + c2); if (V[q] === 1e3) V[q] = -1e3; } continue; } for (let c2 = 0; c2 <= B; c2++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = ix(i + a, j + b, k + c2); if (abs(V[q]) === 1e3) V[q] = M.d(bx0 + (i + a) * h, by0 + (j + b) * h, bz0 + (k + c2) * h); } }
  // surface nets
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let n = 0, sx = 0, sy = 0, sz = 0; const q = ix(i, j, k); const v = [V[q], V[q + 1], V[q + nx], V[q + nx + 1], V[q + nx * ny], V[q + nx * ny + 1], V[q + nx * ny + nx], V[q + nx * ny + nx + 1]]; let m = 0; for (let c = 0; c < 8; c++) if (v[c] < 0) m++; if (m === 0 || m === 8) continue; for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) { if (c & b) continue; const e = c | b; if ((v[c] < 0) === (v[e] < 0)) continue; const t = v[c] / (v[c] - v[e]); sx += (c & 1) + (b === 1 ? t : 0); sy += (c >> 1 & 1) + (b === 2 ? t : 0); sz += (c >> 2 & 1) + (b === 4 ? t : 0); n++; } id[q] = P.length / 3; P.push(bx0 + (i + sx / n) * h, by0 + (j + sy / n) * h, bz0 + (k + sz / n) * h); }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const q = ix(i, j, k), s = V[q] < 0; if (s !== V[q + 1] < 0) quad(id[q - nx - nx * ny], id[q - nx * ny], id[q], id[q - nx], s); if (s !== V[q + nx] < 0) quad(id[q - 1 - nx * ny], id[q - 1], id[q], id[q - nx * ny], s); if (s !== V[q + nx * ny] < 0) quad(id[q - 1 - nx], id[q - nx], id[q], id[q - 1], s); }
  const pos = new Float32Array(P), nv = pos.length / 3; if (!nv) throw Error('empty ' + M.name);
  // 宙に浮いた破片を取り除く(地面につながる塊だけ残す)
  if (/^(house|hut|tower|cathedral|wall|arch|wreck|spire|palace|column)/.test(M.name)) { const pa = new Int32Array(nv).map((_, i) => i), f = a => { while (pa[a] !== a) a = pa[a] = pa[pa[a]]; return a; }; for (let i = 0; i < I.length; i += 3) { const a = f(I[i]); pa[f(I[i + 1])] = a; pa[f(I[i + 2])] = a; } const lowY = new Map(), cnt = new Map(); for (let i = 0; i < nv; i++) { const r = f(i); lowY.set(r, min(lowY.get(r) ?? 1e9, pos[i * 3 + 1])); cnt.set(r, (cnt.get(r) || 0) + 1); } const big = [...cnt].sort((a, b) => b[1] - a[1])[0][0]; const J = []; let cut = 0; for (let i = 0; i < I.length; i += 3) { const r = f(I[i]); if (r === big || lowY.get(r) < .25) J.push(I[i], I[i + 1], I[i + 2]); else cut++; } I.length = 0; for (const q of J) I.push(q); if (cut) console.log(M.name, '浮いた面を除去', cut); }
  // 表面へ射影 + 法線
  const nor = new Float32Array(nv * 3), e = h * .45; const grad = (x, y, z) => { const a = M.d(x + e, y - e, z - e), b = M.d(x - e, y - e, z + e), c = M.d(x - e, y + e, z - e), d = M.d(x + e, y + e, z + e); const gx = a - b - c + d, gy = -a - b + c + d, gz = -a + b - c + d, l = hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l]; };
  for (let i = 0; i < nv; i++) { let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; let g = grad(x, y, z); for (let it = 0; it < 2; it++) { const d = clamp(M.d(x, y, z), -h * .5, h * .5); x -= g[0] * d * .8; y -= g[1] * d * .8; z -= g[2] * d * .8; } g = grad(x, y, z); pos.set([x, y, z], i * 3); nor.set(g, i * 3); }
  let idx = new Uint32Array(I); const full = idx.length / 3; const lods = []; const attr = nor;
  let cur = idx; for (const L of M.lod) { const target = Math.max(60, M.tris * L | 0) * 3; if (cur.length > target) { const [r] = MeshoptSimplifier.simplifyWithAttributes(cur, pos, 3, attr, 3, [.35, .35, .35], null, target, L === 1 ? .02 : .25, L < .2 ? ['Prune'] : []); if (r.length) cur = r; } lods.push(cur); }
  // 圧縮: LOD0で使う頂点のみ
  const rm = new Int32Array(nv).fill(-1); let n2 = 0; const order = []; const oi = MeshoptEncoder.reorderMesh(new Uint32Array(lods[0]), true, false); void oi; for (const q of lods[0]) if (rm[q] < 0) { rm[q] = n2++; order.push(q); }
  const lo = lods.map(l => { const r = new Uint32Array(l.length); for (let i = 0; i < l.length; i++) { if (rm[l[i]] < 0) { rm[l[i]] = n2++; order.push(l[i]); } r[i] = rm[l[i]]; } return r; });
  if (n2 > 32767) throw Error('too many verts ' + M.name);
  const ext = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const q of order) for (let c = 0; c < 3; c++) { ext[c] = min(ext[c], pos[q * 3 + c]); ext[c + 3] = max(ext[c + 3], pos[q * 3 + c]); }
  const rec = M.bones ? 24 : 16, vb = Buffer.alloc(n2 * rec); const size = max(ext[3] - ext[0], ext[4] - ext[1], ext[5] - ext[2]), A = M.aoR || size * .09;
  for (let i = 0; i < n2; i++) { const q = order[i], x = pos[q * 3], y = pos[q * 3 + 1], z = pos[q * 3 + 2], a = nor[q * 3], b = nor[q * 3 + 1], c = nor[q * 3 + 2]; let o = i * rec; for (let t = 0; t < 3; t++) vb.writeUInt16LE(Math.round((pos[q * 3 + t] - ext[t]) / (ext[t + 3] - ext[t] || 1) * 65535), o + t * 2);
    // 八面体法線
    let s = abs(a) + abs(b) + abs(c), u = a / s, v = c / s; if (b < 0) { const uu = (1 - abs(v)) * (u >= 0 ? 1 : -1); v = (1 - abs(u)) * (v >= 0 ? 1 : -1); u = uu; } vb.writeInt8(Math.round(clamp(u, -1, 1) * 127), o + 6); vb.writeInt8(Math.round(clamp(v, -1, 1) * 127), o + 7);
    let oc = 0, wt = 0; for (let t = 1; t <= 6; t++) { const L = A * (t / 6) ** 1.6, w = 1 / (1 + t * .35); let dd = M.d(x + a * L, y + b * L, z + c * L); oc += w * clamp((L - dd) / L); wt += w; } const aov = clamp(1 - oc / wt * 1.15 * M.ao);
    const p = M.mat(x, y, z), m = MATS[p.m]; if (!m) throw Error('mat ' + p.m); const nz1 = fbm3(x * 3 / size * 6, y * 3 / size * 6, z * 3 / size * 6, 3) * (m.v ?? .12); for (let t = 0; t < 3; t++) vb[o + 8 + t] = clamp(m.c[t] * (1 + nz1) + nz1 * 8, 0, 255); vb[o + 11] = clamp(aov * aov * .35 + aov * .65) * 255; vb[o + 12] = m.r * 255; vb[o + 13] = (m.m || 0) * 255; vb[o + 14] = clamp(m.e || 0) * 255; vb[o + 15] = m.t || 0;
    if (M.bones) { const W = M.weights(x, y, z, M.soft || .03); for (let t = 0; t < 4; t++) { vb[o + 16 + t] = W[t] ? W[t][0] : 0; vb[o + 20 + t] = W[t] ? Math.round(W[t][1] * 255) : 0; } } }
  // SoA化
  const so = Buffer.alloc(vb.length); let w = 0; for (let b = 0; b < rec; b++) for (let i = 0; i < n2; i++) so[w++] = vb[i * rec + b];
  const ib = lo.map(l => { const B = Buffer.alloc(l.length * 2); let pv = 0; for (let i = 0; i < l.length; i++) { let d = l[i] - pv; pv = l[i]; d = (d >= 0 ? d * 2 : -d * 2 - 1) & 0xffff; B[i] = d & 255; B[i + l.length] = d >> 8; } return B; });
  return { meta: { name: M.name, nv: n2, rec, ext: ext.map(v => +v.toFixed(4)), idx: lo.map(l => l.length), bones: M.bones || undefined, extra: M.extra }, buf: Buffer.concat([so, ...ib]), info: `${M.name} grid ${nx}x${ny}x${nz} tris ${full}→${lo.map(l => l.length / 3)} v${n2}` };
}
