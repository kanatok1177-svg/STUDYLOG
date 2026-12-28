// ===== 音（すべてその場で合成） =====
let AC, master, bgmT, bgmOn = null;
function audioOn() { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = .5; master.connect(AC.destination); } catch (e) { } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }); }
function tone(f, t, d, type = 'triangle', v = .2, slide) { if (!AC) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .02); }
function noise(t, d, v, f) { if (!AC) return; const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length); const s = AC.createBufferSource(), l = AC.createBiquadFilter(), g = AC.createGain(); l.type = 'lowpass'; l.frequency.value = f; g.gain.value = v; s.buffer = b; s.connect(l); l.connect(g); g.connect(master); s.start(t); }
const SE = {
  tap: t => tone(620, t, .07, 'triangle', .12), jump: t => tone(300, t, .16, 'sine', .2, 620), get: t => { tone(880, t, .1, 'triangle', .2); tone(1320, t + .06, .16, 'triangle', .2); },
  swing: t => noise(t, .12, .25, 2400), hit: t => { noise(t, .12, .5, 900); tone(180, t, .12, 'square', .12, 70); }, hurt: t => tone(260, t, .3, 'sawtooth', .16, 90), shot: t => { noise(t, .22, .5, 1500); tone(140, t, .18, 'square', .1, 50); }, bow: t => tone(520, t, .14, 'triangle', .2, 180),
  ok: t => [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * .07, .22, 'triangle', .2)), ng: t => { tone(220, t, .22, 'square', .1); tone(165, t + .16, .34, 'square', .1); },
  clear: t => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * .11, .34, 'triangle', .22)), drum: t => { tone(110, t, .4, 'sine', .6, 45); noise(t, .06, .3, 700); }, boss: t => { tone(90, t, .9, 'sawtooth', .16, 45); noise(t, .6, .2, 300); },
};
const se = n => { if (S.set.se && AC && SE[n]) SE[n](AC.currentTime); };
const SCALES = { miyako: [0, 1, 5, 7, 8], ritsu: [0, 2, 5, 7, 9], maj: [0, 2, 4, 7, 9], min: [0, 3, 5, 7, 10] };
function bgm(key) {
  if (bgmOn === key) return; bgmOn = key; clearInterval(bgmT); if (!key || !AC || !S.set.bgm) return;
  const [sc, tempo, root] = { menu: ['ritsu', .3, 220], old: ['ritsu', .28, 196], jp: ['miyako', .26, 220], west: ['maj', .24, 220], sad: ['min', .46, 196], boss: ['min', .16, 165], modern: ['maj', .22, 247] }[key], s = SCALES[sc];
  const f = d => root * Math.pow(2, (s[((d % 5) + 5) % 5] + 12 * Math.floor(d / 5)) / 12); const A = Array.from({ length: 16 }, (_, i) => i % 2 && Math.random() < .5 ? null : Math.floor(rnd(2, 9))), B = A.map((n, i) => i > 9 ? Math.floor(rnd(1, 8)) : n);
  let next = AC.currentTime + .15, i = 0;
  bgmT = setInterval(() => { if (!AC || AC.state !== 'running') { next = AC.currentTime + .1; return; } while (next < AC.currentTime + .4) { const p = Math.floor(i / 16) % 4 === 3 ? B : A, n = p[i % 16]; if (n !== null) tone(f(n), next, tempo * 3.2, 'triangle', .055); if (i % 4 === 0) tone(f([0, 2, 1, 3][Math.floor(i / 8) % 4]) / 2, next, tempo * 4, 'sine', .08); if (key === 'boss' && i % 4 === 0) { tone(95, next, .2, 'sine', .22, 45); } next += tempo; i++; } }, 120);
}
document.addEventListener('visibilitychange', () => { if (AC) document.hidden ? AC.suspend() : AC.resume().catch(() => { }); });
