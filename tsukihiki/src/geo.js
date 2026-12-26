// 形をプログラムで彫るための小さな道具箱
import * as THREE from 'three';
import { noise3, lerp, clamp, TAU } from './util.js';

const _c = new THREE.Color(), _c2 = new THREE.Color(), _v = new THREE.Vector3(), _n = new THREE.Vector3(), _m = new THREE.Matrix4(), _nm = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
const arr3 = (v, d) => v === undefined ? d : typeof v === 'number' ? [v, v, v] : v;

export class G {
  constructor() { this.p = []; this.n = []; this.c = []; this.g = []; this.i = []; this.st = [new THREE.Matrix4()]; }
  push(p, r, s) { _p.fromArray(arr3(p, [0, 0, 0])); _q.setFromEuler(_e.fromArray(arr3(r, [0, 0, 0]))); _s.fromArray(arr3(s, [1, 1, 1])); this.st.push(this.st[this.st.length - 1].clone().multiply(_m.compose(_p, _q, _s))); return this; }
  pop() { this.st.pop(); return this; }
  // o: p r s 位置・回転・拡縮 / c 色 / c2 上側の色 / jit でこぼこ / jf 周波数 / glow
  add(geo, o = {}) {
    if (o.jit) { const a = geo.attributes.position, f = o.jf || .8, sd = o.seed || 0; for (let k = 0; k < a.count; k++) { const x = a.getX(k), y = a.getY(k), z = a.getZ(k); const q = noise3(x * f + sd, y * f + 7, z * f - sd), w = noise3(x * f - 11, y * f + sd, z * f + 5); a.setXYZ(k, x + q * o.jit, y + w * o.jit * .6, z + noise3(z * f + 31, x * f, y * f + sd) * o.jit); } geo.computeVertexNormals(); fixSeam(geo); }
    _p.fromArray(arr3(o.p, [0, 0, 0])); _q.setFromEuler(_e.fromArray(arr3(o.r, [0, 0, 0]))); _s.fromArray(arr3(o.s, [1, 1, 1]));
    const M = this.st[this.st.length - 1].clone().multiply(_m.compose(_p, _q, _s)); _nm.getNormalMatrix(M);
    const flip = M.determinant() < 0; const P = geo.attributes.position, Nn = geo.attributes.normal, base = this.p.length / 3;
    _c.set(o.c || '#ffffff'); if (o.c2) _c2.set(o.c2); geo.computeBoundingBox(); const y0 = geo.boundingBox.min.y, y1 = geo.boundingBox.max.y || 1; const cv = o.cf;
    for (let k = 0; k < P.count; k++) {
      _v.fromBufferAttribute(P, k); const t = clamp((_v.y - y0) / Math.max(y1 - y0, 1e-5)); let r = _c.r, g = _c.g, b = _c.b; if (o.c2) { r = lerp(r, _c2.r, t); g = lerp(g, _c2.g, t); b = lerp(b, _c2.b, t); }
      if (cv) { const w = cv(_v, t); if (w && w.isColor) { r = w.r; g = w.g; b = w.b; } else { r *= w; g *= w; b *= w; } }
      const vr = 1 + noise3(_v.x * 2.1 + base, _v.y * 2.1, _v.z * 2.1) * (o.vary ?? .16); this.c.push(r * vr, g * vr, b * vr); this.g.push(typeof o.glow === 'function' ? o.glow(_v, t) : (o.glow || 0));
      _v.applyMatrix4(M); this.p.push(_v.x, _v.y, _v.z); _n.fromBufferAttribute(Nn, k).applyMatrix3(_nm).normalize(); this.n.push(_n.x, _n.y, _n.z);
    }
    const I = geo.index ? geo.index.array : null, cnt = I ? I.length : P.count; for (let k = 0; k < cnt; k += 3) { const a = I ? I[k] : k, b = I ? I[k + 1] : k + 1, c = I ? I[k + 2] : k + 2; if (flip) this.i.push(base + a, base + c, base + b); else this.i.push(base + a, base + b, base + c); }
    return this;
  }
  box(w, h, d, o) { return this.add(o && o.seg ? new THREE.BoxGeometry(w, h, d, o.seg, o.seg, o.seg) : new THREE.BoxGeometry(w, h, d), o); }
  // 角の丸い箱
  rbox(w, h, d, r, o) { const g = new THREE.BoxGeometry(w, h, d, 4, 4, 4), a = g.attributes.position, hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, N = g.attributes.normal; for (let k = 0; k < a.count; k++) { _v.fromBufferAttribute(a, k); const cx = clamp(_v.x, -hx, hx), cy = clamp(_v.y, -hy, hy), cz = clamp(_v.z, -hz, hz); _n.set(_v.x - cx, _v.y - cy, _v.z - cz); const l = _n.length(); if (l > 1e-5) { _n.divideScalar(l); a.setXYZ(k, cx + _n.x * r, cy + _n.y * r, cz + _n.z * r); N.setXYZ(k, _n.x, _n.y, _n.z); } } return this.add(g, o); }
  cyl(r1, r0, h, s, o = {}) { return this.add(new THREE.CylinderGeometry(r1, r0, h, s || 10, o.hs || 1, !!o.open), o); }
  sph(r, o = {}) { return this.add(new THREE.SphereGeometry(r, o.ws || 14, o.hs || 10, 0, TAU, o.t0 || 0, o.tl || Math.PI), o); }
  ico(r, d, o = {}) { return this.add(new THREE.IcosahedronGeometry(r, d), o); }
  cone(r, h, s, o = {}) { return this.add(new THREE.ConeGeometry(r, h, s || 8, o.hs || 1), o); }
  tor(r, t, o = {}) { return this.add(new THREE.TorusGeometry(r, t, o.rs || 8, o.ts || 20, o.arc || TAU), o); }
  lathe(pts, s, o = {}) { return this.add(new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0], q[1])), s || 16), o); }
  // 点列に沿った管。rad は数値か関数(t)。fl で断面を平たく
  tube(pts, rad, s = 6, o = {}) { return this.add(tubeGeo(pts, rad, s, o.fl || 1, o.cap !== false), o); }
  geo() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aGlow', new THREE.Float32BufferAttribute(this.g, 1)); g.setIndex(this.i); g.computeBoundingSphere(); return g;
  }
  mesh(m, cast = true) { const o = new THREE.Mesh(this.geo(), m); o.castShadow = cast; o.receiveShadow = true; return o; }
}
// 同じ位置の頂点の法線をそろえる
function fixSeam(g) {
  const a = g.attributes.position, n = g.attributes.normal, m = new Map(); const key = (k) => Math.round(a.getX(k) * 200) + ',' + Math.round(a.getY(k) * 200) + ',' + Math.round(a.getZ(k) * 200);
  for (let k = 0; k < a.count; k++) { const q = key(k); let e = m.get(q); if (!e) m.set(q, e = [0, 0, 0]); e[0] += n.getX(k); e[1] += n.getY(k); e[2] += n.getZ(k); }
  for (let k = 0; k < a.count; k++) { const e = m.get(key(k)), l = Math.hypot(...e) || 1; n.setXYZ(k, e[0] / l, e[1] / l, e[2] / l); }
}
export function tubeGeo(pts, rad, s, fl = 1, cap = true) {
  const V = pts.map((p) => p.isVector3 ? p : new THREE.Vector3(...p)), n = V.length, pos = [], idx = []; const R = typeof rad === 'function' ? rad : () => rad;
  let nrm = new THREE.Vector3(), t = new THREE.Vector3(), pt = null, b = new THREE.Vector3(); const nor = [];
  for (let i = 0; i < n; i++) {
    t.copy(V[Math.min(i + 1, n - 1)]).sub(V[Math.max(i - 1, 0)]).normalize();
    if (!pt) { nrm.set(Math.abs(t.y) > .9 ? 1 : 0, Math.abs(t.y) > .9 ? 0 : 1, 0); nrm.addScaledVector(t, -nrm.dot(t)).normalize(); } else { nrm.addScaledVector(t, -nrm.dot(t)).normalize(); }
    pt = t.clone(); b.crossVectors(t, nrm); const r = Math.max(R(i / (n - 1)), .0001);
    for (let j = 0; j < s; j++) { const a = j / s * TAU, c = Math.cos(a), q = Math.sin(a) * fl; pos.push(V[i].x + (nrm.x * c + b.x * q) * r, V[i].y + (nrm.y * c + b.y * q) * r, V[i].z + (nrm.z * c + b.z * q) * r); }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < s; j++) { const a = i * s + j, d = i * s + (j + 1) % s; idx.push(a, d, a + s, d, d + s, a + s); }
  if (cap) { for (const e of [0, n - 1]) { const k = pos.length / 3; pos.push(V[e].x, V[e].y, V[e].z); for (let j = 0; j < s; j++) { const a = e * s + j, d = e * s + (j + 1) % s; if (e) idx.push(a, d, k); else idx.push(d, a, k); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export const curve = (pts, n) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))).getPoints(n);
