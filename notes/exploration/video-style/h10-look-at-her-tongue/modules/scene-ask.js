const { seg, eo, eio } = kit;
kit.scene('ask', {
  init(kit) { this.H = W.her(kit, 'as', 'ask'); this.s = W.say(kit, [['You can ask for the calculation.', .1]]); },
  render(t) { this.s(t); this.H.set(.4 + .5 * eio(seg(t, 2, 5.6)), .1 + .8 * eio(seg(t, .4, 2.4))); }
});
