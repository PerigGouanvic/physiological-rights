kit.scene('vdb', {
  init(kit) { this.s = W.sheet(kit, 'vdb', 'vi4', { words: '<h2 class="line">But only 1 in 8 was below the official target.</h2>', src: '<i>New England Journal of Medicine</i>, 2019', mid: 1040, top: 600, cams: [[0, 0, 406, 540, 3.2], [.2, 1.5, 406, 552, 4]], marks: [['low', 1.6, .42]], pace: 1.5 }); this.y = W.say(kit, []); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
