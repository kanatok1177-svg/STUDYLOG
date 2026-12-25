// 登場人物。すべて図形の組み合わせで作った オリジナルのデザイン
import * as T from 'three';
import { B, MAT, GLOW } from './build.js';
const INK = '#2a2440';
function eyes(b, x, y, z, r = .075) {
  for (const s of [-1, 1]) b.sph(r, INK, [s * x, y, z], { s: [1, 1.35, .6], n: 10, m: 8 }).sph(r * .36, '#ffffff', [s * x + r * .3, y + r * .5, z + r * .5], { n: 6, m: 5 });
  return b;
}
function cheeks(b, x, y, z, c = '#ff9d94', r = .08) { for (const s of [-1, 1]) b.sph(r, c, [s * x, y, z], { s: [1.1, .7, .4], n: 8, m: 6 }); return b; }
function rig(parts, scale = 1) {
  const g = new T.Group(), inner = new T.Group(); g.add(inner); const P = { inner };
  for (const [k, [b, pos, parent]] of Object.entries(parts)) {
    const m = b instanceof B ? b.mesh() : b; m.position.set(...pos); (parent ? P[parent] : inner).add(m); P[k] = m;
  }
  inner.scale.setScalar(scale); g.userData = { P, t: Math.random() * 9, walk: 0, hop: 0, hopV: 0, wave: 0, s: scale };
  return g;
}
export function animate(g, dt, moving = 0, air = false) {
  const u = g.userData, P = u.P; u.t += dt; u.walk += dt * (4 + moving * 10);
  const sw = Math.sin(u.walk) * .8 * moving, br = Math.sin(u.t * 2.2);
  if (P.legL) { P.legL.rotation.x = air ? .5 : sw; P.legR.rotation.x = air ? -.4 : -sw; }
  if (P.armL) {
    P.armL.rotation.x = air ? -2.2 : -sw; P.armR.rotation.x = air ? -2.2 : sw; P.armL.rotation.z = -.18 - br * .03; P.armR.rotation.z = .18 + br * .03;
    if (u.wave > 0) { u.wave -= dt; P.armR.rotation.x = -2.7; P.armR.rotation.z = .3 + Math.sin(u.t * 12) * .35; }
  }
  if (P.head) { P.head.rotation.z = Math.sin(u.t * 1.3) * .035; P.head.rotation.x = u.nod ? Math.sin(u.t * 9) * .12 : 0; }
  if (P.eyes) P.eyes.scale.y = u.sleep ? .12 : (u.t % 3.7 < .12 ? .1 : 1);
  if (P.scarf) { P.scarf.rotation.x = .25 + moving * .8 + Math.sin(u.t * 8) * .12 * (moving + .2); }
  if (P.tail) P.tail.rotation.x = Math.sin(u.t * 3) * .12;
  if (P.wingL) { const f = u.flap ? Math.sin(u.t * 22) * .9 : Math.sin(u.t * 2) * .05; P.wingL.rotation.z = -f; P.wingR.rotation.z = f; }
  if (u.hopV || u.hop > 0) { u.hop += u.hopV * dt; u.hopV -= 20 * dt; if (u.hop <= 0) { u.hop = 0; u.hopV = 0; } }
  const bob = moving ? Math.abs(Math.sin(u.walk)) * .09 * moving : 0;
  P.inner.position.y = bob + u.hop + (u.dance ? Math.abs(Math.sin(u.t * 4.7)) * .28 : 0);
  P.inner.rotation.z = u.dance ? Math.sin(u.t * 4.7) * .1 : 0;
  P.inner.scale.set(u.s * (1 - br * .008), u.s * (1 + br * .012), u.s * (1 - br * .008));
}
export const hop = (g, v = 6) => { g.userData.hopV = v; };

