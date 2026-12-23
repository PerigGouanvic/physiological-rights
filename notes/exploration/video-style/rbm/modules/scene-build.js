const { seg, eo } = kit;
kit.scene('build', {
  init(kit) { this.r = W.trial(kit, 'bu'); this.D = W.draw(kit, 'build', '', this.r.svg); this.r.bind(this.D.root); this.s = W.say(kit, [['So let us build the better trial.', .1, 6.9], ['Only dry plants this time.', 7.11]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; for (let i = 0; i < 10; i++) { const a = 1.5 * W.BEAT + i * 2 * W.BEAT, k = eo(seg(t, a, a + .5)); this.r.set(T, i, { op: k, s: W.RS * (.9 + .1 * k) }); } },
});
