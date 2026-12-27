// 彫刻アセットの読み込みと材質、LOD付きインスタンス描画、衝突
import { THREE, U, Q, V3, A, blob, litU } from './core.js'; import { COMMON, LIGHT, SHV, SHF, TRI } from './glsl.js'; import { hash2 } from './noise.js';
const VS = `${SHV}
#include <skinning_pars_vertex>
attribute vec4 col;attribute vec4 mat;varying vec3 vP;varying vec3 vN;varying vec3 vO;varying vec3 vON;varying vec4 vC;flat varying vec4 vM;varying float vSeed;uniform float uTS;
void main(){vec3 transformed=position;vec3 objectNormal=normal;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=M*instanceMatrix;
#endif
 float sc=length(M[0].xyz);vec4 worldPosition=M*vec4(transformed,1.);vN=normalize(mat3(M)*objectNormal);vP=worldPosition.xyz;vSeed=fract(dot(M[3].xyz,vec3(.137,.071,.213)));vO=position*(uTS>0.?uTS:sc)+vSeed*17.;vON=normal;vC=col;vM=mat;
 vec3 transformedNormal=normalMatrix*objectNormal;
#ifdef USE_INSTANCING
 transformedNormal=(viewMatrix*vec4(vN,0.)).xyz;
#endif
 gl_Position=projectionMatrix*viewMatrix*worldPosition;
#include <shadowmap_vertex>
}`;
const FS = `
precision highp float;precision highp int;precision highp sampler2DArray;
${SHF}${COMMON}${LIGHT}${TRI}
varying vec3 vP;varying vec3 vN;varying vec3 vO;varying vec3 vON;varying vec4 vC;flat varying vec4 vM;varying float vSeed;uniform float uTS,uGlow,uDis,uStatic,uWetO;uniform vec3 uHit,uEm,uDisC;
void main(){vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);float L=floor(vM.a*255.+.5);vec3 alb=pow(vC.rgb,vec3(2.2));float ro=vM.r,me=vM.g,em=vM.b;float ao=vC.a;
 float dn=0.;if(uDis>0.){dn=texture2D(uNoise,vO.xy*.7+vO.z*.5).r;if(dn<uDis*.9+.05)discard;}
 float s=L==2.?.30:L==1.?.16:L==3.?.45:L==4.?2.2:L==5.?1.1:L==6.?.55:L==7.?.5:L==8.?1.15:L==9.?1.6:.55;if(uTS>0.&&(L==8.||L==7.||L==1.))s*=1.;if(uStatic>.5&&L==8.)s=.21;float h=0.;
 if(L>.5){vec3 q=vO;
#ifndef USE_INSTANCING
  if(L==4.)q=vO;
#endif
  Srf t=tri(q,normalize(vON),L,s);alb*=t.a*2.;h=t.h;vec3 nw=t.n;
#ifdef USE_SKINNING
  vec3 T=normalize(cross(vec3(0.,1.,.01),N));vec3 B=cross(N,T);nw=T*(t.n.x+t.n.z)+B*t.n.y;
#endif
  N=normalize(N+nw*(L==2.?1.15:L==4.?.55:.95));ro=clamp(ro*mix(.8,1.25,t.r),.04,1.);ao*=mix(1.,t.o,.75);}
 // 石は世界座標の汚れ・苔・潮位の帯・藤壺
 float wt=0.;
 if(uStatic>.5){vec4 nf=texture2D(uNoise,vP.xz*.03+vP.y*.017),nz=texture2D(uNoise,vec2(vP.x+vP.z,vP.y*1.6)*.055);float up=N.y;
  float st=smoothstep(.40,.72,nz.r+(1.-ao)*.35);alb*=mix(1.,.62,st*.7);float drip=smoothstep(.5,.75,texture2D(uNoise,vec2((vP.x+vP.z)*.19,vP.y*.012)).g)*(1.-abs(up));alb*=1.-.4*drip;
  float low=smoothstep(303.,296.,vP.y);float dead=smoothstep(135.,110.,vP.y);float ms=smoothstep(.50,.74,nf.g+up*.16-.1+(1.-ao)*.3)*(1.-dead);vec3 mc=mix(vec3(.10,.13,.045),vec3(.17,.17,.09),low);if(me<.4&&L!=6.)alb=mix(alb,mc*(.6+h),ms*mix(.85,.42,low)*(1.-.6*uAsh*0.));
  // 藤壺と貝殻の付着(かつて海中だった所)
  if(low>.01&&dead<.99&&L!=6.){vec3 q=vP*9.5;vec2 g=abs(vN.y)>.7?q.xz:abs(vN.x)>abs(vN.z)?q.zy:q.xy;vec2 i=floor(g),f=fract(g);vec2 o=.25+.5*h22(i);float d=length(f-o),an=atan(f.y-o.y,f.x-o.x);float r=(.13+.17*h21(i+3.))*(1.+.13*sin(an*7.+h21(i)*9.));float cr=smoothstep(r*.42,r*.28,d);float cw=smoothstep(.50,.70,texture2D(uNoise,vP.xz*.06+vP.y*.045).g+.5*(texture2D(uNoise,g*.03).r-.5));float on=step(1.-cw*.8,h21(i+9.))*low*(1.-dead);float bz=smoothstep(r,r*.75,d)*on*(1.-smoothstep(5.,15.,length(uCam-vP)));alb=mix(alb,mix(alb,vec3(.42,.39,.34),.62)*mix(.9+.15*sin(an*7.+h21(i)*9.),.22,cr),bz*.7);vec2 dd=(f-o)/max(d,.01)*bz*mix(.55,-.6,cr);N=normalize(N+(abs(vN.y)>.7?vec3(dd.x,0.,dd.y):abs(vN.x)>abs(vN.z)?vec3(0.,dd.y,dd.x):vec3(dd.x,dd.y,0.)));}
  alb*=mix(vec3(1.),vec3(.52,.48,.47),dead*step(L,2.5));
  if(L==6.){float dry=smoothstep(uSea-1.,uSea+25.,vP.y);alb=mix(alb,vec3(dot(alb,vec3(.33)))*vec3(1.5,1.42,1.28)+.12,dry*.72);}
  wt=wetness(vP,up);}
 else wt=max(uWetO,uRain*.5);
 alb*=mix(1.,.55,wt*(1.-me));ro=mix(ro,.22,wt*.8);
 float sh=sunShadow();vec3 c=shade(vP,N,V,alb,ro,me,ao,sh,0.);
 if(em>.02){vec3 ec=L==8.?vec3(3.2,.62,.09):vec3(1.);float cr=L==8.?pow(h,2.2)*(.55+.45*sin(uTime*2.2+vO.y*3.+vSeed*20.)):1.;vec3 e=L==8.?ec*cr*em*2.4*(uStatic>.5?smoothstep(.42,.72,texture2D(uNoise,vec2(vP.x+vP.z,vP.y*.6)*.021).r)*1.8*smoothstep(16.,0.,vO.y):1.):(vC.b>vC.r?vec3(.35,1.1,1.5)*4.:vec3(4.5,1.05,.16)*1.8)*em;c+=e*uGlow*uEm;}
 if(uDis>0.)c+=uDisC*smoothstep(.09,0.,dn-uDis*.9-.05)*step(.02,uDis);
 c+=uHit*(.25+.75*pow(1.-max(dot(N,V),0.),2.));gl_FragColor=vec4(c,1.);}`;
