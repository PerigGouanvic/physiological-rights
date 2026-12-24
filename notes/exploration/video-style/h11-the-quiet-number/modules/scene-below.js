const { seg, eo, eio } = kit;
kit.scene('below', {
  init(kit) { this.H = W.hold(kit, 'be', 'below', { g: W.FLAT, i: W.CLIMB, html: W.lab(140, 790, 400, 'blood sugar', 56, 'text-align:left') + W.lab(600, 1210, 320, 'insulin', 56, 'color:var(--accent);text-align:right') }); this.l = this.H.D.q('tag')[2]; W.src(kit, 'A diagram, not data', 1480); this.s = W.say(kit, [['Below it, insulin is climbing', .1, 3.7], ['to hold it there.', 3.9]]); },
  render(t) { this.s(t); this.H.G.set(1); this.H.I.set(eio(seg(t, .5, 4.6))); W.show(this.l, eo(seg(t, 1.6, 2.1)), 0); this.H.U.forEach((u, k) => this.H.prop(k, eo(seg(t, 3.9 + k * .3, 4.6 + k * .3)))); }
});
