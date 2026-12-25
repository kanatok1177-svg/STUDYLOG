// 音はすべて WebAudio で その場で合成。曲もこのゲームのためのオリジナル
let ana, ctx, master, comp, musicBus, sfxBus, noiseBuf, timer, unlocked = false;
const L = {}; let want = {}, muted = false, duck = 1;
let beat = 0, nextT = 0, song = { tempo: 88, tr: 0, lead: 'box' };
const mel = [ // 8分音符ごと。-1はのばす、0は休み
  [67, -1, 64, 67, 72, -1, -1, -1], [71, -1, 69, 67, 64, -1, -1, -1], [69, -1, 65, 69, 74, -1, 72, -1], [71, -1, -1, -1, 67, -1, -1, 0],
  [72, -1, 67, 72, 76, -1, -1, -1], [74, -1, 72, 71, 69, -1, -1, -1], [65, -1, 69, 72, 71, -1, 74, -1], [72, -1, -1, -1, -1, -1, 0, 0],
  [76, -1, 74, 72, 69, -1, -1, -1], [74, -1, 72, 71, 67, -1, -1, -1], [72, -1, 69, 65, 69, -1, 72, -1], [71, -1, 69, 71, 74, -1, -1, 0],
  [76, -1, 74, 72, 69, -1, 72, -1], [79, -1, 76, -1, 74, -1, 72, -1], [77, -1, 76, 74, 71, -1, 74, -1], [72, -1, -1, -1, -1, -1, 0, 0]];
const ch = [[48, 64, 67, 72], [52, 64, 67, 71], [50, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72], [53, 65, 69, 72], [50, 65, 69, 74], [48, 64, 67, 72],
  [45, 64, 69, 72], [52, 64, 67, 71], [53, 65, 69, 72], [43, 62, 67, 71], [45, 64, 69, 72], [52, 64, 67, 72], [43, 65, 67, 71], [48, 64, 67, 72]];
