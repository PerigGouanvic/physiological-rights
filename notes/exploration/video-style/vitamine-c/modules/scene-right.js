const { seg, eo, eio } = kit;
kit.scene('right', {
  init(kit) { const B = [['goat', 90, 780, 330], ['gorilla', 380, 1060, 330], ['person', 560, 740, 440]].map(([n, x, y, s], i) => W.beast(kit, 'rig' + i, n, x, y, s, i + 5));
    this.D = W.draw(kit, 'right', '<h2 class="line">Right to Adequate Vitamin C Status</h2><p class="site">physiological-rights.org</p>', B.map(b => b.svg).join('')); this.B = B.map(b => b.bind(this.D.root)); },
  render(t, kit) { const T = kit.start + t; W.show(this.D.lines[0], eo(seg(t, .2, .7))); W.show(this.D.lines[1], eo(seg(t, 1.1, 1.6))); this.B[0].set(.9, T); this.B[1].set(.9, T); this.B[2].set(.05 + .87 * eio(seg(t, .8, 4)), T); },
});
