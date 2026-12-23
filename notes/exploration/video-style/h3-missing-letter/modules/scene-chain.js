const { seg, eo, eio, lerp } = kit, AA = 'ACDEFGHIKLMNPQRSTVWY';
const B = []; { let r = 128, a = -.4; for (let i = 0; i < 20; i++) { B.push([r, a]); const d = 97 / r; a += d; r += 19 * d; } }
kit.scene('chain', {
  init(kit) { this.D = W.draw(kit, 'chain', '', '<path class="ch-l" fill="none" stroke-width="13" stroke-linejoin="round" style="stroke:var(--main)"/><path class="ch-l" fill="none" stroke-width="5" stroke-linejoin="round" style="stroke:var(--card)"/>' + [...AA].map(l => W.tile(kit, 'ch-t', l, 88, l === 'G')).join('')); this.t = this.D.q('ch-t'); this.b = this.D.q('ch-t-b'); this.l = this.D.q('ch-l'); this.D.q('ch-t-g').forEach(e => { e.style.fill = 'var(--card)'; });
    this.s = W.say(kit, [['Your tissues write proteins this way,', .1, 3.3], ['with twenty letters called amino acids.', 3.5]]); },
  render(t) { this.s(t); const P = this.t.map((e, i) => { const row = Math.floor(i / 5), c = row % 2 ? 4 - i % 5 : i % 5, g = [170 + c * 170, 760 + row * 180], p = eio(seg(t, 2.2 + i * .07, 4.4 + i * .07)), [r, a] = B[i], w = a + .16 * (t - 2.2) * p, q = eo(seg(t, .3 + i * .06, .7 + i * .06)), x = lerp(g[0], 510 + r * Math.cos(w), p), y = lerp(g[1], 1060 + r * Math.sin(w), p); W.at(e, x, y, 0, .6 + .4 * q); e.style.opacity = q; this.b[i].setAttribute('rx', lerp(11, 44, p).toFixed(1)); e.firstElementChild.setAttribute('rx', lerp(11, 44, p).toFixed(1)); return [x, y]; });
    const d = 'M' + P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'); this.l.forEach(e => { e.setAttribute('d', d); e.style.opacity = eo(seg(t, 1.5, 2.2)); }); }
});
