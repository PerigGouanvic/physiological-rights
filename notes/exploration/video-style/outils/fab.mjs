// La fabrique. Aucune dépendance à installer : Chromium, Playwright et ffmpeg sont déjà sur la machine cloud.
//   node fab.mjs durees  <film>                              début de chaque scène, durée totale
//   node fab.mjs images  <film> <dossier> 1,4.5,12           images de contrôle + planche.jpg (0 = quatre par scène)
//   node fab.mjs film    <film> <sortie.mp4> [musique.m4a]   le film entier, sur tous les cœurs
//   node fab.mjs textes  <film>                              tout ce qui est écrit à l'écran, scène par scène, et les débordements
// Version française : écrire <film>:fr. Les textes viennent de <film>/fr.json, les dessins restent communs (README, partie 13).
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync, execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const req = p => { try { return createRequire(p)('playwright'); } catch { return null; } };
const g = () => { try { return execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim() + '/x.js'; } catch { return '/x.js'; } };
let pw = req(import.meta.url) || req('/opt/node-tools/node_modules/x.js'); if (!pw) { try { pw = createRequire('/opt/node-tools/node_modules/x.js')('playwright-core'); } catch { pw = req(g()); } }
const [cmd, nom, out, arg] = process.argv.slice(2), dir = nom.replace(/:fr$/, ''), FR = nom.endsWith(':fr') ? JSON.parse(fs.readFileSync(dir + '/fr.json', 'utf8')) : null, HERE = path.dirname(fileURLToPath(import.meta.url)), FPS = 30;
const read = f => fs.readFileSync(path.join(dir, f), 'utf8'), meta = JSON.parse(read('modules/scenes.json')), total0 = meta.scenes.reduce((a, s) => a + s.dur, 0);
if (cmd === 'durees') { let t = 0; for (const s of meta.scenes) { console.log(t.toFixed(2).padStart(7), s.id, '(' + s.dur + ' s)'); t += s.dur; } console.log('total', t.toFixed(2)); process.exit(); }
const js = fs.readdirSync(dir + '/modules').filter(n => n.endsWith('.js') && !/^score/.test(n)), order = [...js.filter(n => n === 'shared.js'), ...js.filter(n => /^shared-/.test(n)), ...js.filter(n => /^scene-/.test(n))];
// chaque texte anglais de fr.json doit se trouver dans le code, sinon le film anglais a changé et la version française n'est plus à jour
const src = Object.fromEntries(order.map(n => [n, read('modules/' + n)])); let perdu = 0;
if (FR) { for (const [en, fr] of [...FR.textes].sort((a, b) => b[0].length - a[0].length)) { let vu = 0; for (const n of order) for (const [a, b] of [["'" + en + "'", "'" + fr + "'"], [en, fr]]) if (src[n].includes(a)) { vu++; src[n] = src[n].split(a).join(b); break; } if (!vu) { perdu++; console.log('INTROUVABLE dans le film anglais :', en); } } if (perdu) process.exit(1); if (src['shared-9-outils.js']) src['shared-9-outils.js'] = src['shared-9-outils.js'].replace('physiological-rights.org</p>', 'physiological-rights.org/fr</p>'); }
const mime = { woff2: 'font/woff2', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml' }, assets = Object.fromEntries(fs.readdirSync(dir + '/assets').filter(n => mime[n.split('.').pop()]).map(n => [n, 'data:' + mime[n.split('.').pop()] + ';base64,' + fs.readFileSync(dir + '/assets/' + n).toString('base64')]));
const tag = (n, s) => '<script>/* ' + n + ' */\n' + s.replace(/<\/script/g, '<\\/script') + '\n</script>';
const html = '<!doctype html><html lang="' + (FR ? 'fr' : 'en') + '"><meta charset="utf-8"><style>html,body{margin:0}#stage{position:relative;width:1080px;height:1920px;overflow:hidden;background:' + meta.background + ';line-height:1.5}.scene{position:absolute;inset:0;overflow:hidden}</style><style>' + read('modules/base.css') + '</style><div id="stage"></div>'
  + tag('film', 'window.FILM=' + JSON.stringify({ meta, assets, fr: !!FR, cale: !!FR?.cale })) + tag('lecteur', fs.readFileSync(HERE + '/lecteur.js', 'utf8')) + order.map(n => tag(n, '{\n' + src[n] + '\n}')).join('');
const br = await pw.chromium.launch({ executablePath: fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text'] }); let bad = 0;
const open = async () => { const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => { bad++; console.log('ERREUR', e.message); }); await p.setContent(html); await p.evaluate(() => film.load()); return p; };
const shot = async (p, t, file, quality = 93) => { await p.evaluate(t => film.frame(t), t); await p.screenshot({ path: file, type: 'jpeg', quality }); };
// en français, une scène dure plus longtemps quand il y a plus à lire : c'est la page qui le calcule
let total = total0; if (FR) { const p = await open(); const D = await p.evaluate(() => film.list.map(s => s.dur)); meta.scenes.forEach((s, i) => { s.dur = D[i]; }); if (cmd === 'durees-fr') for (const v of await p.evaluate(() => [...(window.VITE || []), ...film.list.flatMap(s => { const L = [...s.box.querySelectorAll('.words > .line')].map(e => e.textContent), n = L.join(' ').trim().split(/ +/).length; return s.dur / n < .4 ? [s.id + ' (' + s.dur + ' s, ' + n + ' mots en tout)'] : []; })])) console.log('RAPIDE', v); total = D.reduce((a, d) => a + d, 0); await p.close(); }
if (cmd === 'durees-fr') { let t = 0; for (const s of meta.scenes) { console.log(t.toFixed(2).padStart(7), s.id, '(' + s.dur + ' s)'); t += s.dur; } console.log('total', t.toFixed(2)); }
if (cmd === 'textes') { const p = await open(); for (const r of await p.evaluate(() => film.textes())) console.log(r); await p.close(); }
if (cmd === 'images') {
  fs.mkdirSync(out, { recursive: true }); let T = arg && arg !== '0' ? arg.split(',').map(Number) : [], s0 = 0; if (!T.length) for (const s of meta.scenes) { T.push(...[.2, .45, .7, .95].map(k => +(s0 + s.dur * k).toFixed(1))); s0 += s.dur; }
  const n = Math.min(4, os.cpus().length, T.length), F = T.map(t => path.join(out, 's' + t.toFixed(1).padStart(6, '0') + '.jpg'));
  await Promise.all(Array.from({ length: n }, async (_, w) => { const p = await open(); for (let i = w; i < T.length; i += n) await shot(p, T[i], F[i]); await p.close(); }));
  const c = Math.min(8, T.length), p = await br.newPage({ viewport: { width: c * 246, height: 10 } }); // toute la planche en une image
  await p.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(' + c + ',240px);gap:6px;background:#000;font:16px sans-serif;color:red">' + F.map((f, i) => '<div style="position:relative"><img width="240" src="data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64') + '"><b style="position:absolute;left:4px;top:2px">' + T[i] + '</b></div>').join('')); await p.screenshot({ path: path.join(out, 'planche.jpg'), type: 'jpeg', quality: 88, fullPage: true });
  console.log(T.length, 'images,', path.join(out, 'planche.jpg'));
} else if (cmd === 'film') {
  const N = Math.round(total * FPS), tmp = fs.mkdtempSync(path.join(path.dirname(path.resolve(out)), 'images-')), n = Math.min(4, os.cpus().length), t0 = Date.now(); let next = 0, done = 0;
  await Promise.all(Array.from({ length: n }, async () => { const p = await open(); while (next < N) { const a = next; next += 60; for (let i = a; i < Math.min(N, a + 60); i++) { await shot(p, i / FPS, path.join(tmp, String(i).padStart(5, '0') + '.jpg')); if (++done % 600 === 0) console.log(done + '/' + N, Math.round((Date.now() - t0) / 1000) + ' s'); } } }));
  const r = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-framerate', String(FPS), '-i', tmp + '/%05d.jpg', ...(arg ? ['-i', arg, '-map', '0:v', '-map', '1:a', '-c:a', 'copy'] : []), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: 'inherit' });
  if (r.status === 0) fs.rmSync(tmp, { recursive: true }); console.log(r.status === 0 ? out + ', ' + N + ' images, ' + Math.round((Date.now() - t0) / 1000) + ' s' : 'ffmpeg a échoué, images gardées dans ' + tmp);
}
await br.close(); process.exit(bad ? 1 : 0);