export function poron() {
  const skin = '#ffdcc0', hair = '#2f8f95', coat = '#fff3da', trim = '#ff7b54';
  const body = new B().lathe([[0, 0], [.4, 0], [.43, .1], [.3, .62], [.2, .74], [0, .76]], coat, [0, .3, 0]).tor(.42, .035, trim, [0, .38, 0], { r: [Math.PI / 2, 0, 0] })
    .sph(.045, trim, [0, .72, .31], { n: 8, m: 6 }).sph(.045, trim, [0, .56, .36], { n: 8, m: 6 }).tor(.23, .085, trim, [0, 1.02, 0], { r: [Math.PI / 2, 0, 0] })
    // ラッパかばん
    .cyl(.2, .2, .3, '#8a4f3d', [0, .72, -.36], { r: [Math.PI / 2, 0, 0] }).tor(.2, .03, '#ffd166', [0, .72, -.51], {})
    .lathe([[.04, 0], [.06, .3], [.13, .48], [.34, .62], [.37, .62]], '#ffc94d', [.12, .85, -.4], { r: [-.5, 0, -.35], n: 12 });
  const head = new B().sph(.42, skin, [0, .32, 0], { s: [1, .94, .96] })
    .sph(.455, hair, [0, .38, -.05], { s: [1.02, .95, 1] , n: 16, m: 12 }).sph(.33, skin, [0, .27, .17], { s: [1.12, .85, .84] })
    .cone(.11, .34, hair, [.05, .84, 0], { r: [.2, 0, -.5] }).cone(.08, .26, hair, [-.09, .82, 0], { r: [.1, 0, .45] })
    .sph(.13, hair, [-.38, .18, 0], { s: [.7, 1.3, 1] }).sph(.13, hair, [.38, .18, 0], { s: [.7, 1.3, 1] })
    .tor(.45, .03, '#ffc94d', [0, .4, 0], { arc: Math.PI, n: 14 }).sph(.12, trim, [-.45, .36, 0], { s: [.6, 1, 1] }).sph(.12, trim, [.45, .36, 0], { s: [.6, 1, 1] })
    .tor(.07, .018, '#b5524a', [0, .18, .44], { arc: Math.PI, r: [0, 0, Math.PI], n: 8, m: 4 });
  cheeks(head, .24, .2, .39);
  const arm = () => new B().cap(.085, .26, coat, [0, -.17, 0]).sph(.09, skin, [0, -.38, 0], { n: 8, m: 6 });
  const leg = () => new B().cyl(.09, .09, .26, '#46507a', [0, -.12, 0], { n: 8 }).sph(.13, '#a4493d', [0, -.27, .05], { s: [1, .75, 1.4], n: 10, m: 7 });
  const g = rig({ body: [body, [0, 0, 0]], head: [head, [0, 1.02, 0]], eyes: [eyes(new B(), .15, 0, 0), [0, .3, .425], 'head'], armL: [arm(), [-.32, .98, 0]], armR: [arm(), [.32, .98, 0]], legL: [leg(), [-.15, .36, 0]], legR: [leg(), [.15, .36, 0]],
    scarf: [new B().box(.16, .5, .04, trim, [0, -.25, 0]).box(.17, .08, .045, '#ffd166', [0, -.44, 0]), [-.2, 1.04, -.18]] }, 1.05);
  const hat = new B().star(.26, .09, '#ffe27a', [0, .98, .1]).tor(.24, .05, '#ffd166', [0, .74, 0], { r: [Math.PI / 2, 0, 0] }).mesh(); hat.visible = false; g.userData.P.head.add(hat); g.userData.P.hat = hat;
  return g;
}
export function grandma() {
  const skin = '#ffd9bd', cl = '#7c6bc4';
  const body = new B().lathe([[0, 0], [.55, 0], [.56, .12], [.36, .72], [.2, .86], [0, .88]], cl, [0, .1, 0], { to: '#a694e0' }).box(.5, .5, .06, '#fff4e0', [0, .45, .42], { r: [-.28, 0, 0] }).tor(.24, .08, '#ffd9e6', [0, .95, 0], { r: [Math.PI / 2, 0, 0] });
  const head = new B().sph(.4, skin, [0, .3, 0]).sph(.43, '#e9e6f2', [0, .38, -.07]).sph(.3, skin, [0, .24, .17], { s: [1.12, .85, .8] }).sph(.2, '#e9e6f2', [0, .85, -.05]).cyl(.02, .02, .5, '#ffc94d', [0, .84, -.05], { r: [0, 0, 1.2], n: 6 }).sph(.05, '#ff7b54', [.24, .93, -.05])
    .tor(.11, .015, '#c98b2b', [-.15, .27, .42], { n: 14, m: 4 }).tor(.11, .015, '#c98b2b', [.15, .27, .42], { n: 14, m: 4 }).tor(.08, .018, '#b5524a', [0, .15, .4], { arc: Math.PI, r: [0, 0, Math.PI], n: 8, m: 4 });
  cheeks(head, .25, .16, .36);
  const arm = () => new B().cap(.09, .25, cl, [0, -.16, 0]).sph(.09, skin, [0, -.36, 0], { n: 8, m: 6 });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, .92, 0]], eyes: [eyes(new B(), .15, 0, 0, .055), [0, .27, .4], 'head'], armL: [arm(), [-.33, .86, .05]], armR: [arm(), [.33, .86, .05]] }, 1.15);
}
export function rooster() {
  const w = '#fffaf0', r = '#f0503c';
  const body = new B().sph(.55, w, [0, .75, 0], { s: [.9, .95, 1.1] }).cone(.14, .5, '#2f6db5', [0, 1.1, -.62], { r: [-.9, 0, 0] }).cone(.14, .6, '#ff9d3b', [-.12, .95, -.66], { r: [-1.2, 0, .2] }).cone(.14, .6, '#3aa57c', [.12, .95, -.66], { r: [-1.2, 0, -.2] })
    .box(.5, .12, .1, '#ffc94d', [0, .9, .5], { r: [0, 0, .5] });
  const head = new B().sph(.32, w, [0, .15, 0]).cone(.11, .26, '#ffb02e', [0, .12, .4], { r: [Math.PI / 2, 0, 0], n: 6 }).sph(.09, r, [0, -.05, .33], { s: [.7, 1.4, .7] })
    .cyl(.3, .27, .16, '#34406e', [0, .42, 0]).cyl(.36, .36, .04, '#28325a', [0, .35, .1]).star(.09, .04, '#ffd166', [0, .43, .3]).sph(.09, r, [0, .55, .05]).sph(.1, r, [0, .55, -.1]);
  const leg = () => new B().cyl(.035, .035, .3, '#ffb02e', [0, -.12, 0], { n: 6 }).box(.18, .04, .24, '#ffb02e', [0, -.26, .05]);
  const wing = s => new B().sph(.3, '#f1e6d2', [s * .06, -.12, 0], { s: [.3, .8, 1] });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, 1.35, .22]], eyes: [eyes(new B(), .15, 0, 0, .05), [0, .2, .28], 'head'], legL: [leg(), [-.18, .28, 0]], legR: [leg(), [.18, .28, 0]], wingL: [wing(-1), [-.5, .9, 0]], wingR: [wing(1), [.5, .9, 0]] }, 1.05);
}
export function sheep() {
  const wool = '#fff6ea', f = '#6d5a6e'; const body = new B(); body.sph(.5, wool, [0, .8, 0]);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, y = 1 - (i + .5) / 8, k = Math.sqrt(1 - y * y); body.sph(.23, wool, [Math.cos(a) * k * .45, .8 + y * .42, Math.sin(a) * k * .45], { n: 8, m: 6 }); }
  body.box(.62, .5, .08, '#5fa8d3', [0, .72, .62], { r: [-.05, 0, 0] });
  const head = new B().sph(.32, f, [0, .15, .05], { s: [.95, 1.05, 1] }).sph(.13, f, [-.38, .2, 0], { s: [1.5, .7, .6], r: [0, 0, .4] }).sph(.13, f, [.38, .2, 0], { s: [1.5, .7, .6], r: [0, 0, -.4] });
  for (const [x, y, z] of [[0, .48, 0], [-.2, .42, 0], [.2, .42, 0], [0, .42, .16]]) head.sph(.17, wool, [x, y, z], { n: 8, m: 6 });
  const e = new B(); for (const s of [-1, 1]) e.sph(.085, '#fff', [s * .13, 0, 0], { n: 10, m: 8 }).sph(.05, INK, [s * .13, 0, .06], { n: 8, m: 6 });
  cheeks(head, .2, .07, .33, '#e58f9a', .06);
  const arm = () => new B().cap(.08, .2, f, [0, -.14, 0]), leg = () => new B().cyl(.09, .1, .3, f, [0, -.12, 0], { n: 8 });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, 1.25, .28]], eyes: [e, [0, .2, .33], 'head'], armL: [arm(), [-.52, .9, .15]], armR: [arm(), [.52, .9, .15]], legL: [leg(), [-.2, .28, 0]], legR: [leg(), [.2, .28, 0]] }, 1.15);
}
export function squirrel() {
  const c = '#d9824a', l = '#ffe6c8';
  const body = new B().sph(.38, c, [0, .55, 0], { s: [.95, 1.15, .9] }).sph(.29, l, [0, .5, .14], { s: [.9, 1.1, .8] }).cone(.14, .2, '#3a8f6b', [0, .86, .3], { r: [Math.PI, 0, 0] });
  const head = new B().sph(.36, c, [0, .2, 0], { s: [1.1, .95, 1] }).sph(.2, l, [0, .1, .23], { s: [1.3, .8, .8] }).sph(.05, INK, [0, .17, .4], { n: 8, m: 6 });
  for (const s of [-1, 1]) head.cone(.12, .3, c, [s * .23, .55, 0], { r: [0, 0, -s * .25] }).tor(.115, .016, '#5b3a86', [s * .16, .26, .35], { n: 14, m: 4 });
  cheeks(head, .29, .1, .27);
  const tail = new B().sph(.3, c, [0, .15, -.15]).sph(.36, '#e39a62', [0, .55, -.3]).sph(.28, l, [0, .95, -.2]);
  const arm = () => new B().cap(.065, .18, c, [0, -.13, 0]), leg = () => new B().sph(.13, c, [0, -.12, .08], { s: [1, .6, 1.6] });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, .92, .05]], eyes: [eyes(new B(), .16, 0, 0, .06), [0, .26, .34], 'head'], tail: [tail, [0, .35, -.25]], armL: [arm(), [-.33, .75, .1]], armR: [arm(), [.33, .75, .1]], legL: [leg(), [-.18, .18, 0]], legR: [leg(), [.18, .18, 0]] }, 1.15);
}
export function mush(col) {
  const body = new B().lathe([[0, 0], [.3, 0], [.34, .15], [.26, .6], [0, .62]], '#fff1dc', [0, .12, 0]);
  const head = new B().lathe([[0, .42], [.3, .36], [.52, .16], [.56, 0], [.4, -.05], [0, -.03]], col, [0, 0, 0], { n: 18 });
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; head.sph(.085, '#fffaf0', [Math.cos(a) * .42, .22, Math.sin(a) * .42], { s: [1, .6, 1], n: 8, m: 6 }); }
  cheeks(body, .19, .4, .26, '#ff9d94', .06); body.tor(.05, .015, '#b5524a', [0, .4, .29], { arc: Math.PI, r: [0, 0, Math.PI], n: 8, m: 4 });
  const arm = () => new B().cap(.05, .14, '#fff1dc', [0, -.1, 0]).cyl(.02, .02, .4, '#a4704a', [0, -.2, .15], { r: [1.3, 0, 0], n: 5 }), leg = () => new B().sph(.11, '#c98d62', [0, -.05, .04], { s: [1, .7, 1.3], n: 8, m: 6 });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, .74, 0]], eyes: [eyes(new B(), .12, 0, 0, .05), [0, .56, .27]], armL: [arm(), [-.28, .5, .05]], armR: [arm(), [.28, .5, .05]], legL: [leg(), [-.13, .12, 0]], legR: [leg(), [.13, .12, 0]] }, 1.1);
}
export function bear() {
  const c = '#9a6a4f', l = '#e8c9a4';
  const body = new B().sph(.95, c, [0, 1.15, 0], { s: [1, 1.1, .95] }).sph(.72, l, [0, 1.02, .5], { s: [.92, 1, .75], n: 20, m: 14 });
  const head = new B().sph(.62, c, [0, .35, 0], { s: [1.08, .95, 1] }).sph(.27, l, [0, .2, .5], { s: [1.2, .85, .8] }).sph(.09, INK, [0, .3, .73], { s: [1.4, 1, 1] }).cone(.42, .75, '#4f77c4', [.1, 1, -.05], { r: [0, 0, -.25], to: '#7fa2e6' }).sph(.14, '#fff6ea', [.22, 1.4, -.05]).tor(.42, .09, '#fff6ea', [0, .7, -.03], { r: [Math.PI / 2, 0, 0] });
  for (const s of [-1, 1]) head.sph(.19, c, [s * .5, .8, 0], { n: 10, m: 8 }).sph(.11, l, [s * .5, .8, .12], { n: 8, m: 6 });
  cheeks(head, .4, .18, .47, '#ff9d94', .1);
  const arm = () => new B().cap(.22, .5, c, [0, -.35, 0]), leg = () => new B().cap(.25, .25, c, [0, -.15, 0]).sph(.17, l, [0, -.35, .2], { s: [1, 1, .5] });
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, 2.05, .1]], eyes: [eyes(new B(), .22, 0, 0, .075), [0, .43, .57], 'head'], armL: [arm(), [-.95, 1.65, .1]], armR: [arm(), [.95, 1.65, .1]], legL: [leg(), [-.45, .5, .1]], legR: [leg(), [.45, .5, .1]] }, 1.35);
}
export function crab() {
  const c = '#f2765b', pot = '#f7f3ff', bl = '#4d6fc9';
  const body = new B().sph(.62, pot, [0, .85, -.25], { s: [1, .85, 1] }).tor(.5, .05, bl, [0, .95, -.25], { r: [Math.PI / 2, 0, 0], n: 20 }).cyl(.3, .34, .1, bl, [0, 1.38, -.25]).sph(.1, '#ffd166', [0, 1.49, -.25])
    .cyl(.07, .13, .6, pot, [.72, 1, -.25], { r: [0, 0, -.8] }).tor(.25, .055, bl, [-.68, .9, -.25], { n: 14 }).sph(.4, c, [0, .5, .25], { s: [1.1, .8, .9] });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) body.cap(.05, .35, c, [s * (.45 + i * .03), .22, .3 - i * .25], { r: [0, 0, s * .7], n: 6 });
  for (const s of [-1, 1]) body.cyl(.035, .035, .35, c, [s * .16, .9, .42], { n: 6 });
  cheeks(body, .27, .52, .57); body.box(.4, .07, .05, '#fff', [0, .42, .6], { r: [0, 0, 0] }).sph(.12, '#fff', [-.12, .43, .6], { s: [1.3, .6, .5] }).sph(.12, '#fff', [.12, .43, .6], { s: [1.3, .6, .5] });
  const e = new B(); for (const s of [-1, 1]) e.sph(.12, '#fff', [s * .16, 0, 0]).sph(.065, INK, [s * .16, 0, .08], { n: 8, m: 6 });
  const claw = () => new B().cap(.06, .2, c, [0, -.12, 0]).sph(.19, c, [0, -.36, .05], { s: [1, 1.2, .7] }).cone(.09, .26, '#fff0e0', [0, -.6, .05], { r: [Math.PI, 0, 0] });
  return rig({ body: [body, [0, 0, 0]], eyes: [e, [0, 1.1, .42]], armL: [claw(), [-.45, .62, .5]], armR: [claw(), [.45, .62, .5]] }, 1.15);
}
export function gull() {
  const w = '#ffffff';
  const body = new B().sph(.4, w, [0, .6, 0], { s: [.85, .85, 1.25] }).cone(.16, .4, '#8fa3bd', [0, .65, -.6], { r: [-1.7, 0, 0] }).tor(.2, .06, '#ff7bac', [0, .85, .28], { r: [1.1, 0, 0] }).cone(.1, .2, '#ff7bac', [-.13, .76, .5], { r: [0, 0, -1.4], n: 6 }).cone(.1, .2, '#ff7bac', [.13, .76, .5], { r: [0, 0, 1.4], n: 6 });
  const head = new B().sph(.29, w, [0, .12, 0]).cone(.08, .3, '#ffb02e', [0, .06, .38], { r: [Math.PI / 2, 0, 0], n: 6 }); cheeks(head, .18, .02, .22, '#ff9d94', .055);
  const wing = s => new B().sph(.35, '#9db2cc', [s * .1, -.08, -.08], { s: [.35, .55, 1.3] }), leg = () => new B().cyl(.03, .03, .26, '#ffb02e', [0, -.12, 0], { n: 5 }).box(.16, .03, .2, '#ffb02e', [0, -.25, .04]);
  return rig({ body: [body, [0, 0, 0]], head: [head, [0, 1, .28]], eyes: [eyes(new B(), .13, 0, 0, .05), [0, .17, .24], 'head'], wingL: [wing(-1), [-.33, .72, 0]], wingR: [wing(1), [.33, .72, 0]], legL: [leg(), [-.13, .27, 0]], legR: [leg(), [.13, .27, 0]] }, 1.15);
}
export function shin() {
  const w = '#f4f1ff', b2 = '#cfd2ff'; const body = new B().sph(.55, w, [0, .62, 0], { to: '#ffffff' });
  for (let i = 0; i < 22; i++) { const a = i * 2.4, y = 1 - (i + .5) / 11, k = Math.sqrt(1 - y * y); const z = Math.sin(a) * k; if (z > .55 && Math.abs(Math.cos(a) * k) < .6 && y > -.4 && y < .6) continue; body.sph(.2, i % 3 ? w : b2, [Math.cos(a) * k * .47, .62 + y * .45, z * .47], { n: 8, m: 6 }); }
  cheeks(body, .3, .55, .48, '#ffb3c8', .08); body.sph(.035, INK, [0, .54, .56], { n: 6, m: 5 });
  body.cone(.07, .42, b2, [0, 1.25, 0], { r: [0, 0, .4] }).sph(.1, '#ffe27a', [-.17, 1.43, 0]);
  const arm = () => new B().sph(.12, b2, [0, -.08, 0], { s: [.8, 1.3, .8], n: 8, m: 6 }), leg = () => new B().sph(.12, b2, [0, -.04, .05], { s: [1, .7, 1.3], n: 8, m: 6 });
  return rig({ body: [body, [0, 0, 0]], eyes: [eyes(new B(), .17, 0, 0, .075), [0, .68, .53]], armL: [arm(), [-.52, .62, .15]], armR: [arm(), [.52, .62, .15]], legL: [leg(), [-.2, .12, 0]], legR: [leg(), [.2, .12, 0]] }, 1);
}
export function whale(a, H, b) { // だ円体。せなかを歩ける大きさ
  const c = '#5a83c9', l = '#e8effc'; const g = new T.Group();
  const body = new B().sph(1, c, [0, 0, 0], { s: [b, H, a], n: 26, m: 18, to: '#79a4e2' }).sph(1, l, [0, -.45, .5], { s: [b * .93, H * .93, a * .96], n: 22, m: 14 });
  for (const s of [-1, 1]) body.sph(1, '#4a70b4', [s * b * .95, -H * .1, a * .25], { s: [2.6, .35, 1.4], r: [0, s * .4, -s * .35] }).sph(.36, INK, [s * b * .64, H * .55, a * .56], { n: 10, m: 8 }).sph(.13, '#fff', [s * b * .69, H * .55 + .16, a * .57], { n: 8, m: 6 }).sph(.45, '#ff9fae', [s * b * .68, H * .4, a * .59], { s: [.5, .6, 1] });
  g.add(body.mesh());
  const tail = new B().sph(1, c, [0, 0, 0], { s: [1.1, .9, 2.4] }); for (const s of [-1, 1]) tail.sph(1, '#4a70b4', [s * 1.7, .3, -2.2], { s: [2, .3, 1], r: [0, s * .5, 0] });
  const tm = tail.mesh(); tm.position.set(0, .4, -a * .97); g.add(tm); g.userData = { tail: tm, t: 0 }; return g;
}
