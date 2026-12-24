const { seg, eo, eio } = kit;
kit.scene('spring', {
  init(kit) { this.p = W.plant(kit, 'spp', 2); this.b = W.beast(kit, 'spb', 'person', -90, 720, 700, 5); this.D = W.draw(kit, 'spring', '', W.rise('sp', 'sp-s', W.sun(kit, 'sps'), 1404) + this.b.svg + W.floor(kit, 1404) + this.p.svg); this.p.bind(this.D.root); this.b.bind(this.D.root); this.u = this.D.q('sp-s')[0]; this.r = this.D.q('sps-r'); this.s = W.say(kit, [['What carries you to spring?', .1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; this.b.set(.62 - .16 * seg(t, .3, 5.5), T); W.at(this.u, 550, 1500 - 710 * eio(seg(t, .4, 5))); W.shine(this.r, seg(t, .5, 2.5), T); this.p.set(T, { x: 800, y: 1228, s: .9, d: .55 * (1 - eio(seg(t, 1.5, 5))), wet: .5, sap: .3 + .7 * eio(seg(t, 1.5, 5)), flower: eo(seg(t, 4, 5.6)) }); }
});