const hz = m => 440 * 2 ** ((m - 69) / 12);
export function unlock() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ctx = new AC(); } catch { return; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : .8; comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination); ana = ctx.createAnalyser(); ana.fftSize = 2048; comp.connect(ana);
    musicBus = ctx.createGain(); musicBus.gain.value = .55; sfxBus = ctx.createGain(); sfxBus.gain.value = .8; musicBus.connect(master); sfxBus.connect(master);
    const d = ctx.createDelay(1); d.delayTime.value = .27; const f = ctx.createGain(); f.gain.value = .28; const w = ctx.createGain(); w.gain.value = .25; musicBus.connect(d); d.connect(f); f.connect(d); d.connect(w); w.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    for (const k of ['box', 'pad', 'flute', 'drum', 'bass', 'harp', 'choir']) { L[k] = ctx.createGain(); L[k].gain.value = 0; L[k].connect(musicBus); }
    // 波と風の環境音
    for (const [k, fr, sp] of [['wind', 500, .13], ['sea', 320, .1]]) {
      const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = fr; const g = ctx.createGain(); g.gain.value = .5;
      const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = sp; og.gain.value = .4; o.connect(og); og.connect(g.gain); o.start(); L[k] = ctx.createGain(); L[k].gain.value = 0; n.connect(fl); fl.connect(g); g.connect(L[k]); L[k].connect(sfxBus); n.start();
    }
    applyLayers(1); nextT = ctx.currentTime + .15; timer = setInterval(tick, 60);
  }
  if (ctx.state !== 'running') ctx.resume?.().catch(() => { });
  unlocked = true;
}
export const suspend = v => { if (!ctx) return; v ? ctx.suspend?.().catch(() => { }) : ctx.resume?.().catch(() => { }); };
export const setMute = v => { muted = v; if (ctx) master.gain.setTargetAtTime(v ? 0 : .8, ctx.currentTime, .05); };
function applyLayers(tc = .6) { if (!ctx) return; for (const k in L) L[k].gain.setTargetAtTime(want[k] ?? 0, ctx.currentTime, tc); }
export function layers(o, tc) { want = o; applyLayers(tc); }
export function setSong(o) { song = { ...song, ...o }; }
export function restart() { beat = 0; if (ctx) nextT = ctx.currentTime + .1; }
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); }
function tone(type, f, t, a, peak, d, out, det = 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; env(g, t, a, peak, d); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + d + .05); return o; }
function nz(t, d, peak, type, f, out, q = 1) { const n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf; fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q; env(g, t, .004, peak, d); n.connect(fl); fl.connect(g); g.connect(out); n.start(t, Math.random() * .5); n.stop(t + d + .1); return fl; }
function kick(t, out, v = .8) { const o = tone('sine', 130, t, .003, v, .25, out); o.frequency.exponentialRampToValueAtTime(48, t + .13); }
function lead(kind, m, t, len, out) {
  const f = hz(m);
  if (kind === 'marimba') { tone('sine', f, t, .004, .34, .4, out); tone('sine', f * 4, t, .002, .07, .1, out); }
  else { tone('sine', f, t, .004, .26, 1.1, out); tone('sine', f * 3.01, t, .002, .06, .35, out); }
}
function tick() {
  if (!ctx || ctx.state !== 'running') return; if (nextT < ctx.currentTime - .5) nextT = ctx.currentTime + .05;
  const st = 60 / song.tempo / 2;
  while (nextT < ctx.currentTime + .25) {
    const bar = (beat >> 3) % 16, i = beat % 8, t = nextT + (i % 2 && song.swing ? st * .22 : 0), c = ch[bar], tr = song.tr, n = mel[bar][i];
    let len = 1; while (i + len < 8 && mel[bar][i + len] === -1) len++;
    if (n > 0) {
      lead(song.lead, n + tr + 12, t, len, L.box);
      if ((want.flute ?? 0) > 0) { const o = tone('triangle', hz(n + tr), t, .06, .2, st * len + .12, L.flute), v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = 5.2; vg.gain.value = 3; v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + st * len + .3); }
      if ((want.choir ?? 0) > 0) for (const d of [-7, 7]) tone('triangle', hz(n + tr + 12), t, .09, .06, st * len + .3, L.choir, d);
    }
    if (i === 0) {
      if ((want.pad ?? 0) > 0) for (const k of c.slice(1)) tone('triangle', hz(k + tr - 12), t, .5, .055, st * 8, L.pad);
      if ((want.choir ?? 0) > 0) for (const k of c.slice(1)) tone('sawtooth', hz(k + tr), t, .4, .012, st * 8, L.choir);
    }
    if ((want.harp ?? 0) > 0) { const a = [1, 2, 3, 2, 1, 3, 2, 3][i]; tone('sine', hz(c[a] + tr + (i > 3 ? 12 : 0)), t, .005, .11, .7, L.harp); }
    if ((want.bass ?? 0) > 0 && (i === 0 || i === 3 || i === 4)) tone('triangle', hz(c[0] + tr - (i === 3 ? 0 : 12) + (c[0] < 45 ? 12 : 0)), t, .01, .3, .4, L.bass);
    if ((want.drum ?? 0) > 0) { if (i === 0 || i === 4 || i === 5) kick(t, L.drum, i === 5 ? .3 : .6); if (i === 2 || i === 6) nz(t, .13, .22, 'bandpass', 1500, L.drum, .8); nz(t, .035, i % 2 ? .1 : .05, 'highpass', 7000, L.drum); if (bar % 4 === 3 && i > 5) tone('sine', 220 + i * 30, t, .003, .25, .15, L.drum); }
    beat++; nextT += st;
  }
}
export function sfx(n, a = 0) {
  if (!ctx || ctx.state !== 'running') return; const t = ctx.currentTime + .005, S = sfxBus;
  const seq = (ns, dt, ty = 'sine', p = .2, d = .3) => ns.forEach((m, i) => tone(ty, hz(m), t + i * dt, .005, p, d, S));
  ({
    talk: () => tone('triangle', 300 * a * (1 + Math.random() * .16), t, .005, .07, .06, S),
    tap: () => tone('sine', 660, t, .003, .12, .08, S), pick: () => seq([76, 81, 88], .06, 'sine', .22, .35), bell: () => { seq([88, 95, 100, 107], .07, 'sine', .17, .9); },
    jump: () => { const o = tone('sine', 300, t, .01, .13, .16, S); o.frequency.exponentialRampToValueAtTime(620, t + .14); },
    step: () => nz(t, .05, .05, 'lowpass', a ? 1400 : 700, S), splash: () => nz(t, .2, .09, 'bandpass', 1200, S),
    turn: () => { nz(t, .16, .2, 'bandpass', 600, S, 3); tone('square', 180, t, .003, .05, .08, S); }, ok: () => seq([72, 76, 79], .08, 'triangle', .2, .3), no: () => seq([64, 60], .13, 'triangle', .16, .2),
    fan: () => { seq([60, 64, 67, 72, 76, 79, 84], .09, 'triangle', .2, .5); seq([48, 55, 60], .2, 'triangle', .2, 1.4); tone('sine', hz(84), t + .65, .01, .25, 1.5, S); },
    drum: () => { const f = [110, 165, 247][a]; const o = tone('sine', f * 1.7, t, .003, .6, .35, S); o.frequency.exponentialRampToValueAtTime(f, t + .06); nz(t, .05, .15, 'bandpass', 900, S); },
    crow: () => { [[620, 760, .18], [760, 700, .18], [700, 980, .3], [980, 520, .9]].reduce((q, [f, h, d]) => { const o = tone('sawtooth', f, q, .02, .16, d, S); o.frequency.linearRampToValueAtTime(h, q + d); tone('square', f / 2, q, .02, .05, d, S); return q + d * .85; }, t); },
    whale: () => { for (const [d, f, h] of [[0, 150, 270], [1.1, 270, 180], [2, 210, 330]]) { const o = tone('sine', f, t + d, .3, .32, 1.5, S); o.frequency.linearRampToValueAtTime(h, t + d + 1); tone('triangle', f * 2, t + d, .3, .05, 1.3, S); } },
    whoosh: () => { const f = nz(t, 1.1, .35, 'bandpass', 300, S); f.frequency.linearRampToValueAtTime(1600, t + .5); f.frequency.linearRampToValueAtTime(400, t + 1.1); },
    boom: () => { const o = tone('sine', 90, t, .005, .35, .5, S); o.frequency.exponentialRampToValueAtTime(35, t + .4); nz(t + .02, .7, .13, 'highpass', 2600, S); }, snore: () => { const f = nz(t, 1, .2, 'lowpass', 260, S); f.frequency.linearRampToValueAtTime(700, t + .6); },
    star: () => { [96, 100, 103, 108].forEach((m, i) => tone('sine', hz(m), t + i * .05 + Math.random() * .05, .003, .05, .8, S)); }, card: () => seq([60, 67, 72, 79], .13, 'sine', .15, 1.2)
  })[n]?.();
}
export const debugAudio = () => ({ peak: () => { const a = new Float32Array(2048); ana.getFloatTimeDomainData(a); return Math.max(...a.map(Math.abs)); }, unlocked, state: ctx?.state, want });
