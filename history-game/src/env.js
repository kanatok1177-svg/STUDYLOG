// ===== 時代ごとの景色 =====
// s:空(上,地平線) g:地面 p:まわりに置くもの*数 d:足元のかざり L:目印[名前,x,z,向き,大きさ] f:遠景 dim:明るさ
const ENV = {
  savanna: { s: ['#4fa3d8', '#fbe0a8'], g: '#d6b35c', p: 'acacia*14,rock*8', d: 'drygrass*70', f: 'mount' },
  ice: { s: ['#7fb4dc', '#eaf4fb'], g: '#e9f1f6', p: 'snowtree*18,snowrock*10', d: 'snowrock*6', f: 'mount' },
  snow: { s: ['#6ea6d0', '#f3ecec'], g: '#eef3f7', p: 'snowtree*20,farmhouse*3', d: 'snowrock*5', f: 'mount' },
  mountain: { s: ['#5aa5d4', '#fbe6c4'], g: '#a98552', p: 'pine*22,rock*9', d: 'grassy*40', f: 'mount' },
  egypt: { s: ['#3f98d8', '#ffe4a6'], g: '#e6c67e', p: 'palm*12,cactusrock*7,obelisk*4', d: 'drygrass*20', L: [['pyramid', -20, -34, 0, 2.2], ['pyramid', 14, -42, 0, 1.8]] },
  greece: { s: ['#3b8fd6', '#fdeccb'], g: '#cdbb84', p: 'tree*9,rock*7,pine*6', d: 'grassy*40', L: [['parthenon', 0, -32, 0, 2]] },
  china: { s: ['#6aa8c8', '#f8dcae'], g: '#cda968', p: 'pine*8,wall*5,chinahall*3', d: 'drygrass*30', f: 'mount', L: [['chinahall', 0, -32, 0, 1.8]] },
  jomon: { s: ['#59a8d2', '#f3ecc4'], g: '#86a552', p: 'tree*20,maple*6,pit*5', d: 'grassy*70', f: 'mount', L: [['pit', -9, -26, .3, 1.4]] },
  beach: { s: ['#3fa0dc', '#fdeac0'], g: '#ecd7a0', p: 'pine*10,rock*8', d: 'rock*4', sea: 1 },
  coast: { s: ['#4a9ed6', '#f6e7c6'], g: '#c9b780', p: 'pine*14,rock*9', d: 'grassy*30', sea: 1 },
  yayoi: { s: ['#58a9d8', '#f8e8bc'], g: '#9fae58', p: 'granary*4,pit*5,tree*9,tower*2', d: 'grassy*60', f: 'mount' },
  paddy: { s: ['#4ea6dc', '#f4eec6'], g: '#8fae55', p: 'paddyf*12,farmhouse*4,tree*7', d: 'grassy*60', f: 'mount' },
  kofun: { s: ['#5aa6d2', '#fbe2b6'], g: '#a2ac5a', p: 'pit*4,tree*12,granary*2', d: 'grassy*60', f: 'mount', L: [['kofunhill', -16, -34, 0, 2.6]] },
  asuka: { s: ['#5ba4cf', '#fbdcb8'], g: '#b5b06c', p: 'hall*4,tree*9,maple*5', d: 'grassy*50', f: 'mount', L: [['pagoda', -11, -30, 0, 1.6], ['hall', 9, -31, 0, 1.6]] },
  nara: { s: ['#4f9fd2', '#ffe3bd'], g: '#cfb37c', p: 'hall*5,sakura*8,storehouse*3', d: 'grassy*30', f: 'mount', L: [['hall', 0, -33, 0, 2.4], ['pagoda', 17, -31, 0, 1.4]] },
  temple: { s: ['#6e9fc4', '#fbd3b0'], g: '#b7a877', p: 'maple*12,hall*3,lantern*8', d: 'grassy*40', f: 'mount', L: [['hall', 0, -31, 0, 2.1]] },
  heian: { s: ['#6aa6d4', '#fbdcd2'], g: '#d0b98c', p: 'machiya*2,palace*4,sakura*10', d: 'grassy*30', f: 'mount', L: [['palace', 0, -32, 0, 1.9]] },
  heianin: { s: ['#233a78', '#c98aa6'], g: '#8f9f78', p: 'sakura*14,palace*3,lantern*8', d: 'grassy*40', moon: 1, L: [['palace', 0, -32, 0, 1.9]] },
  kamakura: { s: ['#4c9bcc', '#f2e3bf'], g: '#a9a65f', p: 'buke*5,pine*14', d: 'grassy*60', f: 'mount', L: [['buke', 0, -30, 0, 1.9], ['torii', 13, -26, 0, 1.6]] },
  muromachi: { s: ['#5ea0c8', '#f8dcb4'], g: '#c0a873', p: 'machiya*7,pine*8,storehouse*2', d: 'grassy*30', f: 'mount', L: [['gatehouse', 0, -30, 0, 1.6]] },
  castle: { s: ['#458fc8', '#fbdfae'], g: '#b49c62', p: 'pine*10,buke*4,nobori*14', d: 'grassy*40', f: 'mount', L: [['castle', 0, -36, 0, 2.2]] },
  burn: { s: ['#35203a', '#f08040'], g: '#6f5a4a', p: 'ruin*12,fire*12', d: '', dim: .8 },
  ryukyu: { s: ['#2f9fe0', '#fdf0c8'], g: '#e8d6a2', p: 'palm*14,machiya*4', d: 'bush*8', sea: 1, L: [['gatehouse', 12, -30, 0, 1.5]] },
  europe: { s: ['#5c9fcf', '#fbe3c4'], g: '#c3ad86', p: 'euhouse*12,tree*7', d: 'grassy*16', L: [['church', -10, -34, 0, 1.6]] },
  port: { s: ['#3f98d2', '#fdeac8'], g: '#d2bb8a', p: 'storehouse*5,machiya*4,pine*5', d: '', sea: 1, L: [['galleon', 9, -33, .6, 2]] },
  edo: { s: ['#3a86c2', '#fbd9b8'], g: '#d6bc88', p: 'machiya*14,storehouse*3,sakura*5', d: 'grassy*10', f: 'fuji', L: [['gatehouse', 0, -31, 0, 1.4]] },
  edofarm: { s: ['#4b9fd4', '#f6eac2'], g: '#a6ab5c', p: 'farmhouse*6,field*6,pine*8', d: 'grassy*50', f: 'fuji' },
  paris: { s: ['#6c9cc8', '#f8d6c2'], g: '#c8bda6', p: 'euhouse*13,tree*6', d: '', L: [['arch', 0, -33, 0, 2.2]] },
  america: { s: ['#4c9cd8', '#fbe8c8'], g: '#a9b268', p: 'euhouse*7,tree*12,fence*6', d: 'grassy*50', L: [['diet', 0, -36, 0, 1.6]] },
  factory: { s: ['#7a8a98', '#e8c8a0'], g: '#a39a88', p: 'factory*7,barrel*6,crate*6', d: '', dim: .92 },
  meiji: { s: ['#5a9acb', '#fbdcc0'], g: '#c9b592', p: 'brick*9,gaslamp*10,tree*5', d: '', L: [['diet', 0, -36, 0, 1.7]] },
  meijifarm: { s: ['#4f9fd2', '#f8e8c0'], g: '#a8aa62', p: 'farmhouse*6,field*6,tree*6', d: 'grassy*50', f: 'mount' },
  taisho: { s: ['#6a9ac0', '#f6cfae'], g: '#c0ac8c', p: 'brick*6,machiya*6,gaslamp*9', d: '', L: [['brick', -8, -33, 0, 1.9], ['loco', 9, -25, 0, 1.5]] },
  newyork: { s: ['#7a90a4', '#e6cdb4'], g: '#a8a49a', p: 'bldg*14,bldg2*8,gaslamp*6', d: '', L: [['statuelib', 14, -32, 0, 2]], dim: .92 },
  manchuria: { s: ['#8a97a6', '#e8d2a8'], g: '#bfa566', p: 'brick*3,rock*10,drygrass*8', d: 'drygrass*60', L: [['loco', 0, -25, 0, 1.8]], dim: .9 },
  showa: { s: ['#7d93a8', '#e8d0b4'], g: '#a99c80', p: 'machiya*7,farmhouse*5,pine*5', d: 'grassy*20', dim: .88, L: [['loco', -10, -26, 0, 1.6]] },
  peace: { s: ['#5a92c8', '#ffd9c4'], g: '#93b06a', p: 'tree*16,lantern*8', d: 'grassy*80', L: [['bell', 0, -28, 0, 1]] },
  postwar: { s: ['#6aa2cc', '#f6dfc0'], g: '#b3a184', p: 'barrack*9,ruin*7,market*4', d: 'grassy*16' },
  farmland: { s: ['#4ba4dc', '#f6eec8'], g: '#93b056', p: 'field*8,paddyf*6,farmhouse*4,tree*6', d: 'grassy*60', f: 'mount' },
  modern60: { s: ['#4aa0dc', '#fce6cc'], g: '#b9b3a4', p: 'danchi*8,bldg2*5,tree*6', d: '', f: 'fuji', L: [['redtower', -13, -36, 0, 1.6], ['shinkansen', 8, -26, 0, 1.6]] },
  modern: { s: ['#3f9ae0', '#fdeadb'], g: '#b4b8b4', p: 'bldg*11,bldg2*7,tree*9,windmill*3', d: '' },
  berlin: { s: ['#5a7fae', '#f4cdb8'], g: '#a6a498', p: 'bldg2*6,euhouse*7,tree*5', d: '', L: [['arch', 0, -34, 0, 2.2]] },
  sea: { s: ['#2f93d8', '#fdecc6'], g: '#2f86b0', p: 'isle*10', d: '' },
  void: { s: ['#15122a', '#6a3f7a'], g: '#3c3458', p: 'ruin*8,lantern*10', d: '', dim: .85 },
};
PROPS.bell = () => [many(4, i => cyl(.16, .2, 3.6, '#e9e4d8', i % 2 ? 1.5 : -1.5, 0, i < 2 ? 1.5 : -1.5, 7)), ball(2.2, '#e9e4d8', 0, 3.6, 0, 1.1, .5, 1.1, 2), cyl(.4, .6, 1.2, '#7a8a5c', 0, 2, 0, 10)];

