const { seg, eo, eio, ei, lerp } = kit, C = [490, 1105], N = 18;
// le foie et sa couronne de jetons (le glutathion)
W.RING = i => { const a = (i * 360 / N - 90) * Math.PI / 180; return [C[0] + 372 * Math.cos(a), C[1] + 262 * Math.sin(a)]; };
W.liver = (kit, id, scene, more = '', html = '') => { const b = W.beast(kit, id + 'l', 'liver', C[0] - 240, C[1] - 246, 480, 3), D = W.draw(kit, scene, '', b.svg + Array.from({ length: N }, () => '<g class="' + id + '-g">' + W.token(id + '-k', 34) + '</g>').join('') + more, html); b.bind(D.root); const g = D.q(id + '-g'); return { D, b, tok(i, p, s = 1) { W.at(g[i], ...W.RING(i), 0, Math.max(.001, s)); g[i].style.opacity = p; } }; };
const ORD = [0, 7, 13, 3, 10, 16, 5, 1, 12, 8, 15, 4, 17, 9, 2, 11, 6, 14], XT = 12;
kit.scene('shield', {
  init(kit) { this.L = W.liver(kit, 'sh', 'shield', Array.from({ length: N + XT }, () => '<circle class="sh-b" r="19" style="fill:var(--main)"/>').join('')); this.k = this.L.D.q('sh-b'); this.s = W.say(kit, [['The liver has a shield called glutathione.', .1, 3.6], ['The overdose uses it up.', 3.8]]); },
  render(t, kit) { this.s(t);
    ORD.forEach((i, n) => { const a = 3.6 + n * .13, hit = a + .55, [x, y] = W.RING(i), p = ei(seg(t, a, hit)), q = seg(t, hit, hit + .35), dx = x - C[0], dy = y - C[1]; this.L.tok(i, eo(seg(t, .5 + i * .07, .9 + i * .07)) * (1 - q), 1 + .25 * q); const b = this.k[n]; W.at(b, C[0] + dx * lerp(1.42, 1.08, p), C[1] + dy * lerp(1.5, 1.1, p), 0, 1 - q); b.style.opacity = seg(t, a, a + .15) * (1 - q); });
    for (let n = 0; n < XT; n++) { const a = 6 + n * .1, w = (n * 360 / XT + 12) * Math.PI / 180, p = eio(seg(t, a, a + .9)), b = this.k[N + n], r = lerp(1.35, n % 2 ? .4 : .52, p); W.at(b, C[0] + 372 * r * Math.cos(w), C[1] + 20 * p + 262 * r * Math.sin(w), 0, 1); b.style.opacity = seg(t, a, a + .15); }
    this.L.b.set(.97 - .85 * eio(seg(t, 6.6, 8.6)), kit.start + t); }
});
