kit.scene('irona', {
  init(kit) { this.s = W.sheet(kit, 'irona', 'va', { words: '', src: 'Vaucher and others, <i>CMAJ</i>, 2012', mid: 1040, top: 600, cams: [[0, 0, 292, 180, 1.7], [.2, 1.6, 276, 124, 1.9], [5, 1.6, 142, 402, 4.3]], marks: [['title', 1.2, .3], ['low', 6.8, .42], ['hb', 11, .42]], pace: .9 }); this.y = W.say(kit, [['Here is a trial that looked on the slope.', .1, 5], ['Only women low in iron could enter.', 5.3, 10.2], ['They were tired, but not anemic.', 10.5]]); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
