// ===== 画面 =====
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const scr = $('#scr'), ov = $('#ov'), sleep = ms => new Promise(r => setTimeout(r, ms));
const SKY = [['#4fa3d8', '#e3c06a'], ['#5a86c8', '#f0b27a'], ['#2c3f82', '#d58aa8'], ['#2f7f8a', '#e0c078'], ['#5a6e4a', '#e6b45a'], ['#2f5f9c', '#f0c23c'], ['#1f5fa0', '#f59a78'], ['#8a3f3a', '#f0c49a'], ['#4a5570', '#d8a088'], ['#1f86c0', '#ffc9a0']];
const ICON = ['kofunhill', 'daibutsu', 'hoodo', 'nio', 'kinkaku', 'castle', 'fuji', 'silkmill', 'loco', 'redtower'];
const stars = n => '<i class="st">' + [1, 2, 3].map(i => i <= n ? '★' : '☆').join('') + '</i>';
let thumbs = null, onKey = null;
function makeThumbs() {
  if (thumbs) return; thumbs = []; const sc = new T3.Scene(), cam = new T3.PerspectiveCamera(30, 1, .1, 300), l = new T3.DirectionalLight('#fff2dc', 2.6); l.position.set(4, 8, 7); sc.add(l, new T3.HemisphereLight('#eef6ff', '#b89a78', 1.7));
  const pr = renderer.getPixelRatio(), sh = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.setPixelRatio(1); renderer.setSize(320, 320, false); const cv = document.createElement('canvas'); cv.width = cv.height = 320; const x = cv.getContext('2d');
  for (const n of ICON) { const m = new T3.Mesh(geo('p', n), MAT); sc.add(m); const b = m.geometry.boundingSphere, r = b.radius; cam.position.set(b.center.x + r * 1.4, b.center.y + r * .95, b.center.z + r * 3.1); cam.lookAt(b.center); renderer.setClearColor(0, 0); renderer.render(sc, cam); x.clearRect(0, 0, 320, 320); x.drawImage(canvas, 0, 0); thumbs.push(cv.toDataURL('image/png')); sc.remove(m); }
  renderer.shadowMap.enabled = sh; renderer.setPixelRatio(pr); resize();
}
const ACT = {};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; audioOn(); se('tap'); const f = ACT[b.dataset.a]; f && f(b.dataset.v, b); });
document.addEventListener('keydown', e => { if (onKey && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) && /Enter|Space|KeyJ/.test(e.code) && !e.repeat) { e.preventDefault(); onKey(); } });
const tasks = { q: () => { }, r: () => { } };

