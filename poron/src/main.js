// ゲーム本体: 主人公・カメラ・物語の進行
import * as T from 'three';
import { B, GLOW, clamp, lerp, angDiff, smooth } from './build.js';
import * as C from './chars.js';
import { animate, hop } from './chars.js';
import * as A from './audio.js';
import { sfx } from './audio.js';
import * as U from './ui.js';
import { $, show, input, say, ask, toast, card, cred, bigButton, tap } from './ui.js';
let W3; try { W3 = await0(); } catch (e) { W3 = null; }
import * as W from './world.js';
function await0() { const c = document.createElement('canvas'); const g = c.getContext('webgl2'); if (!g) throw 0; g.getExtension('WEBGL_lose_context')?.loseContext(); return true; }
const TEST = location.hash === '#test', KEY = 'poron-save-1';
const fail = t => { $('err').innerHTML = ''; const d = document.createElement('div'); d.style.whiteSpace = 'pre-line'; d.textContent = t; $('err').append(d); show('err', true); };
let R; try { if (!W3) throw 0; R = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); } catch { fail('ごめんなさい、このがめんでは 3Dを ひょうじできません。\n\n「WebGL」という きのうが つかえないようです。\nブラウザを 新しくするか、ほかの ブラウザや 端末で\nためしてみてください。'); }
if (R) boot();

