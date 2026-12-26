const { seg, eo, eio } = kit;
kit.scene('iron', {
  init(kit) { this.S = W.shelves(kit, 'ir'); this.D = W.draw(kit, 'iron', '', this.S.svg); this.S.bind(this.D.root); this.s = W.say(kit, [['No one says they believe in iron.', .1, 3.7], ['You are short of it, or you are not.', 3.9, 7.5], ['Vitamins belong on the same shelf.', 7.7]]); },
  render(t) { this.s(t); this.S.set(1 - eio(seg(t, 8.2, 9.8)), Math.sin(Math.PI * eio(seg(t, .8, 2.4)))); }
});
