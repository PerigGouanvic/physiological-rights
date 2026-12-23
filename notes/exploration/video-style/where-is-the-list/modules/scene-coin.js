const { seg, eo, eio } = kit;
kit.scene('coin', {
  init(kit) { this.c = W.coin(kit, 'co'); this.D = W.draw(kit, 'coin', '', W.rays(kit, 'co-y', 510, 1010, 410, 560, 0, 360, 49), this.c.html); this.c.bind(this.D.root); this.y = this.D.q('co-y'); this.s = W.say(kit, [['The word.', .2, 1.9 * W.B], ['The list.', 2 * W.B, 3.9 * W.B], ['Two sides of the same coin.', 4 * W.B, 6.9 * W.B], ['Without the list, the word is a promise.', 7 * W.B, 9.9 * W.B], ['Without the body, the list is a label.', 10 * W.B]]); },
  render(t, kit) { t /= W.K; this.s(t); const u = eio(seg(t, 1.6 * W.B, 2.2 * W.B)) + 3 * eio(seg(t, 3.9 * W.B, 6.8 * W.B)) + eio(seg(t, 9.7 * W.B, 10.3 * W.B)), a = eo(seg(t, 0, .7)); this.c.set(510, 1010 + Math.sin(t * 1.1) * 7, u, .9 + .1 * a); this.c.g.style.opacity = a; W.shine(this.y, eio(seg(t, 4 * W.B, 5.5 * W.B)), kit.start + t); },
});
