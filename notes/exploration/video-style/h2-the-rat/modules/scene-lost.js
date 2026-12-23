const { seg, eo, eio } = kit;
kit.scene('lost', {
  init(kit) { const r = this.r = W.beast(kit, 'lsr', 'rat', 10, 980, 500, 2), p = this.p = W.beast(kit, 'lsp', 'person', 490, 980, 500, 5), a = this.a = W.valve(kit, 'lsa'), b = this.b = W.valve(kit, 'lsb');
    this.D = W.draw(kit, 'lost', '', r.svg + p.svg + '<g transform="translate(270 790) scale(.82)">' + a.svg + '</g><g transform="translate(740 790) scale(.82)">' + b.svg + '</g>'); [r, p, a, b].forEach(o => o.bind(this.D.root)); this.s = W.say(kit, [['Our ancestors lost the last step.', .1, 3.7], ['We make none.', 3.9]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, q = 1 - eio(seg(t, 1.2, 2.6)); this.r.set(.92, T); this.a.set(T, .45, .5); this.b.set(T, .45 * q, .5 * (1 - eio(seg(t, 1.8, 4.4)))); this.p.set(.92 - .84 * eio(seg(t, 2.2, 5)), T); }
});
