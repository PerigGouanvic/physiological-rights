kit.scene('berry', {
  init(kit) { const b = W.PAGES.be1.m; this.s = W.sheet(kit, 'berry', 'be1', { words: '<h2 class="line">Take the wild blueberry.</h2>', src: '<i>European Journal of Nutrition</i>, 2026', mid: 1000, top: 520, cams: [[0, 0, 297, 260, 1.62], [.15, 1.3, 297, (b.title[0][1] + b.title.at(-1)[3]) / 2 + 20, 1.78]], marks: [['title', 1.1, .3], ['blue', 3.2, .42]], pace: .8 }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
