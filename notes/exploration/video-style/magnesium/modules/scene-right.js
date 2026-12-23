const { seg, eo, eio, lerp } = kit;
kit.scene('right', {
  init(kit) { this.P = W.scene(kit, 'right', '<h2 class="line">Right to Adequate Magnesium Levels</h2><p class="site">physiological-rights.org</p>'); this.n = W.names(this.P); },
  render(t, kit) { const P = this.P, level = lerp(.1, 1, eio(seg(t, .5, 4.2))); P.set({ T: kit.start + t, level, high: 1 }); W.show(P.lines[0], eo(seg(t, .2, .7))); W.show(P.lines[1], eo(seg(t, 1.1, 1.6))); this.n.forEach(n => W.nameAt(n, P, level)); },
});
