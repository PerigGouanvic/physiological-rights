kit.scene('hund', {
  init(kit) { this.s = W.sheet(kit, 'hund', 'he2', { words: '<h2 class="line">How often is this forgotten?</h2>', src: 'Robert Heaney, <i>Nutrition Reviews</i>, 2014', mid: 1050, top: 600, cams: [[0, 0, 174, 560, 3], [.2, 1.5, 174, 580, 3.7]], marks: [['hund', 1.1, .42], ['ref', 4.4, .42]], pace: 1.2 }); this.y = W.say(kit, []); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
