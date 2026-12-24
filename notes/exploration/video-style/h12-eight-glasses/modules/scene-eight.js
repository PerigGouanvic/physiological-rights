const { seg, eo, eio } = kit;
W.G8 = i => [186 + (i % 4) * 216, 880 + Math.floor(i / 4) * 330];
kit.scene('eight', {
  init(kit) { this.g = Array.from({ length: 8 }, (_, i) => W.glass(kit, 'eg' + i, 1.35)); this.D = W.draw(kit, 'eight', '', this.g.map(g => g.svg).join('')); this.g.forEach(g => g.bind(this.D.root)); this.s = W.say(kit, [['Drink eight glasses of water a day.', .1]]); },
  render(t) { this.s(t); this.g.forEach((g, i) => { const a = .5 + i * .3; g.set(...W.G8(i), 0, .92 * eio(seg(t, a, a + .9))); g.g.style.opacity = eo(seg(t, .1 + i * .06, .5 + i * .06)); }); }
});
