// ===== 歴史データの読みこみ（data/*.txt の書式は README を参照） =====
const params = s => Object.fromEntries((s || '').split(',').filter(Boolean).map(x => { const i = x.indexOf('='); const v = x.slice(i + 1); return [x.slice(0, i), /^\d+$/.test(v) ? +v : v]; }));
const TCAT = { 人: '人物', 文: '文化・作品', 事: 'できごと', 所: '場所・国', 語: 'しくみ・用語', 法: '法律・条約・政策', 物: '物' };
function parseData(src) {
  const CH = []; let c, s, sec, m;
  for (const raw of src.split('\n')) {
    const L = raw.trim(); if (!L) continue; const [k, ...a] = L.split('|');
    if (k === 'C') CH.push(c = { n: +a[0], title: a[1], era: a[2], span: a[3], lead: a[4], st: [], ev: [] });
    else if (k === 'S') c.st.push(s = { id: c.n + '-' + (c.st.length + 1), ch: c.n, title: a[0], span: a[1], cos: a[2], intro: [], ms: [] }), sec = null;
    else if (k === 'M') s.ms.push(sec = m = { mode: a[0], env: a[1], goal: a[2], p: params(a[3]), after: [], terms: [], qs: [], gates: [], npcs: [] });
    else if (k === 'N') { const [n, cos] = a[0].split('@'); (sec ? sec.after : s.intro).push({ n, c: cos, t: a[1] }); }
    else if (k === 'G') m.gates.push({ q: a[0], a: a.slice(1) });
    else if (k === 'P') m.npcs.push({ c: a[0], n: a[1], t: a[2] });
    else if (k === 'T') { const t = { w: a[0], y: a[1], cat: a[2], d: a[3], ch: c.n, sid: s.id, id: 't:' + s.id + ':' + a[0] }; sec.terms.push(t); }
    else if (k === 'E') c.ev.push({ y: +a[0], t: a[1], ch: c.n });
    else if (k === 'Q') sec.qs.push({ type: 'choice', q: a[0], ans: a[1], opts: a.slice(1) });
    else if (k === 'W') sec.qs.push({ type: 'write', q: a[0], ans: a[1], keys: (a[2] || '').split(';') });
    else if (k === 'R') sec.qs.push({ type: 'source', doc: [a[0], a[1]], q: a[2], ans: a[3], opts: a.slice(3) });
  }
  for (const c of CH) for (const s of c.st) { let i = 0; for (const m of s.ms) for (const q of m.qs) { q.id = 'q:' + s.id + ':' + i++; q.ch = c.n; q.sid = s.id; const t = m.terms.find(t => t.w === q.ans) || s.ms.flatMap(x => x.terms).find(t => q.ans.includes(t.w)); if (t) q.tip = t.w + '（' + t.y + '）：' + t.d; } }
  return CH;
}
const CH = parseData(DATA);
const TERMS = CH.flatMap(c => c.st.flatMap(s => s.ms.flatMap(m => m.terms)));
const HANDQ = CH.flatMap(c => c.st.flatMap(s => s.ms.flatMap(m => m.qs)));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const yearText = y => y < 0 ? '紀元前' + -y + '年' : y + '年';

