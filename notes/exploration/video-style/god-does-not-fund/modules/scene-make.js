const { seg, eo, ei, lerp } = kit;
kit.scene('make', {
  init(kit) { const c = this.c = W.chain(kit, 'mak', ['a market', 'a molecule', 'funding', 'evidence', 'access']); this.D = W.draw(kit, 'make', '', c.svg); c.bind(this.D.root); this.s = W.say(kit, [['So who does?', .1, 4], ['First, a market.', 4.2, 8.4], ['Then a molecule someone can own.', 8.6, 12.8], ['The owner pays for the trials.', 13, 17.2], ['The trials become the evidence.', 17.4, 21.6], ['The evidence opens access.', 21.8]]); this.a = [4.4, 8.8, 13.2, 17.6, 22]; },
  render(t, kit) { this.s(t); const T = kit.start + t; this.c.set(T, i => { const p = eo(seg(t, this.a[Math.min(i, 4)], this.a[Math.min(i, 4)] + .8)), h = this.c.hang(T, i, .8); return [h[0], h[1] - (1 - p) * (i ? 90 : 230), h[2], p]; }, ei(seg(t, 26.2, 28.2))); },
});