const UI = {
  show(html, cls = '') { scr.className = 'scr on ' + cls; scr.innerHTML = html; scr.scrollTop = 0; }, hide() { scr.className = 'scr'; scr.innerHTML = ''; },
  over(html, cls = '') { $('#toast').classList.remove('on'); ov.className = 'on ' + cls; ov.innerHTML = html; }, clear() { ov.className = ''; ov.innerHTML = ''; onKey = null; },
  hud(on) { document.body.classList.toggle('playing', on); }, hearts() { $('#hearts').innerHTML = [1, 2, 3].map(i => `<b class="${i <= G.hearts ? '' : 'off'}"></b>`).join(''); $('#hearts').setAttribute('aria-label', 'ハート ' + Math.max(0, G.hearts)); },
  toast(t) { const d = $('#toast'); d.textContent = t; d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); }, flash(t) { const d = $('#flash'); d.textContent = t; d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); },
  gateQ(t, o) { const d = $('#gateq'); d.innerHTML = esc(t) + (o ? `<div>${o.map((x, i) => `<span><small>${['左', '中', '右'][i]}</small>${esc(x)}</span>`).join('')}</div>` : ''); d.hidden = !t; }, ring(r) { const d = $('#ring'); d.hidden = r === null; if (r !== null) $('#ring i').style.transform = `scale(${r / .3})`; },
  tap(ms = 0) { return new Promise(r => { const t0 = performance.now(), f = () => { if (performance.now() - t0 < ms) return; onKey = null; ov.onclick = null; r(); }; ov.onclick = f; onKey = f; }); },
  async card(html, cls, ms = 250) { UI.over(html, cls); await UI.tap(ms); se('tap'); UI.clear(); },
  // 会話
  async say(lines, hi = [], stage = false) {
    const re = hi.length ? new RegExp('(' + [...hi].sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'g') : null; let skip = false, cur = null;
    if (stage) { const p = P.pos; P.v.set(0, 0, 0); G.fixed = { p: new V3(p.x + .75, p.y + 2 + (G.M && G.M.deck || 0), p.z + (camera.aspect < 1 ? 7.4 : 5.6)), l: new V3(p.x + .75, p.y + (camera.aspect < 1 ? .5 : .75) + (G.M && G.M.deck || 0), p.z) }; P.ry = .45; }
    for (const L of lines) {
      if (skip) break; if (stage) { if (G.sayer && cur !== L.c) { scene.remove(G.sayer); G.sayer = null; } const p = P.pos, dk = G.M && G.M.deck || 0; if (L.c === 'toki') { bird.position.set(p.x + 1.35, p.y + 1.55 + dk, p.z + .9); bird.rotation.y = -.35; bird.scale.setScalar(1.25); bird.fold = 1; } else { bird.scale.setScalar(.9); bird.fold = 1; bird.position.set(p.x - 1.15, p.y + 1.95 + dk, p.z - .1); bird.rotation.y = .5; if (cur !== L.c) { G.sayer = human(L.c); G.sayer.position.set(p.x + 1.55, p.y + dk, p.z + .15); G.sayer.rotation.y = -.4; G.sayer.talk = 1; scene.add(G.sayer); } } cur = L.c; }
      const rich = re ? esc(L.t).replace(re, '<em>$1</em>') : esc(L.t); UI.over(`<div class="dlg"><div class="who">${esc(L.n)}</div><p id="say"></p><span class="nx" aria-hidden="true"></span>${lines.length > 1 ? '<button class="skip" id="skip">とばす</button>' : ''}</div>`, 'talk'); const el = $('#say'); let i = 0, full = false; const T = L.t, fin = () => { full = true; el.innerHTML = rich; ov.classList.add('full'); }; const iv = setInterval(() => { i += 2; if (i >= T.length) { clearInterval(iv); fin(); } else el.textContent = T.slice(0, i); }, 28);
      const sk = $('#skip'); await new Promise(r => { if (sk) sk.onclick = e => { e.stopPropagation(); skip = true; r(); }; const f = () => { audioOn(); if (!full) { clearInterval(iv); fin(); } else { se('tap'); r(); } }; ov.onclick = f; onKey = f; }); clearInterval(iv); ov.onclick = null; onKey = null;
    }
    UI.clear(); if (stage) { if (G.sayer) { scene.remove(G.sayer); G.sayer = null; } bird.scale.setScalar(.75); bird.fold = 0; G.fixed = null; }
  },
  terms(list) { return UI.card(`<div class="panel"><h2>用語カードを手に入れた！</h2><div class="cards">${list.map(t => `<article><small>${TCAT[t.cat]}</small><h3><ruby>${esc(t.w)}<rt>${esc(t.y)}</rt></ruby></h3><p>${esc(t.d)}</p></article>`).join('')}</div><button class="go">つぎへ</button></div>`, 'mid', 500); },
  // 問題
  ask(q, o = {}) {
    return new Promise(res => {
      const doc = q.doc ? `<figure class="doc"><figcaption>${esc(q.doc[0])}</figcaption><p>${esc(q.doc[1])}</p></figure>` : q.lead ? `<blockquote>${esc(q.lead)}</blockquote>` : ''; let body = '', ord = [];
      const opts = q.opts ? shuffle(q.opts) : null, its = q.type === 'order' ? shuffle(q.items) : null;
      if (opts) body = `<div class="opts">${opts.map((t, i) => `<button class="opt" data-i="${i}"><b>${'アイウエ'[i]}</b><span>${esc(t)}</span></button>`).join('')}</div>`;
      if (its) body = `<div class="opts ord">${its.map((e, i) => `<button class="opt" data-i="${i}"><b></b><span>${esc(e.t)}</span></button>`).join('')}</div><div class="row"><button class="sub" id="redo">やり直す</button><button class="go" id="send" disabled>決定</button></div>`;
      if (q.type === 'input') body = `<form id="f"><input id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="答えを入力" aria-label="答え"><div class="row"><button type="button" class="sub" id="dunno">わからない</button><button class="go">答える</button></div></form>`;
      if (q.type === 'write') body = `<form id="f"><textarea id="answer" rows="3" placeholder="ここに書く（紙に書いてもOK）" aria-label="答え"></textarea><div class="row"><button class="go">模範解答を見る</button></div></form>`;
      UI.over(`<div class="panel quiz ${q.type}"><header><span class="kind">${KINDS[q.type]}</span><span class="cnt">${esc(o.cnt || (o.boss ? 'ワスレに反撃！' : 'かくにん問題'))}</span></header><div class="qa"><div class="qq">${doc}<h2>${esc(q.q)}</h2></div><div class="aa">${body}</div></div></div>`, 'mid');
      const pan = $('.quiz'), end = (ok, extra = '') => { record(q, ok); se(ok ? 'ok' : 'ng'); pan.querySelectorAll('.opt,input,textarea').forEach(b => b.disabled = true); const f = document.createElement('div'); f.className = 'res ' + (ok ? 'ok' : 'ng'); f.innerHTML = `<strong>${ok ? '正解！' : 'ざんねん…'}</strong><div>${ok && q.type === 'choice' ? '' : `<p>答え：${esc(q.ans)}</p>`}${extra}${q.tip ? `<p class="tip">${esc(q.tip)}</p>` : ''}</div><button class="go">つぎへ</button>`; pan.append(f); f.scrollIntoView({ block: 'end' }); const go = () => { onKey = null; UI.clear(); res(ok); }; f.querySelector('.go').onclick = () => { se('tap'); go(); }; setTimeout(() => onKey = go, 250); };
      if (opts) pan.querySelectorAll('.opt').forEach(b => b.onclick = () => { const t = opts[+b.dataset.i], ok = t === q.ans; pan.querySelectorAll('.opt').forEach((x, i) => { if (opts[i] === q.ans) x.classList.add('ok'); }); if (!ok) b.classList.add('ng'); end(ok); });
      if (its) { const dr = () => { pan.querySelectorAll('.opt').forEach((b, i) => { const k = ord.indexOf(i); b.classList.toggle('sel', k >= 0); b.querySelector('b').textContent = k >= 0 ? k + 1 : ''; }); $('#send').disabled = ord.length < its.length; }; pan.querySelectorAll('.opt').forEach((b, i) => b.onclick = () => { se('tap'); const k = ord.indexOf(i); k >= 0 ? ord.splice(k, 1) : ord.push(i); dr(); }); $('#redo').onclick = () => { ord = []; dr(); }; $('#send').onclick = () => { $('.quiz .row').remove(); end(ord.every((x, i) => its[x] === q.items[i])); }; }
      const f = $('#f'); if (q.type === 'input') { if (matchMedia('(pointer:fine)').matches) $('#answer').focus(); const sub = v => { $('#f .row').remove(); end(!!norm(v) && q.alt.some(a => norm(a) === norm(v))); }; f.onsubmit = e => { e.preventDefault(); const v = $('#answer').value; if (!norm(v)) return; $('#answer').blur(); sub(v); }; $('#dunno').onclick = () => sub(''); }
      if (q.type === 'write') f.onsubmit = e => { e.preventDefault(); const v = $('#answer').value; $('#answer').blur(); $('#f .row').innerHTML = ''; const d = document.createElement('div'); d.className = 'model'; d.innerHTML = `<h3>模範解答</h3><p>${esc(q.ans)}</p><p class="keys">入れたい言葉：${q.keys.map(k => `<span class="${norm(v).includes(norm(k)) ? 'has' : ''}">${esc(k)}</span>`).join('')}</p><p>自分の答えと比べて、採点しよう。</p><div class="row"><button class="sub" id="wx">書けなかった</button><button class="go" id="wo">だいたい書けた</button></div>`; pan.append(d); d.scrollIntoView({ block: 'end' }); $('#wx').onclick = () => { d.querySelector('.row').remove(); end(false); }; $('#wo').onclick = () => { d.querySelector('.row').remove(); end(true); }; };
    });
  },
  pause() { if (!G.play || G.paused) return; G.paused = true; stick.end(); UI.over(`<div class="panel small"><h2>ひとやすみ</h2><p>${esc(G.M.goal)}</p><p class="mut">${esc(G.M.tip)}</p><div class="col"><button class="go" data-a="resume">つづける</button><button class="sub" data-a="skipm">このアクションをとばす</button><button class="sub" data-a="quit">ステージをやめる</button></div></div>`, 'mid'); },
};
ACT.pause = () => UI.pause(); ACT.resume = () => { UI.clear(); G.paused = false; }; ACT.skipm = () => { UI.clear(); G.paused = false; G.M.skipped = true; G.M.finish(); }; ACT.quit = () => { leave(); chapterScreen(CUR.c); };
let CUR = { c: 1 };
function leave() { G.tok++; G.play = false; G.paused = false; G.M = null; UI.clear(); UI.hud(false); UI.gateQ(''); UI.ring(null); if (G.sayer) { scene.remove(G.sayer); G.sayer = null; } G.fixed = null; }
const bgmFor = c => c <= 3 ? 'old' : c <= 7 ? 'jp' : c === 9 ? 'sad' : c === 8 ? 'west' : 'modern';

