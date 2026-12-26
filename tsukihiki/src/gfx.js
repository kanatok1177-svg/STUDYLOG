// 描画の土台:共有ユニフォーム・質感パッチ・空・水・仕上げ
import * as THREE from 'three';
import { clamp, lerp, ss, rng, TAU } from './util.js';
import { heights, N, SIZE, HALF, tide, life } from './world.js';

const C = (s) => new THREE.Color(s);
export const U = {
  uTime: { value: 0 }, uTide: { value: new THREE.Vector4(0, 0, 15, 62) }, uBase: { value: -6 }, uTideV: { value: 0 },
  uLife: { value: null }, uHgt: { value: null }, uNoise: { value: null },
  uMoon: { value: new THREE.Vector3(0, 60, 0) }, uMoonCol: { value: C('#fff0c8') }, uMoonPow: { value: 1 },
  uTop: { value: C('#060b2e') }, uMid: { value: C('#17306e') }, uHor: { value: C('#3f7fae') }, uGlow: { value: C('#000') }, uGlowDir: { value: new THREE.Vector3(-.6, 0, -.8).normalize() },
  uKey: { value: C('#fff') }, uFog: { value: 1 / 760 }, uUnder: { value: 0 }, uNight: { value: 1 }, uAurora: { value: 0 }, uDay: { value: 0 }, uCam: { value: new THREE.Vector3() },
  uSunDir: { value: new THREE.Vector3(-.62, .42, .6).normalize() }, uPlayer: { value: new THREE.Vector4(0, 0, 0, 0) },
};

export const GL_COMMON = /* glsl */`
uniform float uTime,uBase,uFog,uUnder,uNight,uMoonPow,uTideV,uDay;
uniform vec4 uTide,uPlayer; uniform sampler2D uLife,uHgt,uNoise;
uniform vec3 uMoon,uMoonCol,uTop,uMid,uHor,uGlow,uGlowDir,uKey,uCam,uSunDir;
float tideW(vec2 p){ vec2 q=(p-uTide.xy)/uTide.w; float d=dot(q,q); return uBase+uTide.z/(1.+d*d); }
float wav(vec2 p){ return .34*sin(.09*p.x+.04*p.y+1.1*uTime)+.22*sin(-.05*p.x+.13*p.y+1.5*uTime)+.13*sin(.21*p.x-.17*p.y+2.1*uTime); }
vec3 skyCol(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(uHor,uMid,smoothstep(0.,.3,h)); c=mix(c,uTop,smoothstep(.18,.85,h));
  float g=max(dot(normalize(vec3(d.x,.0001,d.z)),uGlowDir),0.); c+=uGlow*(g*g*.75+.25*g)*exp(-h*4.2); return c; }
vec3 atmos(vec3 c, vec3 wp){
  vec3 v=wp-uCam; float D=length(v); vec3 d=v/max(D,.001);
  float f=1.-exp(-pow(D*uFog,1.6)); f*=mix(1.,.72,smoothstep(0.,90.,wp.y));
  vec3 fc=skyCol(vec3(d.x,max(d.y,.015),d.z)); float md=max(dot(d,normalize(uMoon-uCam)),0.); fc+=uMoonCol*uMoonPow*(pow(md,24.)*.12);
  vec3 a=mix(c,fc,f);
  float fu=1.-exp(-D*.0135); vec3 uc=mix(vec3(.01,.10,.17),vec3(.10,.46,.52),clamp(d.y*.6+.5,0.,1.))*(.5+.5*uMoonPow+uDay*.5);
  vec3 b=mix(c*mix(vec3(1.),vec3(.5,.9,1.),.6),uc,fu);
  return mix(a,b,uUnder); }
float caus(vec2 p){ float a=texture2D(uNoise,p*.045+vec2(uTime*.013,uTime*.009)).b, b=texture2D(uNoise,p*.051-vec2(uTime*.011,-uTime*.012)).b; float m=min(a,b); return pow(1.-m,7.)*3.2; }
`;

