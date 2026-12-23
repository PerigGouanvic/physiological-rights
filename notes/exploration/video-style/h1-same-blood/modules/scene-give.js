const { seg, eo, eio } = kit, N = 10, P = i => [146 + (i % 5) * 178, i < 5 ? 960 : 1330];
kit.scene('give', {
  init(kit) {
    const c = this.c = W.crowd(kit, 'giv', N); this.T = Array.from({ length: N }, (_, i) => W.tube(kit, 'gi' + i, 38, 150));
    this.D = W.draw(kit, 'give', '', c.svg + this.T.map((t, i) => { const [x, y] = P(i); return '<path class="gi-l" pathLength="1" d="M' + (x + 44) + ' ' + (y - 128) + 'C' + (x + 62) + ' ' + (y - 172) + ' ' + (x + 86) + ' ' + (y - 186) + ' ' + (x + 86) + ' ' + (y - 142) + '" fill="none" stroke-width="5" stroke-linecap="round" style="stroke:var(--accent)"/><g transform="translate(' + (x + 86) + ' ' + (y - 152) + ')">' + t.svg + '</g>'; }).join(''));
    c.bind(this.D.root); this.T.forEach(t => t.bind(this.D.root)); this.l = this.D.q('gi-l'); this.s = W.say(kit, [['Ten healthy adults give blood.', .1]]);
  },
  render(t) { this.s(t); for (let i = 0; i < N; i++) { const [x, y] = P(i), a = .7 + i * .16, f = eio(seg(t, a + .5, a + 2)); this.c.set(i, x, y, 230, .97 - .1 * f, eo(seg(t, .1 + i * .05, .5 + i * .05))); this.T[i].g.style.opacity = eo(seg(t, .3 + i * .05, .7 + i * .05)); this.T[i].level(.82 * f); W.ink(this.l[i], seg(t, a, a + .5)); } }
});
