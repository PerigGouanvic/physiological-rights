const { seg, eo, eio } = kit;
kit.scene('half', {
  init(kit) { const R = kit.rng(31), o = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } this.rank = Array(100); o.forEach((v, k) => { this.rank[v] = k; });
    const c = this.c = W.crowd(kit, 'ha', 100); this.D = W.draw(kit, 'half', '', c.svg); c.bind(this.D.root); W.src(kit, 'Crofts and others, 2016', 1480); this.n = W.html(kit, '<div class="tag" style="left:560px;top:1470px;font-size:42px;line-height:1.1">green: high insulin<br>tests, 1970s to 1990s</div>');
    this.s = W.say(kit, [['4,185 people had a normal sugar test.', .1, 4], ['In half of them, insulin was already high.', 4.2]]); },
  render(t) { this.s(t); for (let i = 0; i < 100; i++) { const [x, y] = W.grid(i), k = this.rank[i], a = 4.4 + k * .055; this.c.set(i, x, y, 66, k < 50 ? eio(seg(t, a, a + .8)) : 0, eo(seg(t, .3 + i * .012, .7 + i * .012))); } W.show(this.n, eo(seg(t, 4.4, 4.9)), 0); }
});
