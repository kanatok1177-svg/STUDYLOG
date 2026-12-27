// 決定論的ノイズ（焼き込みと実行時で同じ値を返す）
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function hash2(x, y, s = 0) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function hash3(x, y, z) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const q = t => t * t * t * (t * (t * 6 - 15) + 10);
const G = []; for (let i = 0; i < 256; i++) { const a = i / 256 * Math.PI * 2; G.push(Math.cos(a), Math.sin(a)); }
export function perlin2(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = q(xf), v = q(yf);
  const g = (ix, iy, dx, dy) => { const k = (hash2(ix, iy, s) * 256 | 0) * 2; return G[k] * dx + G[k + 1] * dy; };
  const a = g(xi, yi, xf, yf), b = g(xi + 1, yi, xf - 1, yf), c = g(xi, yi + 1, xf, yf - 1), d = g(xi + 1, yi + 1, xf - 1, yf - 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 1.5;
}
export function fbm2(x, y, o = 5, s = 0, g = .5, l = 2.03) { let a = 1, r = 0, n = 0; for (let i = 0; i < o; i++) { r += a * perlin2(x, y, s + i); n += a; a *= g; const t = x * .8 - y * .6; y = (x * .6 + y * .8) * l; x = t * l; } return r / n; }
export function ridge2(x, y, o = 5, s = 0, g = .5, l = 2.03) { let a = 1, r = 0, n = 0, w = 1; for (let i = 0; i < o; i++) { let v = 1 - Math.abs(perlin2(x, y, s + i)); v = v * v * w; w = Math.min(1, Math.max(0, v * 1.6)); r += a * v; n += a; a *= g; const t = x * .8 - y * .6; y = (x * .6 + y * .8) * l; x = t * l; } return r / n; }
export function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), u = q(x - xi), v = q(y - yi), w = q(z - zi);
  const h = (a, b, c) => hash3(xi + a, yi + b, zi + c), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(h(0,0,0), h(1,0,0), u), L(h(0,1,0), h(1,1,0), u), v), L(L(h(0,0,1), h(1,0,1), u), L(h(0,1,1), h(1,1,1), u), v), w) * 2 - 1;
}
export function fbm3(x, y, z, o = 4) { let a = 1, r = 0, n = 0; for (let i = 0; i < o; i++) { r += a * noise3(x, y, z); n += a; a *= .5; const t = x * .8 - z * .6; z = (x * .6 + z * .8) * 2.03; x = t * 2.03; y = y * 2.03 + 7.7; } return r / n; }
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
