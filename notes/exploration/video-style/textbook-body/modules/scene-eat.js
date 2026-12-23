const { seg, eo, eio, lerp } = kit;
kit.scene('eat', {
  init(kit) { const p = this.p = W.beast(kit, 'eat', 'person', 60, 700, 720, 6), l = this.l = W.beast(kit, 'eal', 'branch', 640, 640, 300, 3); let k = ''; for (let i = 0; i < 7; i++) k += W.token('eat-t', 34);
    this.D = W.draw(kit, 'eat', '', p.svg + '<g transform="translate(1590 0) scale(-1 1)">' + l.svg + '</g>' + k, W.lab(560, 1010, 380, 'leaves, seeds, meat, fish', 54)); p.bind(this.D.root); l.bind(this.D.root); this.t = this.D.q('eat-t'); this.s = W.say(kit, [['And somebody had to eat it.', 0]]); this.g = this.D.q('tag')[0]; },
  render(t, kit) { this.s(1); this.l.set(1, 0); let v = .1; this.t.forEach((e, i) => { const a = .4 + i * .55, p = eio(seg(t, a, a + .9)); W.at(e, lerp(760, 424, p), lerp(800, 800, p) - Math.sin(Math.PI * p) * 90, 140 * p, lerp(1, .55, p)); e.style.opacity = t < a ? 0 : 1 - seg(p, .92, 1); v += .125 * eo(seg(t, a + .85, a + 1.4)); }); this.p.set(v, kit.start + t); W.show(this.g, eo(seg(t, 1.2, 1.7))); },
});
