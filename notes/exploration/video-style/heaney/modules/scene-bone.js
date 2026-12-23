kit.scene('bone', {
  init(kit) { this.s = W.sheet(kit, 'bone', 'sm1', { words: '', src: 'Smith and others, <i>PLoS ONE</i>, 2010', mid: 1040, top: 600, cams: [[0, 0, 306, 130, 1.55], [.2, 2, 306, 92, 1.74]], marks: [['title', 1, .36]], pace: 1 }); this.y = W.say(kit, [['One trial of B vitamins shows both plants.', .1, 4], ['Homocysteine: it rises in the blood when B vitamins run short.', 4.2]]); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
