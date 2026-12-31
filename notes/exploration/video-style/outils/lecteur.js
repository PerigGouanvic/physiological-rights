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
// Version française : une phrase reste au moins 0,35 s par mot (et 2,5 s), sinon toute la scène ralentit d'autant ;
// et elle rapetisse, de 92 à 70 px, si elle dépasse trois lignes.
const lire = (list, dur) => Math.max(1, ...list.map(([h, a, b]) => { const n = h.replace(/<[^>]*>/g, ' ').trim().split(/ +/).length; return Math.max(2.5, n * .35) / ((b ?? dur) - a); }));
window.kit = base;
window.film = {
  async load() {
    const stage = document.getElementById('stage'); let start = 0; this.list = [];
    await Promise.all(Object.entries(FILM.meta.fonts).flatMap(([v, f]) => { stage.style.setProperty('--' + v, "'" + f.family + "'"); return f.files.map(async x => { const F = new FontFace(f.family, 'url(' + FILM.assets[x.file] + ')', { weight: String(x.weight), style: x.style || 'normal' }); await F.load(); document.fonts.add(F); }); }));
    for (const s of FILM.meta.scenes) {
      const def = SCENES[s.id]; if (!def) throw new Error('scène absente : ' + s.id);
      const box = document.createElement('div'); box.className = 'scene'; stage.append(box);
      const kit = { ...base, stage: box, start, dur: s.dur }; let k = 1;
      if (FILM.fr) { const say = W.say; W.say = (c, list) => { if (!FILM.cale) k = Math.max(k, lire(list, s.dur)); else for (const [h, a, b] of list) { const n = h.replace(/<[^>]*>/g, ' ').trim().split(/ +/).length, v = ((b ?? s.dur) - a) / n; if (v < .34) (window.VITE ||= []).push(s.id + ' : ' + v.toFixed(2) + ' s par mot : ' + h); } const f = say(c, list); for (const e of box.querySelectorAll('.words > .line:not([style])')) for (let z = 92; e.offsetHeight > z * 1.04 * 3.2 && z > 70;) e.style.fontSize = (z -= 2) + 'px'; return f; }; await def.init(kit); W.say = say; k = FILM.cale ? 1 : Math.ceil(k * s.dur * 2) / 2 / s.dur; } else await def.init(kit);
      this.list.push({ ...s, dur: s.dur * k, k, def, box, kit, start }); start += s.dur * k;
    }
    await Promise.all([...document.images].map(i => i.decode())); this.duration = start; return start;
  },
  textes() {
    const R = []; for (const s of this.list) { this.list.forEach(x => { x.box.style.display = x === s ? '' : 'none'; }); s.box.style.opacity = 1; s.def.render(s.dur / s.k - .05, s.kit); R.push('-- ' + s.id + ' (' + s.dur + ' s)'); const vu = new Set(), w = document.createTreeWalker(s.box, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode, t = n.data.trim(); if (!t || vu.has(t)) continue; vu.add(t); const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); R.push('   ' + t + (b.right > 985 || b.left < 40 ? '   <<< x ' + Math.round(b.left) + ' à ' + Math.round(b.right) : '')); } }
    return R;
  },
  // l'image du film à l'instant T ; en fondu, la scène d'avant reste dessous sur sa dernière image
  frame(T) {
    const L = this.list; let k = L.findIndex(s => T < s.start + s.dur); if (k < 0) k = L.length - 1;
    const s = L[k], p = k && s.enter === 'fade' ? clamp01((T - s.start) / FADE) : 1;
    L.forEach((x, i) => { const on = i === k || p < 1 && i === k - 1; x.box.style.display = on ? '' : 'none'; if (on) { x.box.style.opacity = i === k ? base.eio(p) : 1; x.def.render((i === k ? T - x.start : x.dur) / x.k, x.kit); } });
  }
};
