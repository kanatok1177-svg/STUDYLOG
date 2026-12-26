// 汎用の数学・乱数・ノイズ
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const wrapA = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const dampA = (a, b, k, dt) => a + wrapA(b - a) * (1 - Math.exp(-k * dt));
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeIO = (t) => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const backOut = (t) => { t = clamp(t); const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.r = (a, b) => a + (b - a) * f();
  f.i = (a, b) => Math.floor(f.r(a, b + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.s = () => f() * 2 - 1;
  return f;
}

// 2D/3D 勾配ノイズ
const P = new Uint8Array(512);
{ const r = rng(77); const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const g2 = (h, x, y) => { switch (h & 7) { case 0: return x + y; case 1: return x - y; case 2: return -x + y; case 3: return -x - y; case 4: return x * 1.41; case 5: return -x * 1.41; case 6: return y * 1.41; default: return -y * 1.41; } };
export function noise2(x, y) {
  const X = Math.floor(x), Y = Math.floor(y); x -= X; y -= Y;
  const a = X & 255, b = Y & 255, u = fade(x), v = fade(y);
  const A = P[a] + b, B = P[a + 1] + b;
  return lerp(lerp(g2(P[A], x, y), g2(P[B], x - 1, y), u), lerp(g2(P[A + 1], x, y - 1), g2(P[B + 1], x - 1, y - 1), u), v) * .75;
}
const g3 = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
export function noise3(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z;
  const xi = X & 255, yi = Y & 255, zi = Z & 255, u = fade(x), v = fade(y), w = fade(z);
  const A = P[xi] + yi, AA = P[A & 511] + zi, AB = P[(A + 1) & 511] + zi, B = P[xi + 1] + yi, BA = P[B & 511] + zi, BB = P[(B + 1) & 511] + zi;
  const q = (i) => P[i & 511];
  return lerp(lerp(lerp(g3(q(AA), x, y, z), g3(q(BA), x - 1, y, z), u), lerp(g3(q(AB), x, y - 1, z), g3(q(BB), x - 1, y - 1, z), u), v),
    lerp(lerp(g3(q(AA + 1), x, y, z - 1), g3(q(BA + 1), x - 1, y, z - 1), u), lerp(g3(q(AB + 1), x, y - 1, z - 1), g3(q(BB + 1), x - 1, y - 1, z - 1), u), v), w);
}
export function fbm2(x, y, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += noise2(x, y) * a; x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= .5; } return s; }
export const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