// 用語カードから問題を自動で作る
function near(t, n) {
  const same = TERMS.filter(x => x.w !== t.w && x.cat === t.cat && !x.w.includes(t.w) && !t.w.includes(x.w));
  const a = shuffle(same.filter(x => x.ch === t.ch)), b = shuffle(same.filter(x => Math.abs(x.ch - t.ch) === 1)), c = shuffle(same.filter(x => Math.abs(x.ch - t.ch) > 1)), out = [];
  for (const x of [...a, ...b, ...c]) if (out.length < n && !out.some(o => o.w === x.w)) out.push(x); return out;
}
const tipOf = t => t.w + '（' + t.y + '）：' + t.d;
const qTerm = t => ({ type: 'choice', id: t.id + ':c', ch: t.ch, sid: t.sid, q: '次の説明にあてはまる語句を選びなさい。', lead: t.d, ans: t.w, opts: [t.w, ...near(t, 3).map(x => x.w)], tip: tipOf(t) });
const qDesc = t => ({ type: 'choice', id: t.id + ':d', ch: t.ch, sid: t.sid, q: '「' + t.w + '」の説明として正しいものを選びなさい。', ans: t.d, opts: [t.d, ...near(t, 3).map(x => x.d)], tip: tipOf(t) });
const qInput = t => ({ type: 'input', id: t.id + ':i', ch: t.ch, sid: t.sid, q: '次の説明にあてはまる語句を書きなさい（ひらがなでもよい）。', lead: t.d, ans: t.w, alt: [t.w, t.y], tip: tipOf(t) });
function qOrder(chs) {
  const ev = CH.filter(c => chs.includes(c.n)).flatMap(c => c.ev), n = ev.length > 6 ? 4 : 3;
  for (let t = 0; t < 60; t++) {
    const s = shuffle(ev).slice(0, n).sort((a, b) => a.y - b.y);
    if (s.length === n && s.every((e, i) => !i || e.y > s[i - 1].y)) return { type: 'order', id: 'o:' + s.map(e => e.y).join('_'), ch: s[0].ch, q: '次のできごとを、年代の古い順に並べなさい。', items: s, ans: s.map(e => yearText(e.y) + ' ' + e.t).join(' → '), tip: '' };
  } return null;
}
const norm = s => s.normalize('NFKC').replace(/[\s・･=＝、。.\-「」『』（）()]/g, '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/ゔぃ/g, 'び').toLowerCase();
const KINDS = { all: 'まとめて（入試形式）', choice: '選択', source: '資料の読み取り', input: '用語を書く', order: '年代の並べ替え', write: '短い記述' };
function makeQuiz(chs, kind, n) {
  const T = shuffle(TERMS.filter(t => chs.includes(t.ch))), H = shuffle(HANDQ.filter(q => chs.includes(q.ch))), of = k => H.filter(q => q.type === k), out = [];
  const orders = k => { const seen = new Set(), r = []; for (let i = 0; i < 80 && r.length < k; i++) { const q = qOrder(chs); if (q && !seen.has(q.id)) { seen.add(q.id); r.push(q); } } return r; };
  if (kind === 'choice') out.push(...of('choice').slice(0, Math.ceil(n / 2)), ...T.slice(0, n).map((t, i) => i % 3 ? qTerm(t) : qDesc(t)));
  else if (kind === 'input') out.push(...T.slice(0, n).map(qInput));
  else if (kind === 'order') out.push(...orders(n));
  else if (kind === 'write' || kind === 'source') out.push(...of(kind));
  else { const w = Math.max(1, Math.round(n * .1)), s = Math.max(1, Math.round(n * .15)), o = Math.max(1, Math.round(n * .15)), i = Math.round(n * .15); out.push(...of('choice').slice(0, Math.ceil(n * .25)), ...of('source').slice(0, s), ...orders(o), ...of('write').slice(0, w), ...T.slice(0, i).map(qInput)); T.slice(i).forEach((t, k) => out.length < n && out.push(k % 3 ? qTerm(t) : qDesc(t))); }
  return shuffle(out.slice(0, n));
}
function findQ(id) {
  if (id[0] === 'q') return HANDQ.find(q => q.id === id);
  const m = id.match(/^(t:.*):([cdi])$/), t = m && TERMS.find(t => t.id === m[1]); return t && { c: qTerm, d: qDesc, i: qInput }[m[2]](t);
}

// ===== セーブ =====
const SKEY = 'toki-history-v1';
const S = { clear: {}, wrong: {}, stat: {}, set: { bgm: true, se: true, light: false } };
try { const d = JSON.parse(localStorage.getItem(SKEY) || '{}'); for (const k in S) if (d[k]) Object.assign(S[k], d[k]); } catch (e) { }
let saveOK = true;
const save = () => { try { localStorage.setItem(SKEY, JSON.stringify(S)); saveOK = true; } catch (e) { saveOK = false; } };
const saveCode = () => 'TOKI1.' + btoa(unescape(encodeURIComponent(JSON.stringify({ clear: S.clear, wrong: S.wrong, stat: S.stat }))));
function loadCode(s) {
  try {
    const d = JSON.parse(decodeURIComponent(escape(atob(s.trim().replace(/^TOKI1\./, ''))))); if (!d || typeof d.clear !== 'object') return false;
    const num = (o, f) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => f(k, v)));
    S.clear = num(d.clear, (k, v) => /^\d+-(\d+|b)$/.test(k) && v >= 1 && v <= 3); S.wrong = num(d.wrong, k => !!findQ(k)); S.stat = num(d.stat, (k, v) => /^\d+$/.test(k) && Array.isArray(v) && v.length === 2 && v.every(Number.isFinite)); save(); return true;
  } catch (e) { return false; }
}
function record(q, ok) { const s = S.stat[q.ch] = S.stat[q.ch] || [0, 0]; s[1]++; if (ok) { s[0]++; delete S.wrong[q.id]; } else if (q.type !== 'order') S.wrong[q.id] = 1; save(); }
const stageOpen = (c, i) => i === 0 ? (c === 1 || !!S.clear[(c - 1) + '-b']) : !!S.clear[c + '-' + i];
const bossOpen = c => !!S.clear[c + '-' + CH[c - 1].st.length];