// 繰り返せるノイズ画像 R:もくもく G:細かい B:セル A:粒
function noiseTex() {
  const S = 256, d = new Uint8Array(S * S * 4), R = rng(5);
  const lay = (n) => { const g = new Float32Array(n * n); for (let i = 0; i < n * n; i++) g[i] = R(); return (x, y) => { x *= n; y *= n; const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const q = (a, b) => g[((b % n + n) % n) * n + ((a % n + n) % n)]; return lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v); }; };
  const L = [4, 8, 16, 32].map(lay), M = [24, 48, 96].map(lay);
  const cn = 14, cp = []; for (let i = 0; i < cn * cn; i++) cp.push([R(), R()]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, k = (y * S + x) * 4;
    d[k] = 255 * clamp((L[0](u, v) * .45 + L[1](u, v) * .28 + L[2](u, v) * .17 + L[3](u, v) * .1 - .5) * 1.5 + .5);
    d[k + 1] = 255 * (M[0](u, v) * .5 + M[1](u, v) * .3 + M[2](u, v) * .2);
    let b = 9; const cx = Math.floor(u * cn), cy = Math.floor(v * cn);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const c = cp[((cy + j + cn) % cn) * cn + (cx + i + cn) % cn]; const dx = cx + i + c[0] - u * cn, dy = cy + j + c[1] - v * cn; b = Math.min(b, dx * dx + dy * dy); }
    d[k + 2] = 255 * clamp(1 - Math.sqrt(b)); d[k + 2] = 255 - d[k + 2]; d[k + 3] = 255 * R();
  }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
