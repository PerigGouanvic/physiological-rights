const { seg, eo } = kit;
kit.scene('names', {
  init(kit) { const P = this.P = W.scene(kit, 'names', '<h2 class="line">The pool is your cells, bones, and muscles.</h2><h2 class="line">The tap is your blood.</h2>'); this.n = W.names(P); this.b = P.tag('blood', '', 'right:284px;top:1360px'); },
  render(t, kit) { const P = this.P; P.set({ T: kit.start + t }); W.show(P.lines[0], eo(seg(t, .05, .5))); W.show(P.lines[1], eo(seg(t, 2.9, 3.35)));
    this.n.forEach((n, i) => W.nameAt(n, P, 1, eo(seg(t, .8 + [1, 2, 0][i] * .5, 1.2 + [1, 2, 0][i] * .5)))); W.show(this.b, eo(seg(t, 3.3, 3.7))); },
});
