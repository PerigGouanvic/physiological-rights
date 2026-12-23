const { seg, eo } = kit;
kit.scene('right', {
  init(kit) { this.p = W.plant(kit, 'rip', 5); this.D = W.draw(kit, 'right', '', W.rays(kit, 'ri-y', 510, 540, 60, 800, 28, 152, 23) + W.floor(kit, 1378) + this.p.svg); this.p.bind(this.D.root); this.y = this.D.q('ri-y'); this.s = W.say(kit, [['That is what a right is for.', .1]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; W.shine(this.y, .75 * eo(seg(t, .6, 4.5)), T); this.p.set(T, { x: 430, y: 1160, s: 1.24, d: 1 - .03 * eo(seg(t, 2, 7)), wet: .04, sap: .05 }); },
});
