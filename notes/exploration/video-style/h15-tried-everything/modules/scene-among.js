const { seg, eo, eio } = kit;
kit.scene('among', {
  init(kit) { this.S = W.shelves(kit, 'am'); this.D = W.draw(kit, 'among', '', this.S.svg); this.S.bind(this.D.root); this.s = W.say(kit, [['How did a need of the body end up among the beliefs?', .1]]); },
  render(t) { this.s(t); this.S.set(eio(seg(t, 2.4, 4))); }
});