function skyDome(top, bot, moon) {
  const g = new T3.SphereGeometry(120, 20, 12), p = g.attributes.position, c = [], a = new T3.Color(top), b = new T3.Color(bot);
  for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, p.getY(i) / 62)); _c.copy(b).lerp(a, Math.pow(t, .75)); c.push(_c.r, _c.g, _c.b); }
  g.setAttribute('color', new T3.Float32BufferAttribute(c, 3));
  const r = new T3.Group(); r.add(new T3.Mesh(g, new T3.MeshBasicMaterial({ vertexColors: true, side: T3.BackSide, fog: false, depthWrite: false })));
  const sun = new T3.Mesh(new T3.CircleGeometry(moon ? 9 : 7, 32), new T3.MeshBasicMaterial({ color: moon ? '#fff3cf' : '#f0573c', fog: false, transparent: true, opacity: moon ? 1 : .85 }));
  sun.position.set(26, moon ? 40 : 27, -100); r.add(sun); return r;
}
function groundMesh(w, d, col, hf, z0 = 0, seg = 2.6) {
  const g0 = new T3.PlaneGeometry(w, d, Math.round(w / seg), Math.round(d / seg)); g0.rotateX(-Math.PI / 2); g0.translate(0, 0, z0);
  const p = g0.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hf(p.getX(i), p.getZ(i)));
  const g = g0.toNonIndexed(); g.computeVertexNormals(); const c = [];
  for (let i = 0; i < g.attributes.position.count; i += 3) { _c.set(col).multiplyScalar(.95 + srnd() * .1); for (let j = 0; j < 3; j++) c.push(_c.r, _c.g, _c.b); }
  g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); const m = new T3.Mesh(g, MAT); m.receiveShadow = true; return m;
}
const cloudG = bake([ball(2, '#ffffff', 0, 0, 0, 1.6, .5, 1), ball(1.4, '#ffffff', 2.3, -.1, .2, 1.3, .5, 1), ball(1.3, '#fdf6f2', -2.4, -.15, 0, 1.2, .45, 1)]);
const cloudM = new T3.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: .88 });