export function initTextures() {
  U.uNoise.value = noiseTex();
  const h = new Uint16Array(N * N); for (let i = 0; i < N * N; i++) h[i] = THREE.DataUtils.toHalfFloat(heights[i]);
  const t = new THREE.DataTexture(h, N, N, THREE.RedFormat, THREE.HalfFloatType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; U.uHgt.value = t;
  U.uLife.value = life.tex;
}

// ---- 共通マテリアル ----
// opts: life(色が戻る) sway(ゆれ) terrain fadeAt(距離で縮む) glow(自発光の強さ) rim flat side
export function mat(opts = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: opts.vc !== false, color: opts.color || '#fff', side: opts.side || THREE.FrontSide, transparent: !!opts.transparent, opacity: opts.opacity ?? 1, flatShading: !!opts.flat, depthWrite: opts.depthWrite ?? true });
  m.userData.u = { uGlowK: { value: opts.glow || 0 }, uTint: { value: C('#fff') }, uFlash: { value: 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      uniform float uTime,uBase; uniform vec4 uTide; uniform vec3 uCam; varying vec3 vWP; varying vec3 vWN; ${opts.glowAttr ? 'attribute float aGlow; varying float vGlow;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      ${opts.glowAttr ? 'vGlow=aGlow;' : ''}
      vec3 ip=vec3(0.);
      #ifdef USE_INSTANCING
        ip=instanceMatrix[3].xyz;
      #endif
      ${opts.sway ? `{ vec4 wq=modelMatrix*vec4(ip,1.); vec2 q=(wq.xz-uTide.xy)/uTide.w; float dd=dot(q,q); float W=uBase+uTide.z/(1.+dd*dd); float un=smoothstep(0.,2.,W-wq.y);
        float k=position.y*position.y*${(opts.sway).toFixed(3)}*(.35+un*1.6);
        transformed.x+=sin(uTime*(.9+un*.4)+wq.x*.21+wq.z*.13+position.y*.55)*k; transformed.z+=cos(uTime*.8+wq.z*.19+position.y*.5)*k; }` : ''}
      ${opts.fadeAt ? `{ vec3 wq=(modelMatrix*vec4(ip,1.)).xyz; float dd=distance(wq,uCam); transformed*=1.-smoothstep(${(opts.fadeAt * .82).toFixed(1)},${opts.fadeAt.toFixed(1)},dd); ${opts.near ? 'transformed*=smoothstep(2.2,5.2,distance(wq.xz,uCam.xz));' : ''} }` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w=vec4(transformed,1.); vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
        w=instanceMatrix*w; wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*wn); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      ${GL_COMMON}
      uniform float uGlowK,uFlash; uniform vec3 uTint; varying vec3 vWP; varying vec3 vWN; ${opts.glowAttr ? 'varying float vGlow;' : ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb*=uTint;
      vec4 LF=texture2D(uLife,vWP.xz/${SIZE.toFixed(1)}+.5); float lf=LF.r, wetm=LF.g;
      ${opts.terrain ? `
      vec4 n1=texture2D(uNoise,vWP.xz*.011), n2=texture2D(uNoise,vWP.xz*.09), n3=texture2D(uNoise,vWP.xz*.006+.37);
      float flat_=smoothstep(.72,.9,vWN.y);
      lf=smoothstep(.25,.75,lf+(n2.r-.5)*.55+(n1.g-.5)*.3);
      float lum=dot(diffuseColor.rgb,vec3(.3,.5,.2));
      vec3 dead=mix(vec3(.62,.42,.36),vec3(.98,.80,.66),clamp(lum*1.5+.08,0.,1.)); dead=mix(vec3(.36,.24,.30),dead,flat_*.75+.25);
      diffuseColor.rgb=mix(dead,diffuseColor.rgb*1.12,lf);
      float rip=sin(dot(vWP.xz,vec2(1.05,.55))*1.3+n1.r*26.+n2.r*3.); float near=1.-smoothstep(25.,95.,distance(vWP,uCam));
      diffuseColor.rgb*=1.+(rip*.045*near+(n2.g-.5)*.34+(n1.r-.5)*.34)*flat_;
      float st=sin(vWP.y*1.7+n1.r*9.+n2.r*2.); diffuseColor.rgb*=1.+(smoothstep(.1,.5,st)*.16-.08+(n2.g-.5)*.3)*(1.-flat_);
      float crack=(1.-lf)*flat_*near*smoothstep(.80,.97,texture2D(uNoise,vWP.xz*.028+n2.rg*.02).b)*0.; diffuseColor.rgb*=1.-crack*.3;
      float spk=step(.985,texture2D(uNoise,floor(vWP.xz*5.)/256.).a)*near*flat_;
      ` : ''}
      ${opts.tex ? `{ vec3 aw=pow(abs(vWN),vec3(3.)); aw/=aw.x+aw.y+aw.z; float a1=texture2D(uNoise,vWP.zy*.11).r*aw.x+texture2D(uNoise,vWP.xz*.11).r*aw.y+texture2D(uNoise,vWP.xy*.11).r*aw.z, a2=texture2D(uNoise,vWP.zy*.42).g*aw.x+texture2D(uNoise,vWP.xz*.42).g*aw.y+texture2D(uNoise,vWP.xy*.42).g*aw.z; diffuseColor.rgb*=1.+((a1-.5)*.62+(a2-.5)*.62)*${(+opts.tex).toFixed(2)}; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.12,1.02)+.03,smoothstep(.55,.95,vWN.y+(a2-.5)*.5)*.5*${(+opts.tex).toFixed(2)}); }` : ''}
      ${opts.life ? `{ float lum=dot(diffuseColor.rgb,vec3(.3,.5,.2)); vec3 dead=mix(vec3(.55,.42,.42),vec3(1.,.90,.82),clamp(lum*1.3+.15,0.,1.)); lf=smoothstep(.2,.8,lf); diffuseColor.rgb=mix(dead,diffuseColor.rgb*1.15,lf); }` : ''}
      float Wf=tideW(vWP.xz)+wav(vWP.xz)*.8; float undr=smoothstep(-.05,.5,Wf-vWP.y);
      ${opts.terrain ? 'diffuseColor.rgb*=1.-.30*wetm*(1.-undr*.5);' : ''}`)
      .replace('#include <opaque_fragment>', `
      { vec3 al=diffuseColor.rgb; vec3 V=normalize(uCam-vWP); vec3 Nn=normalize(vWN);
        vec3 tm=uMoon-vWP; float md=length(tm); float ml=uMoonPow*(.35+.65*max(dot(Nn,tm/md),0.))/(1.+md*md/2600.);
        outgoingLight+=al*uMoonCol*ml*1.1;
        float rim=pow(1.-max(dot(Nn,V),0.),3.); outgoingLight+=rim*${(opts.rim ?? .16).toFixed(2)}*mix(uHor,uMoonCol,.35)*(.35+al);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(.42,.86,.98),undr*.55);
        float cd=smoothstep(0.,1.5,Wf-vWP.y)*exp(-max(Wf-vWP.y,0.)*.028); outgoingLight+=al*caus(vWP.xz+vWP.y*.4)*cd*vec3(.55,.95,.85)*(.25+uMoonPow*.55+uDay*.5)*(.3+.7*max(Nn.y,0.));
        ${opts.terrain ? `outgoingLight+=vec3(.16,.95,.85)*spk*(lf*.55*uNight+wetm*.5)*(.6+.4*sin(uTime*2.+vWP.x*3.));
        float em=smoothstep(.62,.8,n3.r)*lf*uNight; outgoingLight+=al*em*vec3(.1,.35,.42);` : ''}
        ${opts.life ? 'outgoingLight+=al*lf*(.10+uNight*.16);' : ''}
        outgoingLight+=al*uGlowK*${opts.glowAttr ? 'vGlow' : '1.'}; outgoingLight+=uFlash*vec3(.7,1.,1.); }
      #include <opaque_fragment>
      gl_FragColor.rgb=atmos(gl_FragColor.rgb,vWP);`)
      .replace('#include <fog_fragment>', '');
  };
  m.customProgramCacheKey = () => JSON.stringify([opts.near, opts.tex, opts.terrain, opts.life, opts.sway, opts.fadeAt, opts.rim, opts.glowAttr]);
  return m;
}
// 自前シェーダ
export function shader(o) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...o, uniforms: { ...U, ...(o.uniforms || {}) }, vertexShader: 'varying vec3 vWP;\n' + (o.vc || '') + 'uniform float uTime,uBase; uniform vec4 uTide; uniform vec3 uCam;' + o.vertexShader, fragmentShader: 'varying vec3 vWP;\n' + GL_COMMON + o.fragmentShader });
}

// ---- 空 ----
export function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...U },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: GL_COMMON + /* glsl */`varying vec3 vD; uniform float uAurora;
    float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
    void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); float h=d.y;
      if(h>-.02){
        float vis=uNight*smoothstep(.02,.35,h);
        // 天の川
        vec3 ax=normalize(vec3(.55,.35,.75)); float b=dot(d,ax); float band=exp(-b*b*11.); vec3 e1=normalize(cross(ax,vec3(0.,1.,0.))),e2=cross(ax,e1); vec2 mu=vec2(atan(dot(d,e1),dot(d,e2))*.31831,b*.36);
        float mn=texture2D(uNoise,mu*1.6).r*.65+texture2D(uNoise,mu*5.).g*.35; float mw=band*smoothstep(.36,.85,mn);
        c+=mw*vis*mix(vec3(.20,.24,.52),vec3(.72,.46,.62),texture2D(uNoise,mu*.9+.3).r)*.75;
        // 星
        for(int i=0;i<2;i++){ float s=i==0?95.:210.; vec3 p=d*s,id=floor(p),f=fract(p)-.5; float r=h3(id+float(i)*7.); float on=step(i==0?.972:.957,r); vec3 o=(vec3(h3(id+3.1),h3(id+5.7),h3(id+9.2))-.5)*.5;
          float l=length(f-o); float tw=.65+.35*sin(uTime*(1.+r*3.)+r*90.); c+=on*smoothstep(i==0?.20:.24,0.,l)*tw*vis*(i==0?2.6:.9+band)*mix(vec3(.7,.85,1.),vec3(1.,.85,.7),h3(id+1.7)); }
        // オーロラ
        if(uAurora>.01){ vec2 q=d.xz/(h+.22); float a=0.; for(int i=0;i<4;i++){ float fi=float(i); vec2 r=q*(1.+fi*.07); float w=texture2D(uNoise,vec2(r.x*.09+uTime*.004,r.y*.05-uTime*.003)).r; float l=1.-smoothstep(0.,.045+.012*fi,abs(w-.5)); a+=l*(1.-fi*.2)*(.4+.6*texture2D(uNoise,vec2(r.x*.6,r.y*.6+fi*.01)).g); }
          c+=a*.34*uAurora*smoothstep(.06,.25,h)*(1.-smoothstep(.55,.95,h))*mix(vec3(.10,.95,.62),vec3(.55,.28,.95),smoothstep(.15,.55,h)); }
        // 雲
        vec2 cp=d.xz/(h+.16); vec2 cw=cp*.10+vec2(uTime*.0012,0.); float cn=texture2D(uNoise,cw).r*.62+texture2D(uNoise,cw*3.1+cn_off(uTime)).r*.26+texture2D(uNoise,cw*9.).g*.12;
        float cl=smoothstep(.54,.74,cn)*smoothstep(.0,.14,h)*(1.-smoothstep(.5,.95,h)); float lit=texture2D(uNoise,cw+uGlowDir.xz*.018).r;
        vec3 cc=mix(skyCol(vec3(d.x,.02,d.z))*1.12,uMid*.75,smoothstep(.4,.75,lit)); float md=max(dot(d,normalize(uMoon-uCam)),0.); cc+=uMoonCol*uMoonPow*pow(md,10.)*.5;
        c=mix(c,cc,cl*.62);
        // 朝日
        float sd=max(dot(d,uSunDir),0.); c+=uDay*(vec3(1.,.72,.42)*pow(sd,30.)*.35+vec3(1.,.95,.8)*smoothstep(.9992,.9996,sd)*6.);
        c+=uMoonCol*uMoonPow*(pow(md,90.)*.25+pow(md,8.)*.045);
      }
      vec3 uc=mix(vec3(.01,.10,.17),vec3(.16,.56,.62),clamp(d.y*.6+.5,0.,1.))*(.5+.5*uMoonPow+uDay*.5);
      c=mix(c,uc,uUnder); gl_FragColor=vec4(c,1.); }`.replace('void main(){ vec3 d', 'vec2 cn_off(float t){ return vec2(.31+t*.0008,.7); }\n    void main(){ vec3 d'),
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), m); o.frustumCulled = false; o.renderOrder = -10; return o;
}

// ---- 水 ----
export function makeWater() {
  const frag = /* glsl */`
  varying float vK; uniform float uFar; uniform vec3 uShal,uDeep;
  void main(){
    vec2 p=vWP.xz; vec2 rel=(p-uTide.xy)/uTide.w; float dl=length(rel);
    #ifdef BASEP
      if(dl<3.1) discard;
    #endif
    float gh=(abs(p.x)<${(HALF - 2).toFixed(1)}&&abs(p.y)<${(HALF - 2).toFixed(1)})?texture2D(uHgt,(p+${HALF.toFixed(1)})/${SIZE.toFixed(1)}*${((N - 1) / N).toFixed(6)}+${(.5 / N).toFixed(6)}).r:-46.;
    float D=vWP.y-gh; if(D<-.25) discard; D=max(D,0.);
    float dist=distance(uCam,vWP); vec3 V=(uCam-vWP)/dist;
    float e=.6; float w0=tideW(p)+wav(p), wx=tideW(p+vec2(e,0.))+wav(p+vec2(e,0.)), wz=tideW(p+vec2(0.,e))+wav(p+vec2(0.,e));
    vec2 g=vec2(wx-w0,wz-w0)/e; float nf=1.-smoothstep(60.,420.,dist);
    vec2 t1=texture2D(uNoise,p*.05+vec2(uTime*.02,uTime*.013)).rg-.5, t2=texture2D(uNoise,p*.13-vec2(uTime*.03,-uTime*.017)).gr-.5, t3=texture2D(uNoise,p*.017+uTime*.004).rg-.5;
    float nm=1.-smoothstep(15.,150.,dist); g+=t1*(.16+.34*nm)+t2*(.05+.30*nm)*nf+t3*.10; vec3 n=normalize(vec3(-g.x,1.,-g.y));
    vec3 md=uMoon-vWP; float ml=length(md); md/=ml; vec3 col; float a;
    float nz=texture2D(uNoise,p*.06+uTime*.012).r, nz2=texture2D(uNoise,p*.21-uTime*.02).g;
    if(uUnder>.5){ // 水の中から見上げる
      float c=max(dot(-V,vec3(0.,1.,0.)),0.); vec3 rd=refract(-V,-n,1.33); float win=smoothstep(.60,.78,c+(t1.x+t2.x)*.12);
      vec3 sk=skyCol(normalize(vec3(-V.x,abs(V.y),-V.z)))+uMoonCol*uMoonPow*(pow(max(dot(-V,normalize(uMoon-uCam)),0.),30.)*2.2+pow(max(dot(-V,normalize(uMoon-uCam)),0.),5.)*.3);
      col=mix(vec3(.03,.24,.33),sk*vec3(.75,1.1,1.1)+vec3(.03,.12,.13),win); col+=pow(1.-min(nz,nz2),6.)*vec3(.2,.6,.6)*.8; col=atmos(col,vWP); gl_FragColor=vec4(col,.93); return; }
    float vy=max(dot(V,n),.0); float fr=.03+.97*pow(1.-vy,5.); fr=min(fr,.85);
    float path=D/max(V.y*.75+.25,.2); float ab=1.-exp(-path*.16);
    float under=exp(-dl*dl*1.4);
    vec3 body=mix(uShal,uDeep,1.-exp(-D*.085)); body*=.42+.34*uMoonPow+uDay*.55; body+=uMoonCol*vec3(.35,.95,.95)*under*uMoonPow*(.16+.30*exp(-D*.05));
    float sss=pow(max(dot(V,-normalize(vec3(md.x,md.y*.2,md.z))),0.),3.)*max(1.-n.y,0.)*3.; body+=vec3(.08,.62,.55)*sss*uMoonPow;
    // 斜面の透ける縁
    float slope=clamp(length(vec2(tideW(p+vec2(e,0.))-tideW(p),tideW(p+vec2(0.,e))-tideW(p)))/e*2.,0.,1.); body+=vec3(.02,.24,.24)*slope*(.4+uMoonPow*.6);
    vec3 r=reflect(-V,n); r.y=abs(r.y); vec3 rf=skyCol(r); 
    float sp=pow(max(dot(r,md),0.),240.)*7.+pow(max(dot(r,md),0.),28.)*.55; rf+=uMoonCol*sp*uMoonPow; rf+=uDay*vec3(1.,.8,.55)*pow(max(dot(r,uSunDir),0.),160.)*6.;
    col=mix(body,rf,fr); col+=uMoonCol*uMoonPow*sp*.22;
    a=clamp(ab+fr*.7,0.,1.); 
    // 泡と夜光虫
    float ed=1.-smoothstep(0.,1.1+uTideV*.05,D); float ln=smoothstep(.55,.95,sin(D*4.2-uTime*1.7+nz*9.))*(1.-smoothstep(.3,3.2,D));
    float fm=smoothstep(.42,.62,ed*.9+nz2*.45-.12)*ed*1.3+ln*smoothstep(.42,.6,nz2)*.55;
    float crest=smoothstep(.62,.80,wav(p)*.45+nz2*.62)*smoothstep(1.,6.,D)*.5*nm; fm+=crest;
    float pd=distance(p,uPlayer.xy); float rg=smoothstep(.55,1.,sin(pd*2.6-uTime*5.))*exp(-pd*.42)*uPlayer.z; fm+=rg*.9; 
    vec3 fc=mix(vec3(.72,.93,.96),vec3(.25,1.05,1.),uNight*.6)*(.55+.45*uMoonPow+uDay*.5);
    fm=clamp(fm*(1.-uDay*.35),0.,1.); col=mix(col,fc,fm*.85); a=max(a,fm*.92);
    float gl=step(.982,texture2D(uNoise,floor(p*2.2)/256.+floor(uTime*1.3)*.013).a)*nf*uNight; col+=vec3(.2,1.,.9)*gl*.8;
    a*=smoothstep(-.25,.12,vWP.y-gh);
    col=atmos(col,vWP); gl_FragColor=vec4(col,a);
  }`;
  const un = { uShal: { value: C('#35cfc0') }, uDeep: { value: C('#0b3f7d') }, uFar: { value: 0 } };
  // 月の下の「海の丘」
  const g = new THREE.BufferGeometry(); const RN = 78, SN = 120, pos = [], idx = [];
  for (let i = 0; i <= RN; i++) { const f = i / RN, r = 3.2 * (f * .55 + f * f * .45); for (let j = 0; j < SN; j++) { const a = j / SN * TAU + (i % 2) * Math.PI / SN; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  for (let i = 0; i < RN; i++) for (let j = 0; j < SN; j++) { const a = i * SN + j, b = i * SN + (j + 1) % SN, c = a + SN, d = b + SN; if (i % 2) idx.push(a, d, c, a, b, d); else idx.push(a, b, c, b, d, c); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const dome = new THREE.Mesh(g, shader({ uniforms: un, depthWrite: true, vertexShader: 'float tw(vec2 p){ vec2 q=(p-uTide.xy)/uTide.w; float d=dot(q,q); return uBase+uTide.z/(1.+d*d);} varying float vK; void main(){ vec2 p=position.xz*uTide.w+uTide.xy; float y=tw(p)+.34*sin(.09*p.x+.04*p.y+1.1*uTime)+.22*sin(-.05*p.x+.13*p.y+1.5*uTime)+.13*sin(.21*p.x-.17*p.y+2.1*uTime); y=mix(y,uBase,smoothstep(2.6,3.2,length(position.xz))); vK=1.; vWP=vec3(p.x,y,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.); }', fragmentShader: frag }));
  dome.frustumCulled = false; dome.renderOrder = 2;
  const pg = new THREE.PlaneGeometry(6400, 6400, 40, 40).rotateX(-Math.PI / 2);
  const baseM = shader({ uniforms: un, depthWrite: true, vertexShader: 'varying float vK; void main(){ vec3 q=(modelMatrix*vec4(position,1.)).xyz; q.y=uBase; vK=0.; vWP=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }', fragmentShader: '#define BASEP\n' + frag });
  baseM.fragmentShader = baseM.fragmentShader; const base = new THREE.Mesh(pg, baseM); base.frustumCulled = false; base.renderOrder = 1;
  const flip = (under) => { for (const m of [dome.material, base.material]) { const s = under ? THREE.BackSide : THREE.FrontSide; if (m.side !== s) { m.side = s; m.needsUpdate = true; } } };
  return { dome, base, flip };
}

// ---- 仕上げ(にじむ光・色調) ----
export class Post {
  constructor(r) {
    this.r = r; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const gl = r.getContext(); const half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); this.type = half ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const o = { type: this.type, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: true, samples: 4 });
    this.a = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, o)); this.b = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, o));
    const v = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
    const M = (f, u) => new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: 'varying vec2 vUv; ' + f, uniforms: u, depthTest: false, depthWrite: false });
    this.bright = M('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*px; c+=min(texture2D(t,vUv+o).rgb,vec3(6.)); } c*=.25; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.72,1.5,l); gl_FragColor=vec4(c,1.); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.blur = M('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,vUv).rgb*.227; c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316; c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }', { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.comp = M(`uniform sampler2D t,b0,b1,b2; uniform float uBloom,uUnder,uTime,uVig,uFade,uAsp,uSat,uWhite; uniform vec3 uFadeC;
      vec3 tm(vec3 x){ x*=1.08; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){ vec2 uv=vUv; uv+=uUnder*vec2(sin(uv.y*14.+uTime*1.6),cos(uv.x*12.+uTime*1.3))*.0028; vec3 c=texture2D(t,uv).rgb;
        c+=(texture2D(b0,uv).rgb*.5+texture2D(b1,uv).rgb*.45+texture2D(b2,uv).rgb*.5)*uBloom;
        c=tm(c); float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,uSat); c=mix(c,c*c*(3.-2.*c),.22);
        vec2 q=(vUv-.5)*vec2(min(uAsp,1.6)/1.3,1.); c*=1.-uVig*smoothstep(.28,1.0,length(q)*1.25)*.55; 
        c=pow(max(c,0.),vec3(1./2.2)); c+=(fract(sin(dot(vUv*vec2(913.,717.),vec2(12.9898,78.233))+uTime)*43758.5453)-.5)*.014;
        c=mix(c,vec3(1.),uWhite); c=mix(c,uFadeC,uFade); gl_FragColor=vec4(c,1.); }`, { t: { value: null }, b0: { value: null }, b1: { value: null }, b2: { value: null }, uBloom: { value: .85 }, uUnder: U.uUnder, uTime: U.uTime, uVig: { value: 1 }, uFade: { value: 0 }, uWhite: { value: 0 }, uFadeC: { value: C('#04081c') }, uAsp: { value: 1 }, uSat: { value: 1.12 } });
    this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.comp); this.q.frustumCulled = false; this.scene.add(this.q); this.bloomOn = true;
  }
  size(w, h, samples) {
    if (samples !== undefined && samples !== this.main.samples) { this.main.dispose(); this.main.samples = samples; }
    this.main.setSize(w, h); for (let i = 0; i < 3; i++) { const s = 4 << i; const W = Math.max(2, w / s | 0), H = Math.max(2, h / s | 0); this.a[i].setSize(W, H); this.b[i].setSize(W, H); } this.w = w; this.h = h; this.comp.uniforms.uAsp.value = w / h;
  }
  pass(m, to) { this.q.material = m; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  render(scene, cam) {
    const r = this.r; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const u = this.comp.uniforms;
    if (this.bloomOn) {
      this.bright.uniforms.t.value = this.main.texture; this.bright.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.bright, this.a[0]);
      for (let i = 0; i < 3; i++) {
        const A = this.a[i], B = this.b[i], src = i ? this.a[i - 1] : A;
        this.blur.uniforms.t.value = src.texture; this.blur.uniforms.d.value.set(1 / A.width, 0); this.pass(this.blur, B);
        this.blur.uniforms.t.value = B.texture; this.blur.uniforms.d.value.set(0, 1 / A.height); this.pass(this.blur, A);
        this.blur.uniforms.t.value = A.texture; this.blur.uniforms.d.value.set(1.8 / A.width, 0); this.pass(this.blur, B);
        this.blur.uniforms.t.value = B.texture; this.blur.uniforms.d.value.set(0, 1.8 / A.height); this.pass(this.blur, A);
      }
      u.b0.value = this.a[0].texture; u.b1.value = this.a[1].texture; u.b2.value = this.a[2].texture;
    }
    u.uBloom.value = this.bloomOn ? .85 : 0; u.t.value = this.main.texture; this.pass(this.comp, null);
  }
}
