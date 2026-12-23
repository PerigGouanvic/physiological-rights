kit.scene('marik', {
  init(kit) { this.s = W.sheet(kit, 'marik', 'ma8', { words: '<h2 class="line">An animal our size makes grams of it every day.</h2>', src: 'Marik, <i>Pharmacology &amp; Therapeutics</i>, 2018', mid: 1050, cams: [[0, 0, W.PAGES.ma8.m.goat[0][0] + 150, W.PAGES.ma8.m.goat[0][1] + 30, 2.2], [.3, 1.6, W.PAGES.ma8.m.goat[0][0] + 160, W.PAGES.ma8.m.goat[0][1] + 6, 2.72]], marks: [['goat', 1.7, .42]] }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