function boot() {
  let ratio = Math.min(devicePixelRatio || 1, 2); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = W.scene, cam = new T.PerspectiveCamera(50, 1, .2, 700);
  const resize = () => { const w = innerWidth, h = innerHeight; R.setPixelRatio(ratio); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 64 : 50; cam.updateProjectionMatrix(); const rot = h > w && navigator.maxTouchPoints > 0; show('rot', rot); rotated = rot; if (rot) U.resetInput(); };
  let rotated = false; addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250)); resize();
  $('c').addEventListener('webglcontextlost', e => { e.preventDefault(); fail('がめんの ひょうじが とまりました。\nすこし まっても なおらないときは、ページを よみこみなおしてください。\n(きろくは のこっています)'); }); $('c').addEventListener('webglcontextrestored', () => show('err', false));

  // ---- セーブ ----
  const fresh = () => ({ step: 0, got: [], bells: [], fans: [2, 3, 2], pos: [...W.W.spawn], hat: false });
  let s = fresh();
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Number.isInteger(d.step) && d.step >= 0 && d.step <= 18) return { ...fresh(), ...d }; } catch { } return null; };
  const save = () => { if (mode !== 'play') return; if (!busy && Number.isFinite(hero.p.x)) s.pos = [+hero.p.x.toFixed(1), +hero.p.z.toFixed(1)]; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { } };
  const has = k => s.got.includes(k), get = k => { if (!has(k)) s.got.push(k); }, count = p => s.got.filter(k => k.startsWith(p)).length;

  // ---- 時間とえんしゅつ ----
  let mode = 'title', busy = false, paused = false, time = 0, run = 0; const waits = [];
  const wait = d => new Promise((r, j) => waits.push({ t: time + d, r }));
  // ---- つぶつぶ ----
  const PN = 900, pm = new T.InstancedMesh(new T.IcosahedronGeometry(.5, 0), new T.MeshBasicMaterial(), PN), ps = [...Array(PN)].map(() => ({ l: 0, m: 1, p: new T.Vector3(), v: new T.Vector3(), g: 0, s: 1 })), O = new T.Object3D(), col = new T.Color(); let pi = 0; pm.frustumCulled = false; for (let i = 0; i < PN; i++) pm.setColorAt(i, col); scene.add(pm);
  function puff(x, y, z, c, n = 12, o = {}) { for (let i = 0; i < n; i++) { const q = ps[pi]; pm.setColorAt(pi, col.set(Array.isArray(c) ? c[i % c.length] : c)); pi = (pi + 1) % PN; const a = Math.random() * 6.28, u = Math.random() * 2 - 1, k = Math.sqrt(1 - u * u), sp = (o.v ?? 3) * (o.even ? 1 : .4 + Math.random() * .6); q.p.set(x, y, z); q.v.set(Math.cos(a) * k * sp, u * sp + (o.up ?? 2), Math.sin(a) * k * sp); if (o.dir) { q.v.set(...o.dir); q.p.x += (Math.random() - .5) * 1; q.p.y += (Math.random() - .5) * .9; q.p.z += (Math.random() - .5) * 1; } q.l = q.m = (o.l ?? .8) * (.7 + Math.random() * .5); q.g = o.g ?? 6; q.s = o.s ?? .22; } pm.instanceColor.needsUpdate = true; }
  function particles(dt) { ps.forEach((q, i) => { if (q.l > 0) { q.l -= dt; q.v.y -= q.g * dt; q.p.addScaledVector(q.v, dt); O.position.copy(q.p); O.rotation.set(time * 3, i, 0); O.scale.setScalar(Math.max(0, q.s * Math.min(1, q.l / q.m * 1.6))); } else O.scale.setScalar(0); O.updateMatrix(); pm.setMatrixAt(i, O.matrix); }); pm.instanceMatrix.needsUpdate = true; }

  // ---- 登場人物 ----
  const hero = { g: C.poron(), p: new T.Vector3(1, 3, 74), vy: 0, yaw: Math.PI, air: false, coy: 0, sp: 0, foot: 0 }; scene.add(hero.g);
  const N = {}; const mk = (k, g) => { N[k] = { k, g, x: 0, z: 0, yaw: 0, ty: 0, y: 0, to: null }; scene.add(g); };
  mk('H', C.grandma()); mk('R', C.rooster()); mk('M', C.sheep()); mk('K', C.squirrel()); mk('D', C.mush('#ef5d5d')); mk('T', C.mush('#f7b538')); mk('N', C.mush('#4f8fe0')); mk('B', C.bear()); mk('G', C.crab()); mk('S', C.gull()); mk('X', C.shin());
  const place = (k, x, z, yaw = 0, y = null) => { const n = N[k]; n.x = x; n.z = z; n.yaw = n.ty = yaw; n.fy = y; n.to = null; n.g.visible = true; n.y = y ?? W.ground(x, z, W.land(x, z) + 1.4); n.g.position.set(x, n.y, z); n.g.rotation.y = yaw; };
  const walkTo = (k, x, z, sp = 5) => new Promise(r => { N[k].to = { x, z, sp, r }; });
  const npcCol = {}; for (const k in N) { npcCol[k] = { x: 0, z: 0, r: { B: 2.3, H: .75 }[k] ?? .65, top: 0, bot: 0, on: true, stand: false, cam: false }; W.col.push(npcCol[k]); }
  const face = (k, x, z) => { const n = N[k]; n.ty = Math.atan2(x - n.x, z - n.z); };
  const drumSpots = [[-71.5, 0], [-68, 1.2], [-64.5, 0]];
  function applyWorld() { // いまの進みぐあいから、島の様子を全部きめる
    const t = s.step, home = t >= 18;
    place('H', ...W.W.grandma, -.54); place('R', ...W.W.rooster, 1.2); place('M', ...W.W.sheep, -1); t >= 7 ? place('K', -61, 3, -2.4) : place('K', ...W.W.squirrel, 1.2);
    ['D', 'T', 'N'].forEach((k, i) => { if (has('m' + i) || t > 6) place(k, ...drumSpots[i], 0); else { const [x, z] = W.W.logs[i]; place(k, i === 2 ? x + 3.1 : x, i === 2 ? z + .9 : z - 3.6, i === 2 ? 1.6 : Math.PI); } });
    const b = W.bridges.BC, [bx, bz] = W.W.bear; if (t < 8) place('B', bx, bz, Math.atan2(-b.dx, -b.dz)); else place('B', bx - b.dz * 5, bz + b.dx * 5, Math.atan2(-b.dx, -b.dz) - .5); N.B.g.userData.sleep = t < 8;
    place('G', ...W.W.crab, -.8); const [gx, gz] = W.W.shells[3]; place('S', gx, gz, 0, W.land(gx, gz) + 1.5);
    if (t === 16 || t === 17) place('X', 66, -1.5, 0); else if (home) place('X', 1.4, 67.4, -.9); else N.X.g.visible = false;
    W.setBridge('AB', t >= 4 ? 1 : 0); W.setBridge('BC', 1); W.bridges.BC.on = t >= 8; W.setBridge('DA', t >= 18 ? 1 : 0); W.bridges.CD.on = t >= 14; W.S.mill = t >= 4 ? 1 : 0;
    W.lamp.visible = t >= 13; W.beam.visible = t >= 13 && t < 18; W.mist.visible = W.mistCol.on = t < 16;
    W.stones.forEach((q, i) => { q.on = has('s' + i) || t > 15; }); W.fans.forEach((f, i) => { f.dir = t >= 4 ? [1, 0, 1][i] : s.fans[i]; }); blow();
    hero.g.userData.P.hat.visible = s.hat;
    W.setTime(t < 5 ? 'morning' : t < 7 ? 'noon' : t < 9 ? 'gold' : t < 13 ? 'sunset' : t < 14 ? 'dusk' : 'night'); music(); hud();
  }
  function music() {
    const t = s.step, o = { box: .5 }; if (t >= 2) o.wind = .1; if (t >= 4) Object.assign(o, { flute: .5, pad: .7, wind: .22 }); if (t >= 8) Object.assign(o, { drum: .6, bass: .55 }); if (t >= 13) Object.assign(o, { harp: .8, sea: .3 }); if (t >= 18) o.choir = .5;
    if (t >= 14 && t < 17) { o.drum = 0; o.flute = .3; } A.layers(o, 1);
    A.setSong(t < 5 ? { tempo: 88, tr: 0, lead: 'box', swing: false } : t < 9 ? { tempo: 108, tr: 5, lead: 'marimba', swing: true } : t < 14 ? { tempo: 80, tr: -3, lead: 'box', swing: false } : t < 18 ? { tempo: 70, tr: 0, lead: 'box', swing: false } : { tempo: 92, tr: 0, lead: 'box', swing: false });
  }
  const setStep = n => { s.step = n; applyWorld(); $('goal').classList.remove('pop'); void $('goal').offsetWidth; $('goal').classList.add('pop'); };

  // ---- 風のリレー ----
  const DV = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  function blow() { const f = W.fans; f[0].blow = 1; f[1].blow = +(f[0].dir === 1); f[2].blow = +(f[1].blow && f[1].dir === 0); return f[2].blow && f[2].dir === 1; }
  // ---- 集めるもの ----
  const noteG = () => { const m = new B().sph(.24, '#fff', [0, 0, 0], { s: [1.2, .9, .9] }).box(.08, .9, .08, '#fff', [.24, .45, 0]).box(.36, .12, .08, '#fff', [.4, .85, 0], { r: [0, 0, -.5] }).geo(); return m; };
  const items = []; const addItem = (id, x, z, m, cond, y) => { const gy = y ?? W.ground(x, z, W.land(x, z) + 2.8); m.position.set(x, gy + .9, z); scene.add(m); items.push({ id, x, z, y: gy, m, cond }); };
  [[-20, 72], [9, 82], [-7, 51], [22, 60], [-21, 50]].forEach(([x, z], i) => { const m = new T.Mesh(noteG(), new T.MeshBasicMaterial({ color: ['#ff6f91', '#ffb02e', '#3fc1a5', '#5b9df0', '#b57bea'][i] })); m.scale.setScalar(1.2); addItem('g' + i, x, z, m, () => s.step === 1); });
  const shellM = () => { const b = new B(); for (let i = -2; i <= 2; i++) b.cap(.11, .5, i % 2 ? '#d8f4ff' : '#ffd9ec', [i * .13, .1 - Math.abs(i) * .05, 0], { r: [0, 0, -i * .28] }); return b.sph(.12, '#fff', [0, -.25, 0]).mesh(GLOW, false); };
  { const [x, z] = W.W.shells[0]; addItem('h0', x, z, shellM(), () => s.step === 11); }
  const bellM = () => new B().lathe([[.34, 0], [.3, .08], [.2, .32], [.12, .46], [0, .5]], '#ffc93c', [0, -.2, 0], { to: '#fff0a0' }).sph(.09, '#c98b2b', [0, -.22, 0]).tor(.09, .03, '#c98b2b', [0, .33, 0], { n: 10 }).mesh(GLOW, false);
  const BELLS = [[-27, 66], [15.6, 82.5], [23, 47], [-88, -8], [-68, -6.4], [-70, 27], [-9, -91], [25, -78], [-27, -56], [89, 14], [66, -27], [66, -9.2]]; BELLS.forEach(([x, z], i) => addItem('b' + i, x, z, bellM(), () => mode === 'play'));
  const pickItem = it => {
    puff(it.x, it.y + 1, it.z, ['#fff3b0', '#ffd166', '#fff'], 16); if (it.id[0] === 'b') { s.bells.push(it.id); sfx('bell'); toast(s.bells.length === 12 ? 'すずが ぜんぶ そろった! ハルばあに 見せよう' : `わすれものの すず! ${s.bells.length}/12`); hud(); save(); return; }
    sfx('pick'); get(it.id); hud(); if (it.id[0] === 'g') { hop(hero.g, 3); if (count('g') === 5) { setStep(2); toast('音のつぶが そろった!'); } } else { toast('かがみ貝を みつけた!'); shellDone(); } save();
  };
  const shellDone = () => { hud(); if (count('h') === 4) { setStep(12); } save(); };

  // ---- いまやること ----
  const GOAL = ['おばあちゃんと 話そう', () => `村にちらばった 音のつぶを あつめよう ${count('g')}/5`, 'コッケ隊長に 音を とどけよう', () => has('sheep') ? 'かざぐるまの 向きをかえて 風車へ 風をおくろう' : '風車の メエさんと 話そう', '橋をわたって どんぐり森へ 行こう', 'くるみ先生と 話そう', () => `かくれんぼ中の きのこを さがそう ${count('m')}/3`, 'たいこ広場で くるみ先生と 話そう', 'ごろりと 話そう', '橋をわたって 夕やけ浜へ 行こう', 'ガンさんと 話そう', () => `かがみ貝を さがそう ${count('h')}/4`, 'とうだいに かがみ貝を つけよう', 'くじらの モモーンと 話そう', 'モモーンの せなかを わたって 星のおかへ', () => `なぞなぞ石に こたえよう ${count('s') - (has('sheep') ? 1 : 0)}/3`, 'おかの てっぺんへ 行こう', 'シンと 話して コンサートを はじめよう', () => s.bells.length < 12 ? 'じゆうに さんぽしよう (すずは みつかったかな?)' : s.hat ? 'じゆうに さんぽしよう' : 'ハルばあに すずを 見せよう'];
  const hud = () => { const g = GOAL[s.step]; $('gt').textContent = typeof g === 'function' ? g() : g; $('bn').textContent = `${s.bells.length}/12`; };
  const nearest = l => l.reduce((a, b) => !a || Math.hypot(b[0] - hero.p.x, b[1] - hero.p.z) < Math.hypot(a[0] - hero.p.x, a[1] - hero.p.z) ? b : a, null);
  const np = k => [N[k].x, N[k].z], mid = i => { const q = W.ISL[i]; return [q.x, q.z]; };
  function target() {
    switch (s.step) {
      case 0: return np('H'); case 1: return nearest(items.filter(i => i.id[0] === 'g' && !has(i.id)).map(i => [i.x, i.z])); case 2: return np('R');
      case 3: { if (!has('sheep')) return np('M'); const f = W.fans; return f[0].dir !== 1 ? W.W.fans[0] : f[1].dir !== 0 ? W.W.fans[1] : W.W.fans[2]; }
      case 4: return mid(1); case 5: return np('K'); case 6: return nearest(['D', 'T', 'N'].filter((k, i) => !has('m' + i)).map(np)); case 7: return np('K'); case 8: return np('B'); case 9: return mid(2); case 10: return np('G');
      case 11: return nearest(W.W.shells.filter((q, i) => !has('h' + i))); case 12: return [W.W.light[0], W.W.light[1] + 3.6]; case 13: return W.W.whaleDock; case 14: return mid(3); case 15: return nearest(W.W.stones.filter((q, i) => !has('s' + i))); case 16: case 17: return np('X');
      case 18: return s.bells.length === 12 && !s.hat ? np('H') : null;
    }
  }
  function onDeck() { for (const b of W.decks) if (b.on) { const x = hero.p.x - (b.p[0] + b.q[0]) / 2, z = hero.p.z - (b.p[1] + b.q[1]) / 2; if (Math.abs(x * b.dx + z * b.dz) < b.len / 2 && Math.abs(z * b.dx - x * b.dz) < 2.2) return b; } return null; }
  const isl = (x, z) => { let k = 0, m = 1e9; W.ISL.forEach((i, n) => { const d = Math.hypot(x - i.x, z - i.z); if (d < m) { m = d; k = n; } }); return k; };
  function wayTo(t) { // 別の島なら、まず橋へ
    if (!t) return null; const b = isl(...t), dk = onDeck(), dist = {}, q = [b]; dist[b] = 0; while (q.length) { const c = q.shift(); for (const d of W.decks) if (d.on) for (const [u, v] of [[d.a, d.b], [d.b, d.a]]) if (u === c && dist[v] === undefined) { dist[v] = dist[c] + 1; q.push(v); } }
    if (dk) { const e = (dist[dk.a] ?? 9) < (dist[dk.b] ?? 9) ? [dk.p, -1] : [dk.q, 1]; return [e[0][0] + dk.dx * e[1] * 3, e[0][1] + dk.dz * e[1] * 3]; }
    const a = isl(hero.p.x, hero.p.z); if (a === b) return t; for (const d of W.decks) if (d.on) for (const [u, v, e, f] of [[d.a, d.b, d.p, d.q], [d.b, d.a, d.q, d.p]]) if (u === a && dist[v] === dist[a] - 1) { return Math.hypot(e[0] - hero.p.x, e[1] - hero.p.z) < 2.2 ? f : e; } return t;
  }

  // ---- カメラ ----
  const view = { yaw: Math.PI, pitch: .36, dist: 9.5, pos: new T.Vector3(1, 8, 90), look: new T.Vector3(1, 3, 74), shot: null, shake: 0, cd: 9.5 }; const tv = new T.Vector3(), tl = new T.Vector3();
  const shot = (p, l, k = 2.2, cut) => { view.shot = { p: new T.Vector3(...p), l: new T.Vector3(...l), k }; if (cut) { view.pos.copy(view.shot.p); view.look.copy(view.shot.l); } }; const unshot = () => { view.shot = null; view.yaw = hero.yaw; };
  function clear(from, to) { // 建物にめりこまない距離をさがす
    let m = 1; const dx = to.x - from.x, dz = to.z - from.z, L = Math.hypot(dx, dz) || 1; for (const c of W.col) if (c.cam && c.on) { const fx = from.x - c.x, fz = from.z - c.z, a = L * L, b = 2 * (fx * dx + fz * dz), q = fx * fx + fz * fz - (c.r + .5) ** 2; if (q <= 0) continue; const D = b * b - 4 * a * q; if (D < 0) continue; const t = (-b - Math.sqrt(D)) / (2 * a); if (t > 0 && t < m && lerp(from.y, to.y, t) < c.top + .6) m = t; }
    for (let t = .15; t <= 1; t += .1) if (lerp(from.y, to.y, t) < W.land(lerp(from.x, to.x, t), lerp(from.z, to.z, t)) + .35) { m = Math.min(m, t - .05); break; } return clamp(m, .16, 1);
  }
  function talkShot(n) { const h = hero.p, mx = (h.x + n.x) / 2, mz = (h.z + n.z) / 2, a = Math.atan2(n.x - h.x, n.z - h.z), big = n.k === 'B' ? 1.5 : 1, d = (5.6 + Math.hypot(n.x - h.x, n.z - h.z) * .4) * big, y = Math.max(h.y, n.y) + .9 * big; let best = null; for (const o of [-1.15, 1.15, -2, 2, -.6, .6, 2.9]) { const p = new T.Vector3(mx - Math.sin(a + o) * d, y + 1.5, mz - Math.cos(a + o) * d), f = clear(new T.Vector3(mx, y, mz), p), sc = f - Math.abs(Math.abs(o) - 1.15) * .1 - Math.abs(angDiff(view.yaw, a + o)) * .04; if (!best || sc > best.sc) best = { sc, p, f }; } const l = new T.Vector3(mx, y - .55, mz), q = l.clone().lerp(best.p, best.f); q.y = Math.max(q.y, W.land(q.x, q.z) + .8); view.shot = { p: q, l, k: 4 }; }
  function camera(dt) {
    if (view.shot) { const k = 1 - Math.exp(-dt * view.shot.k); view.pos.lerp(view.shot.p, k); view.look.lerp(view.shot.l, k); if (view.shot.orbit) { view.shot.a += dt * view.shot.sp; const o = view.shot.orbit; view.shot.p.set(o[0] + Math.sin(view.shot.a) * o[3], o[1] + o[4], o[2] + Math.cos(view.shot.a) * o[3]); } }
    else {
      view.yaw += input.yaw; view.pitch = clamp(view.pitch + input.pitch, -.12, 1.15); input.drag = Math.max(0, input.drag - dt);
      if (!input.drag && mode === 'play') { const m = hero.sp > .5, d = angDiff(view.yaw, hero.yaw); view.yaw += clamp(d, -1.6, 1.6) * (1 - Math.exp(-dt * (m ? (Math.abs(d) > 2.5 ? .15 : .75) : .55))); view.pitch = lerp(view.pitch, .36, 1 - Math.exp(-dt * .7)); }
      tl.set(hero.p.x, hero.gy + (hero.p.y - hero.gy) * .5 + 1.55, hero.p.z); const c = Math.cos(view.pitch); tv.set(tl.x - Math.sin(view.yaw) * c * view.dist, tl.y + Math.sin(view.pitch) * view.dist + .3, tl.z - Math.cos(view.yaw) * c * view.dist);
      const f = clear(tl, tv); view.cd = f * view.dist < view.cd ? lerp(view.cd, f * view.dist, 1 - Math.exp(-dt * 18)) : lerp(view.cd, f * view.dist, 1 - Math.exp(-dt * 2.5)); tv.sub(tl).setLength(Math.max(1.5, view.cd)).add(tl); const k = 1 - Math.exp(-dt * 12); view.pos.lerp(tv, k); view.look.lerp(tl, k);
    }
    input.yaw = input.pitch = 0; view.pos.y = Math.max(view.pos.y, W.land(view.pos.x, view.pos.z) + .45, .5); cam.position.copy(view.pos); if (view.shake > 0) { view.shake -= dt; cam.position.x += Math.sin(time * 70) * view.shake * .16; cam.position.y += Math.cos(time * 83) * view.shake * .16; } cam.lookAt(view.look);
  }

  // ---- 主人公の動き ----
  const safe = new T.Vector3(1, 3, 74);
  function blocked(x, z) { return W.ground(x, z, hero.p.y + .1) < -.5; }
  function push(x, z) { for (let n = 0; n < 3; n++) for (const c of W.col) { if (!c.on) continue; const dx = x - c.x, dz = z - c.z, r = c.r + .38; if (dx > r || dx < -r || dz > r || dz < -r) continue; const d = Math.hypot(dx, dz); if (d >= r || (c.stand && hero.p.y >= c.top - .36) || (!c.stand && hero.p.y > c.top)) continue; const e = d || .01; x = c.x + dx / e * r; z = c.z + (d ? dz / e : 1) * r; } return [x, z]; }
  function moveHero(dt) {
    let mx = 0, mz = 0; const can = mode === 'play' && !busy && !paused; if (can) { const a = view.yaw, f = -input.y, r = input.x; mx = Math.sin(a) * f - Math.cos(a) * r; mz = Math.cos(a) * f + Math.sin(a) * r; }
    const m = Math.min(1, Math.hypot(mx, mz)); hero.sp = lerp(hero.sp, m * 7.2, 1 - Math.exp(-dt * 11)); if (m > .05) hero.yaw += angDiff(hero.yaw, Math.atan2(mx, mz)) * (1 - Math.exp(-dt * 13));
    if (hero.sp > .05 && (m > .05 || hero.air)) { const l = Math.hypot(mx, mz) || 1, vx = mx / l * hero.sp * dt, vz = mz / l * hero.sp * dt; for (const [ax, az] of [[vx, vz], [vx, 0], [0, vz]]) { const [x, z] = push(hero.p.x + ax, hero.p.z + az); if (!blocked(x, z)) { hero.p.x = x; hero.p.z = z; break; } } }
    else { const [x, z] = push(hero.p.x, hero.p.z); if (!blocked(x, z)) { hero.p.x = x; hero.p.z = z; } }
    const g = W.ground(hero.p.x, hero.p.z, hero.p.y); hero.gy = g; input.jump -= dt; hero.coy -= dt; if (!hero.air) hero.coy = .12;
    if (can && input.jump > 0 && hero.coy > 0) { hero.vy = 8.6; hero.air = true; hero.coy = 0; input.jump = 0; sfx('jump'); puff(hero.p.x, hero.p.y + .1, hero.p.z, '#fff6e0', 5, { v: 1.5, up: .5, s: .16 }); }
    if (hero.air || hero.p.y > g + .35) { hero.air = true; hero.vy -= 22 * dt; hero.p.y += hero.vy * dt; if (hero.vy <= 0 && hero.p.y <= g) { hero.p.y = g; hero.air = false; const fall = hero.vy; hero.vy = 0; if (fall < -3 && !busy) W.bigDrums.forEach((m, i) => { if (Math.abs(g - m.position.y - 1.28) < .1 && Math.hypot(m.position.x - hero.p.x, m.position.z - hero.p.z) < 2) { hero.vy = 12.5; hero.air = true; m.userData.k = 1; s.step >= 8 ? sfx('drum', i) : sfx('jump'); puff(hero.p.x, g + .2, hero.p.z, ['#ef5d5d', '#f7b538', '#4f8fe0'][i], 8); } }); puff(hero.p.x, g + .1, hero.p.z, '#fff6e0', 5, { v: 1.6, up: .4, s: .16 }); } }
    else { hero.p.y = lerp(hero.p.y, g, 1 - Math.exp(-dt * 22)); hero.vy = 0; }
    if (!hero.air && g > -.3) safe.copy(hero.p); if (!Number.isFinite(hero.p.x + hero.p.y + hero.p.z) || hero.p.y < -3) { hero.p.copy(safe); hero.p.y += 1; hero.vy = 0; }
    const w = hero.sp / 7.2; if (!hero.air && w > .2) { hero.foot += dt * (4 + w * 10); if (hero.foot > Math.PI) { hero.foot = 0; if (g < .02) { sfx('splash'); puff(hero.p.x, .1, hero.p.z, '#d8f7ff', 5, { v: 1.4, up: 1.4, s: .14 }); } else if (s.step >= 2) sfx('step', !!onDeck()); } }
    hero.g.position.copy(hero.p); hero.g.rotation.y = hero.yaw; animate(hero.g, dt, w, hero.air);
  }
  function moveNpcs(dt) {
    for (const k in N) {
      const n = N[k]; let mv = 0; if (n.to) { const dx = n.to.x - n.x, dz = n.to.z - n.z, d = Math.hypot(dx, dz), st = n.to.sp * dt; mv = Math.min(1, n.to.sp / 6); if (d <= st) { n.x = n.to.x; n.z = n.to.z; const r = n.to.r; n.to = null; r(); } else { n.x += dx / d * st; n.z += dz / d * st; n.ty = Math.atan2(dx, dz); } n.y = W.ground(n.x, n.z, n.y + .6); n.fy = null; }
      n.yaw += angDiff(n.yaw, n.ty) * (1 - Math.exp(-dt * 9)); const c = npcCol[k]; c.x = n.x; c.z = n.z; c.on = n.g.visible && !n.to && k !== 'R' && k !== 'S'; c.bot = n.y; c.top = n.y + 3;
      const near = Math.hypot(n.x - hero.p.x, n.z - hero.p.z) < 75; if (!near && n.g.visible && !busy) { n.g.position.y = -50; continue; } if (!n.g.visible) continue; n.g.position.set(n.x, n.y, n.z); n.g.rotation.y = n.yaw; animate(n.g, dt, mv);
    }
  }
  // くじら
  const wh = W.bridges.CD.whale; let wa = 0, whTo = 0;
  function moveWhale(dt) { wa += dt; const b = W.bridges.CD, d = b.dock; whTo = clamp(whTo + (s.step >= 13 ? dt / 5 : -1), 0, 1); if (s.step >= 14) whTo = 1; const e = smooth(0, 1, whTo), a = wa * .1; const ox = Math.cos(a) * 9, oz = Math.sin(a) * 9; wh.position.set(lerp(ox, d[0], e), lerp(-1.4 + Math.sin(wa * .8) * .25, d[1], e), lerp(oz, d[2], e)); const y0 = Math.atan2(-Math.sin(a), Math.cos(a)), y1 = Math.atan2(-b.dx, -b.dz); wh.rotation.y = y0 + angDiff(y0, y1) * e; wh.scale.setScalar(lerp(.6, 1, e)); wh.userData.tail.rotation.x = Math.sin(wa * 1.2) * .2; if (s.step >= 13 && Math.random() < dt * .5) spout(); }
  const spout = (n = 14) => { const f = new T.Vector3(Math.sin(wh.rotation.y), 0, Math.cos(wh.rotation.y)); puff(wh.position.x + f.x * 5, wh.position.y + 4.6 * wh.scale.x, wh.position.z + f.z * 5, ['#dff8ff', '#ffffff', '#aee9ff'], n, { v: 1.6, up: 8, g: 11, l: 1.2, s: .3 }); };

  // ---- 調べられるもの ----
  const HR = { B: 4.6, R: 3.4, S: 3 }; const spots = []; const spot = (x, z, r, label, cond, fn, y = 2) => spots.push({ x, z, r, label, cond, fn, y });
  W.W.fans.forEach(([x, z], i) => spot(x, z, 2.6, 'まわす', () => s.step === 3 && has('sheep'), async () => { s.fans[i] = (s.fans[i] + 1) % 4; W.fans[i].dir = s.fans[i]; sfx('turn'); const ok = blow(); hud(); save(); if (ok) await scene_mill(); else if ((i === 0 && W.fans[0].dir === 1) || (i === 1 && W.fans[2].blow)) { sfx('ok'); toast('風が つぎへ とどいた!'); } }, 4));
  { const [x, z] = W.W.shells[1]; spot(x, z, 2.4, 'ゆらす', () => s.step === 11 && !has('h1'), () => play(async () => { hop(hero.g, 4); view.shake = .5; sfx('turn'); await wait(.5); puff(x + .8, W.land(x, z) + 4.6, z, ['#86d46f', '#d8f4ff'], 14); await wait(.6); hop(hero.g, 5); await say([['P', 'いたっ! 頭に 貝が おちてきた!'], ['P', '…でも、みつけた。かがみ貝だ!']]); get('h1'); sfx('pick'); shellDone(); })); }
  { const [x, z] = W.W.shells[2]; const m = new B().sph(.8, '#f3cf8e', [0, 0, 0], { s: [1, .4, 1], to: '#ffe9b8' }).mesh(); m.position.set(x, W.land(x, z), z); scene.add(m); W.spin.push(dt => { m.visible = s.step >= 10 && !has('h2') && s.step < 12; if (m.visible && s.step === 11 && Math.random() < dt * 3) puff(x, m.position.y + .3, z, '#fff6b0', 1, { v: .6, up: 1.6, g: 0, s: .15 }); }); spot(x, z, 2.2, 'ほる', () => s.step === 11 && !has('h2'), () => play(async () => { for (let i = 0; i < 3; i++) { sfx('step', 1); sfx('turn'); hop(hero.g, 3); puff(x, W.land(x, z) + .4, z, '#ffe3a6', 10, { v: 2.5, up: 3 }); await wait(.4); } get('h2'); sfx('pick'); puff(x, W.land(x, z) + 1, z, '#d8f4ff', 14); toast('すなの中から かがみ貝が でてきた!'); shellDone(); }), 1.4); }
  spot(W.W.light[0], W.W.light[1] + 3, 3, 'つける', () => s.step === 12, () => scene_light(), 3);
  spot(...W.W.whaleDock, 3.4, 'はなす', () => s.step === 13 || s.step === 14 || s.step >= 18, () => scene_whale(), 2.4);
  spot(...W.W.sundial, 2.2, 'まわす', () => s.step === 18, () => { const l = ['night', 'dawn', 'noon', 'gold', 'sunset', 'dusk']; W.setTime(l[(l.indexOf(W.timeName) + 1) % l.length]); sfx('fan'); toast('空の色が かわるよ'); }, 2);
  const RID = [['木の葉が おどって、風車が まわる。\nふいているのは だあれ?', 0], ['おなかに ドンと ひびく音。\nねぼすけも とびおきる 音は なあに?', 1], ['行ったり 来たり、ザザーン。\n海の うたごえは なあに?', 2]], WRONG = ['石が「うーん、それは ちょっと ちがうなあ」と 言った。', '石が「おしい! …ごめん、うそ。ぜんぜん おしくない」と 言った。', '石が「もういちど 耳を すましてごらん」と 言った。'];
  W.W.stones.forEach(([x, z], i) => spot(x, z, 2.8, 'こたえる', () => s.step === 15 && !has('s' + i), () => play(async () => { view.shot = null; for (; ;) { const a = await ask('_', RID[i][0], ['かぜの音', 'たいこの音', 'なみの音']); if (a === RID[i][1]) break; sfx('no'); await say([['_', WRONG[a]]]); } sfx(['whoosh', 'drum', 'whale'][i], 0); await wait(.4); get('s' + i); W.stones[i].on = true; sfx('fan'); puff(x, W.land(x, z) + 2.8, z, ['#8be8c8', '#ffd166', '#fff'], 30, { v: 5 }); hud(); if (stoneN() === 3) await scene_mist(); else toast('石に 星の あかりが ともった!'); }), 3.6));
  const stoneN = () => [0, 1, 2].filter(i => has('s' + i)).length;

  let near = null; const all = () => { const l = []; if (busy) return l; for (const k in N) { const n = N[k]; if (n.g.visible && !n.to && !(k === 'X' && s.step < 16)) l.push({ x: n.x, z: n.z, r: HR[k] ?? 2.7, label: 'はなす', k, y: n.y - W.land(n.x, n.z) + { B: 4.8, H: 2.7, T: 2, D: 2, N: 2, X: 2.1, S: 2.2 }[k] || 2.6, npc: true }); } for (const q of spots) if (q.cond()) l.push(q); return l; };
  function findNear() { near = null; let b = 1e9; const t = target(); for (const q of all()) { const d = Math.hypot(q.x - hero.p.x, q.z - hero.p.z); const w = d - (t && Math.hypot(t[0] - q.x, t[1] - q.z) < 1 ? 1.5 : 0); if (d < q.r && w < b) { b = w; near = q; } } $('aB').classList.toggle('can', !!near); const lb = near?.label ?? 'しらべる'; if ($('aB').textContent !== lb) $('aB').textContent = lb; }
  const mkMark = (t, c) => { const v = document.createElement('canvas'); v.width = v.height = 128; const g = v.getContext('2d'); g.fillStyle = c; g.beginPath(); g.arc(64, 54, 48, 0, 7); g.fill(); g.beginPath(); g.moveTo(44, 90); g.lineTo(64, 124); g.lineTo(84, 90); g.fill(); g.fillStyle = '#fff'; if (t === '!') { g.beginPath(); g.roundRect ? g.roundRect(56, 20, 16, 40, 8) : g.rect(56, 20, 16, 40); g.fill(); g.beginPath(); g.arc(64, 76, 9, 0, 7); g.fill(); } else for (const i of [-1, 0, 1]) { g.beginPath(); g.arc(64 + i * 24, 54, 8.5, 0, 7); g.fill(); } const x = new T.CanvasTexture(v); x.colorSpace = T.SRGBColorSpace; const m = new T.Sprite(new T.SpriteMaterial({ map: x, depthTest: false, fog: false })); m.scale.setScalar(1); m.renderOrder = 9; scene.add(m); m.visible = false; return m; };
  const mQ = mkMark('!', '#ff7b54'), mN = mkMark('.', '#4fa9b8');
  const pil = new T.Mesh(new T.CylinderGeometry(.9, .9, 9, 16, 1, true).translate(0, 4.5, 0), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying float h;void main(){h=position.y/9.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float h;uniform float o;void main(){gl_FragColor=vec4(1.,.85,.4,pow(1.-h,1.6)*o);}' })); scene.add(pil);
  function guide(dt) {
    const free = mode === 'play' && !busy; const t = free ? target() : null; mQ.visible = mN.visible = false; let q = null; if (t) { q = all().find(a => Math.hypot(a.x - t[0], a.z - t[1]) < .8); if (q) { mQ.visible = true; mQ.position.set(q.x, W.land(q.x, q.z) + q.y + .5 + Math.sin(time * 4) * .13, q.z); const d = mQ.position.distanceTo(cam.position); mQ.scale.setScalar(clamp(d * .075, .75, 2.2)); } }
    if (free && near && near !== q && !(q && near.k && near.k === q.k)) { mN.visible = true; mN.position.set(near.x, W.land(near.x, near.z) + near.y + .4 + Math.sin(time * 4) * .1, near.z); mN.scale.setScalar(.8); }
    const w = wayTo(t); $('arrow').style.display = w ? '' : 'none'; $('goal').style.paddingLeft = w ? '' : '24px'; if (w) { const a = angDiff(Math.atan2(cam.getWorldDirection(tv).x, tv.z), Math.atan2(w[0] - hero.p.x, w[1] - hero.p.z)); $('arrow').firstElementChild.style.transform = `rotate(${(-a * 180 / Math.PI).toFixed(0)}deg)`; const d = Math.hypot(w[0] - hero.p.x, w[1] - hero.p.z); pil.position.set(w[0], Math.max(0, W.ground(w[0], w[1], 9)), w[1]); pil.material.uniforms.o.value = (.24 + Math.sin(time * 2.4) * .06) * smooth(3, 9, d); pil.visible = d > 3; } else pil.visible = false;
  }

  // ---- 物語 ----
  let boing = 0;
  async function play(fn) { if (busy) return; busy = true; near = null; const r = run; U.resetInput(); show('hud', false); try { await fn(); } catch (e) { console.error(e); } if (r !== run) return; busy = false; if (boing) { boing = 0; hero.vy = 19; hero.air = true; hop(N.B.g, 3); sfx('jump'); sfx('fan'); puff(hero.p.x, hero.p.y + .5, hero.p.z, ['#ffd166', '#fff', '#ff9db0'], 26, { v: 6 }); } unshot(); show('hud', mode === 'play'); hud(); save(); }
  const nod = (w) => { for (const k in N) N[k].g.userData.nod = k === w; hero.g.userData.nod = w === 'P'; if (w === 'O') for (const k of 'DTN') N[k].g.userData.nod = true; };
  const talk = async (l) => { await say(l, w => { nod(w); if (N[w] && Math.random() < .5 && !N[w].g.userData.sleep) hop(N[w].g, 3); }); nod(null); };
  function meet(k) { const n = N[k]; hero.yaw = Math.atan2(n.x - hero.p.x, n.z - hero.p.z); if (!n.g.userData.sleep && !(s.step === 6 && 'DTN'.includes(k))) face(k, hero.p.x, hero.p.z); talkShot(n); }
  const fade = async v => { $('fade').classList.toggle('on', v); await wait(.55); };
  const title = (a, b) => card(a, b);
  const talkTo = k => play(async () => { meet(k); await (STORY[k]?.() ?? talk(IDLE[k]())); });

  const STORY = {
    H: () => {
      if (s.step === 0) return (async () => {
        await talk([['H', 'おはよう、ポロン。…おや、気づいたかい? けさは 鳥の声も、足音も しないんだよ。'], ['P', 'ほんとだ! ふんすいも だんまり。島の 音が ぜんぶ きえちゃった!'], ['H', 'こまったねえ。今夜は 年に一度の「星まつり」。わたしが「星のうた」を えんそうする、さいごの年なのに。'], ['P', 'さいごの…? そんなの、ぜったい きかせてもらわなくちゃ!']]);
        hop(hero.g, 6); sfx('fan'); puff(hero.p.x, hero.p.y + 1.4, hero.p.z, ['#ffd166', '#fff'], 20);
        await talk([['P', 'まかせて! ぼくは「音なおし屋」の 見習いだもん。この ラッパかばんで、音を とりもどす!'], ['H', 'たのもしいねえ。まずは 村に おちている「音のつぶ」を ひろっておいで。声の 出なくなった コッケ隊長を たすけてあげて。'], ['H', 'ひとつ おぼえておおき。よい うたにはね、「おやすみ」が いるんだよ。'], ['P', 'おやすみ…? ねちゃうの? よくわかんないけど、行ってきます!']]); setStep(1);
      })();
      if (s.step === 18 && s.bells.length === 12 && !s.hat) return (async () => { await talk([['H', 'まあ! 島の みんなの「わすれものの すず」を ぜんぶ 見つけたのかい!'], ['H', 'おまえは もう、見習いじゃないね。りっぱな「音なおし屋」だよ。これを かぶっておくれ。']]); s.hat = true; hero.g.userData.P.hat.visible = true; sfx('fan'); hop(hero.g, 7); puff(hero.p.x, hero.p.y + 2.4, hero.p.z, ['#ffe27a', '#ff9db0', '#9fe8ff', '#fff'], 50, { v: 6 }); await wait(.7); await talk([['P', 'わあっ、星の ぼうし! ピッカピカだ!'], ['_', '「星のぼうし」を もらった! すべての おまけを クリア! おめでとう!']]); })();
    },
    R: () => { if (s.step === 2) return (async () => {
      await talk([['R', '……! …………!! (コッケ隊長は、ものすごい顔で 口を パクパクしている)'], ['P', '隊長、いま 音を とどけるね。ラッパかばん、オープン!']]);
      for (let i = 0; i < 5; i++) { puff(hero.p.x, hero.p.y + 1.6, hero.p.z, ['#ff6f91', '#ffb02e', '#3fc1a5', '#5b9df0'], 5, { v: 3, up: 4 }); sfx('pick'); await wait(.22); }
      shot([N.R.x + 3, N.R.y + 1.2, N.R.z + 1.6], [N.R.x, N.R.y + 1.1, N.R.z], 6); N.R.g.userData.flap = true; await wait(.7); sfx('crow'); view.shake = 1.4; hop(N.R.g, 8); hop(hero.g, 9); for (const k of ['H', 'M']) hop(N[k].g, 8); puff(N.R.x, N.R.y + 2, N.R.z, ['#fff', '#ffd166'], 30, { v: 7 }); await wait(1.7); N.R.g.userData.flap = false; talkShot(N.R);
      await talk([['R', 'コケコッコーーー!! 出た! 声が 出たぞー! きこえるかーー!!'], ['P', 'き、きこえすぎて 耳が キーン…。'], ['R', 'すまん! けさから ためていた ぶんだ! ところで ゆうべ、白くて ふわふわの だれかが、風車の ほうへ 走っていったぞ。'], ['R', 'それから 風車も とまった。あれが まわらないと、森への 橋が 出ない。メエさんに 話を きくのだ!']]); setStep(3);
    })(); },
    M: () => { if (s.step === 3 && !has('sheep')) return (async () => {
      await talk([['M', 'メエ…。風の音が きえたら、風車が しょんぼりしちゃってねえ。パンの 粉が ひけないのよ。'], ['P', 'あっちに かざぐるまが 3つ あるね。'], ['M', 'ええ、「風の リレー」よ。赤い かざぐるまは、いつでも 風を 出すの。'], ['M', '赤から 青、青から 黄色、黄色から 風車へ。風が とどくように、くるっと 向きを かえてくれる?']]); get('sheep'); hud();
    })(); },
    K: () => {
      if (s.step === 5) return (async () => {
        await talk([['K', 'しーっ! …って、言わなくても しずかなのよね。わたしは 森の おんがく先生、くるみよ。'], ['P', 'ポロンです。浜へ 行きたいんだけど、橋の 前に なにか 大きいものが…'], ['K', 'くまの ごろりよ。あの子は「たいこの音」でしか おきないの。なのに、たいこ名人の きのこ3きょうだいが かくれちゃって!'], ['K', '音が 出ないのが はずかしいんですって。かわいいでしょ? ドン・トコ・パンを さがしてきて。おしりが 出てると 思うわ。']]); setStep(6);
      })();
      if (s.step === 7) return scene_drum();
    },
    B: () => { if (s.step === 8) return (async () => {
      await talk([['B', 'ふわあ…。よく ねたあ。…ぼく、3日ぶりに おきたよ。'], ['P', '3日も! おなか すかない?'], ['B', 'ゆめの中で 12回 食べたから へいき。…あ、ゆうべね、白い ふわふわの子が ぼくの おなかで ポヨンポヨン してたよ。'], ['B', 'でもね、その子「いいなあ、みんな 音が あって」って 言って、しょんぼり 浜へ 行ったんだ。'], ['P', '…その子が、音を もっていったのかな。どうしてだろう。行ってみるよ!']]); setStep(9);
    })(); if (s.step > 8) return (async () => { if (await ask('B', pick(['おきてるよ。…おなか、ポヨンポヨン していく?', 'ふわあ…。おなか、あいてるよ。とんでく?']), ['ポヨンする!', 'またね']) === 0) { N.B.g.userData.nod = false; boing = 1; } })(); },
    G: () => { if (s.step === 10) return (async () => {
      await talk([['G', 'とまれい! わしは やどかり船長 ガンさん。せなかの りっぱな おうちに ひれふすがよい!'], ['P', 'それ…ティーポットだよね?'], ['G', 'ちがう! …いや、ちがわない。雨の日は あったかい お茶の かおりが するのだ。いいだろう。'], ['G', 'それより 見ろ、くじらの モモーンが まいごに なっておる。なみの音と、とうだいの 光が きえたせいじゃ。'], ['G', '光を なおすには「かがみ貝」が 4まい いる。岩の上、ヤシの木、すなの中。それと、かもめの シロップが もっておる。']]); setStep(11);
    })(); },
    S: () => { if (s.step === 11 && !has('h3')) return (async () => {
      await talk([['S', 'この キラキラの 貝? だーめ。…でも、すてきに ほめてくれたら、考えなくも なくってよ。']]);
      for (; ;) { const a = await ask('S', 'さあ、わたしを ほめてごらんなさい!', ['ピンクの スカーフが にあってる!', 'フライドポテト すきそう!', 'とっても とりだね!']); if (a === 0) break; sfx('no'); hop(N.S.g, 5); await talk([['S', a === 1 ? 'だいすきよ!! …でも それ、ほめてないわよね? もういちど!' : '…そうね、とりよ。はい、もういちど!']]); }
      sfx('ok'); N.S.g.userData.flap = true; hop(N.S.g, 8); await wait(.6); N.S.g.userData.flap = false; await talk([['S', 'きゃー! わかってるじゃない! もう、貝でも なんでも もっていきなさい!']]); get('h3'); sfx('pick'); shellDone();
    })(); },
    X: () => { if (s.step === 16) return scene_shin(); if (s.step === 17) return scene_concert(); }
  };
  ['D', 'T', 'N'].forEach((k, i) => { STORY[k] = () => { if (s.step === 6 && !has('m' + i)) return (async () => { sfx('ok'); face(k, hero.p.x, hero.p.z); hop(N[k].g, 8); await talk([[['P', 'みーつけた! おしり、まる見えだよ。'], [k, 'ひゃあ! かんぺきに かくれてたのに! …ドンです。たいこ、また たたけるかなあ。']], [['P', 'みーつけた! 岩の うしろだ!'], [k, 'みつかっちゃった! トコだよ。石の まねを してたの。…にてた?']], [['P', 'みーつけた! しげみが くすくす 笑ってたよ。'], [k, 'えへへ、パンだよ! じっとするの、いちばん にがてなんだ!']]][i]); get('m' + i); puff(N[k].x, N[k].y + .8, N[k].z, '#fff6e0', 18); if (count('m') === 3) { place(k, ...drumSpots[i], 0); setStep(7); toast('3きょうだいが そろった! たいこ広場へ'); } else { place(k, ...drumSpots[i], 0); hud(); } })(); if (s.step >= 8) return drumChallenge(k); }; });

  async function scene_mill() { await play(async () => {
    const [x, z] = W.W.mill; await wait(.5); shot([x - 11, 9, z + 9], [x - 1, 6, z], 2.4); await wait(1); sfx('whoosh'); W.S.mill = .3; await wait(.8); W.S.mill = 1.6; sfx('fan'); hop(N.M.g, 8); puff(x - 3, 7, z, ['#fff', '#d8fff4', '#ffd166'], 50, { v: 7 }); s.step = 4; music(); await wait(1.6); W.S.mill = 1;
    await say([['_', '島に「かぜの音」が もどってきた!'], ['M', 'メエエエ! まわった、まわった! 今夜は おまつり用の パンを たーんと やくわよ!']]);
    const b = W.bridges.AB; shot([b.p[0] + 9, 7, b.p[1] + 10], [(b.p[0] + b.q[0]) / 2, 1.5, (b.p[1] + b.q[1]) / 2], 2.6); await wait(.9); for (let i = 0; i <= 30; i++) { W.setBridge('AB', i / 30); if (i % 3 === 0) sfx('tap'); await wait(.045); }
    place('X', b.p[0] + b.dx, b.p[1] + b.dz, Math.atan2(-b.dx, -b.dz)); hop(N.X.g, 6); await wait(.9); await say([['X', '……!'], ['P', 'あっ、白い ふわふわ! まってー!']]); await Promise.race([walkTo('X', b.q[0] + b.dx * 5, b.q[1] + b.dz * 5, 10), wait(3.5)]); N.X.g.visible = false; N.X.to = null; setStep(4);
  }); }
  const DK = ['D', 'T', 'N'];
  function drumStage() { const [x, z] = W.W.drum; hero.p.set(x, W.land(x, z + 3), z + 3.4); hero.yaw = Math.PI; shot([x, W.land(x, z) + 5.2, z + 10.5], [x, W.land(x, z) + 1, z - 1], 3); DK.forEach((k, i) => { const m = W.bigDrums[i].position; N[k].x = m.x; N[k].z = m.z; N[k].y = m.y + 1.3; N[k].ty = 0; }); }
  const drumHit = i => { sfx('drum', i); W.bigDrums[i].userData.k = 1; hop(N[DK[i]].g, 4); $('d' + i).classList.add('lit'); setTimeout(() => $('d' + i).classList.remove('lit'), 230); const m = W.bigDrums[i].position; puff(m.x, m.y + 1.5, m.z, ['#ef5d5d', '#f7b538', '#4f8fe0'][i], 7); };
  // max: 何回せいこうしたら終わりか。Infinity なら まちがえるまで つづく
  async function rounds(hit, max) {
    let miss = 0, r = 0; const long = max === Infinity, q0 = []; while (r < max) {
      const add = q => { let n; do n = Math.floor(Math.random() * 3); while (q.length > 1 && q.at(-1) === n && q.at(-2) === n); q.push(n); }; const q = long ? q0 : []; if (long && !r) add(q); do add(q); while (!long && q.length < r + 2); if (TEST) window.__q = q;
      $('drum').classList.add('wait'); $('dt').textContent = long ? `よーく 見てね (${q.length}こ)` : `よーく 見てね (${r + 1}/4)`; await wait(.9); for (const n of q) { hit(n); await wait(miss > 1 ? .75 : long ? Math.max(.34, .56 - r * .02) : .55); }
      $('drum').classList.remove('wait'); $('dt').textContent = 'まねして たたこう!'; let ok = true; for (const n of q) { const g = await U.waitDrum(); hit(g); if (g !== n) { ok = false; break; } } $('drum').classList.add('wait'); await wait(.35);
      if (ok) { r++; sfx('ok'); $('dt').textContent = ['いいね!', 'そのちょうし!', 'すごい!', 'かんぺき!!'][Math.min(3, r - 1)]; hop(hero.g, 6); } else { miss++; sfx('no'); $('dt').textContent = long ? `おしまい! ${r}回 せいこう!` : 'おしい! もういちど やってみよう'; if (long) { await wait(1.6); return r; } } await wait(1);
    } return r;
  }
  async function drumChallenge(k) {
    if (await ask(k, `「たいこ チャレンジ」、やってみる? どこまで つづくかな! (さいこう ${s.best ?? 0}回)`, ['やる!', 'またこんど']) !== 0) return;
    await fade(true); drumStage(); await fade(false); show('drum', true); const n = await rounds(drumHit, Infinity); show('drum', false); const rec = n > (s.best ?? 0); if (rec) { s.best = n; sfx('fan'); puff(hero.p.x, hero.p.y + 2, hero.p.z, ['#ef5d5d', '#f7b538', '#4f8fe0', '#fff'], 40, { v: 6 }); } await talk([[k, rec ? `${n}回! しんきろくだよ! やったー!` : `${n}回! たのしかったね。また やろう!`]]); await fade(true); applyWorld(); hero.p.set(-65, W.land(-65, 5), 5); view.shot = null; await fade(false);
  }
  async function scene_drum() {
    await talk([['K', 'そろったわね! 音のない たいこを めざめさせるには、みんなで リズムを あわせるの。'], ['K', '先生たちが たたいた じゅんばんを、よーく 見て、まねしてね。'], ['O', 'ドン! トコ! パン! よろしくー!']]);
    const [x, z] = W.W.drum; drumStage(); await wait(1); show('drum', true);
    const hit = drumHit;
    await rounds(hit, 4); show('drum', false);
    sfx('fan'); s.step = 8; s.step = 7; for (let i = 0; i < 8; i++) { hit([0, 1, 0, 2, 0, 1, 2, 2][i]); await wait(.17); } const o = N.B, b = W.bridges.BC; shot([o.x - b.dx * 9 + b.dz * 4, o.y + 4.5, o.z - b.dz * 9 - b.dx * 4], [o.x, o.y + 2, o.z], 3); await wait(1); await say([['B', 'むにゃ…。あと 5ふん…。'], ['O', 'ドンドコドンドコ パンパンパーン!!!']]); view.shake = 1; for (const i of [0, 1, 2]) sfx('drum', i); o.g.userData.sleep = false; hop(o.g, 9); await wait(.9); await say([['B', 'はいっ! おきてます! さいしょから おきてました!'], ['_', '島に「たいこの音」が もどってきた!']]); await fade(true); setStep(8); hero.p.set(x + 3, W.land(x + 3, z + 5), z + 5); view.shot = null; await fade(false);
  }
  async function scene_light() { await play(async () => {
    const [x, z] = W.W.light, y = W.land(x, z) + 10.4; await say([['P', 'かがみ貝を 4まい、ここに つけて…っと。ひかれー!']]); shot([x + 8, y + 1, z + 15], [x, y - 1, z], 2.5); await wait(1.3); W.lamp.visible = true; sfx('fan'); puff(x, y, z, ['#fff6c4', '#ffd166'], 40, { v: 7 }); await wait(.8); s.step = 13; W.setTime('dusk'); W.beam.visible = true; shot([x + 12, y + 8, z - 14], [0, 2, 0], 1.5); await wait(2); sfx('whale'); spout(30); music(); await wait(2.6); await say([['W', 'モオオ〜〜〜ン…! みえたよ〜。ひかりが〜 みえたよ〜。'], ['_', '島に「なみの音」が もどってきた!']]); setStep(13); whTo = .55;
  }); }
  async function scene_whale() { if (s.step !== 13) return play(async () => { sfx('whale'); await say([['W', s.step >= 18 ? 'いい うた だったね〜。 せなかは〜 いつでも かすよ〜。' : 'せなかを〜 どうぞ〜。 くすぐったく ないからね〜。 …ふふっ。 ちょっとだけ くすぐったい。']]); });
    await play(async () => { const b = W.bridges.CD, d = b.dock; whTo = Math.max(whTo, .6); hero.yaw = Math.atan2(b.dx, b.dz); shot([b.p[0] - b.dx * 9 + b.dz * 8, 6, b.p[1] - b.dz * 9 - b.dx * 8], [d[0] - b.dx * 6, 2, d[2] - b.dz * 6], 2.4); sfx('whale'); spout(24); await wait(1); await talk([['W', 'ありがとう〜 ちいさな 音なおし屋さん〜。 おうちが わかったよ〜。'], ['P', 'よかった! ねえ、白い ふわふわの子を 見なかった?'], ['W', 'シンだね〜。 星のおかの てっぺんで〜 ゆうべ ひとりで ないていたよ〜。 音を たくさん だっこして〜。'], ['P', '…ないてたの? 音を たくさん もってるのに?'], ['W', 'あいに いくなら〜 せなかを わたって〜。 おおきな せなかが〜 じまんだよ〜。']]); W.setTime('night'); setStep(14); });
  }
  async function scene_mist() { await say([['_', '3つの 星あかりが かさなって、てっぺんの もやが すうっと はれていく…。']]); shot([84, 21, 20], [66, 12, 0], 2); await wait(1); for (let i = 0; i < 30; i++) { W.mist.material.opacity = .5 * (1 - i / 30); await wait(.05); } setStep(16); W.mist.material.opacity = .5; await wait(.5); await say([['P', '…いた。あの子が、シン。']]); }
  async function scene_shin() {
    await talk([['X', 'こ、こないで! …ぼくが そばにいると、みんなの 音が きえちゃうんだ。'], ['X', 'ぼくは シン。「しーん」っていう しずけさの子。だから いつも、おまつりは とおくから 見てるだけ。'], ['P', 'それで、音を あつめたの?'], ['X', '音を いっぱい もってたら、ぼくも なかまに いれてもらえると 思ったんだ。…でも だっこしても、音は ちっとも 鳴らなかった。']]);
    const a = await ask('P', '(シンに なんて 言おう?)', ['いっしょに コンサートに 出よう!', 'さびしかったんだね。']); await talk(a ? [['P', 'さびしかったんだね。…おしえてくれて、ありがとう。'], ['X', '……うん。ぐすん。'], ['P', 'ねえ シン。いっしょに コンサートに 出ようよ!']] : [['X', 'えっ? で、でも ぼくが いたら、うたが とまっちゃうよ?']]);
    N.H.g.visible = true; await talk([['P', 'おばあちゃんが 言ってたんだ。「よい うたには、おやすみが いる」って。やっと わかった!'], ['P', '音と 音の あいだに「しーん」が あるから、つぎの 音が ドキドキするんだ。それは、シンにしか できないんだよ。'], ['X', 'ぼくの…「しーん」が、うたの なか?'], ['X', '……でたい。ぼくも、みんなと うたいたい!'], ['P', 'きまり! じゃあ、みんなを よぼう!']]); hop(N.X.g, 8); sfx('fan'); puff(N.X.x, N.X.y + 1.4, N.X.z, ['#ff6f91', '#ffb02e', '#3fc1a5', '#5b9df0', '#fff'], 60, { v: 8, l: 1.4 }); await wait(1.2); setStep(17); await scene_concert();
  }
  const fw = () => { const a = Math.atan2(66 - view.pos.x, -view.pos.z) + (Math.random() - .5) * 1.1, d = 20 + Math.random() * 16, c = [['#ff6f91', '#ffd1dc'], ['#ffd166', '#fff3b0'], ['#7ee0c5', '#e0fff5'], ['#7ab8ff', '#e0efff'], ['#d29bff', '#f3e4ff']][Math.floor(Math.random() * 5)]; const X = 66 + Math.sin(a) * d, Y = 21 + Math.random() * 10, Z = Math.cos(a) * d; puff(X, Y, Z, c, 90, { v: 10, up: 1, g: 3.5, l: 1.8, s: .85, even: true }); puff(X, Y, Z, [c[1], '#fff'], 40, { v: 5, up: 1, g: 3, l: 1.5, s: .6, even: true }); sfx('boom'); };
  async function scene_concert() {
    await fade(true); W.setTime('night', true); W.setBridge('DA', 1); W.beam.visible = true; const sy = W.ground(66, 0, 20); hero.p.set(65, sy, 2.4); hero.yaw = 0; hero.air = false; const P = { H: [66, -1.6], R: [62.6, 0], M: [63.6, -2.4], K: [68.6, -2.2], D: [69.2, .2], T: [70.2, 1.6], N: [61.8, 1.7], B: [71.6, -4.6], G: [60.6, -3.6], S: [64.6, -3.6], X: [67.1, 2.4] }; for (const k in P) place(k, ...P[k], 0);
    A.layers({}, .3); shot([66, sy + 4.2, 14.5], [66, sy + 1.5, 0], 2, true); await wait(.4); await fade(false); title('さいごの 章', '星まつりの コンサート'); await wait(3.9);
    await talk([['H', 'まあ…! 橋が 星で できているよ。みんなで 走ってきたのさ。'], ['P', 'おばあちゃん、しょうかいするね。きょうの とくべつゲスト、シンだよ!'], ['X', 'あ、あの…音を とって、ごめんなさい!'], ['R', 'あやまる声が 小さーい! …だが、ゆるーす!! いっしょに やるぞ!'], ['H', 'さあ、ポロン。今夜の しきしゃは おまえだよ。「星のうた」、はじめておくれ。']]);
    A.restart(); A.setSong({ tempo: 84, tr: 0, lead: 'box', swing: false }); A.layers({ box: .8 }, .3); N.H.g.userData.dance = true; hero.g.userData.wave = 2; shot([62, sy + 3, 10], [66, sy + 1.5, -1], 1); await wait(4.5);
    await bigButton('かぜを よぶ!'); hero.g.userData.wave = 1.5; sfx('whoosh'); A.layers({ box: .8, flute: .7, pad: .8, wind: .2 }, .4); for (const k of 'RM') { N[k].g.userData.dance = true; hop(N[k].g, 6); } N.R.g.userData.flap = true; shot([58, sy + 3, 6], [64, sy + 1.6, -1.5], 1.2); for (let i = 0; i < 12; i++) { puff(56, sy + 2 + Math.random() * 3, -2 + Math.random() * 5, ['#fff', '#b8f5e2'], 5, { dir: [9, .4, 0], g: 0, l: 2, s: .2 }); await wait(.4); }
    await bigButton('たいこを よぶ!'); hero.g.userData.wave = 1.5; view.shake = .4; for (const i of [0, 1, 2]) sfx('drum', i); A.layers({ box: .8, flute: .7, pad: .8, drum: .75, bass: .6, wind: .1 }, .2); for (const k of 'DTNKB') { N[k].g.userData.dance = true; hop(N[k].g, 6); } shot([74.5, sy + 3, 7], [69, sy + 1.7, -1], 1.2); for (let i = 0; i < 10; i++) { puff(69, sy + 1.6, 1, ['#ef5d5d', '#f7b538', '#4f8fe0'], 8, { v: 5, up: 5 }); await wait(.5); }
    await bigButton('なみを よぶ!'); hero.g.userData.wave = 1.5; sfx('whale'); A.layers({ box: .8, flute: .7, pad: .8, drum: .75, bass: .7, harp: 1, sea: .25 }, .3); for (const k of 'GS') { N[k].g.userData.dance = true; hop(N[k].g, 6); } N.S.g.userData.flap = true; shot([80, sy + 9, 12], [56, sy - 1, -8], 1); for (let i = 0; i < 9; i++) { spout(20); puff(60 + i * 1.4, sy + .6, 4, ['#9fe3ff', '#fff'], 8, { v: 3, up: 6 }); await wait(.55); }
    shot([66.6, sy + 2, 8.6], [66.4, sy + 1.1, 2], 1.6); await talk([['X', 'ポロン…ぼくの ばん、いつ?'], ['P', 'いまだよ。いちばん だいじな ところ。']]); await bigButton('しーっ…');
    A.layers({}, .08); for (const k in N) { N[k].g.userData.dance = false; N[k].g.userData.flap = false; } hop(N.X.g, 5); shot([66, sy + 1.4, 13], [66, sy + 6, -2], .7); await wait(1); cred('………………'); for (let i = 0; i < 16; i++) { const a = Math.random() * 30 - 15; puff(66 + a, sy + 16 + Math.random() * 5, -16 - Math.random() * 10, ['#fff', '#fff3b0'], 5, { dir: [-7, -5, 0], g: 0, l: 1.5, s: .3 }); if (i % 3 === 0) sfx('star'); if (i === 8) cred('こんなに きれいな「しーん」は、はじめて。'); await wait(.35); } cred('');
    await wait(.6); await bigButton('せーの!'); A.restart(); A.setSong({ tempo: 96, tr: 0 }); A.layers({ box: .8, flute: .8, pad: .9, drum: .85, bass: .75, harp: 1, choir: 1 }, .05); view.shake = .5; for (const k in N) { N[k].g.userData.dance = true; hop(N[k].g, 8); } hero.g.userData.dance = true; N.R.g.userData.flap = N.S.g.userData.flap = true; view.shot = { p: view.pos.clone(), l: new T.Vector3(66, sy + 4.2, 0), k: 1.3, orbit: [66, sy, 0, 17, 3], a: 0, sp: .17 };
    W.spin.push(ring); const CR = ['その夜、島の 音は ひとつ のこらず 鳴りひびいた。', 'かぜが うたい、たいこが おどり、\nなみが 手を たたいた。', 'そして 音と 音の あいだには、\nやさしい「しーん」が あった。', 'しゅつえん\nポロン  ハルばあ  シン', 'コッケ隊長  メエさん  くるみ先生\nドン・トコ・パン', 'ごろり  ガンさん\nシロップ  モモーン', 'おはなし・音楽・え・プログラム\nぜんぶ 手づくり', 'そして、音を とりもどしてくれた\nあなた']; fw();
    for (const c of CR) { cred(c); for (let i = 0; i < 6; i++) { await wait(.77); fw(); if (i === 4) cred(''); } } cred(''); view.shot = { p: new T.Vector3(66, sy + 3, 9.5), l: new T.Vector3(66, sy + 1.6, 0), k: 1.2 }; await wait(1.6);
    await talk([['H', 'ポロン、シン。いままでで いちばんの「星のうた」だったよ。ありがとう。'], ['P', 'おばあちゃん、来年は?'], ['H', 'ふふ。来年からは…おまえたち ふたりの ばんさ。わたしは とくとう席で きくとしよう。'], ['X', '…ポロン。らいねんも、ぼくの「しーん」、あるかな。'], ['P', 'あたりまえだよ! ともだちだもん!']]);
    for (let i = 0; i < 5; i++) { fw(); await wait(.3); } cred('ポロンと きえた音の島\nおしまい'); await wait(3); await bigButton('島を さんぽする'); cred(''); await fade(true); W.spin.splice(W.spin.indexOf(ring), 1); for (const k in N) { N[k].g.userData.dance = N[k].g.userData.flap = false; } hero.g.userData.dance = false; s.done = true; hero.p.set(-3, W.land(-3, 71), 71); hero.yaw = 2.2; setStep(18); view.shot = null; await fade(false); await say([['_', 'クリア おめでとう! これからは 島を じゆうに 歩けるよ。'], ['_', '村の「日時計」を まわすと、空の色が かわる。かくれた すずも さがしてみてね!']]);
  }
  const ring = () => { W.bell.rotation.x = Math.sin(time * 4.8) * .22; };
  // ---- ふだんの おしゃべり ----
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const IDLE = {
    H: () => s.step === 18 ? [['H', 'シンはね、毎日 お茶を のみに くるんだよ。しずかで おちつくねえ。']] : [['H', pick(['むりは しないでね。こまったら、上に出ている やじるしを 見るんだよ。', 'ゆうべから だれかが ないているような 気がしてねえ…。', 'どこかに「わすれものの すず」が かくれているらしいよ。ぜんぶで 12こ だとか。'])]],
    R: () => s.step < 2 ? [['R', '……! ……!! (口を パクパクしている。「音のつぶを たのむ」と 言っているようだ)']] : [['R', pick(['見はりは まかせろ! コケッ!', 'わしの 声か? あれでも ひかえめだ!', '朝いちばんの しごとは、みんなの 耳を おこすことだ!'])]],
    M: () => s.step < 3 ? [['M', 'メエ…。風車が とまって、パンが やけないのよ…。']] : s.step === 3 ? [['M', '赤から 青、青から 黄色、黄色から 風車よ。はねの ついている ほうへ 風が ふくわ。']] : [['M', pick(['おまつりパンは、もちろん ひつじの かたち。', 'いい 風ねえ。毛が ふくらんじゃう。'])]],
    K: () => s.step === 6 ? [['K', '丸太の うしろ、岩の うしろ、しげみの かげ。3人とも かくれるのが とっても へたよ。']] : [['K', pick(['たいこは 心ぞうの 音に にているの。だから みんな すきなのね。', '木のみは 一日 100こまで。…きょうは もう 98こ。'])]],
    D: () => [['D', 'ドンドン! おなかから たたくんだよ!']], T: () => [['T', 'トコトコ! とくいわざは 石の まね!']], N: () => [['N', 'パン! …食べる ほうじゃ ないよ!']],
    B: () => s.step < 8 ? [['B', 'すぴー……むにゃ……はちみつは…のみもの……。'], ['P', 'ぜんぜん おきない…。']] : [['B', pick(['おきてるよ。目を とじてるだけ。', 'おなか、ポヨンポヨン していく?'])]],
    G: () => s.step === 11 ? [['G', '岩の上は ジャンプ、すなは ほる、ヤシの木は ゆらす! シロップは…ほめる!']] : [['G', pick(['この ポット、ふたも あくのだぞ。…見せないが!', 'つぎの おうちは コーヒーカップも いいな。'])]],
    S: () => [['S', pick(['このスカーフ? ひろったんじゃなくて、えらばれたのよ。', 'きょうも わたし、かわいいわ。'])]],
    X: () => [['X', pick(['…しーん。えへへ、いまの じょうずだった?', 'きのう、くまさんの おなかで ポヨンポヨン したよ。', 'しずかな 夜は、星の 音が きこえるんだよ。', 'ともだちって、だまってても たのしいんだね。'])]]
  };
  // 島に ついたとき
  function arrive() {
    if (busy || onDeck()) return; const i = isl(hero.p.x, hero.p.z), inn = Math.hypot(hero.p.x - W.ISL[i].x, hero.p.z - W.ISL[i].z) < 34; if (!inn) return;
    if (s.step === 4 && i === 1) play(async () => { setStep(5); title('第2章', 'ねぼすけの森'); await wait(3.6); await say([['P', 'わあ、大きな 木! …でも、やっぱり しずかだなあ。']]); });
    if (s.step === 9 && i === 2) play(async () => { setStep(10); title('第3章', 'なみだの くじら'); await wait(3.6); await say([['P', '空が まっかだ! …あれ? 海なのに、なみの 音が しない。']]); });
    if (s.step === 14 && i === 3) play(async () => { setStep(15); title('さいごの 章', '星のおか'); await wait(3.6); await say([['P', 'しずかな おか…。てっぺんに もやが かかってる。'], ['P', '光る 石が 3つ あるみたい。しらべてみよう。']]); });
  }

  // ---- はじめる ----
  function start(d) { A.unlock(); run++; s = d ?? fresh(); mode = 'play'; busy = false; paused = false; waits.length = 0; view.shot = null; whTo = s.step >= 14 ? 1 : 0; hero.p.set(s.pos[0], 0, s.pos[1]); hero.p.y = W.ground(s.pos[0], s.pos[1], 30); if (hero.p.y < -.4) { hero.p.set(1, W.land(1, 74), 74); } hero.vy = 0; hero.air = false; hero.yaw = Math.PI; view.yaw = Math.PI; view.pitch = .36; hero.g.userData.dance = false; show('title', false); show('hud', true); applyWorld(); W.setTime(W.timeName, true); save();
    if (!d) play(async () => { shot([-16, 12, 100], [3, 3, 60], 1.2, true); view.shot.p.set(-6, 5.5, 85); view.shot.l.set(1, 3, 72); title('第1章', '風の とまった村'); await wait(3.4); shot([3.4, 4, 80], [1, 3.2, 74], 3); hero.yaw = .4; await wait(.8); hop(hero.g, 5); await say([['P', 'ふわあ、よく ねた! きょうは まちにまった 星まつり!'], ['P', '…あれ? なんだか へん。耳が おやすみしてる みたいに しずかだ。']]); hero.yaw = Math.PI - .3; });
  }
  function toTitle() { save(); run++; mode = 'title'; busy = false; paused = false; for (const i of ['hud', 'talk', 'drum', 'show', 'menu']) show(i, false); cred(''); $('fade').classList.remove('on'); show('title', true); const d = load(), nav = $('tn'); nav.innerHTML = ''; const add = (t, c, f) => { const b = document.createElement('button'); b.className = c; b.textContent = t; tap(b, f); nav.append(b); };
    if (d) { add('つづきから', 'big', () => start(load())); add('はじめから', 'big sub', () => show('conf', true)); } else add('はじめる', 'big', () => start(null));
    s = d ?? fresh(); applyWorld(); W.setTime(d ? W.timeName : 'morning', true); hero.p.set(1, W.land(1, 74), 74); hero.yaw = .2; hero.g.userData.wave = 9e9; view.shot = { p: new T.Vector3(6, 6, 84), l: new T.Vector3(1, 3.6, 72), k: 2, orbit: [1, 2.4, 72, 10.5, 2.1], a: .35, sp: 0 }; view.pos.set(5, 5, 84); view.look.copy(view.shot.l); A.layers({ box: .6, pad: .5 }, 1); }
  tap($('y'), () => { show('conf', false); try { localStorage.removeItem(KEY); } catch { } start(null); }); tap($('n'), () => show('conf', false));
  tap($('menuB'), () => { if (busy) return; paused = true; U.resetInput(); show('menu', true); }); tap($('m1'), () => { paused = false; show('menu', false); }); tap($('m3'), toTitle);
  let mute = false; try { mute = localStorage.getItem('poron-mute') === '1'; } catch { } const mt = () => { A.setMute(mute); $('m2').textContent = 'おと: ' + (mute ? 'オフ' : 'オン'); try { localStorage.setItem('poron-mute', mute ? '1' : '0'); } catch { } }; tap($('m2'), () => { mute = !mute; mt(); }); mt();
  document.addEventListener('visibilitychange', () => { A.suspend(document.hidden); if (document.hidden) { save(); U.resetInput(); } }); addEventListener('pagehide', save);

  // ---- 毎フレーム ----
  let sv = 0, wt = 0;
  function update(dt) {
    if (paused || rotated) return; time += dt; U.readInput(); U.tickTalk(dt); for (let i = waits.length - 1; i >= 0; i--) if (waits[i].t <= time) waits.splice(i, 1)[0].r();
    if (mode === 'play' && !busy) hero.g.userData.wave = Math.min(hero.g.userData.wave, 0);
    moveHero(dt); moveNpcs(dt); moveWhale(dt); W.updateWorld(dt, hero.p.x, hero.p.z, cam);
    for (const it of items) { const v = it.cond() && !(it.id[0] === 'b' ? s.bells.includes(it.id) : has(it.id)); it.m.visible = v; if (!v) continue; it.m.rotation.y += dt * 2; const g = it.id[0] === 'g' ? Math.abs(Math.sin(time * 3 + it.x)) * .7 : Math.sin(time * 2 + it.x) * .1; it.m.position.y = it.y + .85 + g; if (mode === 'play' && !busy && Math.hypot(it.x - hero.p.x, it.z - hero.p.z) < 1.45 && Math.abs(it.y - hero.p.y) < 1.5) pickItem(it); }
    if (mode === 'play' && !busy) { arrive(); findNear(); input.act -= dt; if (input.act > 0 && near) { input.act = 0; const q = near; if (q.npc) talkTo(q.k); else { hero.yaw = Math.atan2(q.x - hero.p.x, q.z - hero.p.z); q.fn(); } } }
    wt -= dt; if (wt < 0) { wt = .09; if (s.step === 3 && has('sheep') || s.step >= 4) W.fans.forEach((f, i) => { if (f.blow && Math.hypot(f.g.position.x - hero.p.x, f.g.position.z - hero.p.z) < 45) { const v = DV[f.dir]; puff(f.g.position.x + v[0], f.g.position.y + 2.3, f.g.position.z + v[1], '#ffffff', 1, { dir: [v[0] * 10, 0, v[1] * 10], g: 0, l: 1.15, s: .2 }); } }); }
    if (s.step >= 2 && Math.random() < dt * 12 && Math.hypot(hero.p.x + 3, hero.p.z - 60) < 50) puff(-3, W.land(-3, 60) + 2.5, 60, ['#dff8ff', '#aee9ff'], 2, { v: 1.3, up: 3.4, g: 9, l: .8, s: .17 }); particles(dt); camera(dt); guide(dt); sv += dt; if (sv > 5) { sv = 0; if (!busy && !hero.air) save(); }
  }
  let last = 0, acc = 0, fr = 0, bad = 0;
  function frame(t) { requestAnimationFrame(frame); if (window.__hold) return; const raw = Math.min(.25, (t - last) / 1000 || .016); last = t; let d = Math.min(raw, .1); while (d > 0) { const q = Math.min(d, .034); update(q); d -= q; } R.render(scene, cam);
    acc += raw; if (++fr === 90) { const a = acc / fr; acc = fr = 0; if (a > .0235) { if (++bad >= 2) { bad = 0; if (ratio > 1) { ratio = Math.max(1, ratio - .25); resize(); } else if (W.sun.shadow.mapSize.x > 1024 || a > .034) { if (a > .034 && W.sun.castShadow) W.sun.castShadow = false; } } } else bad = 0; } }
  if (TEST) window.__t = { get s() { return s; }, hero, N, W, view, target, wayTo, update, items, BELLS, start, get busy() { return busy; }, get mode() { return mode; }, get near() { return near; }, render: () => R.render(scene, cam), info: R.info, audio: A.debugAudio, U, blocked, push, setRatio: r => { ratio = r; resize(); } };
  toTitle(); requestAnimationFrame(frame);
}
