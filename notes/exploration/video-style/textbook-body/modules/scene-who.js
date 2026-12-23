const { seg, ei } = kit;
kit.scene('who', {
  init(kit) { const b = this.b = W.book(kit, 'who'); this.D = W.draw(kit, 'who', '', b.svg, b.html); b.bind(this.D.root); this.s = W.say(kit, [['How many people have all their cofactors?', .1]]); this.o = [1, 4, 6, 2, 5]; },
  render(t, kit) { this.s(t); const at = i => { const k = this.o.indexOf(i); return k < 0 ? 99 : 2 + k * .7; }; const T = i => Math.min(t, at(i) + .5); this.b.set(i => (kit.start + T(i)) * 38, Array.from({ length: 7 }, (_, i) => ei(seg(t, at(i), at(i) + .9)))); },
});
