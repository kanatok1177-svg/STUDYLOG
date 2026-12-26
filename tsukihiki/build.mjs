// src/ をまとめて、1つの HTML(tsukihiki.html)にする
import { build } from 'esbuild';
import fs from 'node:fs';
import subsetFont from 'subset-font';
const rd = (f) => fs.readFileSync(new URL(f, import.meta.url));
const files = fs.readdirSync(new URL('src/', import.meta.url)); let txt = files.map((f) => rd('src/' + f).toString()).join('');
const chars = [...new Set(txt + '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz%/.,:-+!?()「」『』。、・…—―〜 ')].filter((c) => c > '\u001f').join('');
const font = async (name, file, w) => { const b = await subsetFont(rd('node_modules/@fontsource/' + file), chars, { targetFormat: 'woff2' }); console.log(name, w, (b.length / 1024 | 0) + 'KB'); return `@font-face{font-family:"${name}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b.toString('base64')}) format("woff2")}`; };
const fonts = (await Promise.all([font('Kai', 'kaisei-decol/files/kaisei-decol-japanese-700-normal.woff2', 700), font('Maru', 'zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2', '500 700')])).join('\n');
const r = await build({ entryPoints: [new URL('src/main.js', import.meta.url).pathname], bundle: true, minify: true, format: 'iife', target: 'es2021', write: false, legalComments: 'none' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'), css = rd('src/style.css').toString().replace('/*FONTS*/', () => fonts);
const html = rd('src/index.html').toString().replace('/*CSS*/', () => css).replace('/*JS*/', () => js);
fs.writeFileSync(new URL('tsukihiki.html', import.meta.url), html); console.log('tsukihiki.html', (html.length / 1024 | 0) + 'KB');
