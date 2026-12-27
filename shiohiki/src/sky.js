// 大気散乱 + 体積雲を天球マップへ少しずつ描き、空・反射・霧・環境光の全てに使う
import { THREE, U, Q, V3, fsMat, fs, rt, withU } from './core.js'; import { HASH } from './glsl.js'; import { rng } from './noise.js';
const ATM = `
const float RG=6360.,RT=6420.;const vec3 BR=vec3(5.8,13.5,33.1)*1e-3;const float BM=4.0e-3;const vec3 BO=vec3(.65,1.88,.085)*1e-3;
vec2 rs(vec3 o,vec3 d,float R){float b=dot(o,d),c=dot(o,o)-R*R,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
vec3 dens(float h){return vec3(exp(-h/8.),exp(-h/1.2),max(0.,1.-abs(h-25.)/15.));}
vec3 ext(vec3 o){return BR*o.x+BM*1.1*uMie*o.y+BO*o.z;}
vec3 trSun(vec3 p,vec3 l){vec2 g=rs(p,l,RG);float t=rs(p,l,RT).y;vec3 o=vec3(0.);float ds=t/6.;for(int i=0;i<6;i++)o+=dens(length(p+l*(float(i)+.5)*ds)-RG)*ds;float hor=smoothstep(-.09,.02,dot(normalize(p),l)+sqrt(max(0.,2.*(length(p)-RG)/RG)));return exp(-ext(o))*hor;}
vec3 atmos(vec3 d,vec3 l,float I){vec3 o=vec3(0.,RG+.35,0.);d.y=max(d.y,-.02);d=normalize(d);float t=rs(o,d,RT).y;vec2 g=rs(o,d,RG);if(g.x>0.)t=min(t,g.x);float mu=dot(d,l);float pr=.0597*(1.+mu*mu),gg=.78;float pm=.1194*(1.-gg*gg)*(1.+mu*mu)/((2.+gg*gg)*pow(1.+gg*gg-2.*gg*mu,1.5));
 vec3 od=vec3(0.),r=vec3(0.);float pt=0.;for(int i=0;i<18;i++){float f=(float(i)+1.)/18.;float tt=t*f*f;float ds=tt-pt;vec3 p=o+d*(pt+ds*.5);pt=tt;vec3 q=dens(length(p)-RG)*ds;od+=q*.5;vec3 T=exp(-ext(od));vec3 ts=trSun(p,l);vec3 ms=ts*.16+vec3(.012)*smoothstep(-.2,.1,l.y);r+=T*(BR*q.x*(pr*ts+ms*.25)+BM*uMie*q.y*(pm*ts+ms*.25));od+=q*.5;}return r*I;}
`;
const DOME = `uniform float uTime,uMie,uCov,uDark,uStorm;uniform vec3 uSun,uMoonD;uniform float uMoonI;uniform sampler3D uN3;uniform vec2 uWOff;uniform vec4 uTile;
${HASH}${ATM}
#define PI 3.14159265
vec3 domeDir(vec2 uv){float v=uv.y;float y=v>.15?pow((v-.15)/.85,2.):(v-.15)/.75;float a=(uv.x-.5)*2.*PI;float r=sqrt(max(0.,1.-y*y));return vec3(cos(a)*r,y,sin(a)*r);}
const float C0=1.1,C1=3.0;
float cd(vec3 p,bool hi){float h=(p.y-C0)/(C1-C0);if(h<0.||h>1.)return 0.;vec3 q=vec3(p.xz+uWOff,p.y).xzy;float w=texture(uN3,vec3(q.xz*.020,.35).xzy).r*.62+texture(uN3,vec3(q.xz*.055,.7).xzy).r*.38;float cov=smoothstep(.80-uCov*.62,1.02-uCov*.62,w);float pr=smoothstep(0.,.12,h)*smoothstep(1.,.25+.55*w,h);float b=texture(uN3,q*vec3(.19,.26,.19)).r;float d=cov*pr-(1.-smoothstep(.25,.95,b))*.58;if(d<=0.)return 0.;if(hi){float e=texture(uN3,q*.71).g;d-=(1.-e)*.24*(1.-clamp(d*1.6,0.,1.));}return max(d,0.)*(1.+uStorm);}
void main(){vec2 uv=vUv;vec3 d=domeDir(uv);vec3 col=atmos(d,uSun,20.);if(uMoonI>0.)col+=atmos(d,uMoonD,uMoonI*.16)*vec3(.7,.85,1.2);col+=vec3(.0022,.0034,.0062)*(1.-.4*max(d.y,0.));
 // 地平線下は水平線の色へ
 float T=1.;vec3 cl=vec3(0.);
 if(d.y>.012&&uCov>.02){vec3 o=vec3(0.,RG+.0,0.);float t0=rs(o,d,RG+C0).y,t1=rs(o,d,RG+C1).y;float L=min(t1-t0,14.);const int N=STEPS;float ds=L/float(N);float t=t0+ds*h21(gl_FragCoord.xy);
  float mu=dot(d,uSun);bool day=uSun.y>-.07;vec3 ld=day?uSun:uMoonD;if(!day)mu=dot(d,uMoonD);float g1=.75,g2=-.2;float ph=mix((1.-g2*g2)/pow(1.+g2*g2-2.*g2*mu,1.5),(1.-g1*g1)/pow(1.+g1*g1-2.*g1*mu,1.5),.42)*.0796;
  vec3 sc=(day?trSun(vec3(0.,RG+2.,0.),uSun)*20.:vec3(.55,.75,1.1)*uMoonI*.11);vec3 up=atmos(vec3(0.,1.,0.),uSun,20.)+vec3(.003,.0045,.008)+uMoonI*vec3(.004,.006,.01);vec3 hz=atmos(normalize(vec3(uSun.x,.12,uSun.z)),uSun,20.);
  float wt=0.,ws=0.;for(int i=0;i<N;i++){vec3 p=d*t;p.y=length(o+d*t)-RG;float a=cd(p,true);if(a>.004){float od=0.;float s=.09;vec3 q=p;for(int k=0;k<5;k++){q+=ld*s;od+=cd(q,k<2)*s;s*=1.75;}float e=16.;float be=exp(-od*e)+.38*exp(-od*e*.26)+.10*exp(-od*e*.07);float hh=clamp((p.y-C0)/(C1-C0),0.,1.);vec3 S=sc*be*ph*3.6*(1.-.55*exp(-a*9.))+(up*(.45+.75*hh)+hz*.16)*.62;S*=mix(1.,.35,uStorm);float st=exp(-a*ds*e);cl+=T*S*(1.-st);wt+=T*(1.-st)*t;ws+=T*(1.-st);T*=st;if(T<.02)break;}t+=ds;}
  float dist=ws>0.?wt/ws:0.;float f=exp(-dist*.028*(1.+uMie*.25));cl=mix(col*(1.-T),cl,f);
  // 上層の巻雲
  vec2 cp=d.xz/(d.y+.12)*.35+uWOff*.01;float ci=texture(uN3,vec3(cp*vec2(.55,1.9),.2)).r*texture(uN3,vec3(cp*.8+3.,.6)).r;ci=smoothstep(.22,.62,ci)*.34*smoothstep(.02,.25,d.y);col=mix(col,(day?trSun(vec3(0.,RG+8.,0.),uSun)*20.*(.05+.12*pow(max(mu,0.),8.)):vec3(.01))+up*.7,ci);
 }
 col=mix(col,vec3(.80,.92,1.03)*dot(col,vec3(.35,.45,.2))*.62,uStorm*.92);col=col*T+cl;{float g=dot(col,vec3(.35,.45,.2)),n=texture(uN3,vec3(d.xz/max(d.y+.12,.1)*.21+uWOff*.05,.5).xzy).r*.6+texture(uN3,vec3(d.xz/max(d.y+.12,.1)*.57+uWOff*.09,.2).xzy).r*.4;col=mix(col,vec3(.93,.98,1.03)*g*mix(.55,1.5,smoothstep(.3,.75,n)),uStorm*.9);}if(d.y<0.)col*=mix(1.,.55,clamp(-d.y*5.,0.,1.));
 O=vec4(min(col,vec3(60.)),d.y<.012?1.:T);}`;
