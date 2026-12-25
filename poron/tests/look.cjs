// 見た目かくにん用: node tests/look.cjs 出力先
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2]; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true }); const p = await c.newPage(); p.on('console', m => m.type() !== 'log' && console.log(m.type(), m.text())); p.on('pageerror', e => console.log('ERR', e.stack));
  await p.goto('file://' + path.resolve(__dirname, '../index.html') + '#test'); await p.waitForTimeout(2500); await p.screenshot({ path: out + '/title.png' });
  await p.evaluate(() => { window.__hold = 1; });
  const views = JSON.parse(process.argv[3] || '[]');
  for (const [n, step, x, z, yaw, pitch, dist] of views) { await p.evaluate(([step, x, z, yaw, pitch, dist]) => { const t = __t; t.start({ step, got: ['sheep'], bells: [], fans: [2, 3, 2], pos: [x, z], hat: false }); t.view.yaw = yaw; t.hero.yaw = yaw; if (dist) t.view.dist = dist; for (let i = 0; i < 40; i++) { t.view.yaw = yaw; t.view.pitch = pitch; t.input; t.update(.03); } t.render(); console.log; }, [step, x, z, yaw, pitch, dist]); await p.screenshot({ path: `${out}/${n}.png` }); }
  console.log(await p.evaluate(() => JSON.stringify(__t.info.render))); await b.close();
})();
