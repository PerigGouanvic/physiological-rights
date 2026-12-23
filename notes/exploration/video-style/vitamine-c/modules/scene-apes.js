const { seg, eo } = kit;
kit.scene('apes', {
  init(kit) { this.s = W.sheet(kit, 'apes', 'mi5', { words: '<h2 class="line">Wild apes eat theirs: 2 to 6 grams a day.</h2>', src: 'Milton, <i>Nutrition</i>, 1999', mid: 1040, top: 590, cams: [[0, 0, 180, 634, 3.75], [.2, 1.5, 433, 566, 3.75]], marks: [['apes', 1.9], ['large', 2.9], ['six', 4.2, .45]] }); },
  render(t) { W.show(this.s.lines[0], eo(seg(t, .1, .6))); this.s.render(t); },
});
