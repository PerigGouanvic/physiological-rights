kit.scene('whi', {
  init(kit) { this.s = W.sheet(kit, 'whi', 'he3', { words: '<h2 class="line">That happened with vitamin D too.</h2>', src: 'Robert Heaney, <i>Nutrition Reviews</i>, 2014', mid: 1050, top: 600, cams: [[0, 0, 169, 420, 3.2], [.3, 1.5, 169, 456, 3.7]], marks: [['d', 1.3], ['small', 3.4, .42]], pace: 1.3 }); this.y = W.say(kit, []); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
