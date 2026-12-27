// 質感をすべてGPUで合成する（画像ファイルは使わない）
import { THREE, U, Q, fsMat, fs, rt } from './core.js'; import { HASH } from './glsl.js';
const TILE = `${HASH}
uniform float uL;uniform vec2 uPx;
float vn(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
#define H(a) h21(mod(i+a,s)+s*1.7)
return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y);}
float gn(vec2 p,float s,float k){p*=s;vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
#define G(a) dot(normalize(h22(mod(i+a,s)+k)-.5+1e-4),f-a)
return mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y)*1.4;}
float fb(vec2 p,float s,int o,float k){float a=.5,r=0.;for(int i=0;i<o;i++){r+=a*gn(p,s,k+float(i)*7.);s*=2.;a*=.5;}return r;}
float rg(vec2 p,float s,int o,float k){float a=.5,r=0.,w=1.;for(int i=0;i<o;i++){float v=1.-abs(gn(p,s,k+float(i)*3.));v*=v;r+=a*v*w;w=clamp(v*1.5,0.,1.);s*=2.;a*=.5;}return r;}
vec3 vo(vec2 p,vec2 s,float j,float k){p*=s;vec2 i=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 c=mod(i+g,s);vec2 o=g+.5+(h22(c+k)-.5)*j-f;float d=dot(o,o);if(d<a){b=a;a=d;id=h21(c+k+9.);}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b)-sqrt(a),id);}
`;
const HEIGHT = TILE + `
vec4 mk(vec2 u){int L=int(uL+.5);float h=.5;float c=.5;float id=.5;
 vec2 w=u+.03*vec2(fb(u,4.,3,1.),fb(u,4.,3,5.));
 if(L==0){vec3 v=vo(w,vec2(6.,6.),.95,2.);float m=smoothstep(.015,.085,v.y+.03*fb(u,20.,3,4.));id=v.z;h=m*(.55+.16*id)+.10*fb(u,10.,5,2.)+.10;c=mix(0.,.35+.4*id+.35*fb(u,7.,5,6.),m);}
 else if(L==1){vec2 q=u+.06*vec2(fb(u,3.,5,1.),fb(u,3.,5,5.));vec3 v=vo(vec2(q.x,q.y),vec2(5.,11.),1.,2.),v2=vo(q,vec2(13.,24.),1.,7.);float cr=smoothstep(0.,.05,v.y);float r=rg(q,3.,7,3.);float st=rg(vec2(q.x*1.,q.y*1.),8.,5,9.);float fac=v.z*.30+v2.z*.13;h=.10+.36*r+fac+.16*st-.07*(1.-cr)*v2.z;c=.42+.34*(v.z-.5)+.55*fb(u,3.,6,21.);id=v.z;}
 else if(L==2){vec2 g=vec2(6.,12.);vec2 p=mix(u,w,.22);float ry=floor(p.y*g.y);p.x+=mod(ry,2.)*.5/g.x+(h11(ry)-.5)*.06;vec2 f=fract(p*g),i=mod(floor(p*g),g);vec2 e=min(f,1.-f)/g*g.x;float ed=min(e.x*1.0,e.y);float m=smoothstep(.006,.035+.03*h21(i),ed+.022*fb(u,16.,4,4.));id=h21(i+3.);h=m*(.55+.2*id)+.16*fb(u,8.,6,2.)+.06*fb(u,48.,3,8.)+.08;c=.34+.34*id+.5*fb(u,5.,5,6.);c=mix(.12,c,smoothstep(.1,.8,m));}
 else if(L==3){float pl=6.;float x=u.x*pl;float i=floor(x),f=fract(x);float o=h11(i+2.);vec2 q=vec2(u.x*3.,u.y+o);float gr=fb(vec2(q.x*1.,q.y*.12+o),0.,1,1.);float a=0.,amp=.5;for(int k=0;k<5;k++){float s=pow(2.,float(k));a+=amp*(vn(vec2(u.x+.01*sin(u.y*6.283*2.),u.y/8.),16.*s)-.5);amp*=.6;}float gap=smoothstep(0.,.06,min(f,1.-f));h=(.6+.12*o+a*.42)*mix(.25,1.,gap);c=.3+.45*o+a*.7;id=o;}
 else if(L==4){vec2 t=u*64.;float a=sin(t.x*6.283)*.5+.5,b=sin(t.y*6.283)*.5+.5;float ck=mod(floor(t.x)+floor(t.y),2.);h=.35+.25*mix(a*(1.-b*.4),b*(1.-a*.4),ck)+.3*fb(u,6.,5,3.);c=.5+.5*fb(u,4.,6,8.)+.12*(vn(u,128.)-.5);}
 else if(L==5){vec3 v=vo(u,vec2(14.),.9,5.);h=.5+.18*v.x+.2*fb(u,5.,6,2.)-.12*smoothstep(.6,.9,vn(u,60.));c=.5+.6*fb(u,4.,6,7.);}
 else if(L==6){vec3 v=vo(w,vec2(22.),.8,5.);vec3 v2=vo(w,vec2(6.),1.,8.);h=.35+.4*smoothstep(.0,.42,v.x)+.2*v2.x+.12*fb(u,8.,4,2.);h=1.-h;c=.35+.5*v.x+.3*fb(u,5.,4,4.);}
 else if(L==7){h=.55+.2*fb(vec2(u.x,u.y),6.,6,2.)-.25*smoothstep(.72,.95,vn(u,40.))-.2*smoothstep(.86,1.,rg(w,3.,4,2.));c=.5+.6*fb(u,4.,6,9.);}
 else if(L==8){vec2 q=u+.05*vec2(fb(u,5.,4,1.),fb(u,5.,4,5.));vec3 v=vo(q,vec2(5.),1.,2.),z=vo(q,vec2(13.),1.,6.);float k=min(smoothstep(0.,.10,v.y),.35+.65*smoothstep(0.,.09,z.y));h=k*(.6+.15*v.z)+.2*fb(u,9.,5,3.);c=k;id=1.-smoothstep(.0,.13,v.y);}
 else if(L==9){vec3 v=vo(w,vec2(30.),.9,5.);h=.4+.3*smoothstep(0.,.25,v.y)+.3*fb(u,4.,5,2.);c=.5+.7*fb(u,3.,6,5.);}
 else if(L==10){vec2 q=vec2(u.x*1.,u.y);q.x+=.02*sin(u.y*6.283*2.)+.02*fb(u,4.,3,2.);vec3 v=vo(q,vec2(9.,3.),.95,3.);h=smoothstep(0.,.35,v.y)*.6+.25*fb(u,12.,5,2.)+.15;c=.35+.4*v.z+.4*fb(u,6.,5,4.);}
 else if(L==11){float a=0.;for(int k=0;k<4;k++){float s=float(k);vec2 q=u+vec2(h11(s),h11(s+4.));float an=(s-1.5)*.5;vec2 r=vec2(q.x*(48.),q.y*10.);vec3 v=vo(q+.012*vec2(fb(q,8.,2,s),0.),vec2(46.,9.),1.,s*3.);a=max(a,(1.-v.x*1.3)*(.55+.45*v.z));}float cl=fb(w,10.,6,3.);h=.30+.26*a+.55*cl+.05*vn(u,230.);c=.30+.35*a+.8*cl;id=.5+.8*fb(u,4.,5,8.);}
 else if(L==12){float r=sin((u.y*16.+1.3*fb(u,3.,3,2.)+.5*fb(u,9.,2,6.))*6.283);h=.5+.16*r+.12*fb(u,6.,5,3.)+.08*vn(u,200.);c=.5+.3*fb(u,4.,6,2.)+.2*(vn(u,256.)-.5)-.05*r;}
 else if(L==13){vec3 v=vo(w,vec2(18.),1.,2.),z=vo(w,vec2(44.),1.,7.);float p=sqrt(max(0.,1.-pow(v.x*1.75,2.))),q=sqrt(max(0.,1.-pow(z.x*1.9,2.)));float s=step(.72,v.z);h=max(p*s*.8,q*.45)+.16*fb(u,8.,4,3.)+.1;c=mix(z.z*.6,v.z,step(q*.45,p*s*.8));id=p*s;}
 else if(L==14){vec3 v=vo(w,vec2(6.),1.,4.),z=vo(w,vec2(17.),1.,9.);float k=smoothstep(0.,.08,v.y)*(.55+.45*smoothstep(0.,.07,z.y));h=.2+k*(.5+.1*v.z)+.2*fb(u,8.,5,3.)+.04*vn(u,180.);c=.4+.5*fb(u,5.,6,3.);id=1.-smoothstep(0.,.07,v.y);}
 else if(L==15){vec3 v=vo(w,vec2(60.),1.,2.);float cl=fb(w,9.,6,3.);h=.42+.7*cl+.16*(1.-v.x)*(.5+v.z)+.05*vn(u,220.);c=.45+.9*cl+.25*(1.-v.x)*v.z+.35*fb(u,4.,4,5.);}
 return vec4(h,c,id,1.);}
void main(){O=mk(vUv);}`;
const FINAL = `${HASH}uniform sampler2D uH;uniform float uL,uMode;uniform vec2 uPx;
void main(){int L=int(uL+.5);vec4 t=texture(uH,vUv);float h=t.r,c=t.g,id=t.b;
 float hx=texture(uH,vUv+vec2(uPx.x,0.)).r-texture(uH,vUv-vec2(uPx.x,0.)).r,hy=texture(uH,vUv+vec2(0.,uPx.y)).r-texture(uH,vUv-vec2(0.,uPx.y)).r;
 float av=0.;for(int i=0;i<12;i++){float a=float(i)*.5236;for(int k=1;k<=2;k++)av+=texture(uH,vUv+vec2(cos(a),sin(a))*uPx*float(k)*7.*(1./(uPx.x*512.))).r;}av/=24.;float cav=clamp(.5+(h-av)*2.2,0.,1.);
 float st=(L==1?4.6:L==0?1.7:L==4?.9:L==12?1.6:L==3?2.2:L==5?1.5:L==11?1.7:L==13?2.6:2.4)*(1./(uPx.x*512.));vec2 n=-vec2(hx,hy)*st*2.;n/=sqrt(1.+dot(n,n));
 vec3 a=vec3(.5);float r=.85;float ao=clamp(.35+cav*.9,0.,1.);
 if(L==0){a=mix(vec3(.20,.185,.16),vec3(.47,.44,.39),clamp(c,0.,1.));a*=.5+.72*cav;r=.84;}
 else if(L==1){a=mix(vec3(.20,.185,.17),vec3(.46,.425,.375),clamp(c*.9+cav*.25,0.,1.));a=mix(a,vec3(.40,.30,.21),smoothstep(.52,.85,c)*.55);a*=.42+.85*cav;r=.84;}
 else if(L==2){a=vec3(.20+.48*c)*vec3(1.05,1.,.93);a*=.55+.7*cav;r=.86;}
 else if(L==3){a=vec3(.30+.36*c)*vec3(1.06,1.,.92)*(.55+.75*cav);r=.8;}
 else if(L==4){a=vec3(.40+.2*c)*(.75+.4*cav);r=.92;}
 else if(L==5){a=mix(vec3(.42),vec3(.62),c)*(.7+.5*cav);r=.45+.4*c;}
 else if(L==6){a=vec3(.32+.36*c)*(.5+.9*cav);r=.8;}
 else if(L==7){a=mix(vec3(.38,.34,.28),vec3(.62,.60,.55),clamp(c*.8+cav*.4,0.,1.));r=.7;}
 else if(L==8){a=vec3(.36+.25*c)*(.5+.8*cav);r=.85;}
 else if(L==9){a=vec3(.36+.28*c)*(.6+.7*cav);r=.55+.25*(1.-cav);}
 else if(L==10){a=vec3(.28+.4*c)*vec3(1.04,1.,.95)*(.4+.9*cav);r=.9;}
 else if(L==11){a=mix(vec3(.085,.10,.035),vec3(.30,.34,.12),c);a=mix(a,vec3(.36,.31,.16),smoothstep(.55,.9,id)*.6);a*=.55+.7*cav;r=.9;}
 else if(L==12){a=mix(vec3(.38,.31,.225),vec3(.60,.52,.39),clamp(c,0.,1.));a*=.7+.45*cav;r=.93;}
 else if(L==13){a=mix(vec3(.24,.21,.17),mix(vec3(.27,.25,.22),vec3(.52,.47,.40),h21(vec2(c*91.,3.))),smoothstep(.0,.35,id));a=mix(a,vec3(.40,.36,.29),.3*c);a*=.45+.85*cav;r=.78;}
 else if(L==14){a=mix(vec3(.13,.12,.115),vec3(.30,.28,.265),clamp(c,0.,1.));a*=.5+.8*cav;a*=1.-.6*id;r=.92;}
 else if(L==15){a=mix(vec3(.075,.095,.032),vec3(.25,.28,.10),clamp(c,0.,1.))*(.6+.55*cav);r=.95;}
 float hh=(L==8||L==14)?id:clamp(h,0.,1.);
 O=uMode<.5?vec4(a,hh):vec4(n*.5+.5,r,ao);}`;
