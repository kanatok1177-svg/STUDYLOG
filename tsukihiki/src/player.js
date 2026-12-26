// 潮守の子ども:からだ・くらげ帽・紙の舟・動き
import * as THREE from 'three';
import { G } from './geo.js';
import { mat, shader, U } from './gfx.js';
import { M } from './props.js';
import { clamp, lerp, damp, dampA, wrapA, ss, TAU } from './util.js';
import { hAt, nAt, waterAt, waterFlat, waterGrad, near, dynSolids, tide, EDGE, REG } from './world.js';
import { PAL } from './fx.js';

const v = new THREE.Vector3(), n = new THREE.Vector3(), g2 = new THREE.Vector2(), q1 = new THREE.Quaternion();
export class Player {
  constructor(scene, fx, au) {
    this.fx = fx; this.au = au; this.pos = new THREE.Vector3(0, 0, REG.home.z - 27); this.pos.y = hAt(this.pos.x, this.pos.z); this.vel = new THREE.Vector3(); this.yaw = Math.PI; this.st = 'ground'; this.hp = 5; this.inv = 0; this.hand = new THREE.Vector3(); this.bsp = 0; this.bvy = 0; this.lean = 0; this.ph = 0; this.air = 0; this.glideT = 0; this.jumps = 0; this.lock = false; this.up = { boat: 0, dj: 0, run: 0, gold: 0 }; this.stepT = 0; this.wet = 0; this.boatK = 0; this.landK = 0; this.safe = this.pos.clone(); this.safeT = 0; this.trail = []; this.dive = false; this.sub = 0; this.coy = 0; this.bair = 0; this.hatK = 0;
    this.build(scene);
  }
  build(scene) {
    const R = this.root = new THREE.Group(); scene.add(R); const body = this.body = new THREE.Group(); R.add(body); const S = mat({ glowAttr: true, glow: 1, rim: .42 }); this.skin = S; const mk = (f, p) => { const g = new G(); f(g); const m = g.mesh(S); if (p) m.position.set(...p); return m; };
    const coat = '#e8492f', coat2 = '#ff8a52', cream = '#fff1d8', navy = '#27365e', skin = '#ffd0ae', hair = '#2c2338';
    this.torso = mk((g) => { g.lathe([[.0, .46], [.30, .44], [.315, .5], [.27, .7], [.21, .9], [.15, 1.0], [.09, 1.05], [0, 1.06]], 16, { c: coat, c2: coat2, vary: .05 }); g.lathe([[.312, .44], [.33, .45], [.325, .51], [.30, .52]], 16, { c: cream }); g.tube([[0, 1.0, .13], [.02, .75, .255], [0, .5, .318]], .03, 5, { c: cream }); g.tor(.255, .035, { p: [0, .68, 0], r: [Math.PI / 2, 0, 0], ts: 18, rs: 6, c: navy }); g.tor(.12, .055, { p: [0, 1.03, 0], r: [Math.PI / 2 - .1, 0, 0], ts: 14, rs: 6, c: cream }); // 糸巻き
      g.cyl(.10, .10, .13, 10, { p: [.27, .66, -.06], r: [0, 0, Math.PI / 2], c: '#c99a6a' }); g.cyl(.075, .075, .15, 10, { p: [.275, .66, -.06], r: [0, 0, Math.PI / 2], c: '#bff6ff', glow: 1.2 }); });
    body.add(this.torso);
    const head = this.head = new THREE.Group(); head.position.set(0, 1.08, 0); body.add(head);
    head.add(mk((g) => { g.sph(.235, { p: [0, .2, 0], s: [1, .95, .95], c: skin, ws: 18, hs: 14, vary: .03 }); g.sph(.25, { p: [0, .235, -.03], s: [1.03, .98, 1], tl: 1.75, r: [-.5, 0, 0], c: hair, vary: .05 }); for (const s of [-1, 1]) { g.sph(.1, { p: [s * .2, .13, -.02], s: [.6, 1.25, .9], c: hair, ws: 8, hs: 6 }); g.sph(.034, { p: [s * .088, .185, .205], s: [.85, 1.3, .5], c: '#1d1828', ws: 8, hs: 8, vary: 0 }); g.sph(.012, { p: [s * .088 + .01, .205, .225], c: '#ffffff', glow: .8, ws: 6, hs: 4, vary: 0 }); g.sph(.038, { p: [s * .145, .12, .18], s: [1, .6, .4], c: '#ff9c8c', ws: 8, hs: 6, vary: 0 }); } for (let i = -2; i <= 2; i++) g.sph(.07, { p: [i * .07, .345 - Math.abs(i) * .02, .165 - Math.abs(i) * .02], s: [.8, .9, .5], c: hair, ws: 7, hs: 5 }); g.sph(.018, { p: [0, .105, .222], s: [1.4, .6, .5], c: '#c8584f', ws: 6, hs: 4, vary: 0 }); }));
    this.armL = new THREE.Group(); this.armR = new THREE.Group(); this.armL.position.set(.2, .94, 0); this.armR.position.set(-.2, .94, 0); const arm = (g) => { g.tube([[0, 0, 0], [0, -.2, .01], [0, -.35, .03]], (t) => .075 + t * .035, 8, { c: coat2, c2: coat, vary: .05 }); g.tor(.095, .025, { p: [0, -.35, .03], r: [Math.PI / 2, 0, 0], ts: 12, rs: 5, c: cream }); g.sph(.062, { p: [0, -.42, .035], c: skin, ws: 8, hs: 6 }); }; this.armL.add(mk(arm)); this.armR.add(mk(arm)); body.add(this.armL, this.armR);
    this.legL = new THREE.Group(); this.legR = new THREE.Group(); this.legL.position.set(.11, .5, 0); this.legR.position.set(-.11, .5, 0); const leg = (g) => { g.tube([[0, 0, 0], [0, -.2, 0]], .1, 8, { c: navy }); g.tube([[0, -.18, 0], [0, -.4, 0]], .058, 8, { c: skin }); g.rbox(.14, .1, .25, .045, { p: [0, -.45, .04], c: '#8d5b4a' }); g.rbox(.15, .03, .06, .01, { p: [0, -.395, .06], c: cream }); }; this.legL.add(mk(leg)); this.legR.add(mk(leg)); body.add(this.legL, this.legR);
    // くらげ帽
    const hat = this.hat = new THREE.Group(); hat.position.set(0, .36, -.02); head.add(hat);
    const prof = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * 1.75; prof.push(new THREE.Vector2(Math.sin(a) * .52, Math.cos(a) * .36)); } prof.push(new THREE.Vector2(.46, -.10), new THREE.Vector2(.30, -.04), new THREE.Vector2(.0, .02));
    const hg = new THREE.LatheGeometry(prof.reverse(), 32); { const a = hg.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k), y = a.getY(k), z = a.getZ(k), an = Math.atan2(z, x), r = Math.hypot(x, z); const f = ss(.36, .52, r) * (y < .12 ? 1 : 0); a.setY(k, y + Math.sin(an * 10) * .026 * f); } hg.computeVertexNormals(); }
    this.hatM = shader({ side: THREE.DoubleSide, depthWrite: true, uniforms: { uG: { value: 0 }, uGold: { value: 0 } }, vertexShader: 'varying vec3 vN2,vL; uniform float uG; void main(){ vL=position; vec3 p=position; float r=length(p.xz); p.xz*=1.+uG*.55; p.y*=1.+uG*.35; p.y-=uG*r*r*.25*(.8+.2*sin(uTime*7.)); vec4 w=modelMatrix*vec4(p,1.); vWP=w.xyz; vN2=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying vec3 vN2,vL; uniform float uG,uGold; void main(){ vec3 V=normalize(uCam-vWP), N=normalize(vN2); if(!gl_FrontFacing) N=-N; float f=pow(1.-max(dot(N,V),0.),1.6); float an=atan(vL.z,vL.x); float r=length(vL.xz); float st=smoothstep(.55,1.,sin(an*10.+1.57)); vec3 a=mix(vec3(.38,.80,.95),vec3(1.,.74,.30),uGold), b=mix(vec3(.95,.62,.86),vec3(1.,.95,.7),uGold); vec3 c=mix(a,b,smoothstep(.15,.5,r)); float sp=smoothstep(.09,.05,abs(length(vec2(mod(an*4./3.1416+.5,1.)-.5,(r-.27)*3.5))-.12)); vec3 md=normalize(uMoon-vWP); float d=.55+.45*max(dot(N,md),0.); c*=d*1.05+f*.9; c+=st*.12*b+sp*.35*b; c+=(uG*.45+uNight*.14)*b*(.6+.4*sin(uTime*3.+r*9.)); gl_FragColor=vec4(atmos(c,vWP),.86); }' });
    this.hatMesh = new THREE.Mesh(hg, this.hatM); this.hatMesh.castShadow = true; this.hatMesh.renderOrder = 4; hat.add(this.hatMesh);
    // 帽子の触手(ひらひら)
    this.RB = 9; this.RN = 8; this.rib = []; for (let i = 0; i < this.RB; i++) { const a = [], b = []; for (let j = 0; j < this.RN; j++) { a.push(this.pos.clone()); b.push(this.pos.clone()); } this.rib.push({ a, b, an: i / this.RB * TAU + .2 }); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.RB * this.RN * 6), 3).setUsage(THREE.DynamicDrawUsage)); const uv = [], ix = []; for (let i = 0; i < this.RB; i++) for (let j = 0; j < this.RN; j++) { uv.push(i / this.RB, j / (this.RN - 1), i / this.RB, j / (this.RN - 1)); if (j < this.RN - 1) { const k = (i * this.RN + j) * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); rg.setIndex(ix);
    this.ribM = new THREE.Mesh(rg, shader({ side: THREE.DoubleSide, uniforms: { uGold: this.hatM.uniforms.uGold }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; vWP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vU; uniform float uGold; void main(){ vec3 c=mix(vec3(.95,.68,.9),vec3(.5,.95,1.),vU.y); c=mix(c,vec3(1.,.8,.4),uGold); c*=.8+.7*smoothstep(.7,1.,vU.y)*uNight+.35*sin(vU.y*9.-uTime*4.); gl_FragColor=vec4(atmos(c,vWP),.9*(1.-vU.y*.45)); }' })); this.ribM.frustumCulled = false; this.ribM.renderOrder = 4; scene.add(this.ribM);
    // 紙の舟
    const b = this.boat = new THREE.Group(); scene.add(b); { const g = new G(); const T = (a, c, d, o) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...c, ...d], 3)); q.computeVertexNormals(); g.add(q, o); }; const B = [0, 1.25, 2.7], St = [0, 1.1, -2.5], K1 = [0, -.28, 1.15], K2 = [0, -.28, -1.15], P = '#fffaf0', P2 = '#f3e4d4', P3 = '#e2cfc6'; for (const s of [-1, 1]) { const L = [s * 1.12, .72, .1]; const f = (a, c, d, o) => s > 0 ? T(a, c, d, o) : T(a, d, c, o); f(B, L, K1, { c: P }); f(L, K2, K1, { c: P2 }); f(L, St, K2, { c: P }); const FL1 = [0, .12, 1.5], FL2 = [0, .12, -1.4], LI = [s * 1.04, .7, .1]; f(B, FL1, LI, { c: P3 }); f(LI, FL1, FL2, { c: P2 }); f(LI, FL2, St, { c: P3 }); }
      T([0, .1, 1.75], [0, .1, .1], [0, 2.3, .95], { c: P }); T([0, .1, 1.75], [0, 2.3, .95], [0, .1, .1], { c: P }); for (const s of [-1, 1]) { g.tube([[0, 1.26, 2.7], [s * 1.12, .74, .1], [0, 1.12, -2.5]], .028, 4, { c: '#e8492f' }); } g.tube([[0, 1.2, 2.6], [0, 1.75, 2.85], [0, 1.72, 3.1]], .03, 4, { c: '#8d5b4a' }); g.sph(.17, { p: [0, 1.48, 3.1], s: [1, 1.15, 1], c: '#ffb85a', glow: 2.6 }); g.cyl(.1, .1, .05, 8, { p: [0, 1.7, 3.1], c: '#5b3a34' }); const m = g.mesh(mat({ glowAttr: true, glow: 1, rim: .3, side: THREE.DoubleSide })); b.add(m); this.boatMesh = m; } b.visible = false;
    // 航跡
    this.WN = 34; const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.WN * 12), 3).setUsage(THREE.DynamicDrawUsage)); wg.setAttribute('al', new THREE.BufferAttribute(new Float32Array(this.WN * 4), 1).setUsage(THREE.DynamicDrawUsage)); const wi = []; for (let i = 0; i < this.WN - 1; i++) { const a = i * 4; wi.push(a, a + 1, a + 4, a + 1, a + 5, a + 4, a + 2, a + 3, a + 6, a + 3, a + 7, a + 6); } wg.setIndex(wi); this.wake = new THREE.Mesh(wg, shader({ side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute float al; varying float vA; void main(){ vA=al; vWP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying float vA; void main(){ float n=texture2D(uNoise,vWP.xz*.16).g; gl_FragColor=vec4(mix(vec3(.6,.75,.8),vec3(.18,.95,.95),uNight)*vA*smoothstep(.25,.6,n+vA*.3)*.85,1.); }' })); this.wake.frustumCulled = false; this.wake.renderOrder = 4; scene.add(this.wake); this.wk = []; this.wt = 0;
  }
  floorAt(x, z, y) { // 足もとの高さ(地形+足場)
    let h = hAt(x, z), s = null; const chk = (o) => { if (o.y1 > h && o.y1 <= y + .65 && inside(o, x, z, 0)) { h = o.y1; s = o; } }; for (const o of near(x, z)) chk(o); for (const o of dynSolids) chk(o); this.floorS = s; return h;
  }
  collide(r = .35, hgt = 1.4) { const p = this.pos; const f = (o) => { if (p.y + .62 >= o.y1 || p.y + hgt <= o.y0) return; push(o, p, r, this); }; for (const o of near(p.x, p.z)) f(o); for (const o of dynSolids) if (Math.abs(o.x - p.x) < o.R + 2 && Math.abs(o.z - p.z) < o.R + 2) f(o); }
  splash(k) { const p = this.pos; this.fx.burst(p.x, waterAt(p.x, p.z), p.z, 14 * k | 0, 3 + k * 2, .8, .28, PAL.water, { up: 3 + k * 2, gr: 12, flat: 1, add: 1, r: .4 }); this.au.splash(Math.min(1, k * .45)); }
  update(dt, inp, camYaw, t) {
    const p = this.pos, vel = this.vel; let mx = 0, mz = 0, mag = 0; if (!this.lock && inp) { mag = Math.min(1, Math.hypot(inp.x, inp.y)); if (mag > .08) { const a = Math.atan2(inp.x, inp.y) + camYaw; mx = Math.sin(a) * mag; mz = Math.cos(a) * mag; } else mag = 0; }
    const jp = !this.lock && inp && inp.jumpP, jh = !this.lock && inp && inp.jump, dv = !this.lock && inp && inp.dive; const W = waterAt(p.x, p.z), h0 = hAt(p.x, p.z); this.inv = Math.max(0, this.inv - dt); this.mag = mag; const ps = this.st;
    if (this.st === 'boat') this.boatUp(dt, mx, mz, mag, jp, t); else {
      const deep = W - Math.max(h0, -99); const under = W - p.y;
      if (this.st !== 'swim' && under > 1.15) { if (vel.y < -4) this.splash(clamp(-vel.y / 9, .6, 2)); this.st = 'swim'; this.wet = 1; }
      if (this.st === 'swim') {
        const floorY = this.floorAt(p.x, p.z, p.y); const sp = 7.2 + this.up.run; vel.x = damp(vel.x, mx * sp, 3.6, dt); vel.z = damp(vel.z, mz * sp, 3.6, dt); const surf = W - 1.02; this.dive = dv;
        if (dv) vel.y = damp(vel.y, -6.2, 4, dt); else { const d = surf - p.y; if (d > 1.2) vel.y = damp(vel.y, jh ? 9 : 5.2, 3, dt); else vel.y = damp(vel.y, clamp(d * 7, -9, 9), 8, dt); if (jp && d < .9) { vel.y = 9.2; this.st = 'air'; this.air = 0; this.jumps = 1; this.splash(.8); this.au.jump(); p.y += .35; } }
        p.x += vel.x * dt; p.z += vel.z * dt; p.y += vel.y * dt; this.collide(); const fy = this.floorAt(p.x, p.z, p.y + .3); if (p.y < fy) { p.y = fy; if (vel.y < 0) vel.y = 0; } if (this.st === 'swim' && (waterAt(p.x, p.z) - p.y) < .85 && p.y <= fy + .06) { this.st = 'ground'; }
        if (this.st === 'swim' && waterAt(p.x, p.z) - p.y < .3) { this.st = 'air'; }
        this.sub = clamp((W - p.y - 1.6) / 1.5); if (Math.random() < dt * (this.sub > .3 ? 7 : 2)) this.fx.add(p.x, p.y + 1.3, p.z, 0, 1.6, 0, 1.4, .1, [.6, .95, 1], 1, 0, .4);
      } else {
        this.sub = 0; const wade = clamp(under / 1.1); const sp = (8.6 + this.up.run) * (1 - wade * .42); const gliding = this.st === 'glide', acc = this.st === 'ground' ? 11 : gliding ? 2.6 : 3.4, tgt = gliding ? 13 : sp;
        vel.x = damp(vel.x, mx * tgt, acc, dt); vel.z = damp(vel.z, mz * tgt, acc, dt);
        if (this.st === 'ground') {
          this.coy = .12; this.jumps = 0; if (jp) { vel.y = 9.3; this.st = 'air'; this.air = 0; this.jumps = 1; this.coy = 0; this.au.jump(); this.fx.burst(p.x, p.y + .1, p.z, 5, 1.6, .5, .5, PAL.sand, { flat: 1, add: 0, grow: 1.5, dr: 2 }); }
        } else {
          this.air += dt; this.coy -= dt; if (jp && this.coy > 0 && this.jumps === 0) { vel.y = 9.3; this.jumps = 1; this.au.jump(); } else if (jp && this.jumps === 1 && this.up.dj && this.air > .15) { vel.y = 9.8; this.jumps = 2; this.au.jump(1.4); this.fx.burst(p.x, p.y + .4, p.z, 14, 3, .7, .3, [[.5, .95, 1], [1, .7, .9]], { flat: 1 }); }
          if (jh && vel.y < 1.2 && this.air > .22) { if (this.st !== 'glide') { this.st = 'glide'; this.au.glide(true); } } else if (this.st === 'glide' && !jh) { this.st = 'air'; this.au.glide(false); }
          if (this.st === 'glide') { const lift = this.wind ? 7 : -2.1; vel.y = damp(vel.y, lift, vel.y < lift ? 6 : 2.4, dt); if (Math.random() < dt * 9) this.fx.add(p.x + (Math.random() - .5), p.y + 1.9, p.z + (Math.random() - .5), 0, -.5, 0, .9, .1, [.6, .9, 1], 1); } else vel.y -= (jh && vel.y > 0 ? 15 : 23) * dt;
          vel.y = Math.max(vel.y, -38);
        }
        const oy = p.y; p.x += vel.x * dt; p.z += vel.z * dt; p.y += vel.y * dt; this.collide();
        const fy = this.floorAt(p.x, p.z, Math.max(oy, p.y)); const onT = !this.floorS;
        if (this.st === 'ground') { if (p.y - fy > .55) { this.st = 'air'; this.air = 0; vel.y = 0; } else { p.y = fy; vel.y = this.floorS && this.floorS.vy ? this.floorS.vy : 0; } } else if (p.y <= fy && vel.y <= .5) { if (vel.y < -5) { this.landK = clamp(-vel.y / 18, .2, 1); this.fx.burst(p.x, fy + .1, p.z, 6 + this.landK * 8 | 0, 2.2, .6, .6, PAL.sand, { flat: 1, add: 0, grow: 1.6, dr: 2 }); this.au.step(1); } p.y = fy; vel.y = 0; if (this.st === 'glide') this.au.glide(false); this.st = 'ground'; }
        // 急な斜面はすべる
        if (this.st === 'ground' && onT) { nAt(p.x, p.z, n, 1.2); if (n.y < .60) { const k = (.60 - n.y) * 60; vel.x += n.x * k * dt * 6; vel.z += n.z * k * dt * 6; } }
        if (this.st === 'ground' && mag > .1) { this.stepT -= dt * Math.hypot(vel.x, vel.z); if (this.stepT < 0) { this.stepT = 2.3; this.au.step(.4, wade > .05); if (wade > .05) this.splash(.35); else if (onT) this.fx.add(p.x, p.y + .1, p.z, 0, .5, 0, .55, .5, PAL.sand, 0, 0, 1, 1.5); } }
      }
      if (mag > .08) this.yaw = dampA(this.yaw, Math.atan2(mx, mz), this.st === 'glide' ? 4 : 11, dt); this.bsp = 0;
    }
    if (Number.isNaN(p.x + p.y + p.z)) { p.copy(this.safe); vel.set(0, 0, 0); this.st = 'air'; }
    // 世界のふち
    const r = Math.hypot(p.x, p.z); if (r > EDGE + 6) { const k = (EDGE + 6) / r; p.x *= k; p.z *= k; this.edge = 1; } else this.edge = 0;
    this.safeT += dt; if (this.safeT > 2 && this.st === 'ground') { this.safeT = 0; this.safe.copy(p); }
    this.wet = damp(this.wet, this.st === 'swim' ? 1 : 0, .3, dt); if ((this.st === 'swim' || this.st === 'boat') && this.hp < 5) { this.heal = (this.heal || 0) + dt; if (this.heal > 1.1) { this.heal = 0; this.hp++; this.onHp && this.onHp(); this.au.drop(); } }
    U.uPlayer.value.set(p.x, p.z, this.st === 'swim' && this.sub < .3 ? .35 + Math.min(1, Math.hypot(vel.x, vel.z) / 6) * .65 : 0, 0);
    this.pose(dt, t, mag); this.ribbons(dt, t); this.wakeUp(dt);
  }
  hurt(x, z, k = 1) { if (this.inv > 0) return false; this.hp--; this.inv = 1.8; const dx = this.pos.x - x, dz = this.pos.z - z, d = Math.hypot(dx, dz) || 1; if (this.st === 'boat') { this.bsp *= .2; } else { this.vel.x = dx / d * 14 * k; this.vel.z = dz / d * 14 * k; this.vel.y = 8 * k; this.st = 'air'; this.air = 0; } this.au.hurt(); this.fx.burst(this.pos.x, this.pos.y + 1, this.pos.z, 18, 6, .7, .35, [[1, .5, .3], [1, .8, .5]], { gr: 6 }); this.onHp && this.onHp(); return true; }
  // ---- 舟 ----
  board() { if (this.st === 'boat') return; this.st = 'boat'; this.bsp = Math.hypot(this.vel.x, this.vel.z) * .7; this.bvy = 0; this.pos.y = Math.max(this.pos.y, waterAt(this.pos.x, this.pos.z)); this.boat.visible = true; this.byaw = this.yaw; this.bdir = this.yaw; this.bv = new THREE.Vector2(Math.sin(this.yaw) * this.bsp, Math.cos(this.yaw) * this.bsp); this.au.boat(true); this.splash(1.2); this.bair = 0; this.dive = false; this.sub = 0; }
  unboard(hop = true) { if (this.st !== 'boat') return; this.st = 'air'; this.air = 0; this.jumps = 1; this.vel.set(this.bv.x * .7, hop ? 8 : 0, this.bv.y * .7); this.au.boat(false); this.fx.burst(this.pos.x, this.pos.y + .5, this.pos.z, 12, 3, .6, .3, [[1, 1, .95]], {}); }
  boatUp(dt, mx, mz, mag, jp, t) {
    const p = this.pos, b = this.bv; const W = waterAt(p.x, p.z), dep = W - hAt(p.x, p.z); const onW = p.y <= W + .12;
    waterGrad(p.x, p.z, g2); let ta = this.byaw; if (mag > .1) { const w = Math.atan2(mx, mz); const d = wrapA(w - this.byaw); const tr = (onW ? 2.5 : 1.6); this.turn = damp(this.turn || 0, clamp(d * 2.2, -1, 1), 7, dt); ta = this.byaw + this.turn * tr * dt; } else this.turn = damp(this.turn || 0, 0, 5, dt); this.byaw = ta; const fx = Math.sin(ta), fz = Math.cos(ta);
    if (onW) {
      const th = mag > .1 ? (10 + this.up.boat * 3) * mag * Math.max(.25, Math.cos(wrapA(Math.atan2(mx, mz) - ta))) : 0; b.x += (fx * th - g2.x * 26) * dt; b.y += (fz * th - g2.y * 26) * dt; const s = b.length(), dr = .32 + s * .021; b.multiplyScalar(Math.exp(-dr * dt)); const f = b.x * fx + b.y * fz, lx = b.x - fx * f, lz = b.y - fz * f, lk = Math.exp(-2.6 * dt); b.x = fx * f + lx * lk; b.y = fz * f + lz * lk;
      if (this.bair > .45) { this.splash(clamp(this.bair, .7, 2.2)); this.landK = 1; if (this.bair > .8) this.onAir && this.onAir(this.bair); } this.bair = 0; const oy = p.y; p.y = damp(p.y, W, 14, dt); this.bvy = clamp((p.y - oy) / Math.max(dt, .001), -14, 14); if (jp) { this.bvy = 8.5 + Math.max(0, this.bvy * .5); p.y += .25; this.au.jump(.7); this.splash(.8); }
      const sp2 = b.length(); if (sp2 > 7 && Math.random() < dt * sp2 * 1.6) { const s = Math.random() < .5 ? -1 : 1; this.fx.add(p.x + fx * 1.6 + fz * s * .7, p.y + .25, p.z + fz * 1.6 - fx * s * .7, b.x * .35 + fz * s * (2 + sp2 * .14), 1.5 + Math.random() * sp2 * .16, b.y * .35 - fx * s * (2 + sp2 * .14), .75, .22 + sp2 * .008, PAL.water[Math.random() * 3 | 0], 1, 9); }
    } else { this.bair += dt; this.bvy -= 17 * dt; p.y += this.bvy * dt; if (p.y < W) p.y = W; }
    p.x += b.x * dt; p.z += b.y * dt; const ox = p.x, oz = p.z; this.collide(1.1, 1.6); if (Math.abs(ox - p.x) + Math.abs(oz - p.z) > .02) { b.multiplyScalar(1 - Math.min(.9, dt * 6)); }
    this.bsp = b.length(); this.yaw = this.byaw; this.vel.set(b.x, this.bvy, b.y);
    const h = hAt(p.x, p.z); if (p.y < h + .1) { // 座礁
      if (dep < .25) { p.y = h + .1; this.beach = (this.beach || 0) + dt; b.multiplyScalar(Math.exp(-3.4 * dt)); if (Math.random() < dt * 20 && this.bsp > 2) this.fx.add(p.x, p.y + .1, p.z, 0, 1, 0, .6, .7, PAL.sand, 0, 0, 1, 1.5); if (this.beach > .5) { this.beach = 0; this.unboard(this.bsp > 5); this.st = 'air'; } } else p.y = h + .1; } else this.beach = 0;
  }
  wakeUp(dt) {
    this.wt += dt; const on = this.st === 'boat' && this.bair < .05 && this.bsp > 2; if (this.wt > .06) { this.wt = 0; this.wk.unshift({ x: this.pos.x - Math.sin(this.yaw) * 1.5, z: this.pos.z - Math.cos(this.yaw) * 1.5, a: this.yaw, k: on ? clamp(this.bsp / 14) : 0, t: 0 }); if (this.wk.length > this.WN) this.wk.pop(); }
    const P = this.wake.geometry.attributes.position.array, A = this.wake.geometry.attributes.al.array; for (let i = 0; i < this.WN; i++) { const w = this.wk[i] || this.wk[this.wk.length - 1]; if (!w) break; w.t += dt; const s = w.t * 2.6 + .45, th = .25 + w.t * .6, c = Math.cos(w.a), q = -Math.sin(w.a), al = w.k * clamp(1 - w.t / 2) * (i ? 1 : 0); const y = waterAt(w.x, w.z) + .12; const set = (k, o) => { const x = w.x + c * o, z = w.z + q * o; P[i * 12 + k * 3] = x; P[i * 12 + k * 3 + 1] = Math.max(y, waterAt(x, z) + .1); P[i * 12 + k * 3 + 2] = z; }; set(0, -s - th); set(1, -s + .1); set(2, s - .1); set(3, s + th); A[i * 4] = 0; A[i * 4 + 1] = al; A[i * 4 + 2] = al; A[i * 4 + 3] = 0; }
    this.wake.geometry.attributes.position.needsUpdate = this.wake.geometry.attributes.al.needsUpdate = true;
  }
  // ---- 見た目 ----
  pose(dt, t, mag) {
    const b = this.body, p = this.pos, R = this.root, sp = Math.hypot(this.vel.x, this.vel.z); this.landK = damp(this.landK, 0, 7, dt); this.boatK = damp(this.boatK, this.st === 'boat' ? 1 : 0, 9, dt); if (this.boatK < .02) this.boat.visible = false;
    const k = (o, x, y, z, s = 14) => { o.rotation.x = damp(o.rotation.x, x, s, dt); o.rotation.y = damp(o.rotation.y, y, s, dt); o.rotation.z = damp(o.rotation.z, z, s, dt); };
    let by = 0, bx = 0, bz = 0, hold = this.pull || 0; R.position.copy(p); R.rotation.y = this.yaw; const breath = Math.sin(t * 2) * .012;
    let la = [0, 0, .12], ra = [0, 0, -.12], ll = [0, 0, 0], rl = [0, 0, 0], hx = 0;
    if (this.st === 'ground') { this.ph += dt * sp * 1.55; const s = Math.sin(this.ph), c = Math.cos(this.ph), m = clamp(sp / 7); if (m > .06) { ll = [s * .95 * m, 0, 0]; rl = [-s * .95 * m, 0, 0]; la = [-s * .8 * m, 0, .22]; ra = [s * .8 * m, 0, -.22]; by = Math.abs(c) * .075 * m; bx = .16 * m; hx = -.08 * m; } else { by = breath; la = [0.05 + breath * 2, 0, .1]; ra = [.05, 0, -.1]; } b.rotation.z = damp(b.rotation.z, 0, 8, dt); }
    else if (this.st === 'air') { const u = this.vel.y > 0; ll = u ? [-.7, 0, 0] : [.25, 0, .1]; rl = u ? [.35, 0, 0] : [-.35, 0, -.1]; la = [u ? -.6 : -.3, 0, u ? .6 : 1.5]; ra = [u ? -.6 : -.3, 0, u ? -.6 : -1.5]; bx = .08; }
    else if (this.st === 'glide') { const s = Math.sin(t * 5) * .12; ll = [.35 + s, 0, .06]; rl = [.2 - s, 0, -.06]; la = [-.3, 0, 2.5]; ra = [-.3, 0, -2.5]; bx = .2 + clamp(sp / 13) * .25; hx = -.3; bz = wrapA(Math.atan2(this.vel.x, this.vel.z) - this.yaw) * -.2 * clamp(sp / 5); }
    else if (this.st === 'swim') { this.ph += dt * (2.5 + sp * .7); const s = Math.sin(this.ph), dvn = clamp(this.vel.y / 8, -1, 1); const m = clamp(sp / 5); bx = lerp(.12, 1.15, m) - dvn * .5 * (this.sub > .2 ? 1 : 0); ll = [s * .5, 0, .08]; rl = [-s * .5, 0, -.08]; la = [-1.6 * m + Math.sin(this.ph * .5) * 1.2, 0, .9]; ra = [-1.6 * m - Math.sin(this.ph * .5) * 1.2, 0, -.9]; hx = -bx * .65; by = lerp(0, .55, m) + (this.sub < .2 ? Math.sin(t * 2.4) * .05 : 0); }
    else if (this.st === 'boat') { const s = clamp(this.bsp / 20); ll = [-.5, 0, .25]; rl = [.3, 0, -.2]; la = [.3, 0, .9 + s * .4 + Math.sin(t * 6) * .1 * s]; ra = [-.5, 0, -.5]; bx = .12 + s * .25; by = -.08; hx = -.1; bz = -(this.turn || 0) * .35; }
    if (hold > .01) { ra = [lerp(ra[0], -2.7, hold), 0, lerp(ra[2], -.18, hold)]; hx = lerp(hx, hx - .35, hold); }
    k(this.legL, ...ll); k(this.legR, ...rl); k(this.armL, ...la); k(this.armR, ...ra); b.rotation.x = damp(b.rotation.x, bx, 9, dt); b.rotation.z = damp(b.rotation.z, bz, 8, dt); this.head.rotation.x = damp(this.head.rotation.x, hx, 9, dt); const sq = this.landK * .22; b.scale.set(1 + sq * .5, 1 - sq, 1 + sq * .5); b.position.y = damp(b.position.y, by, 16, dt); b.position.z = 0;
    const gk = this.hatK = damp(this.hatK, this.st === 'glide' ? 1 : this.st === 'air' && this.vel.y < 0 ? .25 : this.st === 'swim' ? .1 + .08 * Math.sin(t * 3) : 0, 9, dt); this.hatM.uniforms.uG.value = gk; this.hatM.uniforms.uGold.value = this.up.gold; this.hat.rotation.x = damp(this.hat.rotation.x, this.st === 'glide' ? -.25 : -.06 - this.vel.y * .006, 8, dt); this.hat.position.y = .36 + gk * .12;
    this.skin.userData.u.uFlash.value = this.inv > 0 && this.inv < 1.75 ? (Math.sin(this.inv * 30) > 0 ? .35 : 0) : this.inv > 0 ? .7 : 0; if (this.st === 'boat' || this.boatK > .02) {
      const B = this.boat; if (this.st === 'boat') { waterGrad(p.x, p.z, g2); const fx = Math.sin(this.byaw), fz = Math.cos(this.byaw); const pt = this.bair > .05 ? clamp(-this.bvy * .045, -.5, .6) : Math.atan(-(g2.x * fx + g2.y * fz)); const rl2 = Math.atan(g2.x * fz - g2.y * fx); B.rotation.order = 'YXZ'; B.rotation.y = this.byaw; B.rotation.x = damp(B.rotation.x, pt - clamp(this.bsp / 40, 0, .3) * .3, 7, dt); B.rotation.z = damp(B.rotation.z, rl2 * .7 - (this.turn || 0) * .32 * clamp(this.bsp / 10), 7, dt); B.position.copy(p); B.position.y += .02; }
      const s = this.boatK; B.scale.set(s, lerp(.15, 1, s * s), s); if (this.st === 'boat') { R.position.copy(p).add(v.set(0, .14, -.85).applyEuler(B.rotation)); R.rotation.x = 0; this.body.rotation.x += 0; }
    }
    R.updateMatrixWorld(true); this.hand.set(0, -.44, .04).applyMatrix4(this.armR.matrixWorld);
  }
  ribbons(dt, t) {
    const P = this.ribM.geometry.attributes.position.array; const hm = this.hat.matrixWorld, H = this.RN, seg = .125 + this.hatK * .03; const d = Math.min(dt, .033); const uw = this.sub > .1 || this.st === 'swim'; let k = 0; const ca = Math.cos(this.yaw), sa = Math.sin(this.yaw);
    for (const r of this.rib) { const rr = .47 * (1 + this.hatK * .5); v.set(Math.cos(r.an) * rr, -.07 - this.hatK * .06, Math.sin(r.an) * rr).applyMatrix4(hm); if (r.a[0].distanceToSquared(v) > 9) for (let j = 0; j < H; j++) { r.a[j].copy(v); r.b[j].copy(v); } r.a[0].copy(v);
      for (let j = 1; j < H; j++) { const a = r.a[j], b = r.b[j]; const vx = (a.x - b.x) * (uw ? .9 : .94), vy = (a.y - b.y) * (uw ? .9 : .94), vz = (a.z - b.z) * (uw ? .9 : .94); b.copy(a); a.x += vx + Math.sin(t * 2 + r.an * 3 + j * .5) * .9 * d * d * 3; a.y += vy - (uw ? 1 : 7) * d * d; a.z += vz + Math.cos(t * 1.7 + r.an * 2 + j * .4) * .9 * d * d * 3; }
      for (let it = 0; it < 3; it++) for (let j = 1; j < H; j++) { const a = r.a[j - 1], b = r.a[j]; const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1e-4, f = (l - seg) / l; if (j === 1) { b.x -= dx * f; b.y -= dy * f; b.z -= dz * f; } else { b.x -= dx * f * .5; b.y -= dy * f * .5; b.z -= dz * f * .5; a.x += dx * f * .5; a.y += dy * f * .5; a.z += dz * f * .5; } if (it === 2) { const cx = this.root.position.x, cz = this.root.position.z, ex = b.x - cx, ez = b.z - cz, e = Math.hypot(ex, ez); if (e < .3 && b.y < this.root.position.y + 1.4) { const q = .3 / (e || .01); b.x = cx + ex * q; b.z = cz + ez * q; } } }
      const tx = -Math.sin(r.an) * ca, tz = Math.sin(r.an) * sa; for (let j = 0; j < H; j++) { const a = r.a[j], w = .032 * (1 - j / H * .55) * (1 + this.hatK * .4); P[k++] = a.x - tx * w; P[k++] = a.y; P[k++] = a.z - tz * w; P[k++] = a.x + tx * w; P[k++] = a.y; P[k++] = a.z + tz * w; } }
    this.ribM.geometry.attributes.position.needsUpdate = true;
  }
}
export function inside(o, x, z, r) { if (o.t === 'c') { const dx = x - o.x, dz = z - o.z; return dx * dx + dz * dz < (o.r + r) * (o.r + r); } const dx = x - o.x, dz = z - o.z, a = dx * o.c - dz * o.s, b = dx * o.s + dz * o.c; return Math.abs(a) < o.hx + r && Math.abs(b) < o.hz + r; }
function push(o, p, r, pl) {
  if (o.t === 'c') { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), m = o.r + r; if (d < m) { const k = m / (d || .01); p.x = o.x + dx * k; p.z = o.z + dz * k; } return; }
  const dx = p.x - o.x, dz = p.z - o.z; let a = dx * o.c - dz * o.s, b = dx * o.s + dz * o.c; const ex = o.hx + r, ez = o.hz + r; if (Math.abs(a) < ex && Math.abs(b) < ez) { if (ex - Math.abs(a) < ez - Math.abs(b)) a = Math.sign(a || 1) * ex; else b = Math.sign(b || 1) * ez; p.x = o.x + a * o.c + b * o.s; p.z = o.z - a * o.s + b * o.c; }
}
