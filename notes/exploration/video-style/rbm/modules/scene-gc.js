kit.scene('gc', {
  init(kit) { this.s = W.sheet(kit, 'gc', 'gc', { words: '', src: 'United Nations, <i>General Comment 12</i>, 1999', mid: 1040, top: 600, cams: [[0, 0, 300, 330, 1.7], [.2, 1.8, 392, 488.6, 3], [3.2, 1.1, 281, 488.6, 3], [6.9, 1.3, 390, 595.4, 3], [9.4, 1.1, 232, 595.4, 3], [11.4, 1.6, 301, 560, 2.05]], marks: [['need', 2.1, .42], ['phy', 8.3, .42]], pace: 1.4 }); this.y = W.say(kit, [['And it is already written.', .1, 6.9], ['The United Nations says “human physiological needs.”', 7.11]]); },
  render(t) { this.s.render(t); this.y(t); },
});
