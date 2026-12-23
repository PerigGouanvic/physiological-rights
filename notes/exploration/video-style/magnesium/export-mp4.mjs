// node export-mp4.mjs <dossier du film> <dossier de sortie> <image de début> <image de fin> : dessine les images de la vidéo avec le lecteur Motion
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire('/opt/node-tools/node_modules/x.js')('playwright-core');
const [dir, out, a, b] = process.argv.slice(2), O = 'https://motion-stills.invalid/', fps = 30;
const K = { css: 'css', js: 'js', json: 'json' }, M = { woff2: 'font/woff2', jpg: 'image/jpeg' }, ext = n => n.split('.').pop();
const files = { title: 'film', script: 'window.CUT = kit.scenes();', modules: fs.readdirSync(dir + '/modules').map(n => ({ name: n, kind: K[ext(n)], text: fs.readFileSync(dir + '/modules/' + n, 'utf8') })), assets: fs.readdirSync(dir + '/assets').map(n => ({ name: n, mime: M[ext(n)], base64: fs.readFileSync(dir + '/assets/' + n).toString('base64') })) };
const br = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text'] }), p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await p.route('**/*', r => { const u = r.request().url().split(/[?#]/)[0]; if (/^(data|blob):/.test(u)) return r.continue(); const f = u.startsWith(O) && path.join(dir, u.slice(O.length)); return f && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort(); });
await p.goto(O + 'index.html#tools'); await p.waitForFunction(() => typeof window.__animation === 'object');
const res = await p.evaluate(f => window.__animation.load(f), files); if (res.error) throw new Error(JSON.stringify(res.error)); const t0 = Date.now();
for (let i = +a; i < Math.min(+b, Math.round(res.meta.duration * fps)); i++) { const u = await p.evaluate(t => window.__animation.frame(t, { scale: 1, type: 'image/jpeg' }), i / fps); fs.writeFileSync(out + '/' + String(i).padStart(5, '0') + '.jpg', Buffer.from(u.split(',')[1], 'base64')); }
console.log(res.meta.duration, (Date.now() - t0) / (b - a), 'ms/image'); await br.close();