// 1ミッションを組み立てて遊ぶ
async function runMission(def, cos, build) {
  const tok = G.tok; let fin; const done = new Promise(r => fin = r); G.hearts = 3; setHero(cos);
  const M = { ...def, cos, act: null, tip: '', deck: 0, count(k, n, sf = '') { $('#bar i').style.width = Math.min(100, k / n * 100) + '%'; $('#num').textContent = sf ? k + sf : k + ' / ' + n; if (k >= n) M.finish(); }, finish() { if (M.over) return; M.over = true; G.play = false; M.end && M.end(); stick.end(); fin(); } };
  G.M = M; build(M); G.cam.now = 1; bird.visible = true; bird.fold = 0; bird.scale.setScalar(.75); $('#goal').textContent = M.goal; $('#ba').hidden = !M.act; $('#ba').textContent = M.act || ''; UI.hearts(); return { M, done, tok };
}
async function missionCard(M, i, n) { await UI.card(`<div class="mcard"><span>${i ? 'ミッション ' + i + ' / ' + n : '章末ボス'}</span><h2>${esc(M.goal)}</h2><p>${esc(M.tip)}</p><button class="go">スタート</button></div>`, 'low', 350); }
async function playMission(R, i, n) { await missionCard(R.M, i, n); if (R.tok !== G.tok) return false; UI.hud(true); input.jump = input.act = 0; P.inv = .8; UI.flash('はじめ！'); se('drum'); G.play = !R.M.over; await R.done; if (R.tok !== G.tok) return false; UI.hud(false); P.v.set(0, 0, 0); P.o.carry = P.o.aim = false; if (!R.M.skipped) { UI.flash('達成！'); se('clear'); burst(P.pos, '#ffd84f', 30, 7); await sleep(1150); } return R.tok === G.tok; }

