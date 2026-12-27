// 全マテリアル共通のGLSL
export const HASH = `
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
`;
export const COMMON = `
#ifndef PI
#define PI 3.14159265
#endif
uniform float uTime,uSea,uWetTop,uWetAmt,uRain,uNight,uHaze,uGreen,uAsh,uDomeMix,uExpo;
uniform vec3 uSunDir,uSunCol,uAmbSky,uAmbGnd,uCam,uFogTint;
uniform sampler2D uDome,uDomeB,uHT,uHS,uNoise;
uniform vec4 uPL[4];uniform vec3 uPLc[4];
${HASH}
vec2 domeUV(vec3 d){float y=d.y;float v=y>0.?.15+.85*sqrt(y):.15+y*.75;return vec2(atan(d.z,d.x)/(2.*PI)+.5,clamp(v,.01,.995));}
vec3 domeDir(vec2 uv){float v=uv.y;float y=v>.15?pow((v-.15)/.85,2.):(v-.15)/.75;float a=(uv.x-.5)*2.*PI;float r=sqrt(max(0.,1.-y*y));return vec3(cos(a)*r,y,sin(a)*r);}
vec4 dome(vec3 d,float l){vec2 u=domeUV(d);return mix(textureLod(uDome,u,l),textureLod(uDomeB,u,l),uDomeMix);}
float terrH(vec2 p){vec2 u=(p+2048.)/4.-.5;vec2 i=floor(u),f=u-i;ivec2 a=ivec2(clamp(i,vec2(0.),vec2(1022.)));
 float A=texelFetch(uHT,a,0).r,B=texelFetch(uHT,a+ivec2(1,0),0).r,C=texelFetch(uHT,a+ivec2(0,1),0).r,D=texelFetch(uHT,a+ivec2(1,1),0).r;return mix(mix(A,B,f.x),mix(C,D,f.x),f.y);}
float sunVis(vec3 p){vec2 u=(p.xz+2048.)/4096.;if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))return 1.;float s=texture2D(uHS,u).r;return smoothstep(-5.,6.,p.y-s);}
float cloudSh(vec3 p){vec2 q=p.xz+uSunDir.xz/max(uSunDir.y,.15)*(1200.-p.y);float n=texture2D(uNoise,q*.00016+uTime*.0006).r*.65+texture2D(uNoise,q*.00053+uTime*.001).g*.35;return mix(1.,smoothstep(.62,.42,n),.62*clamp(uSunDir.y*5.,0.,1.));}
// 高さフォグ + 大気遠近
float fogAmt(vec3 a,vec3 b){vec3 d=b-a;float L=length(d);float k=1./95.;float ya=(a.y-uSea)*k,yb=(b.y-uSea)*k;float dy=yb-ya;float ig=abs(dy)<.002?exp(-ya):(exp(-ya)-exp(-yb))/dy;return L*(.00012+uHaze*.00065*clamp(ig,0.,4.));}
vec3 fogColor(vec3 d){vec3 h=normalize(vec3(d.x,max(d.y,.0)+.035,d.z));vec3 c=dome(h,4.).rgb;return c*uFogTint;}
vec3 applyFog(vec3 c,vec3 p){float f=fogAmt(uCam,p);float t=exp(-f);vec3 d=normalize(p-uCam);return c*mix(vec3(t),exp(-f*vec3(.75,1.,1.45)),.6)+fogColor(d)*(1.-t);}
// 水中
const vec3 WABS=vec3(.21,.052,.034);
vec3 waterScat(){float s=max(uSunDir.y,0.);return (uSunCol*(.022+.03*s)+uAmbSky*.16)*vec3(.055,.36,.47);}
vec3 uwCol(){return waterScat()*exp(-max(uSea-uCam.y,0.)*WABS*.55)*1.1;}
float caus(vec2 p){float t=uTime*.05;float a=texture2D(uNoise,p*.045+vec2(t,t*.7)).b,b=texture2D(uNoise,p*.05+vec2(-t*.8,t*.5)+.37).b;return pow(1.-abs(a-b)*2.2,7.);}
`;
export const LIGHT = `
float D_GGX(float a,float nh){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float V_S(float a,float nv,float nl){float k=a*.5+.0001;return .25/((nv*(1.-k)+k)*(nl*(1.-k)+k));}
vec3 envBRDF(vec3 f0,float r,float nv){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*a+q.zw;return f0*ab.x+ab.y;}
// 濡れ: 潮の飛沫 / 引き潮直後 / 雨
float wetness(vec3 P,float up){float sp=smoothstep(uSea+1.6,uSea+.1,P.y+texture2D(uNoise,P.xz*.06).r*1.3-.6);float rc=smoothstep(uWetTop+1.,uWetTop-5.,P.y)*uWetAmt;return clamp(max(max(sp,rc*(.65+.35*up)),uRain*(.45+.55*up)),0.,1.);}
vec3 shade(vec3 P,vec3 N,vec3 V,vec3 alb,float ro,float me,float ao,float sh,float tr){
 float below=uSea-P.y;vec3 sun=uSunCol*sh*sunVis(P)*cloudSh(P);
 vec3 amb=mix(uAmbGnd,uAmbSky,N.y*.5+.5);amb+=uSunCol*max(uSunDir.y,0.)*.035*vec3(1.,.9,.72)*(1.-abs(N.y)*.5);
 if(below>0.){vec3 a=exp(-below*WABS*1.15);float c=caus(P.xz+uSunDir.xz*below)*smoothstep(0.,1.5,below)*exp(-below*.03);sun*=a*(.55+c*2.4);amb=amb*a+waterScat()*1.2;}
 float nl=dot(N,uSunDir),nv=max(dot(N,V),.02);vec3 H=normalize(V+uSunDir);float a=max(ro*ro,.012);vec3 f0=mix(vec3(.04),alb,me);vec3 dif=alb*(1.-me);
 float nlp=max(nl,0.);vec3 F=f0+(1.-f0)*pow(1.-max(dot(V,H),0.),5.);
 vec3 c=sun*nlp*(dif/PI+F*D_GGX(a,max(dot(N,H),0.))*V_S(a,nv,nlp));
 c+=sun*tr*dif/PI*(max(-nl,0.)*.55+pow(max(dot(-V,uSunDir),0.),6.)*.9);
 vec3 R=reflect(-V,N);float so=clamp(pow(nv+ao,exp2(-12.*ro-1.))-1.+ao,0.,1.)*smoothstep(-.35,.15,R.y);
 c+=dif/PI*amb*ao*(1.+.0*tr)*PI*.62;
 vec3 env=mix(amb*.6,dome(vec3(R.x,max(R.y,.0),R.z),ro*6.5).rgb,smoothstep(-.25,.1,R.y));if(below>0.)env*=exp(-below*WABS);
 c+=env*envBRDF(f0,ro,nv)*so;
 for(int i=0;i<4;i++){vec3 L=uPL[i].xyz-P;float d2=dot(L,L),r=uPL[i].w;if(r<=0.||d2>r*r)continue;float d=sqrt(d2);L/=d;float at=pow(1.-d2/(r*r),2.)/(d2+.6);float n=max(dot(N,L)*.8+.2,0.);vec3 h=normalize(V+L);c+=uPLc[i]*at*(dif/PI*n+f0*D_GGX(max(a,.03),max(dot(N,h),0.))*.25*n);}
 return c;}
`;
// three の影マップを使うための前段
export const SHV = `
#include <common>
#include <shadowmap_pars_vertex>
`;
export const SHF = `
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
float sunShadow(){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
 DirectionalLightShadow d=directionalLightShadows[0];vec4 c=vDirectionalShadowCoord[0];vec3 q=c.xyz/c.w;float e=max(abs(q.x-.5),abs(q.y-.5));
 float s=getShadow(directionalShadowMap[0],d.shadowMapSize,d.shadowIntensity,d.shadowBias,d.shadowRadius,c);return mix(s,1.,smoothstep(.42,.5,e));
#else
 return 1.;
#endif
}`;
export const TRI = `
uniform highp sampler2DArray uTA,uTN;
struct Srf{vec3 a;float h;vec3 n;float r;float o;};
Srf tri(vec3 p,vec3 N,float L,float s){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;p*=s;vec4 A=vec4(0.),B=vec4(0.);vec3 n=vec3(0.);
 vec3 dx=dFdx(p),dy=dFdy(p);
 if(w.x>.02){vec2 u=vec2(p.z,p.y);vec4 a=textureGrad(uTA,vec3(u,L),dx.zy,dy.zy),b=textureGrad(uTN,vec3(u,L),dx.zy,dy.zy);A+=a*w.x;B+=b*w.x;vec2 t=b.xy*2.-1.;n+=vec3(0.,t.y,t.x)*w.x;}
 if(w.y>.02){vec2 u=vec2(p.x,p.z);vec4 a=textureGrad(uTA,vec3(u,L),dx.xz,dy.xz),b=textureGrad(uTN,vec3(u,L),dx.xz,dy.xz);A+=a*w.y;B+=b*w.y;vec2 t=b.xy*2.-1.;n+=vec3(t.x,0.,t.y)*w.y;}
 if(w.z>.02){vec2 u=vec2(p.x,p.y);vec4 a=textureGrad(uTA,vec3(u,L),dx.xy,dy.xy),b=textureGrad(uTN,vec3(u,L),dx.xy,dy.xy);A+=a*w.z;B+=b*w.z;vec2 t=b.xy*2.-1.;n+=vec3(t.x,t.y,0.)*w.z;}
 return Srf(A.rgb,A.a,n,B.z,B.w);}
`;
