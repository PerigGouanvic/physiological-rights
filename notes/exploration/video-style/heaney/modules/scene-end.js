const { seg, eo, eio } = kit;
kit.scene('end', {
  init(kit) { this.p = W.plant(kit, 'enp', 3); this.g = W.glass(kit, 'eng', 1.15); this.D = W.draw(kit, 'end', '<h2 class="line">And while we wait for a better trial,</h2><h2 class="line" style="color:var(--accent)">who waters the plant?</h2><p class="site">physiological-rights.org</p>', W.floor(kit, 1378) + this.p.svg + this.g.svg); this.p.bind(this.D.root); this.g.bind(this.D.root); },
  render(t, kit) { const L = this.D.lines, T = kit.start + t; W.show(L[0], eo(seg(t, .8, 1.8))); W.show(L[1], eo(seg(t, 5.9, 7))); W.show(L[2], eo(seg(t, 13.5, 14.8))); this.p.set(T, { x: 330, y: 1160, s: 1.24, d: .9 + .1 * seg(t, 0, 14), wet: .04, sap: .05 }); this.g.set(800, 1270, 0, 1); },
});