export function makeTextures(r) {
  const N = Q.tex, L = 16, mk = srgb => { const t = new THREE.WebGLArrayRenderTarget(N, N, L, { depthBuffer: false, type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: false, anisotropy: 4 }); return t; };
  const ta = mk(), tn = mk(), h = rt(N, N, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  const px = new THREE.Vector2(1 / N, 1 / N), mh = fsMat(HEIGHT, { uL: { value: 0 }, uPx: { value: px } }), mf = fsMat(FINAL, { uL: { value: 0 }, uMode: { value: 0 }, uPx: { value: px }, uH: { value: h.texture } });
  for (let l = 0; l < L; l++) { mh.uniforms.uL.value = mf.uniforms.uL.value = l; fs(r, mh, h); const last = l === L - 1; ta.texture.generateMipmaps = tn.texture.generateMipmaps = last; mf.uniforms.uMode.value = 0; fs(r, mf, ta, l); mf.uniforms.uMode.value = 1; fs(r, mf, tn, l); }
  h.dispose(); mh.dispose(); mf.dispose(); U.uTA.value = ta.texture; U.uTN.value = tn.texture;
  // 汎用ノイズ: r fbm, g fbm2, b 網目(コースティクス), a 泡
  const n = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true });
  fs(r, fsMat(TILE + `void main(){vec2 u=vUv;vec2 w=u+.05*vec2(fb(u,4.,4,1.),fb(u,4.,4,9.));vec3 v=vo(w,vec2(7.),1.,3.),f1=vo(w,vec2(18.),1.,5.),f2=vo(w,vec2(43.),1.,8.);float foam=smoothstep(.30,.0,f1.y)*.6+smoothstep(.35,.0,f2.y)*.5;foam*=.55+.9*(fb(u,5.,5,4.)+.5);O=vec4(.5+.62*fb(u,4.,7,2.),.5+.62*fb(u,8.,6,12.),clamp(.5+.8*fb(w,6.,2,40.),0.,1.),clamp(foam,0.,1.));}`, { uPx: { value: px }, uL: { value: 0 } }), n);
  U.uNoise.value = n.texture; r.setRenderTarget(null);
}
