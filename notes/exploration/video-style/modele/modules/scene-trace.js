const { seg, eo } = kit, B = [130, 760, 800, 560];
kit.scene('trace', {
  init(kit) {
    this.a = W.trace(kit, 'tr-a', B, () => .82); this.b = W.trace(kit, 'tr-b', B, u => .8 - .72 * u ** 1.5, 9, 'second');
    this.D = W.draw(kit, 'trace', '', W.axes(kit, 'tr-x', B) + this.a.svg + this.b.svg, W.lab(560, 780, 380, 'in the blood', 50) + W.lab(400, 1180, 330, 'in the tissue', 50)); this.a.bind(this.D.root); this.b.bind(this.D.root); this.L = this.D.q('tag');
    this.s = W.say(kit, [['A curve draws itself.', .2]]); W.src(kit, 'A diagram, not data');
  },
  render(t) { this.s(t); const p = seg(t, .8, 5); this.a.set(p); this.b.set(p); this.L.forEach((e, i) => W.show(e, eo(seg(t, 3 + i, 3.6 + i)))); }
});
