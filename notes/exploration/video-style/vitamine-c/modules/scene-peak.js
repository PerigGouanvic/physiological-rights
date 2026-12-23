const { seg, eo, eio } = kit;
kit.scene('peak', {
  init(kit) {
    const G = this.G = [W.glass(kit, 'pea', 130, 1290, 250, 560, 5), W.glass(kit, 'peb', 600, 1290, 250, 560, 6)], big = 'font-weight:600;font-style:normal';
    this.D = W.draw(kit, 'peak', '<h2 class="line">The same dose peaks 6 times higher when it skips the gut.</h2>', G.map(g => g.svg).join(''), W.lab(75, 640, 360, '885', 76, big) + W.lab(545, 640, 360, '135', 76, big) + W.lab(55, 1305, 400, 'into a vein', 58) + W.lab(525, 1305, 400, 'by mouth', 58) + W.lab(60, 1395, 860, '1.25 grams, peak blood level, micromoles per liter.<br>Padayatty, <i>Annals of Internal Medicine</i>, 2004', 42));
    this.t = [...this.D.root.querySelectorAll('.tag')]; G.forEach(g => g.bind(this.D.root));
  },
  render(t) { W.show(this.D.lines[0], eo(seg(t, .1, .6))); const k = 14 / 885; this.G[1].set(135 * k * eio(seg(t, 1, 2))); this.G[0].set(885 * k * eio(seg(t, 2.6, 4.6))); [[4, .7], [3, .8], [1, 1.8], [2, 2.4], [0, 4.4]].forEach(([i, a]) => W.show(this.t[i], eo(seg(t, a, a + .5)))); },
});
