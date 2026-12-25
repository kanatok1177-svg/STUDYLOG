// 画面の部品と操作
import { sfx, unlock } from './audio.js';
export const $ = i => document.getElementById(i);
export const show = (i, v) => $(i).classList.toggle('hide', !v);
export const input = { x: 0, y: 0, yaw: 0, pitch: 0, act: 0, jump: 0, drag: 0, locked: false };
const keys = {}; let sid = null, cid = null, cx = 0, cy = 0, sx = 0, sy = 0, base = null;
const stick = $('stick'), knob = $('knob'), cv = $('c');
const knobTo = (x, y) => { knob.style.transform = `translate(${x}px,${y}px)`; };
let tx = 0, ty = 0;
function moveStick(e) { const R = 56; let dx = e.clientX - sx, dy = e.clientY - sy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } knobTo(dx, dy); const m = Math.min(1, d / R); const k = m < .14 ? 0 : m; tx = d ? dx / Math.min(d, R) * k : 0; ty = d ? dy / Math.min(d, R) * k : 0; if (d <= R && d) { tx = dx / d * k; ty = dy / d * k; } }
function endStick() { sid = null; tx = ty = 0; knobTo(0, 0); stick.style.transform = ''; }
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { }
  if (e.clientX < innerWidth * .45 && sid === null && e.pointerType !== 'mouse') { // さわった所が スティックの中心になる
    sid = e.pointerId; const r = stick.getBoundingClientRect(); base = [r.left + r.width / 2, r.top + r.height / 2]; const near = Math.hypot(e.clientX - base[0], e.clientY - base[1]) < r.width * .62;
    sx = near ? base[0] : e.clientX; sy = near ? base[1] : e.clientY; stick.style.transform = `translate(${sx - base[0]}px,${sy - base[1]}px)`; moveStick(e);
  } else if (cid === null) { cid = e.pointerId; cx = e.clientX; cy = e.clientY; }
});
cv.addEventListener('pointermove', e => {
  if (e.pointerId === sid) moveStick(e);
  else if (e.pointerId === cid) { input.yaw -= (e.clientX - cx) * .0055; input.pitch += (e.clientY - cy) * .004; cx = e.clientX; cy = e.clientY; input.drag = 1.6; }
});
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, e => { if (e.pointerId === sid) endStick(); if (e.pointerId === cid) cid = null; });
export function resetInput() { endStick(); cid = null; for (const k in keys) keys[k] = false; input.act = input.jump = 0; input.x = input.y = 0; }
for (const [id, k] of [['aB', 'act'], ['jB', 'jump']]) $(id).addEventListener('pointerdown', e => { e.preventDefault(); input[k] = .18; });
export function readInput() {
  let x = tx, y = ty; if (keys.KeyA || keys.ArrowLeft) x -= 1; if (keys.KeyD || keys.ArrowRight) x += 1; if (keys.KeyW || keys.ArrowUp) y -= 1; if (keys.KeyS || keys.ArrowDown) y += 1;
  const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } input.x = x; input.y = y;
}
addEventListener('keydown', e => {
  unlock(); if (['Space', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (e.repeat) return; keys[e.code] = true;
  const vis = i => !$(i).classList.contains('hide');
  if (vis('conf')) { if (e.code === 'Escape') $('n').click(); return; }
  if (vis('title')) { if (e.code === 'Enter' || e.code === 'Space') $('tn').querySelector('button')?.click(); return; }
  if (e.code === 'Escape' && vis('hud')) { vis('menu') ? $('m1').click() : $('menuB').click(); return; } if (vis('menu')) return;
  if (vis('talk')) { const bs = $('ch').children; if (bs.length) { const n = +e.key - 1; if (bs[n]) bs[n].click(); else if (['ArrowRight', 'ArrowLeft', 'KeyA', 'KeyD'].includes(e.code)) { const i = [...bs].indexOf(document.activeElement); bs[(i + (/Right|KeyD/.test(e.code) ? 1 : bs.length - 1) + (i < 0 && !/Right|KeyD/.test(e.code) ? 1 : 0)) % bs.length].focus(); } else if (['Enter', 'Space', 'KeyE'].includes(e.code)) (([...bs].includes(document.activeElement)) ? document.activeElement : bs[0]).click(); } else if (['Enter', 'Space', 'KeyE'].includes(e.code)) advance(); return; }
  if (vis('drum')) { const n = { Digit1: 0, Digit2: 1, Digit3: 2, ArrowLeft: 0, ArrowUp: 1, ArrowDown: 1, ArrowRight: 2 }[e.code]; if (n !== undefined) press(n); return; }
  if (vis('show')) { if (['Enter', 'Space', 'KeyE'].includes(e.code)) $('sb').click(); return; }
  if (e.code === 'Space') input.jump = .18; if (e.code === 'Enter' || e.code === 'KeyE') input.act = .18;
});
addEventListener('keyup', e => { keys[e.code] = false; }); addEventListener('blur', () => resetInput());
// iPad: 拡大・スクロール・長押しメニューをとめる
for (const n of ['touchstart', 'touchmove']) document.addEventListener(n, e => { if (n === 'touchmove' || e.touches.length > 1 || !e.target.closest('button')) e.preventDefault(); }, { passive: false });
for (const n of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick', 'contextmenu', 'selectstart', 'dragstart']) document.addEventListener(n, e => e.preventDefault(), { passive: false });
for (const n of ['pointerup', 'touchend', 'click']) addEventListener(n, unlock, true);
// タップで すぐ反応するボタン(2重に押されない)
export function tap(el, fn) { let last = 0; const go = () => { const n = performance.now(); if (n - last < 250) return; last = n; unlock(); sfx('tap'); fn(); }; el.addEventListener('pointerup', e => { e.stopPropagation(); if (e.pointerType !== 'mouse') go(); }); el.addEventListener('click', e => { e.stopPropagation(); go(); }); }
// ---- 会話 ----
let cur = null;
export const NAMES = { P: ['ポロン', 1.6, '#2f8f95'], H: ['ハルばあ', 1.1, '#7c6bc4'], R: ['コッケ隊長', 1.4, '#e8503c'], M: ['メエさん', .9, '#4a8fbd'], K: ['くるみ先生', 2, '#c26a33'], D: ['ドン', 1.9, '#e04848'], T: ['トコ', 2.2, '#cf8f14'], N: ['パン', 2.5, '#3f7fd0'], B: ['ごろり', .55, '#8a5a40'], G: ['ガンさん', .75, '#de5f44'], S: ['シロップ', 2, '#e0609a'], W: ['モモーン', .4, '#4a73b8'], X: ['シン', 2.1, '#7f7ad0'], _: ['', 0, '#888'], O: ['きのこたち', 2.2, '#cf8f14'], A: ['みんな', 1.5, '#ff7b54'] };
export function say(lines, onLine) { return new Promise(res => { cur = { lines, i: -1, res, onLine }; show('talk', true); $('ch').innerHTML = ''; next(); }); }
function next() {
  cur.i++; if (cur.i >= cur.lines.length) { const r = cur.res, c = cur.choice; cur = null; if (!c) show('talk', false); r(); return; }
  const [w, t] = cur.lines[cur.i], n = NAMES[w]; $('who').textContent = n[0]; $('who').style.background = n[2]; show('who', !!n[0]); cur.t = t; cur.n = 0; cur.blip = 0; $('tx').textContent = ''; $('nx').style.visibility = 'hidden'; cur.onLine?.(w, cur.i);
}
let lastAdv = 0;
export function advance() { if (!cur || cur.choice) return; const n = performance.now(); if (n - lastAdv < 90) return; lastAdv = n; if (cur.n < cur.t.length) { cur.n = cur.t.length; paint(); } else { sfx('tap'); next(); } }
const paint = () => { $('tx').textContent = cur.t.slice(0, cur.n | 0); if (cur.n >= cur.t.length) $('nx').style.visibility = cur.choice ? 'hidden' : 'visible'; };
$('talk').addEventListener('pointerdown', e => { if (e.target.closest('#ch')) return; e.preventDefault(); advance(); });
export function tickTalk(dt) { if (tt > 0 && (tt -= dt) <= 0) $('toast').classList.remove('on'); if (ct > 0 && (ct -= dt) <= 0) $('card').classList.remove('on'); if (!cur || cur.n >= cur.t.length) return; cur.n = Math.min(cur.t.length, cur.n + dt * 34); if ((cur.n | 0) - cur.blip >= 3) { cur.blip = cur.n | 0; const p = NAMES[cur.lines[cur.i][0]][1]; if (p) sfx('talk', p); } paint(); }
export function ask(who, text, opts) {
  return new Promise(res => { cur = { lines: [[who, text]], i: -1, choice: true, res: () => { } }; show('talk', true); $('ch').innerHTML = ''; next();
    opts.forEach((o, i) => { const b = document.createElement('button'); b.className = 'big'; b.textContent = o; tap(b, () => { if (!cur?.choice) return; cur = null; $('ch').innerHTML = ''; show('talk', false); res(i); }); $('ch').append(b); }); });
}
// ---- たいこ ----
let dres = null; export const press = n => { if (dres) { const r = dres; dres = null; r(n); } };
[0, 1, 2].forEach(i => $('d' + i).addEventListener('pointerdown', e => { e.preventDefault(); press(i); })); export const waitDrum = () => new Promise(r => { dres = r; });
export function bigButton(t) { return new Promise(r => { show('show', true); $('sb').textContent = t; showRes = () => { show('show', false); r(); }; }); } let showRes = null; tap($('sb'), () => { const f = showRes; showRes = null; f?.(); });
let tt = 0, ct = 0; export function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); tt = 2.6; }
export const card = (a, b) => { $('c1').textContent = a; $('c2').textContent = b; $('card').classList.add('on'); sfx('card'); ct = 3.1; };
export const cred = t => { const c = $('cred'); if (t) { c.textContent = t; c.classList.add('on'); } else c.classList.remove('on'); };
export const isTalking = () => !!cur;
