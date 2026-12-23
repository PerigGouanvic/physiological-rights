// Le lecteur, dans la page. Il donne aux scènes ce qu'elles demandent à `kit`, et rien de plus.
// Une scène : kit.scene('id', { init(kit) {…}, render(t, kit) {…} }). t = secondes depuis le début de la scène.
// render doit pouvoir être appelé dans n'importe quel ordre : ni minuterie, ni animation CSS, ni Math.random.
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x, SCENES = {}, FADE = .6;
const base = {
  clamp01, seg: (t, a, b) => clamp01((t - a) / (b - a)), lerp: (a, b, p) => a + (b - a) * p,
  ei: x => clamp01(x) ** 3, eo: x => 1 - (1 - clamp01(x)) ** 3, eio: x => (x = clamp01(x)) < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2,
  // hasard rejouable (générateur congruentiel de Numerical Recipes) : même graine, même dessin
  rng: seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; },
  h: html => { const d = document.createElement('div'); d.innerHTML = html.trim(); if (d.children.length === 1) return d.firstElementChild; d.style.display = 'contents'; return d; },
  assets: { has: n => n in FILM.assets, url: n => { if (!FILM.assets[n]) throw new Error('image absente : ' + n); return FILM.assets[n]; } },
  score: () => {}, scene: (id, def) => { SCENES[id] = def; }
};
window.kit = base;
window.film = {
  async load() {
    const stage = document.getElementById('stage'); let start = 0; this.list = [];
    await Promise.all(Object.entries(FILM.meta.fonts).flatMap(([v, f]) => { stage.style.setProperty('--' + v, "'" + f.family + "'"); return f.files.map(async x => { const F = new FontFace(f.family, 'url(' + FILM.assets[x.file] + ')', { weight: String(x.weight), style: x.style || 'normal' }); await F.load(); document.fonts.add(F); }); }));
    for (const s of FILM.meta.scenes) {
      const def = SCENES[s.id]; if (!def) throw new Error('scène absente : ' + s.id);
      const box = document.createElement('div'); box.className = 'scene'; stage.append(box);
      const kit = { ...base, stage: box, start, dur: s.dur }; await def.init(kit);
      this.list.push({ ...s, def, box, kit, start }); start += s.dur;
    }
    await Promise.all([...document.images].map(i => i.decode())); this.duration = start; return start;
  },
  // l'image du film à l'instant T ; en fondu, la scène d'avant reste dessous sur sa dernière image
  frame(T) {
    const L = this.list; let k = L.findIndex(s => T < s.start + s.dur); if (k < 0) k = L.length - 1;
    const s = L[k], p = k && s.enter === 'fade' ? clamp01((T - s.start) / FADE) : 1;
    L.forEach((x, i) => { const on = i === k || p < 1 && i === k - 1; x.box.style.display = on ? '' : 'none'; if (on) { x.box.style.opacity = i === k ? base.eio(p) : 1; x.def.render(i === k ? T - x.start : x.dur, x.kit); } });
  }
};