// 小さい同じ部品をまとめて1回で描く
function scatter(name, n, place) {
  const m = new T3.InstancedMesh(geo('p', name), MAT, n), v = new V3(), s = new V3();
  for (let i = 0; i < n; i++) { const [x, z, k = 1] = place(i); v.set(x, 0, z); s.setScalar(k * (.8 + srnd() * .5)); _mx.compose(v, _q.setFromEuler(_e.set(0, srnd() * 6.3, 0)), s); m.setMatrixAt(i, _mx); }
  m.receiveShadow = true; m.frustumCulled = false; return m;
}
const BIG = 'hall palace machiya buke farmhouse storehouse euhouse brick factory danchi bldg bldg2 pit granary barrack chinahall wall paddyf field ruin market fence'.split(' ');

// shape: arena(広場) run(一本道) sea(海) climb(空中)
function buildEnv(name, shape, len = 0) {
  const E = ENV[name] || ENV.edo, g = new T3.Group(), W = { g, E, shape, colliders: [], anim: [] }; seed = 11 + name.length * 97 + len;
  const sky = skyDome(E.s[0], E.s[1], E.moon); g.add(sky); W.sky = sky; W.fog = E.s[1];
  for (let i = 0; i < 9; i++) { const c = new T3.Mesh(cloudG, cloudM); c.position.set(-80 + srnd() * 160, 24 + srnd() * 20, -60 - srnd() * 45); c.scale.setScalar(1.6 + srnd() * 1.8); sky.add(c); }
  if (E.f && shape !== 'sea') for (let i = 0; i < (E.f === 'fuji' ? 1 : 7); i++) { const m = mesh('p', E.f, false); m.receiveShadow = false; if (E.f === 'fuji') { m.position.set(-34, -2, -88); m.scale.setScalar(1.7); } else { m.position.set(-84 + i * 28, -2, -80 - (i % 3) * 7); m.scale.setScalar(1.5 + (i % 3) * .5); } sky.add(m); }
  const list = E.p.split(',').filter(Boolean).map(s => s.split('*')).flatMap(([n, k]) => Array(+k).fill(n));
  const put = (n, x, z, ry, s = 1, y = 0) => { const m = mesh('p', n); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); g.add(m); return m; };
  if (shape === 'sea' || (E.sea && shape === 'arena')) {
    const zc = shape === 'sea' ? -len / 2 : -62, m = groundMesh(150, shape === 'sea' ? len + 160 : 80, '#2f8fbd', () => 0, zc, 5); m.position.y = shape === 'sea' ? 0 : -.35; g.add(m);
    const foam = scatter('grassy', 1, () => [0, 0]); foam.visible = false; g.add(foam);
    W.anim.push(t => { m.position.y = (shape === 'sea' ? -.05 : -.35) + Math.sin(t * 1.3) * .07; });
  }
  if (shape === 'arena') {
    const R = 21, hf = (x, z) => { const r = Math.hypot(x, z); return r < R + 3 ? -.02 : E.sea && z < -18 ? -1.4 : Math.min(2.2, (r - R - 3) * .1) + Math.sin(x * .5) * Math.cos(z * .4) * .35; };
    g.add(groundMesh(110, 100, E.g, hf, -8)); W.R = R;
    list.forEach((n, i) => {
      for (let t = 0; t < 12; t++) {
        const a = srnd() * Math.PI * 2, r = R + 4 + srnd() * 15 + (BIG.includes(n) ? 2 : 0), x = Math.cos(a) * r * 1.15, z = Math.sin(a) * r;
        if (z > 9 && Math.abs(x) < 30) continue; if (E.sea && z < -14) continue; if (E.L && z < -20 && Math.abs(x) < 16) continue;
        put(n, x, z, BIG.includes(n) ? Math.atan2(-x, -z) : srnd() * 6, (BIG.includes(n) ? 1.15 : .9) + srnd() * .4, hf(x, z) - .1); break;
      }
    });
    (E.L || []).forEach(([n, x, z, ry, s]) => { const m = put(n, x, z, ry, s, -.2); if (/galleon|blackship|ship/.test(n)) m.position.y = -.4; });
    (E.d || '').split(',').filter(Boolean).forEach(s => { const [n, k] = s.split('*'); if (n === 'rock' || n === 'snowrock' || n === 'bush') return; g.add(scatter(n, +k, () => { const a = srnd() * 6.3, r = 4 + srnd() * 26; return [Math.cos(a) * r, Math.sin(a) * r * (srnd() < .5 ? 1 : .9) - 2]; })); });
  } else if (shape === 'run' || shape === 'sea') {
    if (shape === 'run') {
      g.add(groundMesh(90, len + 90, E.g, (x, z) => Math.abs(x) < 8 ? 0 : Math.min(3, (Math.abs(x) - 8) * .12) + Math.sin(x * .6 + z * .3) * .3, -len / 2, 3));
      const road = new T3.Mesh(new T3.PlaneGeometry(12, len + 80), new T3.MeshLambertMaterial({ color: new T3.Color(E.g).lerp(new T3.Color('#fff4dc'), .28) })); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, -len / 2); road.receiveShadow = true; g.add(road);
      (E.d || '').split(',').filter(Boolean).forEach(s => { const [n, k] = s.split('*'); g.add(scatter(n, +k * 2, () => [(srnd() < .5 ? -1 : 1) * (6.6 + srnd() * 9), 20 - srnd() * (len + 50)])); });
    }
    const step = shape === 'sea' ? 13 : 5.2; let k = 0;
    for (let z = 8; z > -len - 34; z -= step) for (const s of [-1, 1]) { const n = list[(k * 7 + (s > 0 ? 3 : 0)) % list.length]; k++; const big = BIG.includes(n), x = s * (shape === 'sea' ? 17 + srnd() * 24 : (big ? 11.5 : 9) + srnd() * 6); put(n, x, z + srnd() * 2, big ? (s < 0 ? Math.PI / 2 : -Math.PI / 2) : srnd() * 6, .95 + srnd() * .4, shape === 'sea' ? -.1 : (Math.abs(x) - 8) * .1); }
    if (shape === 'run' && E.L) { const [n, , , , s] = E.L[0]; put(n, 0, -len - 32, 0, s); }
  } else if (shape === 'climb') {
    g.add(groundMesh(120, 150, E.g, (x, z) => -1.2 + Math.sin(x * .3) * Math.cos(z * .3) * .5, -40, 5));
    list.concat(list).forEach((n, i) => { const s = i % 2 ? 1 : -1, x = s * (9 + srnd() * 26), z = 12 - srnd() * 80; put(n, x, z, BIG.includes(n) ? -s * Math.PI / 2 : srnd() * 6, 1 + srnd() * .5, -1.2); });
  }
  return W;
}
function disposeEnv(W) { W.g.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && ![...geoCache.values()].includes(o.geometry) && o.geometry !== cloudG && !Object.values(humanCache).some(h => Object.values(h).includes(o.geometry)) && !Object.values(tokiG || {}).includes(o.geometry) && !Object.values(wasureG || {}).includes(o.geometry)) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } }); }
