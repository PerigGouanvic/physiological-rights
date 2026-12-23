const { seg, eo, eio } = kit;
kit.scene('coin', {
  init(kit) { this.c = W.coin(kit, 'co'); this.D = W.draw(kit, 'coin', '', W.rays(kit, 'co-y', 510, 1010, 410, 560, 0, 360, 49), this.c.html); this.c.bind(this.D.root); this.y = this.D.q('co-y'); this.s = W.say(kit, [['The word.', .3, 3.4], ['The list.', 3.6, 7.9], ['Two sides of the same coin.', 8.1, 12.4], ['Without the list, the word is a promise.', 12.6, 17.2], ['Without the body, the list is a label.', 17.4]]); },
  render(t, kit) { t /= W.K; this.s(t); const u = eio(seg(t, 3.1, 4.1)) + 3 * eio(seg(t, 7.9, 10.9)) + eio(seg(t, 17, 18)), a = eo(seg(t, 0, .7)); this.c.set(510, 1010 + Math.sin(t * 1.1) * 7, u, .9 + .1 * a); this.c.g.style.opacity = a; W.shine(this.y, eio(seg(t, 8.4, 10.6)), kit.start + t); },
});
