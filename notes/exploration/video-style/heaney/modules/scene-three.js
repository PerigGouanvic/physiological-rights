const { seg, eo } = kit;
kit.scene('three', {
  init(kit) { this.P = [1, 3, 5].map((s, i) => W.plant(kit, 'th' + i, s)); this.D = W.draw(kit, 'three', '', W.floor(kit, 1356) + this.P.map(p => p.svg).join('')); this.P.forEach(p => p.bind(this.D.root)); this.s = W.say(kit, [['Three plants.', .1, 4.2], ['Does water help a plant?', 4.5, 8.4], ['Three studies.', 8.7]]); },
  render(t, kit) { this.s(t); const T = kit.start + t; this.P.forEach((p, i) => p.set(T, { x: [205, 480, 800][i], y: 1230, s: .72, d: i ? [0, 1, .93][i] : 0, wet: i ? .05 : .92, sap: i ? .05 : 1, op: eo(seg(t, .1 + i * .74, .7 + i * .74)) })); },
});
