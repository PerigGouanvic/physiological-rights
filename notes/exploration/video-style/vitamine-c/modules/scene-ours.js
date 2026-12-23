const { seg, eo, eio } = kit;
kit.scene('ours', {
  init(kit) {
    const X = [100, 390, 680], G = this.G = X.map((x, i) => W.glass(kit, 'our' + i, x, 1290, 210, 530, 8 + i)), B = this.B = ['goat', 'gorilla', 'person'].map((n, i) => W.beast(kit, 'oub' + i, n, X[i] + 25, 588, 160, i + 2)), big = 'font-weight:600;font-style:normal';
    this.D = W.draw(kit, 'ours', '<h2 class="line">Our recommended intake is 75 to 90 milligrams.</h2>', G.map(g => g.svg).join('') + B.map(b => b.svg).join(''), W.lab(65, 1310, 290, '2 to 13 grams', 48, big) + W.lab(355, 1310, 280, '2 to 6 grams', 48, big) + W.lab(645, 1310, 280, '0.09 gram', 48, big + ';color:var(--accent)') + W.lab(65, 1385, 280, 'a goat our size makes', 40) + W.lab(355, 1385, 280, 'a great ape eats', 40) + W.lab(645, 1385, 280, 'we are told to eat', 40));
    G.concat(B).forEach(g => g.bind(this.D.root)); this.t = [...this.D.root.querySelectorAll('.tag')];
  },
  render(t, kit) { const T = kit.start + t; W.show(this.D.lines[0], eo(seg(t, .1, .6))); this.G[0].set(2 * eio(seg(t, .6, 1.5)), 13.3 * eio(seg(t, .6, 2.4))); this.G[1].set(2 * eio(seg(t, 2, 2.9)), 6 * eio(seg(t, 2, 3.4))); this.G[2].set(.09 * eio(seg(t, 3.8, 4.4)));
    this.B[0].set(.86, T); this.B[1].set(.86, T); this.B[2].set(.02 * seg(t, 3.8, 4.4), T); this.t.forEach((e, i) => W.show(e, eo(seg(t, [1.6, 2.8, 4.3][i % 3], [2.1, 3.3, 4.8][i % 3])))); },
});
