const { seg, eo, eio } = kit;
kit.scene('bind', {
  init(kit) { this.r = W.trial(kit, 'bi'); this.D = W.draw(kit, 'bind', '', '<g class="bi-r">' + this.r.svg + '</g>' + W.lens('bi-l')); this.r.bind(this.D.root); this.l = this.D.q('bi-l')[0]; this.s = W.say(kit, [['Test those who have enough: you see nothing.', .1, 6.9], ['Test those who lack it: half must go without.', 7.11]]); },
  render(t, kit) { this.s(t); const T = kit.start + t, b = eio(seg(t, 6.8, 7.8)); for (let i = 0; i < 10; i++) { const up = i < 5, full = up || i < 7, k = up ? 1 - .72 * b : .28 + .72 * b; this.r.set(T, i, { ...(up || i < 8 ? { d: 0, wet: .9, sap: 1 } : {}), op: k, ...(i === 7 ? { d: 1, wet: .05, sap: .05 } : {}) }); } const u = seg(t, .6, 6.4), v = seg(t, 7.8, 13.4); W.at(this.l, W.mix(150, 840, t < 7 ? eio(u) : 1 - eio(v)), W.mix(790, 1200, b), 0, .82); this.l.style.opacity = eo(seg(t, .3, .9)); },
});
