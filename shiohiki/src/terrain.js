import { THREE, U, Q, V3, A, blob, litU } from './core.js'; import { COMMON, LIGHT, SHV, SHF, TRI } from './glsl.js'; import { perlin2, fbm2, clamp, lerp, sstep } from './noise.js'; import { HALF, WORLD, CITY } from './layout.js';
let H, N, C; export let AO, MASK; export const T = { pools: [], routes: [] };
export function loadTerrain() {
  const m = A.man.terrain, b = blob('terrain'); N = m.N; C = WORLD / N; H = new Float32Array(N * N); const q = new Int32Array(N * N), n2 = N * N;
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { const z = b[k] | (b[k + n2] << 8), d = z & 1 ? -((z + 1) >> 1) : z >> 1; const p = !j ? (i ? q[k - 1] : 0) : !i ? q[k - N] : q[k - 1] + q[k - N] - q[k - N - 1]; q[k] = p + d; H[k] = q[k] * m.Q + m.OFF; }
  AO = b.subarray(n2 * 2, n2 * 2 + m.A * m.A); MASK = b.subarray(n2 * 2 + m.A * m.A); T.pools = m.pools; T.routes = m.routes; T.A = m.A;
}
export const hRaw = (i, j) => H[(j < 0 ? 0 : j > N - 1 ? N - 1 : j) * N + (i < 0 ? 0 : i > N - 1 ? N - 1 : i)];
const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
export function road(x, z) { const u = (x + HALF) / WORLD * T.A - .5, v = (z + HALF) / WORLD * T.A - .5, i = clamp(Math.floor(u), 0, T.A - 2), j = clamp(Math.floor(v), 0, T.A - 2), a = u - i, b = v - j, k = j * T.A + i; return ((MASK[k] * (1 - a) + MASK[k + 1] * a) * (1 - b) + (MASK[k + T.A] * (1 - a) + MASK[k + T.A + 1] * a) * b) / 255; }
export function height(x, z) { // 細部ノイズ込みの高さ。描画と物理で共通
  const u = (x + HALF) / C, v = (z + HALF) / C, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; if (i < -4 || j < -4 || i > N + 4 || j > N + 4) return -160;
  const h = cr(cr(hRaw(i - 1, j - 1), hRaw(i, j - 1), hRaw(i + 1, j - 1), hRaw(i + 2, j - 1), a), cr(hRaw(i - 1, j), hRaw(i, j), hRaw(i + 1, j), hRaw(i + 2, j), a), cr(hRaw(i - 1, j + 1), hRaw(i, j + 1), hRaw(i + 1, j + 1), hRaw(i + 2, j + 1), a), cr(hRaw(i - 1, j + 2), hRaw(i, j + 2), hRaw(i + 1, j + 2), hRaw(i + 2, j + 2), a), b);
  const s = Math.min(1.4, Math.hypot(hRaw(i + 1, j) - hRaw(i, j), hRaw(i, j + 1) - hRaw(i, j)) / C); return h + (perlin2(x * .21, z * .21, 5) * .34 + perlin2(x * .55, z * .55, 6) * .13) * (.12 + s) * 1.5;
}
export const hFast = (x, z) => { const u = clamp((x + HALF) / C, 0, N - 1.01), v = clamp((z + HALF) / C, 0, N - 1.01), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + N] * (1 - a) + H[k + N + 1] * a) * b; };
export function normal(x, z, o = V3(), e = .6) { return o.set(height(x - e, z) - height(x + e, z), 2 * e, height(x, z - e) - height(x, z + e)).normalize(); }
export const slope = (x, z) => { const e = 2; return Math.hypot(hFast(x + e, z) - hFast(x - e, z), hFast(x, z + e) - hFast(x, z - e)) / (2 * e); };
const FR = `
precision highp float;precision highp int;precision highp sampler2DArray;
${SHF}${COMMON}${LIGHT}${TRI}
uniform sampler2D uTN2,uMask;varying vec3 vP;varying vec3 vNg;
struct G{vec3 a;float h;vec2 n;float r;float o;};
G lay(vec2 u,float L,float s){vec4 a=texture(uTA,vec3(u*s,L)),b=texture(uTN,vec3(u*s,L));return G(a.rgb,a.a,b.xy*2.-1.,b.z,b.w);}
G mg(G x,G y,float w){float a=x.h*.6+(1.-w),b=y.h*.6+w;float m=max(a,b)-.22;float p=max(a-m,0.),q=max(b-m,0.);float t=q/(p+q);return G(mix(x.a,y.a,t),mix(x.h,y.h,t),mix(x.n,y.n,t),mix(x.r,y.r,t),mix(x.o,y.o,t));}
void main(){vec2 wuv=(vP.xz+2048.)/4096.;vec4 nt=texture2D(uTN2,wuv);vec4 mk=texture2D(uMask,wuv);float dist=length(uCam-vP);
 vec3 N;N.xz=nt.xy*2.-1.;N.y=sqrt(max(.02,1.-dot(N.xz,N.xz)));N=normalize(mix(normalize(vNg),N,smoothstep(20.,90.,dist)*.8+.1));float ao=mk.r;float rd=mk.g,cv=mk.b;
 vec4 nz=texture2D(uNoise,vP.xz*.0031),nf=texture2D(uNoise,vP.xz*.023);float h=vP.y+(nz.r-.5)*22.+(nf.r-.5)*5.;float up=N.y;float far=smoothstep(40.,260.,dist);
 vec2 p=vP.xz;float alive=smoothstep(301.5,307.,h);
 // 段ごとの地面
 float w1=smoothstep(238.,252.,h),w2=smoothstep(176.,192.,h),w3=smoothstep(116.,132.,h),w4=smoothstep(52.,70.,h);
 G g;
 float moss=smoothstep(.45,.62,nf.g+.12*(1.-up)+cv*.1-.08);
 if(alive>.99){G a=lay(p,11.,.7),b=lay(p,15.,.36);g=mg(a,b,smoothstep(.42,.66,nz.g+(nf.g-.5)*.5));}
 else{G sand=lay(p,12.,.27);G peb=lay(p,13.,.40);peb.a*=.85+.5*nz.g;
  if(w2>.5){float cs=smoothstep(.45,.62,nz.g+(nf.r-.5)*.4);g=mg(sand,peb,cs);vec3 cc=mix(vec3(1.02,.97,.90),vec3(.86,.93,.95),nz.r);g.a*=cc;float cr=smoothstep(.54,.68,nf.g)*w1;vec3 cor=mix(vec3(.72,.36,.33),vec3(.60,.52,.30),nz.r);g.a=mix(g.a,dot(g.a,vec3(.4))*cor*1.7,cr*.5);if(w1<1.)g.a*=mix(vec3(.84,.82,.76),vec3(1.),w1);
   // 海藻の枯れた膜・貝殻だまり・湿った泥
   vec4 nm=texture2D(uNoise,p*.0072+.31);float mat=smoothstep(.50,.66,nm.r+(nf.g-.5)*.55);g.a=mix(g.a,g.a*vec3(.50,.52,.34),mat*.8);float mud=smoothstep(.52,.70,nm.g+(nf.r-.5)*.5-cv*.25+.1);g.a=mix(g.a,g.a*vec3(.52,.47,.42),mud*.75);float shl=smoothstep(.60,.72,texture2D(uNoise,p*.05).g+(nm.b-.5)*.3)*smoothstep(.4,.7,g.h);g.a=mix(g.a,vec3(.72,.66,.58),shl*.35);}
  else{G ash=lay(p,14.,.24);float as=mix(smoothstep(.40,.60,nz.g+(nf.r-.5)*.4+.25*(1.-w3)),1.,1.-w4);g=mg(peb,ash,as);g.a*=mix(vec3(.78,.74,.72),vec3(1.),w3);
   float hot=(1.-w3)*as*uAsh;g.a*=mix(1.,.72,hot);}
  if(alive>.01){G a=lay(p,11.,.7);g=mg(g,a,alive);}
  // 干上がった大地に緑が戻る
  float gr=uGreen*smoothstep(110.,190.,h)*smoothstep(.62,.40,nz.r+(nf.r-.5)*.5)*smoothstep(.62,.85,up);if(gr>.02&&alive<.98){G a=lay(p,11.,.7);a.a=mix(a.a,a.a*vec3(.92,1.05,.8),.5);g=mg(g,a,gr);}}
 // 海藻・苔の色むら
 float tide=0.;for(int i=0;i<5;i++){float l=i==0?300.:i==1?245.:i==2?185.:i==3?125.:60.;float d=vP.y-l+(nf.r-.5)*3.;tide=max(tide,smoothstep(7.,0.,abs(d+3.5))*step(uSea-2.,l));}
 // 道
 {G r=lay(p,0.,.19);r.a*=mix(vec3(1.12,1.06,.97),vec3(.62,.6,.6),1.-w3);r.a=mix(r.a,r.a*vec3(.42,.50,.22)+vec3(.02,.03,.0),(1.-smoothstep(.25,.62,r.h+(nf.r-.5)*.5))*mix(.45,.9,alive)*w3);float w=smoothstep(.25,.75,rd+(nf.g-.5)*.95+(nz.r-.5)*.5);if(w>.01)g=mg(g,r,w);}
 // 岩肌
 float rk=smoothstep(.80,.66,up+(nf.r-.5)*.22+(nz.g-.5)*.1);vec3 n=N;vec3 alb=g.a;float ro=g.r,oo=g.o;n=normalize(N+vec3(g.n.x,0.,g.n.y)*.95*(1.-far*.6));
 if(rk>.01){Srf s=tri(vP,N,1.,.125);Srf s2=tri(vP,N,1.,.029);vec3 ra=mix(s.a,s2.a,.5+.3*far)*1.12;float str=texture2D(uNoise,vec2(vP.y*.021+nz.r*.35,.3)).r;ra*=mix(vec3(.80,.78,.78),vec3(1.14,1.05,.94),smoothstep(.35,.65,str));ra*=mix(vec3(.55,.52,.52),vec3(1.),w3*.8+.2*w2);ra=mix(ra,ra*vec3(.86,.98,.70),alive*.5);
  float k=smoothstep(.25,.75,rk+(s.h-.5)*.6);alb=mix(alb,ra,k);ro=mix(ro,s.r,k);oo=mix(oo,s.o*mix(s2.o,1.,.4),k);n=normalize(mix(n,normalize(N+s.n*1.15*(1.-far*.5)+s2.n*1.3),k));}
 alb*=mix(.80,1.22,nz.a*0.+texture2D(uNoise,p*.0009).g);alb=mix(alb,alb*vec3(.34,.38,.27),tide*.62);
 // 水面下と渚は藻と砂泥
 float bl=smoothstep(uSea+.5,uSea-6.,vP.y);alb=mix(alb,alb*vec3(.80,.98,.82),bl*.5);
 float wt=wetness(vP,up);float pud=wt*smoothstep(.93,.985,up)*smoothstep(.50,.40,nf.g+(g.h-.5)*.25)*(1.-rk);alb*=mix(1.,.50,wt*(1.-pud*.3));ro=mix(ro,.30,wt*.75);ro=mix(ro,.05,pud);n=normalize(mix(n,vec3(0.,1.,0.),pud*.93));
 ao=mix(1.,ao,.85)*mix(1.,oo,.75)*(.86+.28*cv);
 vec3 V=normalize(uCam-vP);float sh=sunShadow();vec3 c=shade(vP,n,V,alb,ro,0.,ao,sh,0.);
 // 亀裂の熾火
 float em=(1.-w3)*uAsh*(1.-smoothstep(uSea+0.,uSea+2.,uSea*2.-vP.y));if(em>.01&&vP.y>uSea){float cr=texture(uTA,vec3(p*.24,14.)).a*(1.-rk)*(1.-smoothstep(.1,.4,rd));float pl=smoothstep(.50,.66,nf.g+(nz.r-.5)*.8)*(.7+.3*sin(uTime*.9+nz.g*30.));c+=vec3(2.6,.48,.06)*pow(cr,2.)*pl*em*1.6;}
 gl_FragColor=vec4(c,1.);}`;
