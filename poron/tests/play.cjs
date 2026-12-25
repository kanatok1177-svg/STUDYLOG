// はじまりからエンディングまで、本物のタッチ入力で遊ぶ自動テスト
// 使い方: node tests/play.cjs 幅 高さ [写真を残すフォルダ]
const { chromium } = require('playwright'); const path = require('path');
const VW = +process.argv[2] || 1180, VH = +process.argv[3] || 820, OUT = process.argv[4], FROM = +process.argv[5] || 0, TO = +process.argv[6] || 18; // FROM/TO: 途中の章だけ しらべるとき
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: VW, height: VH }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); const p = await c.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall/.test(m.text()))) errs.push(m.text()); }); p.on('pageerror', e => errs.push(e.stack));
  const cdp = await c.newCDPSession(p); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  const tapAt = async (x, y) => { await touch('touchStart', [[x, y, 1]]); await touch('touchEnd', []); };
  const tapEl = async sel => { const r = await p.locator(sel).boundingBox(); await tapAt(r.x + r.width / 2, r.y + r.height / 2); };
  await p.goto('file://' + path.resolve(__dirname, '../index.html') + '#test'); await p.waitForFunction(() => window.__t); await p.waitForTimeout(400);
  await p.evaluate(() => { window.__hold = 1; }); let sim = 0;
  const step = async (n = 6) => { sim += n * .025; return p.evaluate(async n => { const t = __t; for (let i = 0; i < n; i++) { t.update(.025); await null; await null; await null; await null; } const q = i => !document.getElementById(i).classList.contains('hide'); const g = t.target(), w = t.wayTo(g), h = t.hero; return { step: t.s.step, got: t.s.got, busy: t.busy, talk: q('talk'), ch: [...document.querySelectorAll('#ch button')].map(b => b.textContent), show: q('show'), drum: q('drum') && !document.getElementById('drum').classList.contains('wait'), x: h.p.x, y: h.p.y, z: h.p.z, yaw: t.view.yaw, w, g, near: t.near && (t.near.k || t.near.label), nd: t.near && [t.near.x, t.near.z], land: t.W.ground(h.p.x, h.p.z, h.p.y), fans: t.s.fans, bells: t.s.bells.length, line: document.getElementById('tx').textContent, mode: t.mode }; }, n); };
  let shots = 0; const snap = async n => { if (!OUT) return; await p.evaluate(() => __t.render()); await p.screenshot({ path: `${OUT}/${String(++shots).padStart(2, '0')}-${n}.jpg`, type: 'jpeg', quality: 86 }); };
  if (FROM) await p.evaluate(n => { const g = ['g0','g1','g2','g3','g4']; if (n > 3) g.push('sheep'); if (n > 6) g.push('m0','m1','m2'); if (n > 11) g.push('h0','h1','h2','h3'); if (n > 15) g.push('s0','s1','s2'); const P = { 7: [-62, 6], 9: [-60, -10], 14: [18, -48], 16: [66, 14] }; localStorage.setItem('poron-save-1', JSON.stringify({ step: n, got: g, bells: [], fans: [2, 3, 2], pos: P[n], hat: false })); }, FROM).then(() => p.reload()).then(() => p.waitForFunction(() => window.__t)).then(() => p.evaluate(() => { window.__hold = 1; }));
  await snap('title'); await tapEl('#tn button:first-child'); let o = await step(), down = false, last = -1, stuck = 0, px = 0, pz = 0, wrong = 0, lines = 0, chars = 0, tm = {}, rock = 0, t0 = Date.now(), maxStuck = 0; const seen = new Set();
  const box = await p.evaluate(() => { const r = document.getElementById('stick').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  const stick = async (dx, dz, yaw) => { const a = Math.atan2(dx, dz) - yaw, X = box[0] - Math.sin(a) * 60, Y = box[1] - Math.cos(a) * 60; if (!down) { await touch('touchStart', [[box[0], box[1], 5]]); down = true; } await touch('touchMove', [[X, Y, 5]]); };
  const lift = async () => { if (down) { await touch('touchEnd', []); down = false; } };
  const act = async () => { await lift(); await tapEl('#aB'); };
  for (let it = 0; it < 40000; it++) {
    if (Date.now() - t0 > 560000) { console.log('TIMEOUT', JSON.stringify(o)); break; }
    if (o.step !== last) { console.log(`step ${o.step} 時間${(sim / 60).toFixed(1)}分 pos ${o.x.toFixed(0)},${o.z.toFixed(0)}`); last = o.step; tm[last] = sim; stuck = 0; }
    if (o.y < -.8 || o.y < o.land - .7) console.log('!! FELL', o.x, o.y, o.z, o.land);
    if (o.talk) {
      await lift(); if (o.ch.length) { const good = ['かぜの音', 'たいこの音', 'なみの音']; let k = 0; if (o.ch[0] === 'かぜの音') { k = /風車/.test(o.line) ? 0 : /ドン/.test(o.line) ? 1 : /ザザ|海/.test(o.line) ? 2 : -1; if (k >= 0 && !wrong) { wrong = 1; k = (k + 1) % 3; } } else if (/フライド/.test(o.ch[1] || '') && wrong < 2) { wrong = 2; k = 1; } if (k >= 0) { if (!seen.has('c' + o.step)) { seen.add('c' + o.step); await snap('choice' + o.step); } await tapEl(`#ch button:nth-child(${k + 1})`); await p.waitForTimeout(20); } }
      else { if (o.line && !seen.has(o.step + 't') && o.line.length > 12) { seen.add(o.step + 't'); await snap('talk' + o.step); } const n = o.line.length; await tapAt(VW / 2, VH / 2); await p.waitForTimeout(95); lines++; chars += n; sim += .6; }
      o = await step(10); continue;
    }
    if (o.show) { await lift(); const t = await p.locator('#sb').textContent(); await snap('show'); if (/さんぽ/.test(t)) console.log('エンディング到達'); await tapEl('#sb'); o = await step(10); if (/せーの/.test(t)) { for (const k of [120, 200, 300]) { o = await step(k); await snap('ending'); } } continue; }
    if (o.drum) { if (!seen.has('dr')) { seen.add('dr'); await snap('drum'); if (!seen.has('dw')) { const q = await p.evaluate(() => window.__q[0]); await tapEl('#d' + (q + 1) % 3); o = await step(80); continue; } } const q = await p.evaluate(() => window.__q); for (const n of q) { await tapEl('#d' + n); await step(6); } o = await step(60); continue; }
    if (o.busy) { await lift(); o = await step(10); if (o.busy && ++stuck > 400) { console.log('!! BUSY STUCK', JSON.stringify(o)); break; } continue; }
    if (o.step >= TO && TO < 18) { last = o.step; break; }
    if (o.step === 18) { await lift(); await step(60); await snap('free'); break; }
    if (!o.w) { o = await step(); continue; }
    if (it % 500 === 250) await snap('walk' + o.step);
    // 目的地で行動
    const dg = Math.hypot(o.g[0] - o.x, o.g[1] - o.z);
    if (o.near && o.nd && Math.hypot(o.nd[0] - o.g[0], o.nd[1] - o.g[1]) < 1.2) { await act(); o = await step(8); if (o.step === 3 || o.busy) stuck = 0; continue; }
    let w = o.w; if (o.step === 11 && !o.got.includes('h0') && Math.hypot(21 - o.x, -72 - o.z) < 9 && Math.hypot(o.g[0] - 21, o.g[1] + 72) < 1) { // 岩ジャンプ
      const R = [[14, -67.5], [17.2, -69.5], [19, -70.6], [21, -72]]; rock = o.y > 3.2 + 0 && 0 || rock; const lvl = o.land - 1.4; const at = i => Math.hypot(R[i][0] - o.x, R[i][1] - o.z); if (o.y < 2.1) rock = at(0) < 1.2 ? 1 : (rock === 1 && at(1) < 3.8 ? 1 : 0); else if (o.y < 2.95) rock = 2; else rock = 3; w = R[rock]; await stick(w[0] - o.x, w[1] - o.z, o.yaw); if (rock && at(rock) < (rock === 1 ? 2.9 : 2.5)) { const r = await p.locator('#jB').boundingBox(); await touch('touchStart', [[box[0], box[1], 5], [r.x + 40, r.y + 40, 9]]).catch(() => 0); await stick(w[0] - o.x, w[1] - o.z, o.yaw); o = await step(4); await lift(); if (o.y > 3.4 && !seen.has('rock')) { seen.add('rock'); await snap('rock'); } continue; } o = await step(3); if (++stuck > 900) { console.log('!! ROCK STUCK', JSON.stringify(o)); break; } continue; }
    let dx = w[0] - o.x, dz = w[1] - o.z; if (stuck > 5) { const a = Math.atan2(dx, dz) + ((stuck >> 4) % 2 ? 1.3 : -1.3); dx = Math.sin(a); dz = Math.cos(a); }
    await stick(dx, dz, o.yaw); px = o.x; pz = o.z; o = await step(6); const mv = Math.hypot(o.x - px, o.z - pz); if (mv < .35) { stuck++; maxStuck = Math.max(stuck, maxStuck); } else if (stuck > 5) stuck += (stuck % 16 > 13 ? -stuck : 1); else stuck = 0; if (stuck > 300) { console.log('!! WALK STUCK', JSON.stringify(o)); await snap('stuck'); break; }
  }
  // 画面からはみ出したボタンがないか
  const off = await p.evaluate(() => [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => [b.id || b.textContent, b.getBoundingClientRect()]).filter(([, r]) => r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight || r.width < 64 || r.height < 64).map(a => a[0]));
  console.log(JSON.stringify({ 画面: [VW, VH], 最終: last, 会話の行: lines, 遊び時間_分: +(sim / 60).toFixed(1), はみ出し: off, 最大ひっかかり: maxStuck, 音: await p.evaluate(() => __t.audio().state), エラー: errs }));
  // すず12こに たどり着けるか: 陸つづきの場所を ぬりつぶして しらべる
  if (last === 18) console.log('すず', JSON.stringify(await p.evaluate(() => { const { W, items, hero } = __t, ST = .5, key = (a, b) => a + ',' + b, seen = new Set(), q = [[0, 72 / ST]]; const okAt = (x, z) => { for (const c of W.col) if (c.on && !c.stand && Math.hypot(x - c.x, z - c.z) < c.r + .38) return false; return W.ground(x, z, 99) > -.5; }; while (q.length) { const [a, b] = q.pop(), k = key(a, b); if (seen.has(k)) continue; seen.add(k); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!seen.has(key(a + u, b + v)) && okAt((a + u) * ST, (b + v) * ST)) q.push([a + u, b + v]); } return items.map(i => { for (const k of seen) { const [a, b] = k.split(',').map(Number); if (Math.hypot(a * ST - i.x, b * ST - i.z) < 1.2) return i.id + ':ok'; } return i.id + ':NG'; }).join(' '); })));
  await b.close();
})();
