kit.scene('vda', {
  init(kit) { this.s = W.sheet(kit, 'vda', 'vi1', { words: '', src: '<i>New England Journal of Medicine</i>, 2019', mid: 1040, top: 600, cams: [[0, 0, 230, 150, 2.5], [.2, 1.2, 230, 124, 2.8], [2.6, 1.3, 180, 441, 3], [4.9, 1.4, 230, 654, 2.5]], marks: [['title', .9, .3], ['n', 3.8, .42], ['con', 6, .38]], pace: .75 }); this.y = W.say(kit, [['And with vitamin D.', .1, 2.7], ['25,871 adults.', 2.9, 5], ['No fewer cancers. No less heart disease.', 5.2]]); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
