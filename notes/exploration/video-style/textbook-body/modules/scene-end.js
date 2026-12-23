const { seg, eo } = kit;
kit.scene('end', {
  init(kit) { const c = this.c = W.crowd(kit, 'end'); this.D = W.draw(kit, 'end', '<h2 class="line">The Textbook Body</h2><p class="site">physiological-rights.org</p>', c.svg); c.bind(this.D.root); },
  render(t) { W.show(this.D.lines[0], eo(seg(t, .2, .7))); W.show(this.D.lines[1], eo(seg(t, 1, 1.5))); for (let i = 0; i < 100; i++) { const [x, y] = W.grid(i), k = W.count[i], a = 1 + ((i * 37) % 100) * .025; this.c.set(i, x, y, 68, (7 - k) / 7 + k / 7 * kit.eio(seg(t, a, a + 1.2))); } },
});
