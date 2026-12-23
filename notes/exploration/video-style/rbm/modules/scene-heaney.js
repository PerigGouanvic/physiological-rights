kit.scene('heaney', {
  init(kit) { this.s = W.sheet(kit, 'heaney', 'h3', { words: '', src: 'Robert Heaney, <i>Am. J. Clin. Nutr.</i>, 2003', mid: 1040, top: 600, cams: [[0, 0, 152, 380, 3], [.2, 1.8, 173, 465.1, 3.55]], marks: [['eth', 2, .42]], pace: 1.4 }); this.y = W.say(kit, [['Heaney saw the problem in 2003.', .1, 6.9], ['For many nutrients, the perfect trial may never come.', 7.11]]); },
  render(t) { this.s.render(t); this.y(t); },
});
