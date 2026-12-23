kit.scene('must', {
  init(kit) { this.s = W.sheet(kit, 'must', 'mi5', { words: '<h2 class="line">Monkeys, apes, and humans lost that ability.</h2>', src: 'Milton, <i>Nutrition</i>, 1999', mid: 1040, top: 590, cams: [[0, 0, 306, 560, 1.75], [.3, 1.6, 180, 634, 3.75]], marks: [['unlike', 1.8], ['lack', 2.8, .42], ['must', 4.2, .42]] }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