async function playStage(c, i) {
  const s = CH[c - 1].st[i]; CUR = { c, i }; leave(); const tok = G.tok, alive = () => tok === G.tok; audioOn(); UI.hide(); bgm(bgmFor(c)); let ok = 0, tot = 0;
  try {
    let R = await runMission(s.ms[0], s.cos, M => MODES[M.mode](M.p, M)); G.play = false;
    await UI.card(`<div class="tcard"><small>${esc(CH[c - 1].era)}</small><h1>${esc(s.title)}</h1><small>${esc(s.span)}</small></div>`, 'title', 500); if (!alive()) return;
    await UI.say(s.intro, [], true); if (!alive()) return;
    for (let k = 0; k < s.ms.length; k++) {
      const m = s.ms[k]; if (k) { await fade(); if (!alive()) return; R = await runMission(m, s.cos, M => MODES[M.mode](M.p, M)); G.play = false; }
      if (!await playMission(R, k + 1, s.ms.length)) return; G.ents.filter(e => e.foe || e.item || e.tg || e.ink).forEach(kill); P.inv = 0;
      await UI.say(m.after, m.terms.map(t => t.w), true); if (!alive()) return; await UI.terms(m.terms); if (!alive()) return;
      const q = m.qs[0]; if (q) { tot++; if (await UI.ask(q)) ok++; if (!alive()) return; }
    }
    const st = ok === tot ? 3 : ok * 2 >= tot ? 2 : 1, key = s.id, first = !S.clear[key]; S.clear[key] = Math.max(S.clear[key] || 0, st); save(); se('clear'); leave();
    const nx = i + 1 < CH[c - 1].st.length ? `<button class="go" data-a="stage" data-v="${c}-${i + 1}">次のステージへ</button>` : `<button class="go" data-a="boss" data-v="${c}">章末ボスに挑む</button>`, ev = CH[c - 1].ev;
    UI.show(`<div class="panel wide result"><div class="big">${stars(st)}</div><h2>「${esc(s.title)}」クリア！</h2><p>かくにん問題 ${tot}問中 ${ok}問正解${ok < tot ? '。まちがえた問題は復習リストに入りました。' : ''}</p><h3>このステージの用語</h3><div class="chips">${s.ms.flatMap(m => m.terms).map(t => `<button data-a="term" data-v="${esc(t.id)}">${esc(t.w)}</button>`).join('')}</div><div class="row"><button class="sub" data-a="ch" data-v="${c}">ステージ一覧</button>${nx}</div></div>`, 'dim');
  } catch (e) { console.error(e); if (alive()) { leave(); chapterScreen(c); UI.toast('うまく動かなかったので一覧にもどりました'); } }
}
async function fade() { const f = $('#fade'); f.classList.add('on'); await sleep(330); setTimeout(() => f.classList.remove('on'), 120); }
async function playBoss(c) {
  CUR = { c }; leave(); const tok = G.tok; audioOn(); UI.hide(); bgm('boss'); const n = c === 10 ? 10 : 7, chs = c === 10 ? CH.map(x => x.n) : [c]; let qs = makeQuiz(chs, 'all', n);
  try {
    const R = await runMission({ goal: '歴史を食べる怪物「ワスレ」をたおせ！', mode: 'boss' }, CH[c - 1].st[CH[c - 1].st.length - 1].cos, M => bossMode(c, qs, M));
    await UI.card(`<div class="tcard"><small>第${c}章 章末ボス</small><h1>怪物ワスレ</h1><small>${n}問正解でたおせる</small></div>`, 'title', 500); if (tok !== G.tok) return;
    await UI.say([{ n: 'ワスレ', c: 'toki', t: c === 10 ? '過去など、ぜんぶ忘れてしまえ…。すべての時代の記憶を、わたしが食べつくしてやる！' : '「' + CH[c - 1].title + '」の記憶、おいしそうだ…。ぜんぶ食べてやるぞ！' }, { n: 'トキ', c: 'toki', t: 'ワスレの弱点は、正しい記憶！ 光の玉を集めて、問題に答えて反撃だ！' }], [], false); if (tok !== G.tok) return;
    if (!await playMission(R, 0)) return; S.clear[c + '-b'] = 3; save(); leave(); bgm(bgmFor(c)); if (c === 10) return ending();
    UI.show(`<div class="panel result"><div class="big">${stars(3)}</div><h2>第${c}章 クリア！</h2><p>「${esc(CH[c - 1].title)}」の記憶を取りもどした。</p><p class="mut">次は「${esc(CH[c].title)}」。${esc(CH[c].lead)}。</p><div class="row"><button class="sub" data-a="map">時代をえらぶ</button><button class="go" data-a="ch" data-v="${c + 1}">第${c + 1}章へ</button></div></div>`, 'dim');
  } catch (e) { console.error(e); if (tok === G.tok) { leave(); chapterScreen(c); } }
}
async function ending() { const tok = G.tok; setHero('modern'); setEnv('modern', 'arena'); bird.visible = true; await UI.say([{ n: 'トキ', c: 'toki', t: 'やったね！ 猿人から現代まで、700万年分の記憶がぜんぶつながったよ。' }, { n: 'トキ', c: 'toki', t: '歴史は、終わった話じゃない。昔の人が選んだ道の先に、きみの今日がある。' }, { n: 'トキ', c: 'toki', t: 'そして明日の歴史は、きみたちがつくるんだ。旅をしてくれて、ありがとう！' }], [], true); if (tok !== G.tok) return; UI.show(`<div class="panel result"><h2>全時代クリア！</h2><p>おめでとう。${CH.reduce((a, c) => a + c.st.length, 0)}ステージと10体のボスをこえて、歴史の流れがつながりました。</p><p class="mut">次は「問題モード」で入試対策をしよう。</p><div class="row"><button class="sub" data-a="title">タイトルへ</button><button class="go" data-a="quiz">問題モードへ</button></div></div>`, 'dim'); }

