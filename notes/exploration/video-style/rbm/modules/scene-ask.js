const { seg, eo } = kit;
kit.scene('ask', {
  init(kit) { this.p = W.plant(kit, 'asp', 3); this.g = W.glass(kit, 'asg', 1.15); this.D = W.draw(kit, 'ask', '<h2 class="line">And while we wait for a better trial,</h2><h2 class="line" style="color:var(--accent)">who waters the plant?</h2>', W.floor(kit, 1378) + this.p.svg + this.g.svg); this.p.bind(this.D.root); this.g.bind(this.D.root); },
  render(t, kit) { const L = this.D.lines, T = kit.start + t; W.show(L[0], eo(seg(t, .3, 1.1))); W.show(L[1], eo(seg(t, 3.2, 4))); this.p.set(T, { x: 330, y: 1160, s: 1.24, d: 1, wet: .04, sap: .05 }); this.g.set(800, 1270, 0, 1); },
});
