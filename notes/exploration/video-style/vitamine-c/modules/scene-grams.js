const { seg, eo, eio } = kit;
kit.scene('grams', {
  init(kit) {
    const G = this.G = [W.glass(kit, 'gra', 130, 1400, 250, 560, 5), W.glass(kit, 'grb', 620, 1400, 250, 560, 6)], b = this.b = W.beast(kit, 'grg', 'goat', 405, 575, 190, 2);
    this.D = W.draw(kit, 'grams', '<h2 class="line">An animal our size makes grams of it every day.</h2>', b.svg + G.map(g => g.svg).join(''), W.lab(585, 645, 330, 'a goat of 70 kg', 46) + W.lab(75, 765, 360, '13 grams', 66, 'font-weight:600;font-style:normal') + W.lab(565, 765, 360, '2 to 4 grams', 66, 'font-weight:600;font-style:normal') + W.lab(75, 1418, 360, 'Chatterjee, 1973', 44) + W.lab(565, 1418, 360, 'Marik, 2018', 44));
    this.t = [...this.D.root.querySelectorAll('.tag')]; b.bind(this.D.root); G.forEach(g => g.bind(this.D.root));
  },
  render(t, kit) { W.show(this.D.lines[0], 1); this.b.set(.86, kit.start + t); W.show(this.t[0], eo(seg(t, .3, .8)));
    this.G[0].set(13.3 * eio(seg(t, .6, 2.8))); this.G[1].set(2 * eio(seg(t, 3.4, 4.3)), 4 * eio(seg(t, 3.4, 4.9))); [[1, 2.5], [3, 1], [2, 4.6], [4, 3.4]].forEach(([i, a]) => W.show(this.t[i], eo(seg(t, a, a + .5)))); },
});
