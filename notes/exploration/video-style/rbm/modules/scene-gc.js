kit.scene('gc', {
  init(kit) { this.s = W.sheet(kit, 'gc', 'gc', { words: '', src: 'United Nations, <i>General Comment 12</i>, 1999', mid: 1040, top: 600, cams: [[0, 0, 300, 400, 1.5], [.2, 1.8, 300, 400, 2.4]], marks: [['need', 2.2, .42]], pace: 1.4 }); this.y = W.say(kit, [['And it is already written.', .1]]); },
  render(t) { this.s.render(t); this.y(t); },
});