export class Terrain {
  constructor(scene) {
    // GPU用: 高さ1024(R32F)、法線2048、マスク512
    const h = new Float32Array(1024 * 1024); for (let j = 0; j < 1024; j++) for (let i = 0; i < 1024; i++) { const k = j * 2 * N + i * 2; h[j * 1024 + i] = (H[k] + H[k + 1] + H[k + N] + H[k + N + 1]) / 4; }
    const ht = new THREE.DataTexture(h, 1024, 1024, THREE.RedFormat, THREE.FloatType); ht.needsUpdate = true; U.uHT.value = ht;
    const nb = new Uint8Array(N * N * 4); for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k += 4) { const x = (hRaw(i - 1, j) - hRaw(i + 1, j)) / (2 * C), z = (hRaw(i, j - 1) - hRaw(i, j + 1)) / (2 * C), l = 127.5 / Math.sqrt(1 + x * x + z * z); nb[k] = 127.5 + x * l; nb[k + 1] = 127.5 + z * l; nb[k + 3] = 255; }
    const nt = new THREE.DataTexture(nb, N, N); nt.minFilter = THREE.LinearMipmapLinearFilter; nt.magFilter = THREE.LinearFilter; nt.generateMipmaps = true; nt.anisotropy = 4; nt.needsUpdate = true;
    const m = T.A, mb = new Uint8Array(m * m * 4); for (let k = 0; k < m * m; k++) { mb[k * 4] = AO[k]; mb[k * 4 + 1] = MASK[k]; mb[k * 4 + 2] = MASK[k + m * m]; mb[k * 4 + 3] = 255; } const mt = new THREE.DataTexture(mb, m, m); mt.minFilter = mt.magFilter = THREE.LinearFilter; mt.needsUpdate = true; U.uMask = { value: mt };
    this.mat = new THREE.ShaderMaterial({ lights: true, uniforms: litU({ uTN2: { value: nt }, uMask: { value: mt } }), vertexShader: SHV + 'varying vec3 vP;varying vec3 vNg;attribute vec3 nrm;void main(){vec3 transformed=position;vec3 objectNormal=nrm;vec3 transformedNormal=normalMatrix*nrm;vec4 worldPosition=modelMatrix*vec4(position,1.);vP=worldPosition.xyz;vNg=nrm;gl_Position=projectionMatrix*viewMatrix*worldPosition;\n#include <shadowmap_vertex>\n}', fragmentShader: FR });
    this.group = new THREE.Group(); scene.add(this.group); this.map = new Map(); this.S = Q.seg; const S = this.S, V = S + 1; const idx = []; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = j * V + i; (i + j) & 1 ? idx.push(a, a + V, a + 1, a + 1, a + V, a + V + 1) : idx.push(a, a + V, a + V + 1, a, a + V + 1, a + 1); }
    let o = V * V; const sk = (f, flip) => { for (let i = 0; i < S; i++) { const a = f(i), b = f(i + 1), c = o + i, d = o + i + 1; flip ? idx.push(a, b, c, b, d, c) : idx.push(a, c, b, b, c, d); } o += V; }; sk(i => i, true); sk(i => S * V + i, false); sk(i => i * V, false); sk(i => i * V + S, true); this.edge = [i => i, i => S * V + i, i => i * V, i => i * V + S]; this.index = new THREE.BufferAttribute(new Uint16Array(idx), 1); this.pool = []; this.queue = [];
  }
  build(x0, z0, sz) {
    const S = this.S, V = S + 1, n = V * V + V * 4, st = sz / S; const p = new Float32Array(n * 3), nr = new Float32Array(n * 3), hh = this.tmp || (this.tmp = new Float32Array((V + 2) * (V + 2))); const f = st <= 3 ? height : hFast; let mn = 1e9, mx = -1e9;
    for (let j = -1; j <= V; j++) for (let i = -1; i <= V; i++) hh[(j + 1) * (V + 2) + i + 1] = f(x0 + i * st, z0 + j * st);
    for (let j = 0, k = 0; j < V; j++) for (let i = 0; i < V; i++, k += 3) { const q = (j + 1) * (V + 2) + i + 1, h = hh[q]; if (h < mn) mn = h; if (h > mx) mx = h; p[k] = x0 + i * st; p[k + 1] = h; p[k + 2] = z0 + j * st; const nx = hh[q - 1] - hh[q + 1], nz = hh[q - V - 2] - hh[q + V + 2], l = 1 / Math.sqrt(nx * nx + nz * nz + 4 * st * st); nr[k] = nx * l; nr[k + 1] = 2 * st * l; nr[k + 2] = nz * l; }
    let o = V * V; for (const e of this.edge) for (let i = 0; i < V; i++, o++) { const s = e(i) * 3, d = o * 3; p[d] = p[s]; p[d + 1] = p[s + 1] - st * 1.6 - 1; p[d + 2] = p[s + 2]; nr[d] = nr[s]; nr[d + 1] = nr[s + 1]; nr[d + 2] = nr[s + 2]; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('nrm', new THREE.BufferAttribute(nr, 3)); g.setIndex(this.index); g.boundingSphere = new THREE.Sphere(V3(x0 + sz / 2, (mn + mx) / 2, z0 + sz / 2), Math.hypot(sz * .71, (mx - mn) / 2 + st * 2)); const m = new THREE.Mesh(g, this.mat); m.receiveShadow = true; m.castShadow = sz <= 64; m.matrixAutoUpdate = false; m.visible = false; this.group.add(m); return m;
  }
  update(cam, budget = 3) {
    const want = [], k = 1.15 * Q.lodK, minS = 64; const rec = (x, z, s) => { const dx = Math.max(0, Math.abs(cam.x - x - s / 2) - s / 2), dz = Math.max(0, Math.abs(cam.z - z - s / 2) - s / 2); const dy = Math.max(0, cam.y - 420); const d = Math.hypot(dx, dy, dz); if (s > minS && d < s * k) { const h = s / 2; rec(x, z, h); rec(x + h, z, h); rec(x, z + h, h); rec(x + h, z + h, h); } else want.push([x, z, s, d]); };
    rec(-2048, -2048, 4096); let left = budget; const keep = new Set(), missing = []; for (const w of want) { const id = w[0] + ',' + w[1] + ',' + w[2]; keep.add(id); if (!this.map.has(id)) missing.push([w, id]); }
    missing.sort((a, b) => a[0][3] - b[0][3]); for (const [w, id] of missing) { if (left-- <= 0) break; this.map.set(id, this.build(w[0], w[1], w[2])); }
    const done = missing.length <= budget; if (done) { for (const [id, m] of this.map) { const on = keep.has(id); m.visible = on; if (!on) { m.life = (m.life || 0) + 1; if (m.life > 400) { this.group.remove(m); m.geometry.setIndex(null); m.geometry.dispose(); this.map.delete(id); } } else m.life = 0; } } return done;
  }
}
