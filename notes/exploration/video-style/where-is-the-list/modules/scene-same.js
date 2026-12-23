kit.scene('same', {
  init(kit) { this.s = W.sheet(kit, 'same', 'hc', { words: '', src: 'United Nations, <i>General Comment 14</i>, 2000, § 43', mid: 960, top: 580, cams: [[0, 0, 298, 330, 1.7], [.3, 1.8, 313, W.HY[1], 2.03], [8.7, 1.2, 313, W.HY[0], 2.03], [14.2, 1.4, 313, (W.HY[0] + W.HY[1]) / 2, 2.08]], marks: [['drug', 2.6, .4], ['food', 10, .4]], pace: 1.5 }); this.y = W.say(kit, [['The same committee knows how to point to a list.', .1, 4.6], ['Medicines? There is a list.', 4.8, 8.6], ['Food? “Nutritionally adequate.”', 8.8, 14], ['A few lines apart.', 14.2]]); },
  render(t) { t /= W.K; this.s.render(t); this.y(t); },
});
