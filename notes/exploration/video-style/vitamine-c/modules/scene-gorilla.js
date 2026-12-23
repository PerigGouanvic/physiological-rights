kit.scene('gorilla', {
  init(kit) { this.s = W.sheet(kit, 'gorilla', 'mi6', { words: '<h2 class="line">Wild apes eat theirs: 2 to 6 grams a day.</h2>', src: 'Milton, <i>Nutrition</i>, 1999', mid: 1030, top: 590, cams: [[0, 0, 306, 300, 1.75], [.2, 1.6, 435, 146, 3.7]], marks: [['gor', 1.9, .42], ['gor2', 2.4, .45], ['gor3', 2.9, .42]] }); },
  render(t) { W.show(this.s.lines[0], 1); this.s.render(t); },
});
