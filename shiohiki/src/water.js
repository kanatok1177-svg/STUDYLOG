import { THREE, U, Q, V3, fsMat, fs, rt, withU } from './core.js'; import { COMMON } from './glsl.js'; import { rng } from './noise.js'; import { hFast } from './terrain.js';
// 波の定義は CPU(船・泳ぎ) と GPU で共通
export const WAVES = [[.92, .39, 61, .30], [.70, -.71, 43, .22], [1, .05, 29, .17], [.25, .97, 19, .11], [.80, .60, 12.5, .075], [-.35, .94, 8.1, .045]].map(([x, z, L, a]) => { const l = Math.hypot(x, z), k = 2 * Math.PI / L; return { x: x / l, z: z / l, k, w: Math.sqrt(9.8 * k), a }; });
export const SW = { amp: { value: 1 } };
const att = (x, z) => { const d = U.uSea.value - hFast(x, z); return Math.max(.06, Math.min(1, d / 14)); };
export function waveH(x, z, a = att(x, z)) { let h = 0; const t = U.uTime.value; for (const w of WAVES) h += w.a * Math.sin(w.k * (x * w.x + z * w.z) - w.w * t); return U.uSea.value + h * a * SW.amp.value; }
const WG = `const int NW=6;const vec4 WV[6]=vec4[6](${WAVES.map(w => `vec4(${w.x.toFixed(4)},${w.z.toFixed(4)},${w.k.toFixed(5)},${w.a.toFixed(4)})`)});const float WO[6]=float[6](${WAVES.map(w => w.w.toFixed(4))});`;
export class Water {
  constructor(r, scene) {
    this.r = r; const R = rng(77); const ks = []; for (let i = 0; i < 44; i++) { const m = 3 * Math.pow(12, i / 43), a = (R() - .5) * 2.6 + .4, x = Math.round(Math.cos(a) * m), z = Math.round(Math.sin(a) * m), k = Math.hypot(x, z) || 1; ks.push(`vec4(${x}.,${z}.,${(.052 / Math.pow(k, 1.12) * (.6 + R() * .8)).toFixed(5)},${(R() * 6.28).toFixed(3)})`); }
    this.det = rt(256, 256, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4 });
    this.dm = fsMat(`uniform float uTime;const vec4 K[44]=vec4[44](${ks});void main(){vec3 s=vec3(0.);float v=0.;for(int i=0;i<44;i++){vec2 k=K[i].xy;float kl=length(k);float w=sqrt(9.8*6.2832/19.*kl);float p=6.2832*dot(k,vUv)+K[i].w-w*uTime;float A=K[i].z;float g=6.2832*kl/19.;s.xy+=A*g*cos(p)*k/kl*7.;s.z+=A*sin(p)*7.;}O=vec4(s,dot(s.xy,s.xy));}`, { uTime: U.uTime });
    this.u = withU({ uScene: { value: null }, uDepth: { value: null }, uRes: { value: new THREE.Vector2() }, uIVP: { value: new THREE.Matrix4() }, uVP: { value: new THREE.Matrix4() }, uDet: { value: this.det.texture }, uAmp: SW.amp, uNF: { value: new THREE.Vector2(.1, 9000) }, uLv: { value: 0 }, uWakeP: { value: Array.from({ length: 24 }, () => new THREE.Vector4(0, 0, 0, 0)) } });
    const vs = `precision highp float;precision highp int;${COMMON}${WG}uniform float uAmp,uLv;out vec3 vW;out vec2 vQ;out float vC;out float vA;
void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz;
#ifdef POOL
 vQ=p.xz;vC=0.;vA=.03;p.y+=.01*sin(p.x*.8+uTime)*cos(p.z*.7+uTime*.8);
#else
 vec2 q=p.xz;vQ=q;float d=uSea-terrH(q);float at=clamp(d/14.,.06,1.)*uAmp;float L=length(q-uCam.xz);vA=at;p.y=uSea;float c=0.;
 for(int i=0;i<NW;i++){float lam=6.2832/WV[i].z;float f=at*(1.-smoothstep(lam*14.,lam*40.,L));float ph=WV[i].z*dot(q,WV[i].xy)-WO[i]*uTime;float A=WV[i].w*f;p.y+=A*sin(ph);p.xz+=WV[i].xy*A*.85*cos(ph);c+=A*sin(ph);}
 vC=c;
#endif
 vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
    const fsrc = `precision highp float;precision highp int;precision highp sampler2D;\n${COMMON}${WG}
uniform sampler2D uScene,uDepth,uDet;uniform vec2 uRes,uNF;uniform mat4 uIVP,uVP;uniform float uAmp,uLv;uniform vec4 uWakeP[24];in vec3 vW;in vec2 vQ;in float vC;in float vA;layout(location=0) out vec4 O;
vec3 wpos(vec2 uv){float z=texture(uDepth,uv).r;vec4 p=uIVP*vec4(vec3(uv,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec2 uv=gl_FragCoord.xy/uRes;float zs=texture(uDepth,uv).r;if(zs<gl_FragCoord.z-1e-7)discard;
 vec3 V=uCam-vW;float D=length(V);V/=D;bool under=uCam.y<vW.y;
#ifdef POOL
 float lv=vW.y;if(uSea>lv+.3)discard;vec2 sl=vec2(0.);float dA=.35;
#else
 float lv=uSea;vec2 sl=vec2(0.);for(int i=0;i<NW;i++){float lam=6.2832/WV[i].z;float A=WV[i].w*vA*(1.-smoothstep(lam*30.,lam*110.,D));sl+=WV[i].xy*WV[i].z*A*cos(WV[i].z*dot(vQ,WV[i].xy)-WO[i]*uTime);}float dA=mix(.55,1.,min(uAmp,1.))*(.35+.65*clamp(vA/max(uAmp,.01)*3.,0.,1.));
#endif
 vec4 d1=texture(uDet,vQ/19.),d2=texture(uDet,vQ.yx*vec2(1.,-1.)/6.1+.3),d3=texture(uDet,vQ/83.+uTime*.004);
 vec2 s=sl+dA*(d1.xy*.55*(1.-smoothstep(60.,500.,D)*.6)+d2.yx*vec2(-1.,1.)*.30*(1.-smoothstep(20.,110.,D))+d3.xy*.42);
 if(uRain>.01&&D<45.){vec2 g=vQ*2.2;vec2 i=floor(g);vec2 f=fract(g)-.5;float t=fract(uTime*1.3+h21(i));float r=length(f+(h22(i)-.5)*.5);float w=sin((r-t*.6)*50.)*exp(-pow((r-t*.6)*14.,2.))*(1.-t);s+=normalize(f+1e-4)*w*uRain*.5*(1.-D/45.);}
 // 航跡と波紋
 float wk=0.;for(int i=0;i<24;i++){vec4 w=uWakeP[i];if(w.w<=0.)continue;vec2 q=vQ-w.xy;float r=length(q);float R=w.z;if(r<R+2.){float a=w.w;float e=exp(-pow((r-R)*2.2/(1.+R*.25),2.))*a;s+=q/max(r,.1)*e*.35*sin((r-R)*5.);wk+=e*.6+a*.5*smoothstep(R,0.,r)*step(R,3.);}}
 float var=.0012+dA*dA*.013*smoothstep(10.,400.,D)+dot(sl,sl)*.02;
 vec3 N=normalize(vec3(-s.x,1.,-s.y));if(D>200.)N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(200.,3000.,D)*.72));
 vec3 c;vec3 scat=waterScat();
 if(under){vec3 n=-N;float eta=1.33;vec3 I=-V;vec3 R=refract(I,n,eta);float F=1.;vec3 sky=vec3(0.);if(dot(R,R)>.01){float nv=max(dot(-I,n),0.);F=.02+.98*pow(1.-max(dot(R,-n),0.),5.);sky=dome(R,0.).rgb*vec3(.75,.95,1.)+uSunCol*pow(max(dot(R,uSunDir),0.),350.)*8.;}vec3 uw=uwCol()*mix(.55,1.25,smoothstep(-1.,.6,-V.y));c=mix(sky,uw,F);vec3 T=exp(-WABS*D);c=c*T+uw*(1.-T);O=vec4(c,1.);return;}
 float nv=max(dot(N,V),.03);
 // 屈折
 vec3 P0=wpos(uv);float th0=length(P0-uCam)-D;vec2 off=N.xz*vec2(.9,.9)*min(th0*.12,1.)*.09/(1.+D*.03);vec2 u2=clamp(uv+off,vec2(.002),vec2(.998));vec3 P1=wpos(u2);float th=length(P1-uCam)-D;if(th<.02||P1.y>vW.y+.1){u2=uv;P1=P0;th=th0;}
 float vd=max(vW.y-P1.y,0.);vec3 rf=texture(uScene,u2).rgb;vec3 T=exp(-WABS*th*1.05);
#ifdef POOL
 T=exp(-WABS*th*.8);
#endif
 float sss=pow(max(dot(-V,uSunDir),0.),3.)*max(vC+.25,0.)*.8+max(vC,0.)*.22;
 vec3 body=scat+uSunCol*vec3(.006,.060,.058)*sss*max(uSunDir.y+.15,0.)*(1.-uNight*.5);
 c=rf*T+body*(1.-T);
 // 反射
 vec3 R=reflect(-V,N);R.y=abs(R.y)*.98+.012;vec3 rc=dome(R,clamp(1.+var*60.,0.,5.)).rgb;
#ifdef SSR
 if(D<900.){vec3 p=vW+N*.05;float st=max(.6,D*.035);vec4 hit=vec4(0.);float j=h21(gl_FragCoord.xy+fract(uTime)*17.);p+=R*st*j;for(int i=0;i<18;i++){p+=R*st;st*=1.22;vec4 q=uVP*vec4(p,1.);if(q.w<=0.)break;vec2 w=q.xy/q.w*.5+.5;if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)break;float z=texture(uDepth,w).r;float pz=q.z/q.w*.5+.5;if(z<pz&&z<.99999){vec4 h=uIVP*vec4(vec3(w,z)*2.-1.,1.);vec3 hp=h.xyz/h.w;if(distance(hp,uCam)>length(p-uCam)-st*2.6&&hp.y>lv-.2){vec2 e=smoothstep(vec2(0.),vec2(.12),w)*smoothstep(vec2(0.),vec2(.12),1.-w);hit=vec4(applyFog(texture(uScene,w).rgb,hp),e.x*e.y);}break;}}rc=mix(rc,min(hit.rgb,vec3(12.)),hit.a);}
#endif
 float F=.02+.98*pow(1.-nv,5.)/(1.+var*22.);F*=mix(1.,.8,smoothstep(300.,3000.,D));c=mix(c,rc,F);
 // 太陽のきらめき
 float vis=sunVis(vW)*cloudSh(vW);vec3 H=normalize(V+uSunDir);float a2=var*1.9+.00035;float ch=max(dot(N,H),0.);float tn=(1.-ch*ch)/(ch*ch+1e-5);float g=exp(-tn/a2)/(PI*a2*ch*ch*ch*ch+1e-5);c+=uSunCol*vis*min(g,220.)*(.02+.98*pow(1.-max(dot(V,H),0.),5.))*.22*max(uSunDir.y+.1,0.);
 // 泡
 vec4 fa=texture(uNoise,vQ*.11+s*.05+uTime*.004),fb=texture(uNoise,vQ*.037-uTime*.003);float ft=fa.a*.75+.35*fb.a;float foam=0.;
#ifndef POOL
 float bd=uSea-terrH(vQ);vec2 gs=vec2(terrH(vQ+vec2(4.,0.)),terrH(vQ+vec2(0.,4.)))-uSea+bd;float stp=smoothstep(.02,.16,length(gs)*.25);float sh=smoothstep(4.5,0.,bd)*step(-2.,bd);float ph=bd*1.5+uTime*.75+fb.r*5.;float ln=pow(max(0.,sin(ph)),7.)*smoothstep(5.,.4,bd)*(.45+.8*fb.g)*(.25+.75*stp);foam+=ln*1.1*sh+smoothstep(1.1,0.,vd)*.75*smoothstep(8.,2.,bd)*stp;
 foam+=smoothstep(.34,.95,vC/(.45+.35*uAmp))*uAmp*.9*(.3+fb.a)+max(0.,uAmp-1.2)*.22*fb.a;
#else
 float stp=.6;
#endif
 foam+=smoothstep(.30,.0,vd)*.55*stp+wk;foam=clamp(foam,0.,1.3)*smoothstep(.18+.5*(1.-min(foam,1.)),.95,ft+foam*.38);foam=min(foam,1.)*(1.-smoothstep(500.,1600.,D)*.7);
 vec3 fc=vec3(.86,.9,.9)*(uSunCol*vis*max(dot(N,uSunDir)*.6+.3*max(uSunDir.y,0.),0.)/PI+uAmbSky*.55);c=mix(c,fc,foam*.9);
 for(int i=0;i<4;i++){vec3 L=uPL[i].xyz-vW;float d2=dot(L,L),r=uPL[i].w;if(r<=0.||d2>r*r)continue;float dd=sqrt(d2);vec3 h=normalize(V+L/dd);float hn=max(dot(N,h),0.);c+=uPLc[i]*pow(1.-d2/(r*r),2.)/(d2+1.)*(pow(hn,160.)*3.+.05*vec3(.2,.7,.7));}
 O=vec4(applyFog(c,vW),1.);}`;
    const mk = def => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: this.u, vertexShader: vs, fragmentShader: fsrc, defines: def, side: THREE.DoubleSide });
    const rn = CFGR(), sg = Q.px >= 1200 ? 220 : 150, p = [], ix = []; rn.forEach((r0, i) => { for (let j = 0; j < sg; j++) { const a = (j + (i & 1) * .5) / sg * Math.PI * 2; p.push(Math.cos(a) * r0, 0, Math.sin(a) * r0); } }); for (let i = 0; i < rn.length - 1; i++) for (let j = 0; j < sg; j++) { const a = i * sg + j, b = i * sg + (j + 1) % sg; ix.push(a, b, a + sg, b, b + sg, a + sg); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); this.mesh = new THREE.Mesh(g, mk(Q.ssr ? { SSR: 1 } : {})); this.mesh.frustumCulled = false; scene.add(this.mesh); this.scene = scene; this.poolMat = mk({ POOL: 1 }); this.pools = [];
  }
  addPools(list) { const g = new THREE.CircleGeometry(1, 40); g.rotateX(-Math.PI / 2); for (const [x, z, r, y] of list) { const m = new THREE.Mesh(g, this.poolMat); m.position.set(x, y, z); m.scale.set(r * 1.42, 1, r * 1.42); m.frustumCulled = true; this.scene.add(m); this.pools.push(m); } }
  update(cam) { fs(this.r, this.dm, this.det); this.mesh.position.set(cam.x, 0, cam.z); for (const p of this.pools) p.visible = p.position.y > U.uSea.value + .3 && p.position.distanceTo(cam) < 900; }
}
function CFGR() { const n = Q.px >= 1200 ? 190 : 130, a = []; for (let i = 0; i < n; i++) a.push(.3 * Math.pow(26000, i / (n - 1)) + i * .16); return a; }
