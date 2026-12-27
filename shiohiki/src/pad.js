// ゲームパッド: 見つける・配列の違いを吸収する・割り当てる
import { CFG, saveCfg } from './core.js';
export const pad = { g: null, idx: -1, id: '', nin: false, err: '', n: 0, ids: [], b: new Array(17).fill(false), ax: [0, 0, 0, 0], any: false, raw: null };
const on = b => !!b && (b.pressed || b.value > .5), dz = v => Math.abs(v) < .18 ? 0 : (v - Math.sign(v) * .18) / .82;
const rest = {}; // 触っていないときの軸の値（引き金が -1 で始まる機種のため）
addEventListener('gamepadconnected', () => { }); addEventListener('gamepaddisconnected', e => { delete rest[e.gamepad.index]; });
export function scanPad() {
  let L = []; pad.err = ''; try { if (!navigator.getGamepads) pad.err = 'none'; else { L = [...navigator.getGamepads()].filter(p => p && p.connected !== false); pad.n = L.length; if (pad.n !== pad.ids.length) pad.ids = L.map(p => `${p.id}（ボタン${p.buttons.length}・軸${p.axes.length}${p.mapping ? '・' + p.mapping : ''}）`); L = L.filter(p => p.buttons.length > 3); } } catch { pad.err = 'block'; }
  try { const pp = document.permissionsPolicy || document.featurePolicy; if (pp?.allowsFeature && pp.features?.().includes('gamepad') && !pp.allowsFeature('gamepad')) pad.err = 'block'; } catch { }
  for (const p of L) { rest[p.index] ??= p.axes.slice(); } let g = L.find(p => p.index === pad.idx) || null; for (const p of L) if (p !== g && (p.buttons.some(on) || p.axes.slice(0, 4).some((v, i) => Math.abs(v) > .6 && Math.abs(v - (rest[p.index][i] || 0)) > .5))) { g = p; break; } g ||= L.find(p => p.mapping === 'standard') || L[0] || null;
  pad.g = g; if (!g) { pad.idx = -1; pad.id = ''; pad.any = false; pad.b.fill(false); pad.ax.fill(0); return null; } pad.idx = g.index; pad.id = g.id || 'コントローラー'; pad.nin = /057e|nintendo|pro controller|joy-?con|switch/i.test(pad.id);
  const m = CFG.pads?.[pad.id], sw = !!CFG.abxy, B = g.buttons, A = g.axes; for (let i = 0; i < 17; i++) { let k = i; if (m?.b) k = m.b[i] ?? -1; else if (sw && i < 4) k = i ^ 1; pad.b[i] = typeof k === 'string' ? axisOn(A, k) : on(B[k]); }
  if (!m?.b && (g.mapping !== 'standard' || B.length < 16)) { // 十字が軸で届く機種
    const h = A[9]; if (h !== undefined && h >= -1.05 && h <= 1.05 && Math.abs(h) > .001) { const d = Math.round((h + 1) * 3.5); pad.b[12] ||= d === 7 || d === 0 || d === 1; pad.b[15] ||= d >= 1 && d <= 3; pad.b[13] ||= d >= 3 && d <= 5; pad.b[14] ||= d >= 5 && d <= 7; } else if (A.length >= 8 && A.length < 10) { const x = A[A.length - 2], y = A[A.length - 1]; pad.b[14] ||= x < -.6; pad.b[15] ||= x > .6; pad.b[12] ||= y < -.6; pad.b[13] ||= y > .6; }
  }
  const s = m?.a || [0, 1, 2, 3], q = m?.s || [1, 1, 1, 1]; for (let i = 0; i < 4; i++) pad.ax[i] = dz((A[s[i]] || 0) * q[i]); pad.any = pad.b.some(Boolean) || pad.ax.some(v => v) || B.some(on); return g;
}
const hat = v => Math.round((v + 1) * 3.5);
const axisOn = (A, k) => { if (k[0] === 'h') { const [i, d] = k.slice(1).split(':').map(Number), v = A[i]; if (v === undefined || Math.abs(v) > 1.05) return false; const e = Math.abs(hat(v) - d); return e <= 1 || e === 7; } const i = parseInt(k), s = k.endsWith('+') ? 1 : -1; return (A[i] || 0) * s > .6; };
// いま押されている生の入力（割り当て用）
export function rawInput() { const g = pad.g; if (!g) return null; const i = g.buttons.findIndex(on); if (i >= 0) return i; const r = rest[g.index] || []; for (let k = 0; k < g.axes.length; k++) { const v = g.axes[k]; if (Math.abs(r[k] || 0) > 1.05) { if (Math.abs(v) <= 1.05) return `h${k}:${hat(v)}`; continue; } if (Math.abs(v) > .7 && Math.abs(v) <= 1.05 && Math.abs(v - (r[k] || 0)) > .6) return k + (v > 0 ? '+' : '-'); } return null; }
export const savePad = m => { CFG.pads = { ...(CFG.pads || {}) }; if (m) CFG.pads[pad.id] = m; else delete CFG.pads[pad.id]; saveCfg(); };
// 画面に出すボタンの名前
const XB = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Back', 'Start', 'L3', 'R3', '十字上', '十字下', '十字左', '十字右'], NI = ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '−', '＋', 'L3', 'R3', '十字上', '十字下', '十字左', '十字右'];
export const btn = i => (pad.nin ? NI : XB)[i];
