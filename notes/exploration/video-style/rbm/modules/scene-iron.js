kit.scene('iron', {
  init(kit) { this.s = W.sheet(kit, 'iron', 'va', { words: '', src: 'Vaucher and others, <i>CMAJ</i>, 2012', mid: 1040, top: 600, cams: [[0, 0, 292, 180, 1.7], [.2, 1.8, 142, 402, 4], [7, 1.2, 142, 428, 4.2]], marks: [['low', 2.4, .3], ['pl', 7.6, .42]], pace: 1.2 }); this.y = W.say(kit, [['This is how iron was tested.', .1, 6.9], ['96 women low in iron got the placebo.', 7.11]]); },
  render(t) { this.s.render(t); this.y(t); },
});
