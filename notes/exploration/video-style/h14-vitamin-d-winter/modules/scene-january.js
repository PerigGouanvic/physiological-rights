const { seg, eo, eio, lerp } = kit;
// un soleil gravé, centré en 0,0 ; des rayons autour
W.sun = (kit, id) => { const R = kit.rng(11); let h = ''; for (let y = -92; y < 96; y += 10) h += W.stroke(W.ripple(R, -100, 100, y, 1.4, .3), 1.8, 'light');
  return '<g class="' + id + '"><clipPath id="' + id + '-k"><circle r="84"/></clipPath><circle r="86" style="fill:var(--card)"/><circle r="86" opacity=".28" style="fill:var(--light)"/><g clip-path="url(#' + id + '-k)">' + h + '</g><circle r="86" fill="none" stroke-width="5" style="stroke:var(--main)"/>' + W.rays(kit, id + '-r', 0, 0, 108, 172, 0, 345, 24) + '</g>'; };
// ce qui passe sous l'horizon ne se voit pas
W.rise = (id, c, sun, y) => '<clipPath id="' + id + '-hz"><rect width="1080" height="' + y + '"/></clipPath><g clip-path="url(#' + id + '-hz)"><g class="' + c + '">' + sun + '</g></g>';
// des rayons parallèles, du soleil à la main ; set(T, p, opacité)
W.beams = (id, L) => ({ svg: L.map(([a, b, c, d]) => '<path class="' + id + '" d="M' + a + ' ' + b + 'L' + c + ' ' + d + '" fill="none" stroke-width="6" stroke-linecap="round" style="stroke:var(--light)"/>').join(''), bind(root) { this.e = [...root.querySelectorAll('.' + id)]; return this; },
  set(T, p) { this.e.forEach((e, i) => { const [a, b, c, d] = L[i], q = kit.clamp01(p * 1.3 - i * .06), n = Math.hypot(c - a, d - b); e.setAttribute('d', 'M' + a + ' ' + b + 'L' + lerp(a, c, q).toFixed(1) + ' ' + lerp(b, d, q).toFixed(1)); e.style.strokeDasharray = '46 24'; e.style.strokeDashoffset = (-T * 90).toFixed(1); e.style.opacity = q > 0 ? .9 : 0; }); } });
// le tableau commun : soleil bas à gauche (ou haut), main ouverte à droite, posée sur l'horizon
W.skin = (kit, id, scene, sx, sy, L, more = '') => { const h = W.hand(kit, id + 'h'), b = W.beams(id + 'b', L), D = W.draw(kit, scene, '', W.rise(id, id + '-s', W.sun(kit, id + 's'), 1408) + b.svg + '<g transform="translate(710 1090) rotate(4) scale(1.12)">' + h.svg + '</g>' + W.floor(kit, 1408), more); h.bind(D.root); b.bind(D.root); const s = D.q(id + '-s')[0], r = D.q(id + 's-r'); return { D, h, b, r, sun(x, y) { W.at(s, x, y); } }; };
W.LOW = [0, 1, 2, 3, 4].map(i => [346, 1140 + i * 24, [528, 556, 604, 634, 640][i], 1036 + i * 58]);
kit.scene('january', {
  init(kit) { this.K = W.skin(kit, 'ja', 'january', 0, 0, W.LOW); this.K.h.set(0); this.s = W.say(kit, [['Boston, a cloudless day in January.', .1]]); },
  render(t, kit) { this.s(t); const p = eio(seg(t, .2, 3.4)); this.K.sun(210, lerp(1390, 1190, p)); W.shine(this.K.r, seg(t, .8, 3), kit.start + t); this.K.b.set(kit.start + t, eio(seg(t, 3.4, 5.4))); }
});
