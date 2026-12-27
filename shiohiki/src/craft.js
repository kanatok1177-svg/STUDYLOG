// 素材と手仕事: 通りかかるだけで拾い、その場で薬や道具を作る
import { THREE, U, V3 } from './core.js'; import { G } from './g.js'; import { rng } from './noise.js'; import { height, hFast, slope, T } from './terrain.js'; import { model, staticMat, objMat } from './objects.js'; import { waterAt } from './player.js'; import { sfx } from './audio.js';
export const MAT = { wood: ['流木', '#c9a878'], coral: ['珊瑚', '#e88a78'], iron: ['汐鉄', '#a8c0cc'], herb: ['月草', '#9fe0c0'], bone: ['骸の欠片', '#e8dcc0'] };
const MD = { wood: ['mwood', 1.15], coral: ['coralA', .34], iron: ['miron', 1.1], herb: ['mherb', 1.05] }, KS = Object.keys(MD), MAXI = 48, NEAR = 120;
export const TOOL = {
  rope: ['潮綱', '届く距離 +8m', { wood: 5, iron: 3 }], steed: ['汐馬', '走る速さ +1.7m/s', { herb: 5, coral: 5, bone: 3 }], glide: ['滑翔布', '滑翔の速さ +12%', { wood: 4, herb: 4, bone: 3 }], boat: ['小舟', '舟の速さ +15%', { wood: 7, iron: 3 }]
};
export const MAKE = [
  ['heal', '潮薬', '一つ煎じる。持てる数より三つ多くまで', { herb: 2, coral: 1 }], ['buff', '骸祓いの香', '三分のあいだ、攻撃 +25%、走る速さ +10%', { herb: 3, bone: 2 }], ['flask', '水袋', '水をいっぱいまで満たす。乾いた土地の備えに', { coral: 3 }], ['camp', '携え灯', 'いま立っている所に置く灯。休めて、汐渡りの行き先にもなる。三つまで', { wood: 5, coral: 3, iron: 2 }]
];
export class Craft {
  constructor(scene) {
    this.scene = scene; const r = rng(9917), N = this.N = [], grid = []; const put = (x, z) => { const h = hFast(x, z); if (h < -8 || slope(x, z) > .55 || G.st.dist(V3(x, h + .6, z)) < .8) return; let k; const q = r(); if (h > 300.5) k = q < .55 ? 'herb' : q < .9 ? 'wood' : 'iron'; else if (h > 238) k = q < .45 ? 'wood' : q < .8 ? 'coral' : 'herb'; else if (h > 172) k = q < .55 ? 'coral' : q < .75 ? 'iron' : q < .9 ? 'wood' : 'herb'; else if (h > 60) k = q < .6 ? 'iron' : q < .8 ? 'wood' : 'herb'; else k = q < .5 ? 'iron' : 'herb'; const g = (Math.floor(x / 9)) * 4096 + Math.floor(z / 9); if (grid[g]) return; grid[g] = 1; N.push({ i: N.length, k, x, z, y: height(x, z), a: r() * 6.28, s: .85 + r() * .35 }); };
    for (const rt of T.routes) { let acc = 0; for (let i = 1; i < rt.p.length; i++) { const [ax, az] = rt.p[i - 1], [bx, bz] = rt.p[i], L = Math.hypot(bx - ax, bz - az); acc += L; if (acc < 17) continue; acc = 0; const sd = r() < .5 ? 1 : -1, o = (2.5 + r() * 9) * sd; put(bx - (bz - az) / L * o, bz + (bx - ax) / L * o); } }
    for (let i = 0; i < 1500; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 1750; put(Math.cos(a) * d, Math.sin(a) * d); }
    this.im = {}; for (const k of KS) { const m = new THREE.InstancedMesh(model(MD[k][0]).lods[0], staticMat, MAXI); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; scene.add(m); this.im[k] = m; } this.near = []; this.t = 0; this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler();
    this.cm = [0, 1, 2].map(() => { const m = new THREE.Mesh(model('lantern').lods[0], objMat({ ts: 1 })); m.scale.setScalar(.62); m.castShadow = m.receiveShadow = true; m.visible = false; scene.add(m); return m; });
  }
  start() { this.t = 0; this.camps(); }
  // ---- 携え灯 ----
  camps() { const S = G.save; this.L = S.camps.map((c, i) => ({ id: 'own' + c.id, name: '携え灯' + '一二三'[i], x: c.x, y: c.y, z: c.z, lit: true, own: 1 })); this.cm.forEach((m, i) => { const l = this.L[i]; m.visible = !!l; if (l) m.position.set(l.x, l.y - .1, l.z); }); return this.L; }
  // ---- 数える・使う ----
  can(c, k = 1) { return Object.entries(c).every(([m, n]) => (G.save.mat[m] || 0) >= n * k); }
  pay(c, k = 1) { for (const m in c) G.save.mat[m] -= c[m] * k; }
  add(k, n) { const S = G.save; S.mat[k] = (S.mat[k] || 0) + n; G.ui.got(MAT[k][0], n, S.mat[k], MAT[k][1]); }
  up(k) { const S = G.save, l = S.tool[k] || 0, c = TOOL[k][2]; if (l >= 3 || !this.can(c, l + 1)) return false; this.pay(c, l + 1); S.tool[k] = l + 1; G.game.recalc(); sfx('chest'); G.ui.toast(`${TOOL[k][0]}を鍛えた ― 段 ${l + 1}`); G.game.saveNow(); return true; }
  make(id) {
    const S = G.save, P = G.pl, c = MAKE.find(m => m[0] === id)[3]; if (!this.can(c)) return false; if (id === 'heal') { if (P.heals >= P.maxHeal + 3) { G.ui.toast('これ以上は持てない'); return false; } P.heals++; } if (id === 'buff') { G.game.buf = { t: 180 }; G.game.recalc(); G.ui.toast('香を焚いた ― 三分のあいだ力が増す'); } if (id === 'flask') { if (P.water > P.maxW - 1) { G.ui.toast('水は、もういっぱいだ'); return false; } P.water = P.maxW; }
    if (id === 'camp') { const x = P.p.x + Math.sin(P.yaw) * 1.6, z = P.p.z + Math.cos(P.yaw) * 1.6, y = height(x, z); if (P.st !== 'ground' || G.game.mode || G.boss || Math.abs(y - P.p.y) > 1.2 || slope(x, z) > .5 || G.st.dist(V3(x, y + 1, z)) < .7 || y < waterAt(x, z) + .1) { G.ui.toast('ここには置けない。平らで乾いた地面に立って'); return false; } S.camps.push({ id: S.cid++, x: +x.toFixed(1), y: +y.toFixed(2), z: +z.toFixed(1) }); if (S.camps.length > 3) S.camps.shift(); this.camps(); S.last = this.L[this.L.length - 1].id; G.fx.ring(x, y, z, 7, .9, { grow: 7, c: [.5, 1.7, 2] }); sfx('lamp'); G.ui.toast('携え灯を置いた'); }
    this.pay(c); sfx('ok'); G.game.saveNow(); return true;
  }
  // ---- 毎フレーム ----
  update(dt) {
    const S = G.save, P = G.pl, p = P.p; if (!S) return; if (this.L?.length !== S.camps.length) this.camps(); if ((this.t -= dt) <= 0) { this.t = .4; this.near = []; const n = {}; for (const k of KS) n[k] = 0; for (const o of this.N) { const dx = o.x - p.x, dz = o.z - p.z; if (dx * dx + dz * dz > NEAR * NEAR) continue; const g = S.got[o.i]; if (g != null) { if (G.t - g < 900 && G.t >= g) continue; delete S.got[o.i]; } const m = this.im[o.k]; if (n[o.k] >= MAXI) continue; this.near.push(o); const s = o.s * MD[o.k][1]; this.M.compose(V3(o.x, o.y - .02, o.z), this.Q.setFromEuler(this.E.set(0, o.a, 0)), V3(s, s, s)); m.setMatrixAt(n[o.k]++, this.M); } for (const k of KS) { const m = this.im[k]; m.count = n[k]; m.visible = n[k] > 0; m.instanceMatrix.needsUpdate = true; } }
    if (!G.playing || P.dead || P.st === 'whale') return; const R0 = P.st === 'ride' ? 4.2 : 2.9, mk = G.game.mk > G.t; for (const o of this.near) { if (o.t === G.t) continue; const dx = o.x - p.x, dz = o.z - p.z, d = dx * dx + dz * dz; if (d < 38 * 38 && Math.random() < dt * 3) G.fx.p(o.x + (Math.random() - .5) * .7, o.y + .2 + Math.random() * .7, o.z + (Math.random() - .5) * .7, { t: 1, vy: .45, l: 1.1, s: .024, c: { wood: [2, 1.5, .8], coral: [2.6, 1, .8], iron: [1, 1.6, 2.4], herb: [.8, 2.4, 1.6] }[o.k] }); if (mk && d < 90 * 90 && Math.random() < dt * 10) G.fx.p(o.x, o.y + Math.random() * 4, o.z, { t: 1, vy: 3, l: .8, s: .07, c: [1.2, 2.2, 1.4] }); if (d < R0 * R0 && Math.abs(o.y - p.y) < 3.2 && S.got[o.i] == null && !G.cut) { S.got[o.i] = Math.floor(G.t); this.t = 0; this.add(o.k, Math.random() < .35 ? 2 : 1); sfx('get', .6); G.fx.burst(V3(o.x, o.y + .4, o.z), 10, { t: 1, v: 1.6, up: 1.6, g: 3, l: .7, s: .03, c: [1.6, 2.2, 1.8] }); } }
  }
}
