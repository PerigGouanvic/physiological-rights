kit.scene('will', {
  init(kit) { this.s = W.sheet(kit, 'will', 'h3', { words: '', src: 'Walter Willett, quoted by Heaney, 2003', mid: 1040, top: 600, cams: [[0, 0, 367, 480, 3], [.2, 1.6, 431, 634.9, 3.55]], marks: [['will', 1.8, .42]], pace: 1.5 }); this.y = W.say(kit, [['And the evidence behind the official numbers?', .1]]); },
  render(t) { this.s.render(t); this.y(t); },
});
