const { seg, eo, eio } = kit;
kit.scene('below', {
  init(kit) { this.K = W.k25(kit, 'bel', 'below', [['In 14 of them, muscle potassium was below', .1, 4], ['the range of healthy people.', 4.2]]); },
  render(t) { this.K.s(t); this.K.set(i => { const k = W.LOW.indexOf(i); return .92 - (k < 0 ? 0 : .7 * eio(seg(t, .8 + k * .22, 1.9 + k * .22))); }); }
});
