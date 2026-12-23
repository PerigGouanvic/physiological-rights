kit.scene('paid', {
  init(kit) { const f = W.PAGES.be11.m.fund[0]; this.s = W.sheet(kit, 'paid', 'be11', { words: '<h2 class="line">Its own industry pays for the study.</h2>', src: '<i>European Journal of Nutrition</i>, 2026', mid: 1000, top: 520, cams: [[0, 0, 297, 390, 1.7], [.1, 1.3, (f[0] + f[2]) / 2, f[1] + 14, 3.5]], marks: [['fund', 1.5, .42]] }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
