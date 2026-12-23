// Prépare le dossier d'un film à partir du modèle : node outils/nouveau.mjs <film> id:durée id:durée …
// Relancé sur un film existant, il remet à jour les fichiers partagés et la liste des scènes, sans toucher aux scènes écrites.
import fs from 'node:fs';
const [film, ...S] = process.argv.slice(2), M = 'modele/modules/';
fs.mkdirSync(film + '/modules', { recursive: true }); fs.cpSync('modele/assets', film + '/assets', { recursive: true });
for (const f of fs.readdirSync(M)) if (!/^scene/.test(f)) fs.copyFileSync(M + f, film + '/modules/' + f);
const j = JSON.parse(fs.readFileSync(M + 'scenes.json', 'utf8'));
j.scenes = S.map((s, i) => { const [id, dur, cut] = s.split(':'); return { id, name: id, dur: +dur, ...(i && !cut ? { enter: 'fade' } : {}) }; });
fs.writeFileSync(film + '/modules/scenes.json', JSON.stringify(j, null, 1)); console.log(film, j.scenes.length, 'scènes,', j.scenes.reduce((a, s) => a + s.dur, 0), 's');
