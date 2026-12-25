// 図形を組み合わせて、色つきの1つの形にまとめる道具
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const m4 = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), s3 = new T.Vector3();
const c1 = new T.Color(), c2 = new T.Color(), c = new T.Color();
export class B {
  constructor() { this.parts = []; }
  add(g, col, p = [0, 0, 0], o = {}) {
    if (g.index) g = o.flat || !g.attributes.normal ? g.toNonIndexed() : g.toNonIndexed();
    const s = o.s ?? 1;
    m4.compose(v.set(...p), q.setFromEuler(e.set(...(o.r ?? [0, 0, 0]))), Array.isArray(s) ? s3.set(...s) : s3.set(s, s, s));
    if (o.flat) g.computeVertexNormals();
    const pos = g.attributes.position, n = pos.count, arr = new Float32Array(n * 3);
    c1.set(col); if (o.to !== undefined) c2.set(o.to);
    g.computeBoundingBox(); const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
    for (let i = 0; i < n; i++) {
      c.copy(c1); if (o.to !== undefined) c.lerp(c2, (pos.getY(i) - y0) / (y1 - y0 || 1));
      arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new T.BufferAttribute(arr, 3));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(m4); this.parts.push(g); return this;
  }
  box(w, h, d, col, p, o) { return this.add(new T.BoxGeometry(w, h, d), col, p, o); }
  sph(r, col, p, o = {}) { return this.add(new T.SphereGeometry(r, o.n ?? 14, o.m ?? 10), col, p, o); }
  ico(r, col, p, o = {}) { return this.add(new T.IcosahedronGeometry(r, o.d ?? 0), col, p, { flat: true, ...o }); }
  cyl(a, b, h, col, p, o = {}) { return this.add(new T.CylinderGeometry(a, b, h, o.n ?? 12, 1, o.open ?? false), col, p, o); }
  cone(r, h, col, p, o = {}) { return this.add(new T.ConeGeometry(r, h, o.n ?? 10), col, p, o); }
  tor(r, t, col, p, o = {}) { return this.add(new T.TorusGeometry(r, t, o.m ?? 6, o.n ?? 16, o.arc ?? Math.PI * 2), col, p, o); }
  lathe(pts, col, p, o = {}) { return this.add(new T.LatheGeometry(pts.map(a => new T.Vector2(a[0], a[1])), o.n ?? 14), col, p, o); }
  cap(r, h, col, p, o = {}) { return this.add(new T.CapsuleGeometry(r, h, 4, o.n ?? 10), col, p, o); }
  star(r, d, col, p, o) {
    const sh = new T.Shape();
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, k = i % 2 ? r * .5 : r; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); }
    const g = new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return this.add(g, col, p, o);
  }
  geo() { return mergeGeometries(this.parts); }
  mesh(mat = MAT, shadow = true) { const m = new T.Mesh(this.geo(), mat); m.castShadow = shadow; m.receiveShadow = shadow; return m; }
}
export const MAT = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
export const GLOW = new T.MeshBasicMaterial({ vertexColors: true });
// カメラに近い葉っぱは あみ目もようで すける
export const LEAF = new T.MeshLambertMaterial({ vertexColors: true });
LEAF.onBeforeCompile = s => {
  s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
   float dd=length(vViewPosition); if(dd<9.0){ vec2 q=mod(gl_FragCoord.xy,4.0); float th=fract(dot(floor(q),vec2(0.25,0.4375))+0.1); if(th>smoothstep(4.0,9.0,dd)+0.02) discard; }`)
};
let seed = 7; export const rnd = (a = 0, b = 1) => { seed = (seed * 1664525 + 1013904223) >>> 0; return a + (b - a) * seed / 4294967296; };
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
