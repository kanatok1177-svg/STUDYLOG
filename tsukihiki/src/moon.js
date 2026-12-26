// 月と糸、そして潮
import * as THREE from 'three';
import { U, shader } from './gfx.js';
import { tide, hAt, waterFlat, EDGE, BASE_SEA } from './world.js';
import { clamp, lerp, damp, ss, TAU } from './util.js';

export const PHASES = ['二日月', '三日月', '六日月', '上弦の月', '十日夜の月', '十三夜月', '小望月', '満月'];
export const TOPS = [9, 13, 18, 23, 28, 34, 41, 48];
const RAD = [62, 66, 70, 75, 80, 86, 93, 100];
export const MR = 9.5;
const qt = new THREE.Quaternion(), eu = new THREE.Euler(), mm = new THREE.Matrix4(); const v = new THREE.Vector3(), v2 = new THREE.Vector3(), s1 = new THREE.Vector3();
export class Moon {
  constructor(scene) {
    this.pos = new THREE.Vector3(20, 50, 420); this.vel = new THREE.Vector3(); this.tx = 20; this.tz = 400; this.mode = 'stay'; this.n = 0; this.phase = .16; this.maxV = 40; this.ampK = 1; this.sq = 0; this.spd = 0; this.free = false; this.visible = true; this.lift = 0; this.hum = 0;
    this.mat = new THREE.ShaderMaterial({ uniforms: { ...U, uPh: { value: .2 }, uFl: { value: 0 }, uHeld: { value: 0 }, uRot: { value: new THREE.Matrix3() } }, vertexShader: 'varying vec2 vQ; void main(){ vQ=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*'+MR.toFixed(1)+',1.); }',
      fragmentShader: `varying vec2 vQ; vec3 vN,vO; uniform mat3 uRot; uniform float uTime,uPh,uFl,uDay,uHeld; uniform sampler2D uNoise; uniform vec3 uMid;
      float tri(vec3 p,float s){ vec3 w=pow(abs(vO),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(uNoise,p.yz*s).r*w.x+texture2D(uNoise,p.xz*s).r*w.y+texture2D(uNoise,p.xy*s).r*w.z; }
      float trc(vec3 p,float s){ vec3 w=pow(abs(vO),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(uNoise,p.yz*s).b*w.x+texture2D(uNoise,p.xz*s).b*w.y+texture2D(uNoise,p.xy*s).b*w.z; }
      void main(){ float rr=dot(vQ,vQ); if(rr>1.) discard; vN=vec3(vQ,sqrt(1.-rr)); vO=uRot*vN; vec3 n=vN; float a=3.1416*(1.-uPh); vec3 L=vec3(sin(a)*.94,sin(a)*-.34,cos(a)); float m=tri(vO+3.,.32), m2=tri(vO,1.1), cr=trc(vO,.30);
        float lit=smoothstep(-.10,.16,dot(n,normalize(L))+(m2-.5)*.10); float sea=smoothstep(.40,.60,m); float ring=smoothstep(.16,.24,cr)*(1.-smoothstep(.24,.40,cr));
        vec3 day=mix(vec3(.80,.72,.60),vec3(1.18,1.10,.90),sea)*(.86+.28*m2)+ring*.10; day*=.75+.35*n.z; 
        vec3 dark=uMid*.55+vec3(.05,.07,.14); float ck=1.-smoothstep(.0,.05,abs(trc(vO+1.7,.5)-.62)); dark+=vec3(.25,.75,.85)*ck*.45*(.6+.4*sin(uTime*1.4+vO.y*5.)); dark+=pow(1.-n.z,2.5)*vec3(.35,.55,.85)*.8;
        vec3 c=mix(dark,day*vec3(1.95,1.80,1.42),lit); c+=pow(1.-n.z,3.)*vec3(1.,.9,.6)*lit*.6; c+=uFl*vec3(1.6,1.5,1.2)+uHeld*vec3(.10,.22,.24); c=mix(c,vec3(1.,.98,.92),uDay*.25); gl_FragColor=vec4(c,1.); }` });
    this.o = new THREE.Mesh(new THREE.CircleGeometry(1.01, 72), this.mat); this.o.frustumCulled = false; this.spin = new THREE.Quaternion(); scene.add(this.o);
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shader({ blending: THREE.AdditiveBlending, depthTest: true, uniforms: { uK: { value: 1 } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv*2.-1.; vWP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vU; uniform float uK; void main(){ float r=length(vU); float a=pow(max(1.-r,0.),2.6)*.75+exp(-pow((r-.52)*16.,2.))*.05; gl_FragColor=vec4(vec3(1.,.90,.66)*a*uK*(1.-uDay*.6),1.); }' })); this.halo.scale.setScalar(MR * 9); this.halo.renderOrder = 5; scene.add(this.halo);
    // 光の柱(月→海)
    const cg = new THREE.CylinderGeometry(MR * .42, MR * 3.4, 1, 28, 1, true); cg.translate(0, -.5, 0); this.shaft = new THREE.Mesh(cg, shader({ blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uK: { value: 1 } }, vertexShader: 'varying float vT; varying vec3 vNn; void main(){ vT=uv.y; vec4 w=modelMatrix*vec4(position,1.); vWP=w.xyz; vNn=normalize(vec3(normal.x,0.,normal.z)); gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: 'varying float vT; varying vec3 vNn; uniform float uK; void main(){ vec3 V=normalize(uCam-vWP); float f=pow(abs(dot(normalize(vec3(V.x,0.,V.z)),vNn)),2.5); float n=texture2D(uNoise,vec2(atan(vNn.x,vNn.z)*.55,uTime*.015)).g; float a=f*smoothstep(0.,.35,vT)*(.35+vT*.65)*(.5+n)*.13*uK*uMoonPow*(1.-uDay); gl_FragColor=vec4(vec3(.85,.95,.85)*a,1.); }' })); this.shaft.renderOrder = 5; scene.add(this.shaft);
    // 糸
    this.SN = 40; const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.SN * 6), 3).setUsage(THREE.DynamicDrawUsage)); const uv = [], ix = []; for (let i = 0; i < this.SN; i++) { uv.push(0, i / (this.SN - 1), 1, i / (this.SN - 1)); if (i < this.SN - 1) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(ix);
    this.str = new THREE.Mesh(sg, shader({ blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uK: { value: 1 } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; vWP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vU; uniform float uK; void main(){ float e=1.-abs(vU.x*2.-1.); float p=smoothstep(.93,1.,sin(vU.y*26.-uTime*5.)); vec3 c=mix(vec3(.55,.95,1.),vec3(1.,.9,.6),vU.y)*(.75+p*2.2)*e; gl_FragColor=vec4(c*uK,1.); }' })); this.str.frustumCulled = false; this.str.renderOrder = 7; scene.add(this.str); this.strK = 1;
    // 目印の輪
    this.ring = new THREE.Mesh(new THREE.RingGeometry(.1, 1, 48, 1), shader({ blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthTest: false, uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 vU; void main(){ vU=position.xy; vWP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.); }', fragmentShader: 'varying vec2 vU; uniform float uK; void main(){ float r=length(vU); float a=exp(-pow((r-.86)*22.,2.))+exp(-pow((r-fract(-uTime*.8)*.8)*14.,2.))*.5*r; gl_FragColor=vec4(vec3(.5,1.,.95)*a*uK,1.); }' })); this.ring.rotation.x = -Math.PI / 2; this.ring.renderOrder = 9; scene.add(this.ring); this.ringK = 0;
    this.setN(0, true);
  }
  setN(n, now) { this.n = n; this.phT = [.25, .34, .43, .53, .65, .78, .90, 1][n]; if (now) { this.phase = this.phT; tide.amp = TOPS[n] - BASE_SEA; tide.rad = RAD[n]; tide.x = this.pos.x; tide.z = this.pos.z; } }
  get top() { return tide.base + tide.amp; }
  aim(x, z) { const r = Math.hypot(x, z), m = EDGE - 12; if (r > m) { x *= m / r; z *= m / r; } this.tx = x; this.tz = z; }
  update(dt, pl, cam, t) {
    if (this.mode === 'follow') { if (pl.st === 'boat') { const s = clamp(pl.bsp / 16); this.aim(pl.pos.x + Math.sin(pl.yaw) * 24 * s, pl.pos.z + Math.cos(pl.yaw) * 24 * s); } else this.aim(pl.pos.x + Math.sin(pl.yaw) * 5, pl.pos.z + Math.cos(pl.yaw) * 5); }
    if (!this.free) {
      const dx = this.tx - this.pos.x, dz = this.tz - this.pos.z, d = Math.hypot(dx, dz); const far = this.mode === 'follow' ? 1.5 : 1.15, mv = Math.min(this.maxV * (d > 120 ? 1.5 : 1) * far, d * 2.2); const wx = d > .01 ? dx / d * mv : 0, wz = d > .01 ? dz / d * mv : 0;
      this.vel.x = damp(this.vel.x, wx, 3.4, dt); this.vel.z = damp(this.vel.z, wz, 3.4, dt); this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
      const gy = Math.max(hAt(this.pos.x, this.pos.z), tide.base + tide.amp, hAt(this.pos.x + this.vel.x * .6, this.pos.z + this.vel.z * .6)) + 38 + this.n * 1.6; this.pos.y = damp(this.pos.y, gy + this.lift + Math.sin(t * .7) * 1.1, 1.5, dt);
    }
    this.spd = Math.hypot(this.vel.x, this.vel.z);
    // 海は月に少し遅れてついてくる
    let hx = this.pos.x, hz = this.pos.z; if (this.mode === 'follow' && pl.st === 'boat') { const s = clamp(pl.bsp / 15), q = .72 * tide.rad * s; hx = pl.pos.x - Math.sin(pl.yaw) * q; hz = pl.pos.z - Math.cos(pl.yaw) * q; }
    const ox = tide.x, oz = tide.z, k = this.mode === 'follow' && pl.st === 'boat' ? 1.9 : 2.1; if (!this.tideFree) { tide.x = damp(tide.x, hx, k, dt); tide.z = damp(tide.z, hz, k, dt); } const sp = Math.hypot(tide.x - ox, tide.z - oz) / Math.max(dt, .001); U.uTideV.value = damp(U.uTideV.value, sp, 2, dt);
    if (!this.tideFree) tide.amp = damp(tide.amp, (TOPS[this.n] - BASE_SEA) * this.ampK + (BASE_SEA - tide.base), tide.base < -8 ? 4 : .9, dt); tide.rad = damp(tide.rad, RAD[this.n] * lerp(1, this.ampK, .55), .9, dt); this.phase = damp(this.phase, this.phT, .8, dt);
    // 見た目
    const o = this.o; o.position.copy(this.pos); o.quaternion.copy(cam.quaternion); qt.setFromEuler(eu.set(-this.vel.z * dt * .02, dt * .05 - this.vel.x * dt * .02, 0)); this.spin.multiply(qt).normalize(); this.mat.uniforms.uRot.value.setFromMatrix4(mm.makeRotationFromQuaternion(this.spin)); this.sq = damp(this.sq, 0, 5, dt); o.scale.setScalar(1 + this.sq * .1);
    this.mat.uniforms.uPh.value = this.phase; const u = this.mat.uniforms; u.uFl.value = damp(u.uFl.value, 0, 1.6, dt); u.uHeld.value = damp(u.uHeld.value, this.mode === 'grab' || this.mode === 'send' ? 1 : 0, 8, dt);
    this.halo.position.copy(this.pos).addScaledVector(v.copy(cam.position).sub(this.pos).normalize(), -MR * .5); this.halo.quaternion.copy(cam.quaternion); this.halo.material.uniforms.uK.value = (.45 + this.phase * .3) * (1 + u.uFl.value);
    const wy = Math.max(waterFlat(this.pos.x, this.pos.z), hAt(this.pos.x, this.pos.z)); this.shaft.position.copy(this.pos); this.shaft.position.y -= MR * .93; this.shaft.scale.set(1, Math.max(1, this.pos.y - MR * .93 - wy + 2), 1); this.shaft.material.uniforms.uK.value = this.lift > 20 ? 0 : 1;
    U.uMoon.value.copy(this.pos); U.uMoonPow.value = .42 + this.phase * .6; U.uTide.value.set(tide.x, tide.z, tide.amp, tide.rad); U.uBase.value = tide.base;
    // 輪
    this.ringK = damp(this.ringK, (this.mode === 'grab' || this.mode === 'send') ? 1 : 0, 6, dt); this.ring.material.uniforms.uK.value = this.ringK; const ry = Math.max(hAt(this.tx, this.tz), waterFlat(this.tx, this.tz)) + .6; this.ring.position.set(this.tx, ry, this.tz); this.ring.scale.setScalar(13); this.ring.visible = this.ringK > .02;
    this.string(pl, cam, t);
  }
  string(pl, cam, t) {
    const a = pl.hand, p = this.str.geometry.attributes.position.array; v.copy(this.pos); s1.copy(this.pos).sub(cam.position).normalize(); v2.copy(a).sub(this.pos); v2.addScaledVector(s1, -v2.dot(s1)); if (v2.lengthSq() < 1) v2.set(0, -1, 0); v2.normalize(); v.addScaledVector(v2, MR * .97); const L = v.distanceTo(a), sag = Math.min(L * .12, 16) * (1 - clamp(this.spd / 45) * .8); let px = 0, py = 0, pz = 0;
    for (let i = 0; i < this.SN; i++) { const f = i / (this.SN - 1), g = f * f * (3 - 2 * f) * .25 + f * .75; const q = Math.sin(f * Math.PI); const x = lerp(a.x, v.x, g) + Math.sin(t * 1.3 + f * 7) * q * .35, y = lerp(a.y, v.y, g) - q * sag, z = lerp(a.z, v.z, g) + Math.cos(t * 1.1 + f * 6) * q * .35; const d = Math.hypot(x - cam.position.x, y - cam.position.y, z - cam.position.z); const w = clamp(d * .0014, .011, .16);
      const tx = i ? x - px : v.x - a.x, ty = i ? y - py : v.y - a.y, tz = i ? z - pz : v.z - a.z; const cx = cam.position.x - x, cy = cam.position.y - y, cz = cam.position.z - z; let nx = ty * cz - tz * cy, ny = tz * cx - tx * cz, nz = tx * cy - ty * cx; const l = Math.hypot(nx, ny, nz) || 1; nx *= w / l; ny *= w / l; nz *= w / l; const k = i * 6; p[k] = x - nx; p[k + 1] = y - ny; p[k + 2] = z - nz; p[k + 3] = x + nx; p[k + 4] = y + ny; p[k + 5] = z + nz; px = x; py = y; pz = z; }
    this.str.geometry.attributes.position.needsUpdate = true; this.str.material.uniforms.uK.value = this.strK; this.str.visible = this.strK > .01;
  }
}
