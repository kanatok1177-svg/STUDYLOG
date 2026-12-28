// 使い方: node build.mjs  → index.html を作り直す（追加インストール不要）
import { readFileSync as r, writeFileSync, readdirSync } from 'node:fs';
const d = new URL('.', import.meta.url), f = p => r(new URL(p, d), 'utf8');
const data = readdirSync(new URL('data/', d)).filter(n => n.endsWith('.txt')).sort().map(n => f('data/' + n)).join('\n');
const game = ['data', 'props', 'env', 'audio', 'game', 'ui'].map(n => f(`src/${n}.js`)).join('\n');
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const html = f('src/page.html').replace('/*THREE*/', () => safe(f('vendor/three.iife.js'))).replace('/*GAME*/', () => safe('const DATA = ' + JSON.stringify(data).replace(/\\n/g, '\\n\\\n') + ';\n' + game));
writeFileSync(new URL('index.html', d), html); console.log('index.html', (html.length / 1024).toFixed(0) + 'K文字');
