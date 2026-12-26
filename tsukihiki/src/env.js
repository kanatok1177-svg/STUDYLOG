// 時間の移ろい(宵→夜→深夜→暁)と朝
import * as THREE from 'three';
import { U } from './gfx.js';
import { lerp, damp, clamp } from './util.js';
const c = (s) => new THREE.Color(s);
//             空の上   空の中    地平      横の光      月光      環境光上   環境光下   影光の強さ  夜 オーロラ
const K = {
  yoi:  { top: c('#141c5c'), mid: c('#6d3c92'), hor: c('#f0805f'), glow: c('#a83420'), key: c('#ffe0ba'), hs: c('#9480d6'), hg: c('#b0707c'), ki: 3.1, hi: 1.75, n: .55, a: 0, name: '宵' },
  yoru: { top: c('#070d38'), mid: c('#1c3f86'), hor: c('#4a8fbe'), glow: c('#1a4a6a'), key: c('#e6eeff'), hs: c('#5f86d8'), hg: c('#6c78a8'), ki: 3.1, hi: 1.75, n: 1, a: .12, name: '夜' },
  shin: { top: c('#050f30'), mid: c('#0f4866'), hor: c('#36a89f'), glow: c('#0c4a48'), key: c('#d8fff2'), hs: c('#4a9ac8'), hg: c('#5a88a0'), ki: 3.0, hi: 1.7, n: 1, a: 1, name: '深夜' },
  aka:  { top: c('#2a4690'), mid: c('#b777a8'), hor: c('#f7b98c'), glow: c('#8f4630'), key: c('#ffeed6'), hs: c('#b0a4e0'), hg: c('#d09a90'), ki: 3.1, hi: 1.9, n: .35, a: 0, name: '暁' },
  asa:  { top: c('#1a5cc0'), mid: c('#4aa4e4'), hor: c('#8fcbe6'), glow: c('#4a3420'), key: c('#fff0d0'), hs: c('#a6ccff'), hg: c('#c0ac90'), ki: 3.4, hi: 1.55, n: 0, a: 0, name: '朝' },
};
const order = [['yoi', 0], ['yoi', .16], ['yoru', .28], ['yoru', .46], ['shin', .56], ['shin', .72], ['aka', .84], ['aka', .92], ['yoi', 1]];
export const env = { t: .12, day: 0, dayTo: 0, len: 780, name: '宵', cur: {}, storm: 0 };
const cur = {}; for (const k in K.yoi) cur[k] = K.yoi[k].isColor ? new THREE.Color() : 0;
export function initEnv(scene) {
  env.hemi = new THREE.HemisphereLight('#fff', '#fff', 2); env.key = new THREE.DirectionalLight('#fff', 3); env.key.castShadow = true; const s = env.key.shadow; s.mapSize.set(2048, 2048); s.camera.near = 1; s.camera.far = 320; const r = 62; s.camera.left = -r; s.camera.right = r; s.camera.top = r; s.camera.bottom = -r; s.bias = -.0006; s.normalBias = .12; scene.add(env.hemi, env.key, env.key.target);
}
const d = new THREE.Vector3();
export function updateEnv(dt, moon, focus, phase, cam) {
  env.t = (env.t + dt / env.len) % 1; let i = 0; while (i < order.length - 2 && env.t > order[i + 1][1]) i++; const f = clamp((env.t - order[i][1]) / (order[i + 1][1] - order[i][1])); const A = K[order[i][0]], B = K[order[i + 1][0]]; env.day = damp(env.day, env.dayTo, .5, dt); const D = env.day; env.name = D > .5 ? '朝' : (f < .5 ? A : B).name;
  for (const k in cur) { if (k === 'name') continue; if (cur[k].isColor) cur[k].copy(A[k]).lerp(B[k], f).lerp(K.asa[k], D); else cur[k] = lerp(lerp(A[k], B[k], f), K.asa[k], D); }
  if (env.storm > .01) { const q = env.storm; cur.top.lerp(c0, q * .8); cur.mid.lerp(c1, q * .8); cur.hor.lerp(c2, q * .75); cur.glow.lerp(c3, q * .7); }
  U.uTop.value.copy(cur.top); U.uMid.value.copy(cur.mid); U.uHor.value.copy(cur.hor); U.uGlow.value.copy(cur.glow); U.uNight.value = cur.n; U.uAurora.value = cur.a; U.uDay.value = D; U.uKey.value.copy(cur.key);
  env.hemi.color.copy(cur.hs); env.hemi.groundColor.copy(cur.hg); env.hemi.intensity = cur.hi; env.key.color.copy(cur.key); env.key.intensity = cur.ki * (.75 + phase * .25);
  // 影の光は、いつも月から来る(月を動かすと影も動く)
  d.copy(moon).sub(focus); const h = Math.hypot(d.x, d.z); d.y = Math.max(d.y, h * .42, 6); d.normalize(); if (D > .01) d.lerp(sun, D).normalize();
  const t = env.key.target.position; const tx = 124 / 2048 * 4; t.set(Math.round(focus.x / tx) * tx, Math.round(focus.y / tx) * tx, Math.round(focus.z / tx) * tx); env.key.position.copy(t).addScaledVector(d, 150);
  U.uMoonCol.value.set('#fff0c8');
}
const sun = new THREE.Vector3(-.62, .62, .5).normalize(), c0 = c('#1a0f22'), c1 = c('#5a2438'), c2 = c('#d8623a'), c3 = c('#ff5a20');