const SKY = `
uniform vec3 uSunDir,uMoonD,uTrue;uniform float uDomeMix,uNight,uTime,uMoonS;uniform sampler2D uDome,uDomeB,uNoise;in vec3 vD;layout(location=0) out vec4 O;
#define PI 3.14159265
${HASH}
vec2 domeUV(vec3 d){float y=d.y;float v=y>0.?.15+.85*sqrt(y):.15+y*.75;return vec2(atan(d.z,d.x)/(2.*PI)+.5,clamp(v,.01,.995));}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
void main(){vec3 d=normalize(vD);vec2 u=domeUV(vec3(d.x,max(d.y,.0012),d.z));vec4 c=mix(textureLod(uDome,u,0.),textureLod(uDomeB,u,0.),uDomeMix);vec3 col=c.rgb;float T=c.a;
 float mu=dot(d,uTrue);float ang=acos(clamp(mu,-1.,1.));float sd=smoothstep(.0062,.0050,ang);vec3 sc=vec3(1.,.55+.4*smoothstep(0.,.3,uTrue.y),.25+.6*smoothstep(0.,.4,uTrue.y));col+=T*sc*(sd*70.*smoothstep(-.03,.01,d.y)+.35*exp(-ang*26.)*smoothstep(-.1,.05,uTrue.y));
 // 星
 if(uNight>.01&&d.y>-.02){float ca=cos(uTime*.003),sa=sin(uTime*.003);vec3 q=vec3(d.x*ca-d.z*sa,d.y,d.x*sa+d.z*ca);float mw=exp(-pow(abs(dot(q,normalize(vec3(.5,.35,-.8))))*3.2,2.));for(int k=0;k<2;k++){float s=k==0?90.:190.;vec3 g=q*s,i=floor(g);float h=h31(i+float(k)*7.);vec3 f=fract(g)-.5-(vec3(h31(i+1.),h31(i+2.),h31(i+3.))-.5)*.6;float th=k==0?.985:.955-.05*mw;float b=smoothstep(th,1.,h);col+=T*uNight*b*exp(-dot(f,f)*(k==0?60.:46.))*mix(vec3(1.,.8,.6),vec3(.7,.85,1.2),h31(i+5.))*(k==0?2.2:.7)*(.75+.25*sin(uTime*3.+h*90.))*smoothstep(0.,.2,d.y);}float n=texture(uNoise,q.xz*.6+q.y*.4).r*texture(uNoise,q.xy*1.3).g;col+=T*uNight*mw*vec3(.030,.034,.050)*(.3+n*2.)*smoothstep(0.,.25,d.y);}
 // 割れた月
 {vec3 m=uMoonD;vec3 r=normalize(cross(vec3(0.,1.,0.),m)),up=cross(m,r);vec2 p=vec2(dot(d,r),dot(d,up))/(.075*uMoonS);if(dot(d,m)>0.&&length(p)<3.){float vis=smoothstep(-.06,.05,d.y)*mix(.35,1.,uNight);vec3 acc=vec3(0.);float al=0.;
  for(int k=0;k<2;k++){float s=k==0?-1.:1.;vec2 q=p-vec2(s*.20,s*.10)*1.;float a=s*.14;q=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));float rr=length(q);float cr=q.x+.30*q.y*.5+.09*sin(q.y*9.)+.05*sin(q.y*23.+1.)+.04*texture(uNoise,q*.4).r;float in1=smoothstep(1.,.985,rr)*smoothstep(-.02,.02,s*cr);if(in1>0.){float z=sqrt(max(0.,1.-rr*rr));vec3 n=vec3(q,z);float t=texture(uNoise,q*.16+.3).r,t2=texture(uNoise,q*.55+.1).g;float cra=smoothstep(.45,.62,t)*.42+.28*t2;float L=clamp(dot(n,normalize(vec3(-.55,.35,.75))),0.,1.);float ed=smoothstep(.16,.0,abs(cr))*.9;acc+=in1*(vec3(.95,.93,.86)*(.95-cra)*pow(L,.7)*.62+vec3(.25,.55,.75)*ed*.7);al=max(al,in1);}}
  // 破片
  for(int k=0;k<14;k++){float f=float(k);vec2 c2=vec2((h21(vec2(f,1.))-.5)*.5+(f-7.)*.03,(f/13.-.5)*2.1);float s=.02+.05*h21(vec2(f,3.));vec2 q=p-c2;q+=.4*s*(vec2(texture(uNoise,q*2.+f).rg)-.5);float b=smoothstep(s,s*.7,abs(q.x)+abs(q.y)*.8);acc+=b*vec3(.75,.74,.7)*.5*(1.-al);al=max(al,b);}
  col=mix(col,col*.25+acc*T*vis*mix(.55,1.1,uNight),al*T*vis);col+=T*vis*uNight*vec3(.10,.13,.17)*exp(-length(p)*1.5)*.5;}}
 O=vec4(col,1.);}`;