export function objMat(o = {}) { const m = new THREE.ShaderMaterial({ lights: true, vertexShader: VS, fragmentShader: FS, uniforms: litU({ uTS: { value: o.ts ?? 0 }, uGlow: { value: 1 }, uDis: { value: 0 }, uStatic: { value: o.static ? 1 : 0 }, uWetO: { value: 0 }, uHit: { value: V3() }, uEm: { value: V3(1, 1, 1) }, uDisC: { value: V3(5, 1.2, .2) } }), side: o.double ? THREE.DoubleSide : THREE.FrontSide }); return m; }
const cache = {};
export function model(name) {
  if (cache[name]) return cache[name]; const m = A.man.models[name], b = blob('m/' + name), n = m.nv, R = m.rec; const at = (c, i) => b[c * n + i]; const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Uint8Array(n * 4), mat = new Uint8Array(n * 4), e = m.ext;
  for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) pos[i * 3 + c] = e[c] + (at(c * 2, i) | at(c * 2 + 1, i) << 8) / 65535 * (e[c + 3] - e[c]); let u = (at(6, i) << 24 >> 24) / 127, v = (at(7, i) << 24 >> 24) / 127, y = 1 - Math.abs(u) - Math.abs(v); if (y < 0) { const uu = (1 - Math.abs(v)) * (u >= 0 ? 1 : -1); v = (1 - Math.abs(u)) * (v >= 0 ? 1 : -1); u = uu; } const l = Math.hypot(u, y, v); nor[i * 3] = u / l; nor[i * 3 + 1] = y / l; nor[i * 3 + 2] = v / l; for (let c = 0; c < 4; c++) { col[i * 4 + c] = at(8 + c, i); mat[i * 4 + c] = at(12 + c, i); } }
  const at0 = { position: new THREE.BufferAttribute(pos, 3), normal: new THREE.BufferAttribute(nor, 3), col: new THREE.BufferAttribute(col, 4, true), mat: new THREE.BufferAttribute(mat, 4, true) };
  if (R === 24) { const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { let s = 0; for (let c = 0; c < 4; c++) { si[i * 4 + c] = at(16 + c, i); s += sw[i * 4 + c] = at(20 + c, i); } for (let c = 0; c < 4; c++) sw[i * 4 + c] /= s || 1; } at0.skinIndex = new THREE.BufferAttribute(si, 4); at0.skinWeight = new THREE.BufferAttribute(sw, 4); }
  let o = n * R; const lods = m.idx.map(len => { const I = new Uint16Array(len); let p = 0; for (let i = 0; i < len; i++) { const z = b[o + i] | b[o + i + len] << 8, d = z & 1 ? -((z + 1) >> 1) : z >> 1; p = (p + d) & 0xffff; I[i] = p; } o += len * 2; const g = new THREE.BufferGeometry(); for (const k in at0) g.setAttribute(k, at0[k]); g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingBox = new THREE.Box3(V3(e[0], e[1], e[2]), V3(e[3], e[4], e[5])); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); return g; });
  let col3 = null; if (m.col) { col3 = { ...m.col, data: b.subarray(o) }; } return cache[name] = { name, lods, bones: m.bones, col: col3, ext: e, extra: m.extra };
}
export function skinned(name, mat, lod = 0) {
  const m = model(name); const bones = m.bones.map(b => { const o = new THREE.Bone(); o.name = b[0]; return o; }), root = new THREE.Group(); m.bones.forEach((b, i) => { const p = b[1] < 0 ? null : m.bones[b[1]]; bones[i].position.set(b[2] - (p ? p[2] : 0), b[3] - (p ? p[3] : 0), b[4] - (p ? p[4] : 0)); bones[i].userData.rest = bones[i].position.clone(); (p ? bones[b[1]] : root).add(bones[i]); }); root.updateMatrixWorld(true);
  const sk = new THREE.Skeleton(bones), mesh = new THREE.SkinnedMesh(m.lods[lod], mat); mesh.bind(sk, new THREE.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh); const B = {}; bones.forEach(b => B[b.name] = b); return { root, mesh, B, bones, model: m };
}
// ---- 静的オブジェクト ----
export const staticMat = objMat({ static: true }); const depthMat = null; void depthMat;
const _v = V3(), _q = new THREE.Quaternion(), _s = V3(), _e = new THREE.Euler();
export class Statics {
  constructor(scene) { this.scene = scene; this.types = {}; this.cells = new Map(); this.CS = 32; this.last = V3(1e9, 0, 0); this.frustum = new THREE.Frustum(); this.t = 0; }
  add(name, x, y, z, ry = 0, s = 1, o = {}) {
    const m = model(name); let t = this.types[name]; if (!t) t = this.types[name] = { m, list: [], r: m.lods[0].boundingSphere.radius, c: m.lods[0].boundingSphere.center, mesh: [], far: o.far, mat: o.mat || staticMat };
    _e.set(o.rx || 0, ry, o.rz || 0, 'YXZ'); _q.setFromEuler(_e); const M = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.set(s, o.sy ? s * o.sy : s, s)); const c = t.c.clone().applyMatrix4(M); const it = { M, x: c.x, y: c.y, z: c.z, r: t.r * s, s, inv: null, m, on: true, name, o }; t.list.push(it);
    if (m.col && !o.nocol) { it.inv = M.clone().invert(); const C = this.CS, R = it.r; for (let j = Math.floor((c.z - R) / C); j <= Math.floor((c.z + R) / C); j++) for (let i = Math.floor((c.x - R) / C); i <= Math.floor((c.x + R) / C); i++) { const k = i * 4096 + j; let a = this.cells.get(k); if (!a) this.cells.set(k, a = []); a.push(it); } } return it;
  }
  finish() { for (const n in this.types) { const t = this.types[n]; t.lim = [1.9, 7, 26].map(k => Math.max(14, t.r * 3.4 * k) * Q.lodK); t.maxD = t.far || Math.max(170, t.r * 110) * Q.lodK; t.m.lods.forEach((g, l) => { const cap = Math.min(t.list.length, l === 0 ? 48 : l === 1 ? 200 : 1200); const im = new THREE.InstancedMesh(g, t.mat, cap); im.count = 0; im.frustumCulled = false; im.castShadow = l < 2; im.receiveShadow = true; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.scene.add(im); t.mesh.push(im); }); } }
  update(cam, dt) { // 視点が動いたら可視リストを作り直す
    this.t -= dt; const f = this.frustum.setFromProjectionMatrix(U_M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const p = cam.position; if (this.t > 0) return; this.t = .12;
    for (const n in this.types) { const t = this.types[n], cnt = t.mesh.map(() => 0); for (const it of t.list) { if (!it.on) continue; const dx = it.x - p.x, dy = it.y - p.y, dz = it.z - p.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) - it.r; if (d > t.maxD * it.s) continue; if (d > 60) { SPH.center.set(it.x, it.y, it.z); SPH.radius = it.r * 1.5 + 8; if (!f.intersectsSphere(SPH)) continue; } let l = d < t.lim[0] * it.s ? 0 : d < t.lim[1] * it.s ? 1 : 2; if (l >= t.mesh.length) l = t.mesh.length - 1; while (l < t.mesh.length - 1 && cnt[l] >= t.mesh[l].instanceMatrix.count) l++; const im = t.mesh[l]; if (cnt[l] >= im.instanceMatrix.count) continue; it.M.toArray(im.instanceMatrix.array, cnt[l]++ * 16); } t.mesh.forEach((im, i) => { im.count = cnt[i]; im.visible = cnt[i] > 0; if (cnt[i]) { im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, cnt[i] * 16); im.instanceMatrix.needsUpdate = true; } }); }
  }
  // 球と全静的物の衝突。押し出しベクトルを加算
  collide(p, r, out) { const a = this.cells.get(Math.floor(p.x / this.CS) * 4096 + Math.floor(p.z / this.CS)); if (!a) return false; let hit = false; for (const it of a) { if (!it.on) continue; const dx = p.x - it.x, dy = p.y - it.y, dz = p.z - it.z; if (dx * dx + dy * dy + dz * dz > (it.r + r) ** 2) continue; const q = LP.copy(p).add(out).applyMatrix4(it.inv), d = sample(it.m.col, q.x, q.y, q.z) * it.s; if (d < r) { const e = it.m.col.v * .5, c = it.m.col; let gx = sample(c, q.x + e, q.y, q.z) - sample(c, q.x - e, q.y, q.z), gy = sample(c, q.x, q.y + e, q.z) - sample(c, q.x, q.y - e, q.z), gz = sample(c, q.x, q.y, q.z + e) - sample(c, q.x, q.y, q.z - e); const l = Math.hypot(gx, gy, gz); if (l < 1e-5) continue; G.set(gx / l, gy / l, gz / l).transformDirection(it.M); out.addScaledVector(G, r - d); hit = true; if (G.y > this.up) { this.up = G.y; } } } return hit; }
  dist(p) { const a = this.cells.get(Math.floor(p.x / this.CS) * 4096 + Math.floor(p.z / this.CS)); let m = 1e3; if (a) for (const it of a) { if (!it.on) continue; const dx = p.x - it.x, dy = p.y - it.y, dz = p.z - it.z; if (dx * dx + dy * dy + dz * dz > (it.r + 3) ** 2) continue; LP.copy(p).applyMatrix4(it.inv); const d = sample(it.m.col, LP.x, LP.y, LP.z) * it.s; if (d < m) m = d; } return m; }
}
const U_M = new THREE.Matrix4(), SPH = new THREE.Sphere(), LP = V3(), G = V3();
function sample(c, x, y, z) { const v = c.v, d = c.d, u = (x - c.o[0]) / v, w = (y - c.o[1]) / v, t = (z - c.o[2]) / v; if (u < 0 || w < 0 || t < 0 || u >= d[0] - 1 || w >= d[1] - 1 || t >= d[2] - 1) return v * 3; const i = u | 0, j = w | 0, k = t | 0, a = u - i, b = w - j, e = t - k, D = c.data, X = d[0], Y = d[1], o = (k * Y + j) * X + i; const l0 = (D[o] * (1 - a) + D[o + 1] * a) * (1 - b) + (D[o + X] * (1 - a) + D[o + X + 1] * a) * b, o2 = o + X * Y, l1 = (D[o2] * (1 - a) + D[o2 + 1] * a) * (1 - b) + (D[o2 + X] * (1 - a) + D[o2 + X + 1] * a) * b; return ((l0 * (1 - e) + l1 * e) - 128) / 127 * v * 3; }
void hash2;
