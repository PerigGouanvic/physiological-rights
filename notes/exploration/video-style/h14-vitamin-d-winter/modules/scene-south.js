const { seg, eo, eio, lerp } = kit, HI = [0, 1, 2, 3, 4].map(i => [330 + i * 6, 850 + i * 26, [528, 556, 604, 634, 640][i], 1036 + i * 58]);
kit.scene('south', {
  init(kit) { this.K = W.skin(kit, 'so', 'south', 0, 0, HI); W.src(kit, 'Webb, Kline and Holick, 1988', 1480); this.s = W.say(kit, [['At 34 degrees north, winter sun still works.', .1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; this.K.sun(210, lerp(1190, 800, eio(seg(t, .1, 1.6)))); W.shine(this.K.r, 1, T); this.K.b.set(T, eio(seg(t, 1.4, 2.4))); this.K.h.set(.95 * eio(seg(t, 2.2, 5.2))); }
});
