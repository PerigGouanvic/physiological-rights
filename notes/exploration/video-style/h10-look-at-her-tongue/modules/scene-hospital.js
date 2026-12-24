const { seg, eo, eio } = kit;
kit.scene('hospital', {
  init(kit) { const R = kit.rng(77), o = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } this.rank = Array(100); o.forEach((v, k) => { this.rank[v] = k; }); const c = this.c = W.crowd(kit, 'ho', 100);
    this.D = W.draw(kit, 'hospital', '', c.svg + o.slice(0, 8).map(i => { const [x, y] = W.grid(i); return '<ellipse class="ho-o" pathLength="1" cx="' + x + '" cy="' + (y - 32) + '" rx="35" ry="42" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--accent)"/>'; }).join('')); c.bind(this.D.root); this.o = this.D.q('ho-o'); W.src(kit, 'El-Sharkawy and others, 2015', 1480);
    this.s = W.say(kit, [['200 older patients arrived at one hospital.', .1, 3.2], ['37 percent were dehydrated.', 3.4, 6.4], ['The notes said so for 8 percent.', 6.6]]); },
  render(t) { this.s(t); for (let i = 0; i < 100; i++) { const [x, y] = W.grid(i), k = this.rank[i], a = 3.3 + k * .05, d = k < 37; this.c.set(i, x, y, 66, d ? .95 - .8 * eio(seg(t, a, a + .8)) : .95, eo(seg(t, .2 + i * .008, .5 + i * .008)) * (d ? 1 : 1 - .6 * eio(seg(t, 6.4, 7.2)))); } this.o.forEach((e, k) => W.ink(e, eio(seg(t, 7 + k * .2, 7.5 + k * .2)))); }
});