// ===== メニュー =====
let menuEnv = 0;
function menuScene() { if (G.W && G.W.menu) return; const c = Math.max(1, ...CH.filter(c => stageOpen(c.n, 0)).map(c => c.n)), e = ['jomon', 'nara', 'heian', 'kamakura', 'muromachi', 'castle', 'edo', 'meiji', 'taisho', 'modern60'][c - 1]; setHero('hero'); setEnv(e, 'arena'); G.W.menu = 1; bird.visible = true; P.pos.set(0, 0, 4); P.ry = .3; const pt = camera.aspect < 1, bx = pt ? 0 : 1.25; G.fixed = { p: new V3(bx, 2, pt ? 12 : 10.2), l: new V3(bx, pt ? .9 : 1.75, 0) }; G.look = G.fixed.l.clone(); camera.position.copy(G.fixed.p); bird.position.set(pt ? 1.2 : -1.3, 2, 4.3); bird.rotation.y = pt ? -.3 : .5; bird.fold = 1; bird.scale.setScalar(1); G.W.anim.push(t => { G.fixed && (G.fixed.p.x = bx + Math.sin(t * .25) * .5); }); }
const back = (a, v = '') => `<button class="back" data-a="${a}" data-v="${v}" aria-label="もどる">もどる</button>`;
function titleScreen() {
  leave(); menuScene(); bgm('menu'); const n = Object.keys(S.clear).length, all = CH.reduce((a, c) => a + c.st.length + 1, 0), nx = nextStage();
  UI.show(`<div class="ttl"><h1><span>歴史</span><span>タイムトラベル</span></h1><p class="tag">トキと消えた記憶</p></div><nav class="menu"><button class="go xl" data-a="cont">${n ? 'つづきから' : 'はじめる'}<small>${n ? esc(nx.label) : '700万年の旅へ'}</small></button><button data-a="map">時代をえらぶ<small>${n} / ${all} クリア</small></button><button data-a="quiz">問題モード<small>好きな時代で入試対策</small></button><button data-a="book">用語と年表<small>${TERMS.length}語</small></button><button data-a="opt">設定<small>音・引きつぎ</small></button></nav>`, 'home');
}
function nextStage() { for (const c of CH) { for (let i = 0; i < c.st.length; i++) if (!S.clear[c.st[i].id]) return { c: c.n, i, label: c.st[i].title }; if (!S.clear[c.n + '-b']) return { c: c.n, b: 1, label: '第' + c.n + '章 ボス' }; } return { c: 10, b: 1, label: '最後のボスにもう一度' }; }
ACT.cont = () => { const n = nextStage(); if (n.c === 1 && n.i === 0 && !S.clear['1-1'] && !S.set.seen) { S.set.seen = 1; save(); help(() => playStage(1, 0)); } else n.b ? playBoss(n.c) : playStage(n.c, n.i); };
function help(cb) { UI.card(`<div class="panel small help"><h2>遊び方</h2><ul><li><b>移動</b>画面の左側を指でなぞる</li><li><b>ジャンプ・アクション</b>右側のボタン</li><li><b>おすすめ</b>スマホは横向きが見やすい</li></ul><p class="mut">キーボードなら、矢印かWASDで移動、スペースでジャンプ、Jでアクション。ミスしても、少し前からすぐやり直せます。</p><button class="go">わかった</button></div>`, 'mid', 400).then(() => cb && cb()); }
function mapScreen() {
  leave(); menuScene(); makeThumbs(); bgm('menu'); const cur = nextStage().c;
  UI.show(`<header class="bar">${back('title')}<h2>時代をえらぶ</h2><div class="arr"><button data-a="scr" data-v="-1" aria-label="前の時代">前へ</button><button data-a="scr" data-v="1" aria-label="次の時代">次へ</button></div></header><div class="scroll" id="maki">${CH.map((c, i) => { const op = stageOpen(c.n, 0), n = c.st.filter(s => S.clear[s.id]).length + (S.clear[c.n + '-b'] ? 1 : 0); return `<button class="era ${op ? '' : 'lock'}" data-a="ch" data-v="${c.n}" style="--a:${SKY[i][0]};--b:${SKY[i][1]}"><img alt="" src="${thumbs[i]}"><span class="no">第${c.n}章</span><span class="nm">${esc(c.title)}</span><span class="er">${esc(c.era)}</span><span class="pg">${op ? n + ' / ' + (c.st.length + 1) : '前の章のボスをたおすと開く'}</span></button>`; }).join('')}</div>`, 'map');
  const el = $('#maki').children[cur - 1]; if (el) $('#maki').scrollLeft = el.offsetLeft - 60;
}
ACT.scr = v => { const m = $('#maki'); m.scrollBy({ left: +v * m.clientWidth * .7, behavior: 'smooth' }); };
function chapterScreen(n) {
  n = +n; leave(); menuScene(); makeThumbs(); const c = CH[n - 1], op = stageOpen(n, 0); CUR = { c: n }; const st = S.stat[n];
  UI.show(`<header class="bar">${back('map')}<h2>第${n}章 ${esc(c.title)}</h2></header><div class="chap" style="--a:${SKY[n - 1][0]};--b:${SKY[n - 1][1]}"><aside><img alt="" src="${thumbs[n - 1]}"><p class="er">${esc(c.era)}<br>${esc(c.span)}</p><p>${esc(c.lead)}</p>${op ? '' : `<p class="lk">第${n - 1}章のボスをたおすと遊べます。問題モードなら今すぐ勉強できます。</p><button class="go" data-a="qch" data-v="${n}">この時代の問題を解く</button>`}</aside><ol>${c.st.map((s, i) => { const o = stageOpen(n, i), k = S.clear[s.id]; return `<li><button data-a="stage" data-v="${n}-${i}" ${o ? '' : 'disabled'}><b>${n}-${i + 1}</b><span>${esc(s.title)}<small>${esc(s.span)}</small></span>${k ? stars(k) : `<em>${o ? '挑戦する' : 'まだ'}</em>`}</button></li>`; }).join('')}<li><button class="bs" data-a="boss" data-v="${n}" ${bossOpen(n) ? '' : 'disabled'}><b>ボス</b><span>怪物ワスレ<small>入試形式の問題で反撃</small></span>${S.clear[n + '-b'] ? stars(3) : `<em>${bossOpen(n) ? '挑戦する' : 'まだ'}</em>`}</button></li></ol></div>`, 'chs');
}
ACT.title = titleScreen; ACT.map = mapScreen; ACT.ch = chapterScreen; ACT.stage = v => { const [c, i] = v.split('-').map(Number); playStage(c, i); }; ACT.boss = v => playBoss(+v);

