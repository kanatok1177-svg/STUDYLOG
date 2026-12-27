import * as THREE from 'three';
import { unzlibSync } from 'fflate';
export { THREE };
export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const q = new URLSearchParams(location.search); export const DBG = k => q.get(k);
export const isTouch = (navigator.maxTouchPoints > 0 && matchMedia('(pointer:coarse)').matches) || DBG('touch') !== null;
// ---- 画質 ----
export const QUAL = {
  low: { px: 720, tex: 512, sh: 1024, seg: 32, lodK: .75, grass: 90, grassR: 3, dome: 768, domeSteps: 26, ssao: 0, ssr: 0, msaa: 0, treeD: 420, parts: 700 },
  mid: { px: 950, tex: 512, sh: 1536, seg: 32, lodK: 1, grass: 150, grassR: 3, dome: 1024, domeSteps: 34, ssao: 1, ssr: 0, msaa: 0, treeD: 620, parts: 1100 },
  high: { px: 1200, tex: 1024, sh: 2048, seg: 48, lodK: 1.2, grass: 240, grassR: 4, dome: 1536, domeSteps: 44, ssao: 1, ssr: 1, msaa: 4, treeD: 900, parts: 1600 },
};
let store = {}; try { store = JSON.parse(localStorage.getItem('ebb.cfg') || '{}'); } catch { }
export const CFG = Object.assign({ q: isTouch ? 'mid' : 'high', sens: 1, vol: .8, mus: .7, inv: 0, shake: 1, auto: 1, lefty: 0, big: 0, dyn: 1, hints: 0, easy: 0 }, store); if (DBG('q')) CFG.q = DBG('q');
export const saveCfg = () => { try { localStorage.setItem('ebb.cfg', JSON.stringify(CFG)); } catch { } };
export const Q = QUAL[CFG.q] || QUAL.mid;
// ---- アセット ----
export const A = { man: null, bytes: null };
export function loadPack() {
  const el = document.getElementById('pack'), s = el.textContent.trim(); el.remove(); const b = atob(s), n = b.length, u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = b.charCodeAt(i);
  const L = new DataView(u.buffer).getUint32(0, true); A.man = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + L))); A.bytes = u.subarray(4 + L);
}
export const blob = name => { const [o, l] = A.man.dir[name]; return unzlibSync(A.bytes.subarray(o, o + l)); };
// ---- 共有uniform ----
export const U = {
  uTime: { value: 0 }, uSea: { value: 300 }, uWetTop: { value: 300 }, uWetAmt: { value: 0 }, uRain: { value: 0 }, uNight: { value: 0 }, uHaze: { value: .5 }, uGreen: { value: 0 }, uAsh: { value: 0 }, uDomeMix: { value: 0 }, uExpo: { value: 1 },
  uSunDir: { value: V3(.4, .5, .3).normalize() }, uSunCol: { value: V3(5, 4.6, 4) }, uAmbSky: { value: V3(.4, .5, .7) }, uAmbGnd: { value: V3(.15, .13, .1) }, uCam: { value: V3() }, uFogTint: { value: V3(1, 1, 1) },
  uDome: { value: null }, uDomeB: { value: null }, uHT: { value: null }, uHS: { value: null }, uNoise: { value: null }, uTA: { value: null }, uTN: { value: null },
  uPL: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uPLc: { value: [0, 1, 2, 3].map(() => V3()) }, uWind: { value: new THREE.Vector2(1, .3) }, uPlayer: { value: V3() },
};
export const withU = o => { const r = { ...U, ...o }; return r; };
export const litU = o => { const l = THREE.UniformsUtils.clone(THREE.UniformsLib.lights); return Object.assign(l, U, o); };
// ---- 全画面パス ----
const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const fsScene = new THREE.Scene(), fsMesh = new THREE.Mesh(tri); fsMesh.frustumCulled = false; fsScene.add(fsMesh);
export const fsMat = (frag, uniforms = {}, o = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'precision highp float;precision highp int;precision highp sampler3D;precision highp sampler2DArray;\n#define texture2D texture\nin vec2 vUv;layout(location=0) out vec4 O;\n' + frag, uniforms, depthTest: false, depthWrite: false, ...o });
export function fs(r, mat, rt = null, layer = 0) { fsMesh.material = mat; r.setRenderTarget(rt, layer); r.render(fsScene, fsCam); }
export const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const angD = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
