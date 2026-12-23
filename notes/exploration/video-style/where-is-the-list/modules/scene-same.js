kit.scene('same', {
  init(kit) { this.s = W.sheet(kit, 'same', 'hc', { words: '', src: 'United Nations, <i>General Comment 14</i>, 2000, § 43', mid: 960, top: 580, cams: [[0, 0, 298, 330, 1.7], [.3, 1.8, 313, W.HY[1], 2.03], [4.25 * W.B - .3, .9, 313, W.HY[0], 2.03], [8 * W.B, 1.4, 313, (W.HY[0] + W.HY[1]) / 2, 2.08]], marks: [['drug', 1.5 * W.B, .4], ['food', 5 * W.B, .4]], pace: 1.5 }); this.y = W.say(kit, [['The same committee knows how to point to a list.', .1, 2.4 * W.B], ['Medicines? There is a list.', 2.5 * W.B, 4.2 * W.B], ['Food?', 4.25 * W.B, 4.98 * W.B], ['Food? “Nutritionally adequate.”', 5 * W.B - .15, 7.9 * W.B], ['A few lines apart.', 8 * W.B]]); },
  render(t) { t /= W.K; this.s.render(t); this.y(t); },
});
