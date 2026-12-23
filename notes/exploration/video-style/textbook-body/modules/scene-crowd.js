const { seg, eo, eio } = kit;
kit.scene('crowd', {
  init(kit) {
    const c = this.c = W.crowd(kit, 'cro'); this.D = W.draw(kit, 'crowd', '', c.svg, W.lab(80, 1450, 860, 'An order of magnitude, not a census: intakes and blood tests, taken together.', 38)); c.bind(this.D.root); this.n = this.D.q('tag')[0]; const S = 2.9; this.S = S;
    this.s = W.say(kit, [['Now take one hundred adults.', .1, 2.8], ...W.NUT.map(([n, p], i) => ['<h2 class="line big">' + n + '</h2><p class="tag" style="position:static;font-size:72px">' + p + '</p>', 3 + i * S, 3 + (i + 1) * S - .1]), ['Nobody is full any more.', 3 + 7 * S]]);
  },
  render(t) { this.s(t); W.show(this.n, eo(seg(t, 3, 3.5))); for (let i = 0; i < 100; i++) { const [x, y] = W.grid(i), d = (i % 10) * .03 + Math.floor(i / 10) * .05; let l = 7; for (let j = 0; j < 7; j++) if (W.MISS[i][j] === '1') l -= eio(seg(t, 3.6 + j * this.S + d, 4.3 + j * this.S + d)); this.c.set(i, x, y, 68, l / 7, eo(seg(t, .4 + d, .8 + d))); } },
});
