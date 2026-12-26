// 粒子(しぶき・砂・きらめき)
import * as THREE from 'three';
import { shader } from './gfx.js';
const MAX = 1100;
export class Fx {
  constructor(scene) {
    this.p = new Float32Array(MAX * 3); this.c = new Float32Array(MAX * 4); this.s = new Float32Array(MAX * 2); this.a = []; for (let i = 0; i < MAX; i++) this.a.push({ l: 0 }); this.k = 0;
    const g = new THREE.BufferGeometry(); this.g = g; g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('col', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('sz', new THREE.BufferAttribute(this.s, 2).setUsage(THREE.DynamicDrawUsage));
    this.m = shader({ blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uPx: { value: 800 } }, vertexShader: 'attribute vec4 col; attribute vec2 sz; varying vec4 vC; varying float vA; uniform float uPx; void main(){ vC=col; vA=sz.y; vWP=position; vec4 q=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(sz.x*uPx/max(-q.z,.1),0.,220.); }', fragmentShader: 'varying vec4 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; float r=length(q)*2.; if(r>1.) discard; float a=vC.a*(vA>.5?pow(1.-r,1.8)*1.5:smoothstep(1.,.35,r)); vec3 c=vA>.5?vC.rgb:atmos(vC.rgb,vWP); gl_FragColor=vec4(c*a,vA>.5?0.:a); }' });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.renderOrder = 8; scene.add(this.o);
  }
  // k: x y z vx vy vz life size color(rgb) add grav drag grow
  add(x, y, z, vx, vy, vz, l, s, c, add = 1, gr = 0, dr = 0, grow = 0) { const e = this.a[this.k]; this.k = (this.k + 1) % MAX; e.x = x; e.y = y; e.z = z; e.vx = vx; e.vy = vy; e.vz = vz; e.l = e.L = l; e.s = s; e.c = c; e.add = add; e.gr = gr; e.dr = dr; e.grow = grow; }
  burst(x, y, z, n, sp, l, s, c, o = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, u = Math.random() * 2 - 1, q = Math.sqrt(1 - u * u), v = sp * (.35 + Math.random() * .65); this.add(x + Math.cos(a) * q * (o.r || 0), y + u * (o.r || 0) * (o.flat ? 0 : 1), z + Math.sin(a) * q * (o.r || 0), Math.cos(a) * q * v, (o.up || 0) + u * v * (o.flat ? .25 : 1), Math.sin(a) * q * v, l * (.6 + Math.random() * .6), s * (.6 + Math.random() * .8), Array.isArray(c[0]) ? c[Math.random() * c.length | 0] : c, o.add ?? 1, o.gr || 0, o.dr || 0, o.grow || 0); } }
  update(dt) {
    let n = 0; for (const e of this.a) { if (e.l <= 0) continue; e.l -= dt; if (e.l <= 0) continue; e.vy -= e.gr * dt; const k = Math.exp(-e.dr * dt); e.vx *= k; e.vy *= k; e.vz *= k; e.x += e.vx * dt; e.y += e.vy * dt; e.z += e.vz * dt; const t = e.l / e.L; this.p[n * 3] = e.x; this.p[n * 3 + 1] = e.y; this.p[n * 3 + 2] = e.z; this.c[n * 4] = e.c[0]; this.c[n * 4 + 1] = e.c[1]; this.c[n * 4 + 2] = e.c[2]; this.c[n * 4 + 3] = Math.min(1, t * 2.2) * Math.min(1, (1 - t) * 8) * (e.c[3] ?? 1); this.s[n * 2] = e.s * (1 + (1 - t) * e.grow); this.s[n * 2 + 1] = e.add; n++; }
    this.g.setDrawRange(0, n); this.g.attributes.position.needsUpdate = this.g.attributes.col.needsUpdate = this.g.attributes.sz.needsUpdate = true;
  }
}
export const PAL = { water: [[.5, 1, 1], [.8, 1, 1], [.3, .85, .9]], sand: [.86, .66, .54, .5], gold: [[1, .85, .45], [1, .95, .75]], life: [[.3, 1, .8], [.6, 1, .5], [1, .6, .8]] };
