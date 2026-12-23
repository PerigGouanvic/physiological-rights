const { seg, eo } = kit;
kit.scene('noev', {
  init(kit) { this.p = W.plant(kit, 'nop', 5); this.b = W.beast(kit, 'nob', 'person', 50, 958, 440, 6); this.D = W.draw(kit, 'noev', '', W.floor(kit, 1378) + this.p.svg + this.b.svg + '<g class="no-g">' + W.bubble('no-b', 90, 520, 800, 210, 262, 940) + W.txt('“There is no evidence.”', 490, 650, 80) + '</g>'); this.b.bind(this.D.root); this.p.bind(this.D.root); this.g = this.D.q('no-g')[0]; },
  render(t, kit) { const T = kit.start + t; W.show(this.g, eo(seg(t, .9, 1.4))); this.b.set(.985, T); this.p.set(T, { x: 600, y: 1160, s: 1.24, d: 1, wet: .04, sap: .05 }); },
});
