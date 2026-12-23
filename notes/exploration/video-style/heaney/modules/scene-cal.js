kit.scene('cal', {
  init(kit) { this.s = W.sheet(kit, 'cal', 'he3', { words: '', src: 'Robert Heaney, <i>Nutrition Reviews</i>, 2014', mid: 1060, top: 610, cams: [[0, 0, 169, 230, 3.2], [.3, 1.5, 169, 190, 3.7]], marks: [['cal', 1.2], ['both', 3.2, .42]], pace: 1.2 }); this.y = W.say(kit, [['It happened with calcium.', .1, 3.3], ['Both groups already averaged over 1,000 mg a day.', 3.5]]); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
