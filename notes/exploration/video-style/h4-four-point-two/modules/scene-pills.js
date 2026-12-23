const { seg, eo, ei } = kit;
kit.scene('pills', {
  init(kit) { this.L = W.LOW.filter((_, k) => k !== 9); this.K = W.k25(kit, 'pil', 'pills', [['13 of the 14 were already taking potassium.', .1]], this.L.map(() => '<g class="pi-g">' + W.pill('pi-p', 'second') + '</g>').join('')); this.p = this.K.D.q('pi-g'); },
  render(t) { this.K.s(t); this.K.set(i => W.LOW.includes(i) ? .22 : .92, i => W.LOW.includes(i) ? 1 : .3); this.p.forEach((e, k) => { const [x, y] = W.P25(this.L[k]), a = .7 + k * .2, p = seg(t, a, a + .35); W.at(e, x + 40, y - 18 - 200 * (1 - ei(p)), -24, .72); e.style.opacity = Math.min(1, p * 3); }); }
});