export class Sky {
  constructor(r) {
    this.r = r; this.t = .31; this.cov = .48; this.covT = .48; this.storm = 0; this.mie = 1; this.off = new THREE.Vector2(); this.slice = 0; this.N = 24; this.mix = 1; this.sunAt = V3(0, -9, 0);
    // 3Dノイズ (R: perlin-worley, G: 細かいworley)
    const S = 48, R = rng(5), d = new Uint8Array(S * S * S * 2); const pts = n => { const a = new Float32Array(n * n * n * 3); for (let i = 0; i < a.length; i++) a[i] = R(); return a; };
    const wor = (P, n) => (x, y, z) => { x *= n; y *= n; z *= n; const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let m = 9; for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = X + i, b = Y + j, c = Z + k, o = (((c + n) % n) * n * n + ((b + n) % n) * n + (a + n) % n) * 3; const dx = a + P[o] - x, dy = b + P[o + 1] - y, dz = c + P[o + 2] - z, q = dx * dx + dy * dy + dz * dz; if (q < m) m = q; } return 1 - Math.min(1, Math.sqrt(m)); };
    const vn = (n) => { const g = new Float32Array(n * n * n); for (let i = 0; i < g.length; i++) g[i] = R(); const s = t => t * t * (3 - 2 * t); return (x, y, z) => { x *= n; y *= n; z *= n; const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = s(x - X), v = s(y - Y), w = s(z - Z), h = (a, b, c) => g[(((Z + c) % n) * n + (Y + b) % n) * n + (X + a) % n], L = (a, b, t) => a + (b - a) * t; return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v), L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w); }; };
    const w1 = wor(pts(4), 4), w2 = wor(pts(8), 8), w3 = wor(pts(14), 14), p1 = vn(4), p2 = vn(8), p3 = vn(16); let k = 0;
    for (let z = 0; z < S; z++) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = x / S, b = y / S, c = z / S; const p = p1(a, b, c) * .55 + p2(a, b, c) * .3 + p3(a, b, c) * .15, w = w1(a, b, c) * .625 + w2(a, b, c) * .25 + w3(a, b, c) * .125; d[k++] = Math.max(0, Math.min(255, (p * .55 + w * .62) * 235)); d[k++] = Math.max(0, Math.min(255, (w2(a, b, c) * .5 + w3(a, b, c) * .5) * 300)); }
    const t3 = new THREE.Data3DTexture(d, S, S, S); t3.format = THREE.RGFormat; t3.minFilter = t3.magFilter = THREE.LinearFilter; t3.wrapS = t3.wrapT = t3.wrapR = THREE.RepeatWrapping; t3.unpackAlignment = 1; t3.needsUpdate = true;
    const W = Q.dome, H = W >> 1, o = { wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: false }; this.rts = [rt(W, H, o), rt(W, H, o), rt(W, H, o)]; this.W = W; this.H = H;
    this.sun = V3(0, 1, 0); this.moon = V3(-.5, .5, -.6).normalize();
    this.mat = fsMat(DOME.replace('STEPS', Q.domeSteps), { uTime: U.uTime, uMie: { value: 1 }, uCov: { value: .5 }, uDark: { value: 0 }, uStorm: { value: 0 }, uSun: { value: V3() }, uMoonD: { value: V3() }, uMoonI: { value: 0 }, uN3: { value: t3 }, uWOff: { value: new THREE.Vector2() }, uTile: { value: new THREE.Vector4() } });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: withU({ uMoonD: { value: this.moon }, uTrue: { value: this.sun }, uMoonS: { value: 1 } }), vertexShader: 'out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}', fragmentShader: 'precision highp float;\n' + SKY })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1000;
    // 山影マップ
    this.hs = rt(512, 512); this.hsMat = fsMat(`uniform sampler2D uHT;uniform vec3 uL;void main(){vec2 p=vUv;float h0=texelFetch(uHT,ivec2(p*1024.),0).r;vec2 d=uL.xz/max(length(uL.xz),1e-4);float tn=uL.y/max(length(uL.xz),1e-3);float m=-400.;float t=14.;for(int i=0;i<72;i++){vec2 q=p+d*t/4096.;if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))break;float h=texelFetch(uHT,ivec2(q*1024.),0).r;m=max(m,h-t*tn);if(560.-t*tn<max(m,h0-30.))break;t*=1.055;t+=3.;}O=vec4(m);}`, { uHT: U.uHT, uL: { value: V3() } }); U.uHS.value = this.hs.texture;
  }
  setTime(t) { this.t = ((t % 1) + 1) % 1; const a = (this.t - .25) * Math.PI * 2; this.sun.set(Math.cos(a) * .86, Math.sin(a), Math.cos(a) * .35 + .42).normalize(); const b = a + Math.PI * .92; this.moon.set(Math.cos(b) * .7 - .1, Math.sin(b) * .75 + .12, -.62).normalize(); }
  // JS側の簡易散乱: 太陽光の色と環境光
  light() {
    const s = this.sun, y = s.y, cl = (v, a, b) => Math.max(a, Math.min(b, v)); const am = 1 / (Math.max(y, 0) + .15 * Math.pow(Math.max(3.885 + Math.asin(cl(y, -1, 1)) * 57.3, .5), -1.253)), v = cl((y + .035) / .07, 0, 1); const T = [.0464 + .0044 * this.mie, .108 + .0044 * this.mie, .265 + .0044 * this.mie].map(k => Math.exp(-k * Math.min(am, 38) * .92)); const st = 1 - this.storm * .82, I = 20 * v * v * (3 - 2 * v) * st;
    const night = 1 - cl((y + .12) / .2, 0, 1); U.uNight.value = night; const m = this.moon, mi = night * cl(m.y * 4, 0, 1) * .34 * (1 - this.storm * .6);
    if (I > .02 || mi < .02) { U.uSunDir.value.copy(s); if (U.uSunDir.value.y < .03) { U.uSunDir.value.y = .03; U.uSunDir.value.normalize(); } U.uSunCol.value.set(I * T[0], I * T[1], I * T[2]); } else { U.uSunDir.value.copy(m); U.uSunCol.value.set(mi * .62, mi * .82, mi * 1.15); }
    const d = cl((y + .12) / .5, 0, 1), dd = Math.pow(d, 1.15), warm = Math.exp(-Math.pow((y - .04) / .16, 2)); const g = 1 - this.storm * .45;
    U.uAmbSky.value.set(.012 + mi * .10 + dd * 1.15 + warm * .30, .017 + mi * .14 + dd * 1.55 + warm * .27, .030 + mi * .22 + dd * 2.35 + warm * .34).multiplyScalar(g); const sc = U.uSunCol.value, k = Math.max(U.uSunDir.value.y, 0) * .085; U.uAmbGnd.value.set(U.uAmbSky.value.x * .30 + sc.x * k, U.uAmbSky.value.y * .27 + sc.y * k * .9, U.uAmbSky.value.z * .23 + sc.z * k * .75);
  }
  pass(i) { const m = this.mat.uniforms; if (i === 0) { m.uSun.value.copy(this.sun); m.uMoonD.value.copy(this.moon); m.uMoonI.value = U.uNight.value * Math.max(0, this.moon.y) * 1.2; m.uCov.value = this.cov; m.uStorm.value = this.storm; m.uMie.value = this.mie; m.uWOff.value.copy(this.off); } const w = this.rts[2], last = i === this.N - 1; w.scissorTest = true; w.scissor.set(Math.floor(this.W * i / this.N), 0, Math.ceil(this.W / this.N) + 1, this.H); w.texture.generateMipmaps = last; fs(this.r, this.mat, w); }
  swap() { const [a, b, c] = this.rts; this.rts = [b, c, a]; U.uDome.value = b.texture; U.uDomeB.value = c.texture; this.mix = 0; }
  full() { this.light(); for (let k = 0; k < 2; k++) { for (let i = 0; i < this.N; i++) this.pass(i); this.swap(); } this.slice = 0; this.shadowMap(true); this.r.setRenderTarget(null); }
  shadowMap(force) { if (!force && this.sunAt.distanceTo(U.uSunDir.value) < .012) return; this.sunAt.copy(U.uSunDir.value); this.hsMat.uniforms.uL.value.copy(this.sunAt); fs(this.r, this.hsMat, this.hs); }
  update(dt, wind = 1) { this.cov += (this.covT - this.cov) * Math.min(1, dt * .15); this.off.x += dt * .012 * wind; this.off.y += dt * .004 * wind; this.light(); this.shadowMap(false); this.pass(this.slice++); if (this.slice >= this.N) { this.slice = 0; this.swap(); } this.mix = Math.min(1, this.slice / (this.N - 1)); U.uDomeMix.value = this.mix; }
}