// 問題モード
const QS = { ch: new Set(), kind: 'all', n: 10 };
ACT.quiz = () => quizScreen(); ACT.qch = v => { QS.ch = new Set([+v]); quizScreen(); };
function quizScreen() {
  leave(); menuScene(); bgm('menu'); if (!QS.ch.size) CH.forEach(c => QS.ch.add(c.n)); const w = Object.keys(S.wrong).filter(findQ).length;
  UI.show(`<header class="bar">${back('title')}<h2>問題モード</h2></header><div class="body"><section><h3>時代（いくつでも）</h3><div class="chk">${CH.map(c => { const s = S.stat[c.n], p = s && s[1] ? Math.round(s[0] / s[1] * 100) : null; return `<button data-a="qc" data-v="${c.n}" aria-pressed="${QS.ch.has(c.n)}"><span>${esc(c.era)}</span><small>${p === null ? 'まだ解いていない' : '正答率 ' + p + '%'}</small></button>`; }).join('')}</div><div class="row l"><button class="sub" data-a="qall" data-v="1">全部えらぶ</button><button class="sub" data-a="qall" data-v="0">全部はずす</button></div></section><section><h3>問題の形</h3><div class="seg">${Object.entries(KINDS).map(([k, v]) => `<button data-a="qk" data-v="${k}" aria-pressed="${QS.kind === k}">${v}</button>`).join('')}</div><h3>問題数</h3><div class="seg">${[10, 20, 40].map(n => `<button data-a="qn" data-v="${n}" aria-pressed="${QS.n === n}">${n}問</button>`).join('')}</div><div class="row l"><button class="go" data-a="qgo" ${QS.ch.size ? '' : 'disabled'}>はじめる</button><button class="sub" data-a="qrev" ${w ? '' : 'disabled'}>まちがえた問題を復習（${w}問）</button></div><p class="mut">大阪府公立高校入試の出題形式（選択・資料・並べ替え・用語記入・短い記述）を参考にした練習問題です。過去問そのものではありません。</p></section></div>`, 'sheet');
}
const keep = f => v => { const t = scr.scrollTop; f(v); quizScreen(); scr.scrollTop = t; };
ACT.qc = keep(v => QS.ch.has(+v) ? QS.ch.delete(+v) : QS.ch.add(+v)); ACT.qk = keep(v => QS.kind = v); ACT.qn = keep(v => QS.n = +v);
ACT.qall = v => { QS.ch = new Set(+v ? CH.map(c => c.n) : []); if (+v) quizScreen(); else { const t = scr.scrollTop; QS.ch.add(-1); quizScreen(); QS.ch.clear(); $('[data-a=qgo]').disabled = true; scr.scrollTop = t; } };
ACT.qgo = () => { QS.ch.delete(-1); if (QS.ch.size) session(makeQuiz([...QS.ch], QS.kind, QS.n)); }; ACT.qrev = () => session(shuffle(Object.keys(S.wrong).map(findQ).filter(Boolean)).slice(0, 20));
async function session(qs) {
  leave(); if (!qs.length) { quizScreen(); return UI.toast('この組み合わせの問題がありません'); } const tok = G.tok; UI.show(`<button class="back qx" data-a="quiz">やめる</button>`, 'dim'); const log = []; for (let i = 0; i < qs.length; i++) { const ok = await UI.ask(qs[i], { cnt: `${i + 1} / ${qs.length}問` }); if (tok !== G.tok) return; log.push([qs[i], ok]); }
  const ok = log.filter(x => x[1]).length, r = ok / qs.length; se('clear'); UI.show(`<div class="panel wide result"><h2>${qs.length}問中 ${ok}問正解</h2><p>${r === 1 ? 'パーフェクト！' : r >= .8 ? 'すばらしい！ 入試レベルまであと少し。' : r >= .5 ? 'いい調子。まちがえた所を見直そう。' : 'だいじょうぶ。ストーリーをもう一度歩くと覚えやすいよ。'}</p><ul class="log">${log.map(([q, o]) => `<li class="${o ? 'ok' : 'ng'}"><b>${o ? '○' : '×'}</b><span>${esc(q.lead || q.q)}<small>答え：${esc(q.ans)}</small></span></li>`).join('')}</ul><div class="row"><button class="sub" data-a="title">タイトルへ</button><button class="go" data-a="quiz">もう一度えらぶ</button></div></div>`, 'dim');
}
// 用語と年表
const BK = { tab: 'term', ch: 1, s: '' }; ACT.book = () => bookScreen(); ACT.bt = v => { BK.tab = v; bookScreen(); }; ACT.bc = v => { BK.ch = +v; BK.s = ''; bookScreen(); };
const cardH = t => `<article id="${esc(t.id)}" class="${S.clear[t.sid] ? 'got' : ''}"><small>${TCAT[t.cat]}</small><h3><ruby>${esc(t.w)}<rt>${esc(t.y)}</rt></ruby></h3><p>${esc(t.d)}</p></article>`;
const listH = () => { const k = norm(BK.s), l = k ? TERMS.filter(t => norm(t.w + t.y).includes(k) || t.d.includes(BK.s.trim())) : TERMS.filter(t => t.ch === BK.ch); return l.length ? l.map(cardH).join('') : '<p class="mut">見つかりませんでした。別の言葉でさがしてください。</p>'; };
function bookScreen() {
  leave(); menuScene(); const tabs = `<div class="seg"><button data-a="bt" data-v="term" aria-pressed="${BK.tab === 'term'}">用語</button><button data-a="bt" data-v="time" aria-pressed="${BK.tab === 'time'}">年表</button></div>`, cs = `<div class="seg wrap">${CH.map(c => `<button data-a="bc" data-v="${c.n}" aria-pressed="${BK.ch === c.n}">${esc(c.era)}</button>`).join('')}</div>`;
  UI.show(`<header class="bar">${back('title')}<h2>用語と年表</h2>${tabs}</header><div class="body one">${cs}${BK.tab === 'term' ? `<input id="find" type="search" placeholder="用語をさがす（全時代）" value="${esc(BK.s)}" aria-label="用語をさがす"><div class="cards" id="tl">${listH()}</div>` : `<ol class="time" style="--b:${SKY[BK.ch - 1][0]}">${CH[BK.ch - 1].ev.slice().sort((a, b) => a.y - b.y).map(e => `<li><b>${yearText(e.y)}</b><span>${esc(e.t)}</span></li>`).join('')}</ol>`}</div>`, 'sheet'); const f = $('#find'); if (f) f.oninput = () => { BK.s = f.value; $('#tl').innerHTML = listH(); };
}
ACT.term = id => { const t = TERMS.find(t => t.id === id); UI.card(`<div class="panel small"><div class="cards one">${cardH(t)}</div><button class="go">とじる</button></div>`, 'mid', 100); };
// 設定
ACT.opt = () => optScreen(); const tog = (k, n, d) => `<button class="tog" data-a="set" data-v="${k}" role="switch" aria-checked="${!!S.set[k]}"><span>${n}<small>${d}</small></span><i></i></button>`;
function optScreen() { leave(); menuScene(); UI.show(`<header class="bar">${back('title')}<h2>設定</h2></header><div class="body"><section>${tog('bgm', '音楽', 'BGMを流す')}${tog('se', '効果音', 'ジャンプや正解の音')}${tog('light', '軽量モード', '動きが重いときにオンにする（影を消して画質を下げる）')}<div class="row l"><button class="sub" data-a="help">遊び方を見る</button></div></section><section><h3>引きつぎコード</h3><p class="mut">進み具合は、この端末のブラウザに自動で保存されます${saveOK ? '' : '（今は保存できない設定になっています）'}。ほかの端末へうつすときは、コードをコピーして、向こうで読みこんでください。</p><textarea id="code" rows="3" aria-label="引きつぎコード" placeholder="ここにコードを貼り付け"></textarea><div class="row l"><button class="sub" data-a="mk">コードを出してコピー</button><button class="go" data-a="ld">コードを読みこむ</button></div><p id="cmsg" role="status"></p></section></div>`, 'sheet'); }
ACT.set = k => { S.set[k] = !S.set[k]; save(); if (k === 'light') applyQuality(); if (k === 'bgm') { bgmOn = null; bgm('menu'); } const t = scr.scrollTop; optScreen(); scr.scrollTop = t; }; ACT.help = () => help();
ACT.mk = async () => { const c = $('#code'); c.value = saveCode(); try { await navigator.clipboard.writeText(c.value); $('#cmsg').textContent = 'コピーしました。'; } catch (e) { c.focus(); c.select(); $('#cmsg').textContent = '上のコードを選んでコピーしてください。'; } };
let ldOK = 0; ACT.ld = () => { const v = $('#code').value; if (!v.trim()) return $('#cmsg').textContent = '先にコードを貼り付けてください。'; if (Object.keys(S.clear).length && Date.now() - ldOK > 6000) { ldOK = Date.now(); return $('#cmsg').textContent = '今の記録は上書きされます。よければ、もう一度「コードを読みこむ」を押してください。'; } ldOK = 0; $('#cmsg').textContent = loadCode(v) ? '読みこみました。' : 'コードが正しくありません。全部コピーできているか確かめてください。'; };

applyQuality(); resize(); titleScreen(); requestAnimationFrame(loop); $('#boot').remove();
