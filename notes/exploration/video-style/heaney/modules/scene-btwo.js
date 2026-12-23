kit.scene('btwo', {
  init(kit) { this.s = W.sheet(kit, 'btwo', 'sm', { words: '', src: 'Smith and others, <i>PLoS ONE</i>, 2010', mid: 1040, top: 600, cams: [[0, 0, 177, 640, 3], [.2, 1.5, 177, 660, 3.55], [5.8, 1.2, 177, 681, 3.55]], marks: [['none', 1.3, .36], ['half', 7, .42]], pace: 1.3 }); this.y = W.say(kit, [['Low homocysteine: the brain shrank just as fast.', .1, 5.7], ['High homocysteine: the brain shrank 53% more slowly.', 5.9]]); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
