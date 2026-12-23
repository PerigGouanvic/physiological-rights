kit.scene('vdc', {
  init(kit) { this.s = W.sheet(kit, 'vdc', 'vi2', { words: '<h2 class="line">And the placebo group could take vitamin D too.</h2>', src: '<i>New England Journal of Medicine</i>, 2019', mid: 1040, top: 600, cams: [[0, 0, 406, 500, 3.4], [.2, 1.5, 406, 482, 4]], marks: [['pl', 1.4, .42]], pace: 1.2 }); this.y = W.say(kit, []); },
  render(t) { this.s.lines.forEach((e, i) => W.show(e, kit.eo(kit.seg(t, .05 + i * 1.6, .55 + i * 1.6)))); this.s.render(t); this.y(t); },
});
